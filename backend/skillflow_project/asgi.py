"""
ASGI config for skillflow_project project.

It exposes the ASGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/6.0/howto/deployment/asgi/
"""

import os

from django.core.asgi import get_asgi_application

import os
from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'skillflow_project.settings')
django_asgi_app = get_asgi_application()

# Import socket app after django setup
from .socket_app import app as socketio_app

# Simple routing: If path starts with /socket.io, use socket app, else use Django
# However, python-socketio ASGIApp creates a wrapper that handles its own paths.
# We can just wrap the django app with the socketio app.

import socketio
from .socket_app import sio

application = socketio.ASGIApp(sio, django_asgi_app)
