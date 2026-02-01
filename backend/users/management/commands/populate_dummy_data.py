from django.core.management.base import BaseCommand
from users.models import User, Profile
from courses.models import Course, Module, Enrollment, Lesson
from gamification.models import Achievement, UserAchievement
from mentorship.models import Session
from django.utils import timezone
from datetime import timedelta
import random

class Command(BaseCommand):
    help = 'Populates the database with dummy data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Creating dummy data...')

        # 1. Create Achievements
        achievements_data = [
            ("Code Ninja", "text-yellow-500", "zap"),
            ("Bug Hunter", "text-red-500", "bug"),
            ("Mentor", "text-purple-500", "users"),
            ("Open Source", "text-blue-500", "globe")
        ]
        achievements = []
        for name, color, icon in achievements_data:
            a, _ = Achievement.objects.get_or_create(
                name=name,
                defaults={'description': f'Awarded for being a {name}', 'color': color, 'icon_name': icon}
            )
            achievements.append(a)
        
        # 2. Create Courses
        courses_data = ["Advanced React Patterns", "Node.js Backend", "Python for Data Science"]
        courses = []
        for title in courses_data:
            c, _ = Course.objects.get_or_create(title=title, defaults={'description': f'Master {title} today!'})
            
            # Create Modules and Lessons
            m1, _ = Module.objects.get_or_create(course=c, title="Introduction", order=1)
            Lesson.objects.get_or_create(
                module=m1, 
                title="Welcome to the Course", 
                order=1, 
                content_type="VIDEO", 
                content_url="https://www.youtube.com/embed/dQw4w9WgXcQ", 
                markdown_content="Welcome! Let's get started."
            )
            Lesson.objects.get_or_create(
                module=m1, 
                title="Environment Setup", 
                order=2, 
                content_type="TEXT", 
                markdown_content="# Setup\n\n1. Install Python\n2. Install Django\n3. Enjoy!"
            )

            m2, _ = Module.objects.get_or_create(course=c, title="Deep Dive", order=2)
            Lesson.objects.get_or_create(
                module=m2, 
                title="Advanced Concepts", 
                order=1, 
                content_type="TEXT", 
                markdown_content="Here we discuss the advanced topics..."
            )
            
            courses.append(c)

        # 3. Create Users
        users_list = [
            ("demo1@example.com", "Priya Kumar", "Full Stack Dev", User.Role.STUDENT, 12),
            ("demo2@example.com", "Arjun Singh", "Backend Architect", User.Role.STUDENT, 5),
            ("mentor1@example.com", "John Doe", "Senior React Mentor", User.Role.MENTOR, 20),
            ("mentor2@example.com", "Sarah Smith", "Data Scientist", User.Role.MENTOR, 15),
            ("student1@example.com", "Rahul Verma", "Student", User.Role.STUDENT, 1),
        ]

        for email, name, title, role, level in users_list:
            u, created = User.objects.get_or_create(username=email, email=email, defaults={'role': role})
            if created:
                u.set_password('12345678')
                u.first_name = name.split(" ")[0]
                u.last_name = name.split(" ")[1]
                u.save()
                
                # Create Profile
                Profile.objects.create(
                    user=u,
                    title=title,
                    bio=f"Passionate {title} looking to grow.",
                    level=level,
                    xp=level * 500,
                    streak=random.randint(1, 50)
                )

                # Assign random achievements
                if achievements:
                    UserAchievement.objects.create(user=u, achievement=random.choice(achievements))

                # Enroll in random course
                if role == User.Role.STUDENT and courses:
                    # Enroll in one specific course
                    c = courses[0]
                    Enrollment.objects.create(user=u, course=c, progress_percent=random.randint(10, 90))

            self.stdout.write(f'Processed user: {email}')

        self.stdout.write(self.style.SUCCESS('Successfully populated database'))
