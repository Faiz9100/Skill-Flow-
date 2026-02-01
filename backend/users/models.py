from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    class Role(models.TextChoices):
        STUDENT = "STUDENT", "Student"
        MENTOR = "MENTOR", "Mentor"
        ADMIN = "ADMIN", "Admin"

    role = models.CharField(max_length=50, choices=Role.choices, default=Role.STUDENT)
    email = models.EmailField(unique=True)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

    def __str__(self):
        return self.email

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    avatar_url = models.URLField(blank=True, null=True)
    bio = models.TextField(blank=True)
    title = models.CharField(max_length=100, blank=True)
    
    # Gamification Stats
    xp = models.IntegerField(default=0)
    level = models.IntegerField(default=1)
    streak = models.IntegerField(default=0)
    next_level_xp = models.IntegerField(default=500)
    courses_completed = models.IntegerField(default=0)
    
    # Career & Progress
    role = models.CharField(max_length=100, default="Aspiring Developer")
    current_path = models.CharField(max_length=100, default="Not Set")
    progress = models.IntegerField(default=0)
    
    # Store achievements as JSON list of objects: { name, icon_name, color }
    achievements = models.JSONField(default=list)

    def __str__(self):
        return f"{self.user.username}'s Profile"
