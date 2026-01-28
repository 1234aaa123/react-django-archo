from api.models import Service

services_data = [
    {
        "service_name": "Architectural Design",
        "service_description": "Comprehensive design services including conceptual design, 2D & 3D drawings, floor plans, and elevations tailored to your vision."
    },
    {
        "service_name": "Building Construction",
        "service_description": "Expert residential and commercial building development with structural detailing and high-quality construction standards."
    },
    {
        "service_name": "Project Supervision & Management",
        "service_description": "End-to-end project oversight with on-site monitoring, quality assurance, material tracking, and strict budget control."
    },
    {
        "service_name": "Renovation & Remodeling",
        "service_description": "Transforming spaces through facility upgrades, space redesign, and modernization of old structures to meet contemporary needs."
    },
    {
        "service_name": "Interior Design",
        "service_description": "Creative space planning, furniture layout, and lighting schemes that enhance the aesthetic and functionality of your interiors."
    },
    {
        "service_name": "Consultation Services",
        "service_description": "Professional architectural advice, land assessment, and precise building cost estimation to guide your project decisions."
    }
]

# Clear existing services
Service.objects.all().delete()

for data in services_data:
    Service.objects.create(**data)

print("Services seeded successfully.")
