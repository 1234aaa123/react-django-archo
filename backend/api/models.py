from django.db import models
from django.core.exceptions import ValidationError
from django.core.validators import FileExtensionValidator
from django.utils.text import slugify

def validate_size_2mb(file):
    limit = 2 * 1024 * 1024
    if file.size > limit:
        raise ValidationError("File too large. Max size is 2 MB.")

class ProjectCategory(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=120, unique=True, blank=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name

class Project(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    year = models.IntegerField()
    location = models.CharField(max_length=200)
    category = models.ForeignKey(ProjectCategory, on_delete=models.SET_NULL, null=True, related_name="projects")
    
    STATUS_CHOICES = [
        ("completed", "Completed"),
        ("upcoming", "Upcoming"),
    ]
    STAGE_CHOICES = [
        ("Design", "Design"),
        ("Approval", "Approval"),
        ("Construction", "Construction"),
    ]

    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="completed")
    year_completed = models.IntegerField(null=True, blank=True)
    expected_completion_year = models.IntegerField(null=True, blank=True)
    stage = models.CharField(max_length=20, choices=STAGE_CHOICES, null=True, blank=True)
    area = models.CharField(max_length=50, blank=True, help_text="e.g. 500 sqm")
    project_team = models.TextField(blank=True, help_text="Names/Roles of team members")
    
    design_concept = models.TextField(blank=True, verbose_name="Full Narrative / Design Concept")
    challenges_solutions = models.TextField(blank=True, verbose_name="Challenges & Solutions")
    features = models.TextField(blank=True, verbose_name="Key Features / Specifications")
    impact = models.TextField(blank=True, verbose_name="Expected Impact")
    
    cover_image = models.ImageField(upload_to="projects/covers/", blank=True, null=True)
    floor_plan = models.ImageField(upload_to="projects/plans/", blank=True, null=True)
    elevations = models.ImageField(upload_to="projects/elevations/", blank=True, null=True)
    materials = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class ProjectImage(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="images")
    image = models.ImageField(upload_to="projects/gallery/", validators=[validate_size_2mb])
    caption = models.CharField(max_length=200, blank=True)

    def __str__(self):
        return f"{self.project.title} image"

class ProjectVideo(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="videos")
    video = models.FileField(
        upload_to="projects/videos/",
        validators=[validate_size_2mb, FileExtensionValidator(allowed_extensions=["mp4", "webm", "mov"])]
    )
    caption = models.CharField(max_length=200, blank=True)

    def __str__(self):
        return f"{self.project.title} video"

class Service(models.Model):
    service_name = models.CharField(max_length=200)
    service_description = models.TextField()
    service_image = models.ImageField(upload_to="services/icons/", blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.service_name

class TeamMember(models.Model):
    name = models.CharField(max_length=150)
    position = models.CharField(max_length=150)
    short_bio = models.TextField(blank=True)
    photo = models.ImageField(upload_to="team/photos/", blank=True, null=True)

    def __str__(self):
        return self.name

class CoreValue(models.Model):
    value_name = models.CharField(max_length=100)
    description = models.TextField()
    icon_name = models.CharField(max_length=50, blank=True, help_text="e.g. 'fa-lightbulb'")

    def __str__(self):
        return self.value_name

class CompanyInfo(models.Model):
    overview = models.TextField(verbose_name="Company Overview (Who We Are)")
    history = models.TextField(blank=True, verbose_name="Company History")
    specialization = models.TextField(blank=True, verbose_name="Areas of Specialization")
    mission_statement = models.TextField()
    vision_statement = models.TextField()
    
    years_experience = models.IntegerField(default=0)
    projects_completed = models.IntegerField(default=0)
    ongoing_projects = models.IntegerField(default=0)
    awards_won = models.IntegerField(default=0)

    class Meta:
        verbose_name_plural = "Company Info"

    def __str__(self):
        return "Company Information"

class BlogPost(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    content = models.TextField()
    cover_image = models.ImageField(upload_to="blog/covers/", blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title

class ContactMessage(models.Model):
    full_name = models.CharField(max_length=255, default="")
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    subject = models.CharField(max_length=255)
    message = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.full_name} - {self.subject}"

class Testimonial(models.Model):
    name = models.CharField(max_length=150)
    message = models.TextField()
    rating = models.IntegerField(default=5)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.rating} stars)"
