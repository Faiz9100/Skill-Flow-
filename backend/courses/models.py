from django.db import models
from django.conf import settings

class Course(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    thumbnail = models.URLField(blank=True, null=True)
    difficulty = models.CharField(max_length=20, choices=[
        ('BEGINNER', 'Beginner'),
        ('INTERMEDIATE', 'Intermediate'),
        ('ADVANCED', 'Advanced')
    ], default='BEGINNER')
    duration_minutes = models.IntegerField(default=60)

    def __str__(self):
        return self.title

class Module(models.Model):
    course = models.ForeignKey(Course, related_name='modules', on_delete=models.CASCADE)
    title = models.CharField(max_length=200)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.course.title} - {self.title}"

class Lesson(models.Model):
    module = models.ForeignKey(Module, related_name='lessons', on_delete=models.CASCADE)
    title = models.CharField(max_length=200)
    content_type = models.CharField(max_length=20, choices=[
        ('VIDEO', 'Video'),
        ('TEXT', 'Text'),
        ('QUIZ', 'Quiz')
    ], default='TEXT')
    content_url = models.URLField(blank=True, null=True)
    markdown_content = models.TextField(blank=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.module.title} - {self.title}"

class Enrollment(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='enrollments', on_delete=models.CASCADE)
    course = models.ForeignKey(Course, related_name='enrollments', on_delete=models.CASCADE)
    enrolled_at = models.DateTimeField(auto_now_add=True)
    progress_percent = models.FloatField(default=0.0)
    is_completed = models.BooleanField(default=False)
    last_accessed = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ('user', 'course')
    
    def __str__(self):
        return f"{self.user.username} -> {self.course.title}"

# Dynamic Learning Path Models

class LearningPath(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='learning_paths', on_delete=models.CASCADE)
    career_goal = models.CharField(max_length=200)
    total_days = models.IntegerField(default=30)
    generated_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.career_goal}"

class DailyPlan(models.Model):
    learning_path = models.ForeignKey(LearningPath, related_name='daily_plans', on_delete=models.CASCADE)
    day_number = models.IntegerField()
    topic = models.CharField(max_length=200)
    description = models.TextField()

    class Meta:
        ordering = ['day_number']

    def __str__(self):
        return f"Day {self.day_number}: {self.topic}"

class DailyContent(models.Model):
    daily_plan = models.ForeignKey(DailyPlan, related_name='contents', on_delete=models.CASCADE)
    CONTENT_TYPES = [('VIDEO', 'Video'), ('ARTICLE', 'Article'), ('QUIZ', 'Quiz')]
    content_type = models.CharField(max_length=20, choices=CONTENT_TYPES, default='VIDEO')
    title = models.CharField(max_length=200)
    url = models.URLField()
    order = models.IntegerField(default=0)
    is_completed = models.BooleanField(default=False)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title

class CareerPath(models.Model):
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=200, blank=True, null=True) # Short description
    description = models.TextField() # Detailed description
    duration = models.CharField(max_length=50)
    salary = models.CharField(max_length=50)
    skills = models.JSONField(default=list) # Store list of skills
    students_count = models.IntegerField(default=0)
    difficulty = models.CharField(max_length=50)
    gradient = models.CharField(max_length=100) # e.g. "from-blue-500 to-cyan-500"
    is_quiz = models.BooleanField(default=False)
    icon = models.CharField(max_length=50) # Store icon name as string

    def __str__(self):
        return self.title
