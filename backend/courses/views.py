from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Course, LearningPath, DailyPlan, DailyContent, CareerPath
from .serializers import CourseSerializer, LearningPathSerializer, CareerPathSerializer
from .services import AiCourseService

class CourseList(generics.ListCreateAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer

class CareerPathListView(generics.ListAPIView):
    queryset = CareerPath.objects.all()
    serializer_class = CareerPathSerializer

class GenerateLearningPath(APIView):
    def post(self, request):
        career_goal = request.data.get("career_goal")
        if not career_goal:
            return Response({"error": "career_goal is required"}, status=status.HTTP_400_BAD_REQUEST)

        # 1. Generate Plan via AI Service
        ai_service = AiCourseService()
        plan_data = ai_service.generate_learning_path(career_goal)

        # 2. Save to Database
        learning_path = LearningPath.objects.create(
            user=request.user, # Assumes Auth is working
            career_goal=career_goal,
            total_days=len(plan_data["days"])
        )

        for day in plan_data["days"]:
            dp = DailyPlan.objects.create(
                learning_path=learning_path,
                day_number=day["day"],
                topic=day["topic"],
                description=day["description"]
            )
            # Fetch Video (Mock)
            video_url = ai_service.fetch_youtube_video(day["youtube_query"])
            
            DailyContent.objects.create(
                daily_plan=dp,
                content_type="VIDEO",
                title=f"Learn {day['topic']}",
                url=video_url,
                order=1
            )

        # 3. Serialize and Return
        serializer = LearningPathSerializer(learning_path)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
