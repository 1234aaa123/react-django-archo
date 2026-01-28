from api.models import Testimonial

testimonials_data = [
    {
        "name": "Sarah Johnson",
        "message": "ArchStudio transformed our vision into reality. Their attention to detail and innovative design solutions exceeded our expectations.",
        "rating": 5
    },
    {
        "name": "Michael Chen",
        "message": "Professional, reliable, and incredibly talented. The team managed our commercial project seamlessly from concept to completion.",
        "rating": 5
    },
    {
        "name": "Emily Davis",
        "message": "We couldn't be happier with our home renovation. They truly understand how to blend functionality with beautiful aesthetics.",
        "rating": 5
    }
]

# Clear existing testimonials
Testimonial.objects.all().delete()

for data in testimonials_data:
    Testimonial.objects.create(**data)

print("Testimonials seeded successfully.")
