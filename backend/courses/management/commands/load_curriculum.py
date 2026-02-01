from django.core.management.base import BaseCommand
from courses.models import LearningPath, DailyPlan, DailyContent
from django.contrib.auth import get_user_model
from django.utils import timezone
import json

User = get_user_model()

class Command(BaseCommand):
    help = 'Loads a 6-month AI curriculum'

    def handle(self, *args, **kwargs):
        self.stdout.write('Loading curriculum...')

        # get or create a default user for testing if none exists
        user, created = User.objects.get_or_create(username='demo_user', defaults={'email': 'demo@example.com'})
        if created:
            self.stdout.write('Created demo_user')
            user.set_password('password')
            user.save()

        # Create or update the Learning Path
        learning_path, _ = LearningPath.objects.get_or_create(
            user=user,
            career_goal="Full Stack AI Engineer",
            defaults={'total_days': 180}
        )

        # 6 MONTH CURRICULUM DATA (Simplified samples)
        # We will generate ~24 weeks of data (4 weeks/month * 6 months)
        
        curriculum_weeks = [
            {
                "month": 1,
                "theme": "Foundations of AI & Python",
                "days": [
                    {"day": 1, "topic": "Introduction to AI & Python Setup", "desc": "Setting up your environment and understanding the AI landscape.", "content": {"type": "VIDEO", "title": "AI Landscape Overview", "url": "https://www.youtube.com/embed/JMUxmLyrhSk"}},
                    {"day": 2, "topic": "Python Basics: Variables & Data Types", "desc": "Mastering the building blocks of Python.", "content": {"type": "VIDEO", "title": "Python Basics", "url": "https://www.youtube.com/embed/_uQrJ0TkZlc"}},
                    {"day": 3, "topic": "Control Flow & Functions", "desc": "Writing logic with loops and functions.", "content": {"type": "VIDEO", "title": "Python Control Flow", "url": "https://www.youtube.com/embed/Z1Yd7upQsXY"}},
                    {"day": 4, "topic": "Data Structures: Lists & Dictionaries", "desc": "Organizing data efficiently.", "content": {"type": "VIDEO", "title": "Python Data Structures", "url": "https://www.youtube.com/embed/R-HLU9Fl5ug"}},
                    {"day": 5, "topic": "Modules & Libraries", "desc": "Using Pip and importing standard libraries.", "content": {"type": "QUIZ", "title": "Python Foundations Quiz", "url": "#"}},
                ]
            },
            {
                "month": 2,
                "theme": "Data Science & Analysis",
                "days": [
                    {"day": 31, "topic": "NumPy Fundamentals", "desc": "Numerical computing with Python.", "content": {"type": "VIDEO", "title": "NumPy Tutorial", "url": "https://www.youtube.com/embed/QUT1VHiLmmI"}},
                    {"day": 32, "topic": "Pandas for Data Analysis", "desc": "Manipulating DataFrames.", "content": {"type": "VIDEO", "title": "Pandas Data Analysis", "url": "https://www.youtube.com/embed/vmEHCJofslg"}},
                    {"day": 33, "topic": "Data Visualization with Matplotlib", "desc": "Plotting your first graphs.", "content": {"type": "VIDEO", "title": "Matplotlib Introduction", "url": "https://www.youtube.com/embed/ozMNK40sQfI"}},
                ]
            },
            {
                "month": 3,
                "theme": "Machine Learning Basics",
                "days": [
                    {"day": 61, "topic": "Supervised vs Unsupervised Learning", "desc": "Core concepts of ML.", "content": {"type": "ARTICLE", "title": "Intro to ML", "url": "https://topai.tools/article/ml-basics"}},
                    {"day": 62, "topic": "Linear Regression", "desc": "Predicting continuous values.", "content": {"type": "VIDEO", "title": "Linear Regression Explained", "url": "https://www.youtube.com/embed/nk2CQB2X8Dw"}},
                ]
            },
             {
                "month": 4,
                "theme": "Deep Learning with PyTorch",
                "days": [
                    {"day": 91, "topic": "Neural Networks Explained", "desc": "How neurons work.", "content": {"type": "VIDEO", "title": "Neural Networks 101", "url": "https://www.youtube.com/embed/aircAruvnKk"}},
                    {"day": 92, "topic": "Building your first NN in PyTorch", "desc": "Coding a simple network.", "content": {"type": "VIDEO", "title": "PyTorch Tutorial", "url": "https://www.youtube.com/embed/GIsg-ZUy0MY"}},
                ]
            },
             {
                "month": 5,
                "theme": "LLMs & Generative AI",
                "days": [
                    {"day": 121, "topic": "Transformers Architecture", "desc": "Attention is all you need.", "content": {"type": "VIDEO", "title": "Transformers Explained", "url": "https://www.youtube.com/embed/4Bdc55j80l8"}},
                    {"day": 122, "topic": "Prompt Engineering", "desc": "Getting the best out of LLMs.", "content": {"type": "VIDEO", "title": "Prompt Engineering Guide", "url": "https://www.youtube.com/embed/jC4v5AS4RIM"}},
                ]
            },
             {
                "month": 6,
                "theme": "Deployment & Production",
                "days": [
                    {"day": 151, "topic": "Serving ML Models with FastAPI", "desc": "Creating an API for your model.", "content": {"type": "VIDEO", "title": "FastAPI for ML", "url": "https://www.youtube.com/embed/0sOvCWFmrtA"}},
                    {"day": 152, "topic": "Dockerizing AI Apps", "desc": "Containerization basics.", "content": {"type": "VIDEO", "title": "Docker for Data Science", "url": "https://www.youtube.com/embed/0qotVMX-J5s"}},
                    {"day": 180, "topic": "Final Capstone Project", "desc": "Build a complete GenAI Application.", "content": {"type": "QUIZ", "title": "Final Assessment", "url": "#"}},
                ]
            }
        ]

        # Flatten and insert
        count = 0
        for month in curriculum_weeks:
            for day_data in month["days"]:
                # Create Plan
                day_plan, _ = DailyPlan.objects.get_or_create(
                    learning_path=learning_path,
                    day_number=day_data["day"],
                    defaults={
                        'topic': day_data["topic"],
                        'description': day_data["desc"]
                    }
                )
                
                # Create Content
                # Content types mapping
                c_type_map = {"VIDEO": "VIDEO", "ARTICLE": "ARTICLE", "QUIZ": "QUIZ"}
                
                DailyContent.objects.get_or_create(
                    daily_plan=day_plan,
                    order=1,
                    defaults={
                        'title': day_data["content"]["title"],
                        'content_type': c_type_map.get(day_data["content"]["type"], "VIDEO"),
                        'url': day_data["content"]["url"],
                        'is_completed': False
                    }
                )
                count += 1
                
        self.stdout.write(self.style.SUCCESS(f'Successfully loaded {count} days of curriculum data'))
