
import os
import django
import json

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'skillflow_project.settings')
django.setup()

from django.contrib.auth import get_user_model
from users.models import Profile

User = get_user_model()

def seed_users():
    users_data = [
        {
            "username": "demo 1",
            "email": "demo1@example.com",
            "name": "Priya Kumar",
            "role": "Full Stack Developer",
            "level": 12,
            "xp": 8450,
            "next_level_xp": 10000,
            "streak": 42,
            "courses_completed": 8,
            "current_path": "Full Stack Master",
            "progress": 85,
            "achievements": [
                {"name": "Code Ninja", "icon": "Zap", "color": "text-yellow-500"},
                {"name": "Bug Hunter", "icon": "Bug", "color": "text-red-500"},
                {"name": "Mentor", "icon": "Users", "color": "text-purple-500"}
            ]
        },
        {
            "username": "demo 2",
            "email": "demo2@example.com",
            "name": "Arjun Singh",
            "role": "Backend Architect",
            "level": 5,
            "xp": 2100,
            "next_level_xp": 3000,
            "streak": 5,
            "courses_completed": 2,
            "current_path": "Backend Engineering",
            "progress": 40,
            "achievements": [
                {"name": "Fast Learner", "icon": "Rocket", "color": "text-blue-500"},
                {"name": "Database Pro", "icon": "Database", "color": "text-green-500"}
            ]
        },
        {
            "username": "demo 3",
            "email": "demo3@example.com",
            "name": "Sneha Gupta",
            "role": "Frontend Designer",
            "level": 2,
            "xp": 450,
            "next_level_xp": 1000,
            "streak": 2,
            "courses_completed": 0,
            "current_path": "UI/UX & React",
            "progress": 15,
            "achievements": [
                {"name": "First Steps", "icon": "Star", "color": "text-yellow-500"}
            ]
        },
        {
            "username": "Harsh",
            "email": "harsh@example.com", 
            "name": "Harsh", # Assuming name is Harsh
            "role": "Full Stack Developer", # Giving a default role
            "level": 3,
            "xp": 1200,
            "next_level_xp": 2000,
            "streak": 7,
            "courses_completed": 1,
            "current_path": "Full Stack Development",
            "progress": 25,
            "achievements": [
                {"name": "Code Ninja", "icon": "Zap", "color": "text-yellow-500"}
            ]
        }
    ]

    default_password = "12345678"

    for data in users_data:
        try:
            # 1. Try to get by username
            user = User.objects.filter(username=data["username"]).first()
            
            # 2. If not found by username, try by email
            if not user:
                user = User.objects.filter(email=data["email"]).first()
                if user:
                    print(f"Found user by email {data['email']}, updating username to {data['username']}")
                    user.username = data["username"]
                    user.save()
            
            # 3. If still not found, create new
            if not user:
                user = User.objects.create_user(
                    username=data["username"], 
                    email=data["email"], 
                    password=default_password
                )
                print(f"Created user: {data['username']}")
            else:
                user.set_password(default_password)

            # Update details for boith new and existing users
            user.first_name = data["name"].split(" ")[0]
            user.last_name = " ".join(data["name"].split(" ")[1:]) if " " in data["name"] else ""
            user.save()
            print(f"Updated user details: {data['username']}")

            # Create or Update Profile
            profile, _ = Profile.objects.get_or_create(user=user)
            profile.role = data["role"]
            profile.level = data["level"]
            profile.xp = data["xp"]
            profile.next_level_xp = data["next_level_xp"]
            profile.streak = data["streak"]
            profile.courses_completed = data["courses_completed"]
            profile.current_path = data["current_path"]
            profile.progress = data["progress"]
            profile.achievements = data["achievements"]
            profile.save()
            print(f"Updated profile for: {data['username']}")

        except Exception as e:
            print(f"Error seeding {data['username']}: {e}")

if __name__ == '__main__':
    seed_users()
