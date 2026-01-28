from django.urls import path, include
from rest_framework import routers
from .views import (
    APIRootView,
    AdminRootView,
    ProjectCategoryViewSet,
    ProjectViewSet,
    ProjectImageViewSet,
    ProjectVideoViewSet,
    ServiceViewSet,
    TeamMemberViewSet,
    BlogPostViewSet,
    ContactMessageCreateView,
    AdminCreateSuperUserView,
    AdminUserViewSet,
    TestimonialViewSet,
    CoreValueViewSet,
    CompanyInfoViewSet,
    AchievementsView,
)

router = routers.DefaultRouter()
router.register(r"projects", ProjectViewSet, basename="project")
router.register(r"categories", ProjectCategoryViewSet, basename="category")
router.register(r"project-images", ProjectImageViewSet, basename="project-image")
router.register(r"project-videos", ProjectVideoViewSet, basename="project-video")
router.register(r"services", ServiceViewSet, basename="service")
router.register(r"team", TeamMemberViewSet, basename="team")
router.register(r"blog", BlogPostViewSet, basename="blog")
router.register(r"testimonials", TestimonialViewSet, basename="testimonial")
router.register(r"admin/users", AdminUserViewSet, basename="admin-user")
router.register(r"about/company", CompanyInfoViewSet, basename="about-company")
router.register(r"about/team", TeamMemberViewSet, basename="about-team")
router.register(r"about/values", CoreValueViewSet, basename="about-values")

urlpatterns = [
    path("", include(router.urls)),
    path("contact/", ContactMessageCreateView.as_view(), name="contact"),
    path("root/", APIRootView.as_view(), name="api-root"),
    path("admin/", AdminRootView.as_view(), name="admin-root"),
    path("admin/create-superuser/", AdminCreateSuperUserView.as_view(), name="admin-create-superuser"),
    path("about/achievements/", AchievementsView.as_view(), name="about-achievements"),
]
