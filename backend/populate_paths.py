
import os
import django
import json

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'skillflow_project.settings')
django.setup()

from courses.models import CareerPath

def populate():
    print("Populating Career Paths...")

    learning_paths = [
        {
            "id": 0,
            "icon": "Code",
            "title": "Full Stack Development",
            "description": "Master frontend and backend technologies",
            "duration": "6-9 months",
            "salary": "₹4-8 LPA",
            "skills": ["React", "Node.js", "MongoDB", "TypeScript", "AWS"],
            "students_count": 12500,
            "difficulty": "Intermediate",
            "gradient": "from-blue-500 to-cyan-500",
            "is_quiz": False
        },
        {
            "id": 1,
            "icon": "Cpu",
            "title": "AI/ML Engineering",
            "description": "Build intelligent systems and models",
            "duration": "8-12 months",
            "salary": "₹6-12 LPA",
            "skills": ["Python", "TensorFlow", "PyTorch", "Data Science", "NLP"],
            "students_count": 8200,
            "difficulty": "Advanced",
            "gradient": "from-purple-500 to-pink-500",
            "is_quiz": False
        },
        {
            "id": 2,
            "icon": "Palette",
            "title": "UI/UX Design",
            "description": "Create beautiful user experiences",
            "duration": "4-6 months",
            "salary": "₹3-7 LPA",
            "skills": ["Figma", "User Research", "Prototyping", "Design Systems", "CSS"],
            "students_count": 6800,
            "difficulty": "Beginner",
            "gradient": "from-pink-500 to-rose-500",
            "is_quiz": False
        },
        {
            "id": 3,
            "icon": "LineChart",
            "title": "Data Analytics",
            "description": "Turn data into actionable insights",
            "duration": "5-8 months",
            "salary": "₹4-9 LPA",
            "skills": ["SQL", "Python", "Tableau", "Excel", "Statistics"],
            "students_count": 9400,
            "difficulty": "Intermediate",
            "gradient": "from-green-500 to-emerald-500",
            "is_quiz": False
        },
        {
            "id": 4,
            "icon": "Compass",
            "title": "Not Sure? Take a Quiz",
            "description": "Discover your perfect career path in 2 mins",
            "duration": "2 mins",
            "salary": "Unlock Potential",
            "skills": ["Self Discovery", "Career Guidance"],
            "students_count": 50000,
            "difficulty": "Easy",
            "gradient": "from-orange-500 to-yellow-500",
            "is_quiz": True
        }
    ]

    for path_data in learning_paths:
        # Check if exists to avoid duplicates (optional, based on title)
        path, created = CareerPath.objects.get_or_create(
            title=path_data["title"],
            defaults={
                "description": path_data["description"],
                "duration": path_data["duration"],
                "salary": path_data["salary"],
                "skills": path_data["skills"],
                "students_count": path_data["students_count"],
                "difficulty": path_data["difficulty"],
                "gradient": path_data["gradient"],
                "is_quiz": path_data["is_quiz"],
                "icon": path_data["icon"]
            }
        )
        if created:
            print(f"Created: {path.title}")
        else:
            print(f"Already exists: {path.title}")

if __name__ == '__main__':
    populate()
