from django.contrib.auth import get_user_model
from django.contrib.auth.backends import ModelBackend
from django.db.models import Q

User = get_user_model()

class EmailOrUsernameModelBackend(ModelBackend):
    """
    This backend allows users to login with either their username or email address.
    """
    def authenticate(self, request, username=None, password=None, **kwargs):
        # The 'username' argument might be passed as 'email' if USERNAME_FIELD is email
        login_id = username or kwargs.get('username') or kwargs.get('email')
        
        if login_id is None:
            return None

        try:
            # Check if valid email or username
            user = User.objects.get(Q(username__iexact=login_id) | Q(email__iexact=login_id))
        except User.DoesNotExist:
            return None
        except User.MultipleObjectsReturned:
            # Should not happen with unique constraints, but fail safe
            return None

        if user.check_password(password) and self.user_can_authenticate(user):
            return user
        return None
