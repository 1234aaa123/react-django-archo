import os
import sys
import django

# Add the project root to python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "architecture.settings")
django.setup()

from api.models import CompanyInfo, CoreValue, TeamMember

def seed_about():
    # Clear existing
    CompanyInfo.objects.all().delete()
    CoreValue.objects.all().delete()
    TeamMember.objects.all().delete()

    print("Seeding Company Info...")
    CompanyInfo.objects.create(
        overview="Founded in 2005, ArchStudio has established itself as a premier architectural firm dedicated to creating spaces that inspire and endure. With a portfolio spanning residential, commercial, and public projects, we bring a unique blend of creativity and technical expertise to every engagement.",
        history="Started as a small design studio by two passionate architects, ArchStudio has grown into a full-service firm with over 50 professionals. We have successfully delivered over 200 projects across the region.",
        specialization="We specialize in sustainable design, urban planning, and high-end residential projects. Our approach combines modern aesthetics with functional efficiency.",
        mission_statement="To design innovative and sustainable environments that enhance the quality of life for our clients and communities.",
        vision_statement="To be the leading architectural firm recognized for excellence in design, sustainability, and client satisfaction.",
        years_experience=18,
        projects_completed=200,
        ongoing_projects=15,
        awards_won=12
    )

    print("Seeding Core Values...")
    values = [
        {"value_name": "Professionalism", "description": "We adhere to the highest standards of professional conduct and ethics.", "icon_name": "fa-user-tie"},
        {"value_name": "Transparency", "description": "We believe in open communication and honesty in all our dealings.", "icon_name": "fa-search"},
        {"value_name": "Innovation", "description": "We embrace new ideas and technologies to deliver cutting-edge solutions.", "icon_name": "fa-lightbulb"},
        {"value_name": "Excellence", "description": "We strive for perfection in every detail of our work.", "icon_name": "fa-star"},
        {"value_name": "Integrity", "description": "We build trust through consistency and moral courage.", "icon_name": "fa-shield-alt"},
        {"value_name": "Client Satisfaction", "description": "Our clients' needs and visions are at the heart of everything we do.", "icon_name": "fa-smile"},
        {"value_name": "Sustainability", "description": "We are committed to environmentally responsible design practices.", "icon_name": "fa-leaf"},
    ]
    for v in values:
        CoreValue.objects.create(**v)

    print("Seeding Team Members...")
    team = [
        {"name": "John Architect", "position": "Principal Architect", "short_bio": "John has over 20 years of experience in architectural design and urban planning. He leads the firm's creative vision."},
        {"name": "Jane Designer", "position": "Senior Interior Designer", "short_bio": "Jane brings a keen eye for detail and a passion for creating functional, beautiful interiors."},
        {"name": "Mike Builder", "position": "Project Manager", "short_bio": "Mike ensures that every project is delivered on time and within budget, maintaining the highest quality standards."},
        {"name": "Sarah Engineer", "position": "Structural Engineer", "short_bio": "Sarah specializes in structural analysis and ensures the safety and stability of all our designs."}
    ]
    for t in team:
        TeamMember.objects.create(**t)

    print("About page data seeded successfully.")

if __name__ == "__main__":
    seed_about()
