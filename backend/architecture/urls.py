from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.conf.urls.static import static
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from django.http import FileResponse, HttpResponseNotFound
from pathlib import Path
import mimetypes

FRONTEND_DIST = Path(settings.BASE_DIR).parent / "frontend" / "dist"

def spa_index(request):
    dist = FRONTEND_DIST / "index.html"
    if dist.exists():
        return FileResponse(open(dist, "rb"), content_type="text/html; charset=utf-8")
    return HttpResponseNotFound("Frontend build not found. Run 'npm run build' in frontend.")

def spa_assets(request, path):
    asset_path = FRONTEND_DIST / "assets" / path
    if asset_path.exists():
        content_type, _ = mimetypes.guess_type(str(asset_path))
        return FileResponse(open(asset_path, "rb"), content_type=content_type or "application/octet-stream")
    return HttpResponseNotFound("Asset not found.")

def spa_file(request, filename):
    file_path = FRONTEND_DIST / filename
    if file_path.exists():
        content_type, _ = mimetypes.guess_type(str(file_path))
        return FileResponse(open(file_path, "rb"), content_type=content_type or "application/octet-stream")
    return HttpResponseNotFound("File not found.")

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("api/", include("api.urls")),
    path("assets/<path:path>", spa_assets),
    path("vite.svg", spa_file, {"filename": "vite.svg"}),
    path("", spa_index),
    re_path(r"^(?!admin/|api/|assets/|vite\.svg|media/).*$", spa_index),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
