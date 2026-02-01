from rest_framework import serializers
from .models import Course, Module, Lesson, LearningPath, DailyPlan, DailyContent, CareerPath

class LessonSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lesson
        fields = '__all__'

class ModuleSerializer(serializers.ModelSerializer):
    lessons = LessonSerializer(many=True, read_only=True)
    class Meta:
        model = Module
        fields = '__all__'

class CourseSerializer(serializers.ModelSerializer):
    modules = ModuleSerializer(many=True, read_only=True)
    class Meta:
        model = Course
        fields = '__all__'

# Dynamic Path Serializers
class DailyContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = DailyContent
        fields = '__all__'

class DailyPlanSerializer(serializers.ModelSerializer):
    contents = DailyContentSerializer(many=True, read_only=True)
    class Meta:
        model = DailyPlan
        fields = '__all__'

class LearningPathSerializer(serializers.ModelSerializer):
    daily_plans = DailyPlanSerializer(many=True, read_only=True)
    class Meta:
        model = LearningPath
        fields = '__all__'

class CareerPathSerializer(serializers.ModelSerializer):
    class Meta:
        model = CareerPath
        fields = '__all__'
