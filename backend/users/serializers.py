from rest_framework import serializers
from .models import Profile, User

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['username', 'email', 'first_name', 'last_name']

class ProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = Profile
        fields = [
            'user', 'avatar_url', 'bio', 'title', 'role',
            'xp', 'level', 'streak', 'next_level_xp',
            'courses_completed', 'current_path', 'progress',
            'achievements'
        ]

from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    # We want to accept 'email' or 'username' dynamically.
    # By default, it expects the field defined in USERNAME_FIELD.
    # We override the email field to be a CharField to accept non-email identifiers
    
    email = serializers.CharField() # Override default EmailField validation

    def validate(self, attrs):
        # We need to ensure the data passed to authenticate matches what our backend expects.
        # Our backend expects 'username' or 'email'.
        # The serializer expects user to send the field matching USERNAME_FIELD which is 'email'.
        # But 'demo 2' fails EmailField validation.
        
        # HACK: If we change the input data before validation or override the field definition.
        return super().validate(attrs)
    
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        # Add custom claims
        token['name'] = user.username
        return token
