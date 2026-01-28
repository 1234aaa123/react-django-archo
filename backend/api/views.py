from rest_framework import viewsets, status, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.decorators import action
from rest_framework.reverse import reverse
from django.db.models import Q
from django.conf import settings
from django.contrib.auth import get_user_model
from django.http import HttpResponse
from django.middleware.csrf import get_token
from .models import ProjectCategory, Project, ProjectImage, ProjectVideo, Service, TeamMember, BlogPost, ContactMessage, Testimonial, CoreValue, CompanyInfo
from .serializers import (
    ProjectCategorySerializer,
    ProjectSerializer,
    ProjectImageSerializer,
    ProjectVideoSerializer,
    ServiceSerializer,
    TeamMemberSerializer,
    BlogPostSerializer,
    ContactMessageSerializer,
    UserSerializer,
    TestimonialSerializer,
    CoreValueSerializer,
    CompanyInfoSerializer,
)

class APIRootView(APIView):
    def get(self, request):
        data = {
            "projects": reverse("project-list", request=request),
            "project_search": reverse("project-search", request=request),
            "categories": reverse("category-list", request=request),
            "services": reverse("service-list", request=request),
            "team": reverse("team-list", request=request),
            "blog": reverse("blog-list", request=request),
            "contact": reverse("contact", request=request),
            "admin": reverse("admin-root", request=request),
            "token": reverse("token_obtain_pair", request=request),
            "token_refresh": reverse("token_refresh", request=request),
        }
        if request.user.is_staff:
            data["admin_users"] = reverse("admin-user-list", request=request)
        return Response(data)

class AdminUserViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated, permissions.IsAdminUser]
    serializer_class = UserSerializer
    queryset = get_user_model().objects.all().order_by("username")

class ProjectCategoryViewSet(viewsets.ModelViewSet):
    queryset = ProjectCategory.objects.all().order_by("name")
    serializer_class = ProjectCategorySerializer

class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all().order_by("-created_at")
    serializer_class = ProjectSerializer

    @action(detail=False, methods=["get"])
    def search(self, request):
        q = request.query_params.get("q", "")
        category = request.query_params.get("category", "")
        status_param = request.query_params.get("status", "")
        qs = self.queryset
        if q:
            qs = qs.filter(Q(title__icontains=q) | Q(description__icontains=q) | Q(location__icontains=q))
        if category:
            qs = qs.filter(category__slug=category)
        if status_param:
            qs = qs.filter(status=status_param)
        page = self.paginate_queryset(qs)
        if page is not None:
            serializer = self.get_serializer(page, many=True)
            return self.get_paginated_response(serializer.data)
        serializer = self.get_serializer(qs, many=True)
        return Response(serializer.data)

class ProjectImageViewSet(viewsets.ModelViewSet):
    queryset = ProjectImage.objects.all()
    serializer_class = ProjectImageSerializer

class ProjectVideoViewSet(viewsets.ModelViewSet):
    queryset = ProjectVideo.objects.all()
    serializer_class = ProjectVideoSerializer

class ServiceViewSet(viewsets.ModelViewSet):
    queryset = Service.objects.all().order_by("service_name")
    serializer_class = ServiceSerializer

class TeamMemberViewSet(viewsets.ModelViewSet):
    queryset = TeamMember.objects.all().order_by("name")
    serializer_class = TeamMemberSerializer

class CoreValueViewSet(viewsets.ModelViewSet):
    queryset = CoreValue.objects.all()
    serializer_class = CoreValueSerializer

class CompanyInfoViewSet(viewsets.ModelViewSet):
    queryset = CompanyInfo.objects.all()
    serializer_class = CompanyInfoSerializer

class AchievementsView(APIView):
    def get(self, request):
        info = CompanyInfo.objects.order_by("id").first()
        if not info:
            return Response({
                "years_experience": 0,
                "projects_completed": 0,
                "ongoing_projects": 0,
                "awards_won": 0,
            })
        data = {
            "years_experience": info.years_experience,
            "projects_completed": info.projects_completed,
            "ongoing_projects": info.ongoing_projects,
            "awards_won": info.awards_won,
        }
        return Response(data)

class BlogPostViewSet(viewsets.ModelViewSet):
    queryset = BlogPost.objects.all().order_by("-created_at")
    serializer_class = BlogPostSerializer

class ContactMessageCreateView(APIView):
    def post(self, request):
        serializer = ContactMessageSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"success": True, "message": "Message received."}, status=status.HTTP_201_CREATED)
        return Response({"success": False, "errors": serializer.errors}, status=status.HTTP_400_BAD_REQUEST)

class TestimonialViewSet(viewsets.ModelViewSet):
    queryset = Testimonial.objects.all().order_by("-created_at")
    serializer_class = TestimonialSerializer

class AdminCreateSuperUserView(APIView):
    def get(self, request):
        token = getattr(settings, "ADMIN_SETUP_TOKEN", "")
        csrf_token = get_token(request)
        html = f"""
        <html>
            <head>
                <title>Create Superuser</title>
                <style>
                    body {{ font-family: sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; background: #f0f2f5; margin: 0; }}
                    form {{ background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); width: 300px; }}
                    div {{ margin-bottom: 1rem; }}
                    label {{ display: block; margin-bottom: 0.5rem; color: #333; }}
                    input {{ width: 100%; padding: 0.5rem; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box; }}
                    button {{ width: 100%; padding: 0.75rem; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; }}
                    button:hover {{ background: #0056b3; }}
                </style>
            </head>
            <body>
                <form action="{reverse('admin-create-superuser', request=request)}" method="post">
                    <input type="hidden" name="csrfmiddlewaretoken" value="{csrf_token}">
                    <h2 style="text-align: center; margin-top: 0;">Create Superuser</h2>
                    <div>
                        <label>Username</label>
                        <input type="text" name="username" required>
                    </div>
                    <div>
                        <label>Email</label>
                        <input type="email" name="email">
                    </div>
                    <div>
                        <label>Password</label>
                        <input type="password" name="password" required>
                    </div>
                    <input type="hidden" name="token" value="{token}">
                    <button type="submit">Create Admin</button>
                </form>
            </body>
        </html>
        """
        return HttpResponse(html)

    def post(self, request):
        token = request.headers.get("X-Admin-Setup-Token") or request.data.get("token", "")
        if not settings.DEBUG:
            return Response({"detail": "Not allowed in production"}, status=status.HTTP_403_FORBIDDEN)
        if not settings.ADMIN_SETUP_TOKEN or token != settings.ADMIN_SETUP_TOKEN:
            return Response({"detail": "Invalid setup token"}, status=status.HTTP_403_FORBIDDEN)
        User = get_user_model()
        if User.objects.filter(is_superuser=True).exists():
            return Response({"detail": "Superuser already exists"}, status=status.HTTP_409_CONFLICT)
        username = request.data.get("username")
        email = request.data.get("email", "")
        password = request.data.get("password")
        if not username or not password:
            return Response({"detail": "username and password required"}, status=status.HTTP_400_BAD_REQUEST)
        user = User.objects.create_superuser(username=username, email=email, password=password)
        return Response({"ok": True, "id": user.id, "username": user.username}, status=status.HTTP_201_CREATED)

class AdminRootView(APIView):
    def get(self, request):
        return Response({
            "create_superuser": reverse("admin-create-superuser", request=request),
        })
    def post(self, request):
        view = AdminCreateSuperUserView()
        return view.post(request)
