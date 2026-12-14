import os
from django.conf import settings
from django.contrib import admin
from django.urls import path, include, re_path
from django.http import FileResponse, HttpResponseNotFound

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('usuarios.urls')),
]

# Sirve index.html para las rutas del frontend SPA
def index_view(request):
    index_path = settings.FRONTEND_DIST / 'index.html'
    if index_path.exists():
        return FileResponse(open(index_path, 'rb'), content_type='text/html')
    return HttpResponseNotFound(
        'No se encontró frontendd/dist/index.html.'
    )

urlpatterns += [
    re_path(r'^(?!api/|ws/|admin/|static/|sw\.js$).*', index_view, name='frontend'),
]
