import asyncio
import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from django.contrib.auth import get_user_model
from rest_framework_simplejwt.tokens import AccessToken
from .ws_utils import set_main_loop

User = get_user_model()

# Notification delivery is durable and independent of per-process presence.


class JWTAuthMiddleware:
    """Valida JWT del query string y pone el user en el scope."""

    def __init__(self, inner):
        self.inner = inner

    async def __call__(self, scope, receive, send):
        query_string = scope.get('query_string', b'').decode()
        params = {}
        for part in query_string.split('&'):
            if '=' in part:
                key, value = part.split('=', 1)
                params[key] = value

        token = params.get('token')
        if token:
            try:
                access = AccessToken(token)
                user = await database_sync_to_async(User.objects.get)(id=access['user_id'], is_active=True)
                scope['user'] = user
                scope['url_params'] = params
            except Exception:
                scope['user'] = None
                scope['url_params'] = params
        else:
            scope['user'] = None
            scope['url_params'] = params

        return await self.inner(scope, receive, send)


class NotificationConsumer(AsyncWebsocketConsumer):
    """Maneja notificaciones de comunicados y eventos del calendario."""

    async def connect(self):
        set_main_loop(asyncio.get_running_loop())
        self.user = self.scope.get('user')
        if not self.user or not self.user.is_authenticated or not self.user.is_active:
            await self.close(code=4001)
            return

        self.user_group = f'user_{self.user.id}'
        self.role_groups = []

        await self.channel_layer.group_add(self.user_group, self.channel_name)

        from .models import Perfil
        try:
            perfil = await database_sync_to_async(Perfil.objects.get)(user=self.user)
            roles = await database_sync_to_async(perfil.get_all_roles)()
            for rol in roles:
                group = f'role_{rol}'
                self.role_groups.append(group)
                await self.channel_layer.group_add(group, self.channel_name)
        except Perfil.DoesNotExist:
            pass

        await self.accept()

    async def disconnect(self, close_code):
        if hasattr(self, 'user_group'):
            await self.channel_layer.group_discard(self.user_group, self.channel_name)
        for group in getattr(self, 'role_groups', []):
            await self.channel_layer.group_discard(group, self.channel_name)

    async def comunicado(self, event):
        await self.send(text_data=json.dumps({
            'type': 'new_comunicado',
            'comunicado': event['comunicado'],
            'action': event.get('action', 'created'),
        }))

    async def evento_update(self, event):
        await self.send(text_data=json.dumps({
            'type': 'evento_update',
            'evento': event['evento'],
            'action': event.get('action', 'created'),
        }))

    async def notification(self, event):
        """Recibe una notificación unificada del channel layer y la envía al frontend."""
        await self.send(text_data=json.dumps({
            'type': 'notification',
            'notification': event['notification'],
        }))

    async def alumno_created(self, event):
        await self.send(text_data=json.dumps({
            'type': 'new_alumno',
            'alumno': event['alumno'],
        }))

    async def preceptor_created(self, event):
        await self.send(text_data=json.dumps({
            'type': 'new_preceptor',
            'preceptor': event['preceptor'],
        }))

    async def docente_created(self, event):
        await self.send(text_data=json.dumps({
            'type': 'new_docente',
            'docente': event['docente'],
        }))

    async def asistencia_updated(self, event):
        await self.send(text_data=json.dumps({
            'type': 'asistencia_updated',
            'asistencia': event['asistencia'],
            'action': event.get('action', 'created'),
        }))

    async def familia_created(self, event):
        await self.send(text_data=json.dumps({
            'type': 'new_familia',
            'familia': event['familia'],
        }))

    async def notification_read(self, event):
        """Notifica al frontend que una notificación fue leída para removerla."""
        await self.send(text_data=json.dumps({
            'type': 'notification_read',
            'notification_id': event['notification_id'],
        }))

    async def pending_notifications(self, event):
        await self.send(text_data=json.dumps({'type': 'pending_notifications', 'notifications': event.get('notifications', [])}))

    async def receive(self, text_data=None, bytes_data=None):
        try:
            data = json.loads(text_data or '{}')
        except (TypeError, ValueError):
            return
        if not await database_sync_to_async(User.objects.filter(pk=self.user.pk, is_active=True).exists)():
            await self.close(code=4001)
            return
        if isinstance(data, dict) and data.get('action') == 'ping':
            await self.send(text_data=json.dumps({'type': 'pong'}))
