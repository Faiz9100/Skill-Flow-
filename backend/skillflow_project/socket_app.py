import os
import django
import socketio

# Setup Django environment BEFORE importing models
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'skillflow_project.settings')
django.setup()

from courses.models import DailyContent

sio = socketio.AsyncServer(async_mode='asgi', cors_allowed_origins='*')
app = socketio.ASGIApp(sio)

@sio.event
async def connect(sid, environ):
    print(f"Client connected: {sid}")
    # Emit initial content (Day 1)
    from asgiref.sync import sync_to_async
    try:
        @sync_to_async
        def get_initial_content():
            from courses.models import DailyContent
            # Get first content of Day 1
            content = DailyContent.objects.filter(
                daily_plan__day_number=1,
                order=1
            ).first()
            if content:
                 return {
                    'id': content.id,
                    'title': content.title,
                    'url': content.url,
                    'type': content.content_type,
                    'day': content.daily_plan.day_number,
                    'topic': content.daily_plan.topic
                }
            return None
            
        initial = await get_initial_content()
        if initial:
            await sio.emit('next_learning_content', initial, room=sid)
    except Exception as e:
        print(f"Error fetching initial content: {e}")

# Track session state: { sid: { 'last_timestamp': 0, 'content_id': x } }
user_sessions = {}

@sio.event
async def disconnect(sid):
    if sid in user_sessions:
        del user_sessions[sid]
    print(f"Client disconnected: {sid}")

@sio.event
async def join_video_room(sid, data):
    """
    Client sends { "content_id": 123 }
    """
    content_id = data.get("content_id")
    if content_id:
        room = f"video_{content_id}"
        sio.enter_room(sid, room)
        user_sessions[sid] = { 'last_timestamp': 0, 'content_id': content_id }
        print(f"Client {sid} joined room {room}")

@sio.event
async def video_heartbeat(sid, data):
    """
    Client sends progress updates every 10s.
    { "content_id": 123, "timestamp": 45.0, "duration": 300.0 }
    """
    content_id = data.get("content_id")
    timestamp = data.get("timestamp", 0)
    duration = data.get("duration", 1)

    # Skip Detection Logic
    if sid in user_sessions:
        last_ts = user_sessions[sid].get('last_timestamp', 0)
        # If user jumps forward more than 15 seconds (assuming 10s heartbeat + 5s buffer)
        if timestamp > last_ts + 15:
            await sio.emit('video_warning', {
                'message': "Skipping detected! Please watch the full video to complete the lesson."
            }, room=sid)
            print(f"Skip detected for {sid}: {last_ts} -> {timestamp}")
            # Optional: Don't update last_ts to force them to go back? 
            # For now, we update it but maybe don't count it towards completion if we had strict logic.
        
        user_sessions[sid]['last_timestamp'] = timestamp

    # Simple logic: If watched > 90%, mark complete
    if timestamp / duration > 0.9:
        try:
            from asgiref.sync import sync_to_async
            
            @sync_to_async
            def mark_complete_and_get_next(cid):
                content = DailyContent.objects.get(id=cid)
                if not content.is_completed:
                    content.is_completed = True
                    content.save()
                    
                # Find next content
                # 1. Try next content in same day
                next_content = DailyContent.objects.filter(
                    daily_plan=content.daily_plan, 
                    order__gt=content.order
                ).order_by('order').first()
                
                if not next_content:
                    # 2. Try first content of next day
                    next_day_plan = DailyPlan.objects.filter(
                        learning_path=content.daily_plan.learning_path,
                        day_number__gt=content.daily_plan.day_number
                    ).order_by('day_number').first()
                    
                    if next_day_plan:
                        next_content = next_day_plan.contents.order_by('order').first()
                
                if next_content:
                    return {
                        'id': next_content.id,
                        'title': next_content.title,
                        'url': next_content.url,
                        'type': next_content.content_type,
                        'day': next_content.daily_plan.day_number,
                        'topic': next_content.daily_plan.topic
                    }
                return None

            next_item = await mark_complete_and_get_next(content_id)
            
            # Emit completion event
            await sio.emit('video_completed', {'content_id': content_id}, room=sid)
            
            if next_item:
                print(f"Suggesting next content: {next_item['title']} to {sid}")
                await sio.emit('next_learning_content', next_item, room=sid)

        except Exception as e:
            print(f"Error updating video progress: {e}")
