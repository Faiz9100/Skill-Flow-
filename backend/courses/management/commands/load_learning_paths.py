import json
import os
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from courses.models import LearningPath, DailyPlan, DailyContent
from django.conf import settings

User = get_user_model()

class Command(BaseCommand):
    help = 'Load learning path data from JSON file'

    def add_arguments(self, parser):
        parser.add_argument('username', type=str, help='Username to assign the learning paths to')
        parser.add_argument('--file', type=str, default='learning_paths.json', help='JSON file name in backend/courses/data/')

    def handle(self, *args, **options):
        username = options['username']
        filename = options['file']
        
        try:
            user = User.objects.get(username=username)
        except User.DoesNotExist:
            self.stdout.write(self.style.ERROR(f'User "{username}" does not exist.'))
            return

        file_path = os.path.join(settings.BASE_DIR, 'courses', 'data', filename)
        
        if not os.path.exists(file_path):
             self.stdout.write(self.style.ERROR(f'File "{file_path}" does not exist.'))
             return

        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)

        self.stdout.write(f"Loading data from {filename} for user {username}...")

        for item in data:
            career_goal = item.get('career_goal')
            total_days = item.get('total_days', 30)
            daily_plans_data = item.get('daily_plans', [])

            # Create or Update Learning Path
            learning_path, created = LearningPath.objects.get_or_create(
                user=user,
                career_goal=career_goal,
                defaults={'total_days': total_days}
            )

            if not created:
                self.stdout.write(f"Updating existing path for {career_goal}")
                learning_path.total_days = total_days
                learning_path.save()
                # Optional: Clear existing plans to rebuild?
                # For now, let's just append to avoid destructive behavior unless requested.
                # Actually, to be safe for a "seed", we might want to clear old plans for this path?
                # Let's delete old daily plans for this path related to this import.
                # But that might delete user progress if they had one.
                # I'll just print a warning if it exists.
            else:
                self.stdout.write(self.style.SUCCESS(f"Created new path for {career_goal}"))

            # Process Daily Plans
            # To avoid duplicates, we can check if day_number exists
            for dp_data in daily_plans_data:
                day_num = dp_data.get('day_number')
                
                daily_plan, dp_created = DailyPlan.objects.get_or_create(
                    learning_path=learning_path,
                    day_number=day_num,
                    defaults={
                        'topic': dp_data.get('topic', ''),
                        'description': dp_data.get('description', '')
                    }
                )
                
                if not dp_created:
                    daily_plan.topic = dp_data.get('topic', daily_plan.topic)
                    daily_plan.description = dp_data.get('description', daily_plan.description)
                    daily_plan.save()

                # Process Contents
                # This could get tricky with duplicates, we'll delete existing contents for this day and re-add
                # to ensure the order is correct and matches the file.
                daily_plan.contents.all().delete()
                
                contents_data = dp_data.get('contents', [])
                for content in contents_data:
                    DailyContent.objects.create(
                        daily_plan=daily_plan,
                        content_type=content.get('content_type', 'VIDEO'),
                        title=content.get('title', ''),
                        url=content.get('url', ''),
                        order=content.get('order', 0),
                        is_completed=content.get('is_completed', False)
                    )

        self.stdout.write(self.style.SUCCESS('Successfully loaded learning paths.'))
