from django.contrib import admin
from django.utils.html import format_html
from .models import ProjectCategory, Project, ProjectImage, ProjectVideo, Service, TeamMember, BlogPost, ContactMessage, Testimonial, CoreValue, CompanyInfo

admin.site.site_title = "Architecture Admin Panel"
admin.site.site_header = "Company Management Dashboard"
admin.site.index_title = "Content Administration"

@admin.register(ProjectCategory)
class ProjectCategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    search_fields = ("name",)

class ProjectImageInline(admin.TabularInline):
    model = ProjectImage
    extra = 0
class ProjectVideoInline(admin.TabularInline):
    model = ProjectVideo
    extra = 0

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "status", "location", "category", "cover_preview")
    list_filter = ("status", "category", "year")
    search_fields = ("title", "location", "description")
    ordering = ("-created_at",)
    list_per_page = 20
    inlines = [ProjectImageInline, ProjectVideoInline]

    def cover_preview(self, obj):
        if obj.cover_image:
            return format_html('<img src="{}" style="height:60px;border-radius:4px"/>', obj.cover_image.url)
        return "-"
    cover_preview.short_description = "Image"

@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ("service_name", "created_at", "icon_preview")
    search_fields = ("service_name", "service_description")
    ordering = ("-created_at",)
    list_per_page = 20

    def icon_preview(self, obj):
        if obj.service_image:
            return format_html('<img src="{}" style="height:40px;border-radius:4px"/>', obj.service_image.url)
        return "-"
    icon_preview.short_description = "Icon"

@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ("name", "position", "photo_preview")
    search_fields = ("name", "position", "short_bio")
    list_per_page = 20

    def photo_preview(self, obj):
        if obj.photo:
            return format_html('<img src="{}" style="height:60px;border-radius:4px"/>', obj.photo.url)
        return "-"
    photo_preview.short_description = "Photo"

@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ("title", "slug", "created_at")
    search_fields = ("title", "slug")

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("full_name", "email", "phone", "subject", "timestamp")
    search_fields = ("full_name", "email", "subject", "phone", "message")
    ordering = ("-timestamp",)
    readonly_fields = ("full_name", "email", "phone", "subject", "message", "timestamp")
    list_per_page = 20

@admin.register(CoreValue)
class CoreValueAdmin(admin.ModelAdmin):
    list_display = ("value_name", "description", "icon_name")
    search_fields = ("value_name", "description", "icon_name")
    list_editable = ("description", "icon_name")
    list_per_page = 30

@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ("name", "rating", "message_short", "created_at")
    search_fields = ("name", "message")
    list_filter = ("rating",)
    ordering = ("-created_at",)
    list_per_page = 20

    def message_short(self, obj):
        return (obj.message[:60] + "...") if len(obj.message) > 60 else obj.message
    message_short.short_description = "Message"

@admin.register(CompanyInfo)
class CompanyInfoAdmin(admin.ModelAdmin):
    list_display = ("years_experience", "projects_completed", "ongoing_projects", "awards_won")
    fieldsets = (
        ("Overview", {"fields": ("overview", "history", "specialization")}),
        ("Mission & Vision", {"fields": ("mission_statement", "vision_statement")}),
        ("Achievements", {"fields": ("years_experience", "projects_completed", "ongoing_projects", "awards_won")}),
    )
    list_per_page = 10

    def has_add_permission(self, request):
        if CompanyInfo.objects.exists():
            return False
        return super().has_add_permission(request)
