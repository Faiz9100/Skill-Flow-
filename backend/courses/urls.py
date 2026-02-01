from django.urls import path
from .views import CourseList, GenerateLearningPath, CareerPathListView

urlpatterns = [
    path('', CourseList.as_view(), name='course-list'),
    path('generate-path/', GenerateLearningPath.as_view(), name='generate-path'),
    path('career-paths/', CareerPathListView.as_view(), name='career-path-list'),
]
