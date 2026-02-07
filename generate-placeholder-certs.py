#!/usr/bin/env python3
"""
Generate placeholder certification images for portfolio
Creates professional-looking placeholder images that match certification styles
"""

from PIL import Image, ImageDraw, ImageFont
import os
from pathlib import Path

# Certification details
CERTIFICATIONS = {
    'azure-ai-102.jpg': {
        'title': 'Azure AI Engineer Associate',
        'code': 'AI-102',
        'provider': 'Microsoft',
        'color': (0, 120, 212),  # Microsoft blue
        'bg_color': (240, 248, 255)
    },
    'azure-fundamentals.jpg': {
        'title': 'Azure Fundamentals',
        'code': 'AZ-900',
        'provider': 'Microsoft',
        'color': (0, 120, 212),
        'bg_color': (240, 248, 255)
    },
    'aws-solutions-architect.jpg': {
        'title': 'AWS Solutions Architect',
        'code': 'Cloud Quest',
        'provider': 'Amazon Web Services',
        'color': (255, 153, 0),  # AWS orange
        'bg_color': (255, 250, 240)
    },
    'aws-cloud-practitioner.jpg': {
        'title': 'AWS Cloud Practitioner',
        'code': '',
        'provider': 'Amazon Web Services',
        'color': (255, 153, 0),
        'bg_color': (255, 250, 240)
    },
    'google-cybersecurity.jpg': {
        'title': 'Cloud Cybersecurity Professional',
        'code': 'Certificate',
        'provider': 'Google',
        'color': (66, 133, 244),  # Google blue
        'bg_color': (240, 248, 255)
    },
    'terraform-associate.jpg': {
        'title': 'Certified Terraform Associate',
        'code': '003',
        'provider': 'HashiCorp',
        'color': (95, 39, 205),  # HashiCorp purple
        'bg_color': (250, 245, 255)
    },
    'isc2-cc.jpg': {
        'title': 'Certified in Cybersecurity',
        'code': 'CC',
        'provider': '(ISC)²',
        'color': (0, 102, 153),  # ISC2 blue
        'bg_color': (240, 248, 255)
    }
}

CERT_DIR = Path('images/certifications')
SIZE = (800, 600)

def create_cert_image(filename, details):
    """Create a placeholder certification image"""
    # Create image with background
    img = Image.new('RGB', SIZE, details['bg_color'])
    draw = ImageDraw.Draw(img)
    
    # Try to use a font, fallback to default if not available
    try:
        title_font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 36)
        provider_font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 24)
        code_font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 20)
    except:
        try:
            title_font = ImageFont.truetype("arial.ttf", 36)
            provider_font = ImageFont.truetype("arial.ttf", 24)
            code_font = ImageFont.truetype("arial.ttf", 20)
        except:
            title_font = ImageFont.load_default()
            provider_font = ImageFont.load_default()
            code_font = ImageFont.load_default()
    
    # Draw decorative border
    border_width = 8
    draw.rectangle(
        [(border_width, border_width), (SIZE[0] - border_width, SIZE[1] - border_width)],
        outline=details['color'],
        width=border_width
    )
    
    # Draw inner border
    inner_border = 20
    draw.rectangle(
        [(inner_border, inner_border), (SIZE[0] - inner_border, SIZE[1] - inner_border)],
        outline=(200, 200, 200),
        width=2
    )
    
    # Draw title
    title_text = details['title']
    title_bbox = draw.textbbox((0, 0), title_text, font=title_font)
    title_width = title_bbox[2] - title_bbox[0]
    title_x = (SIZE[0] - title_width) // 2
    title_y = SIZE[1] // 2 - 80
    
    draw.text(
        (title_x, title_y),
        title_text,
        fill=details['color'],
        font=title_font
    )
    
    # Draw provider
    provider_text = details['provider']
    provider_bbox = draw.textbbox((0, 0), provider_text, font=provider_font)
    provider_width = provider_bbox[2] - provider_bbox[0]
    provider_x = (SIZE[0] - provider_width) // 2
    provider_y = title_y + 60
    
    draw.text(
        (provider_x, provider_y),
        provider_text,
        fill=(100, 100, 100),
        font=provider_font
    )
    
    # Draw code if exists
    if details['code']:
        code_text = f"Code: {details['code']}"
        code_bbox = draw.textbbox((0, 0), code_text, font=code_font)
        code_width = code_bbox[2] - code_bbox[0]
        code_x = (SIZE[0] - code_width) // 2
        code_y = provider_y + 50
        
        draw.text(
            (code_x, code_y),
            code_text,
            fill=(150, 150, 150),
            font=code_font
        )
    
    # Draw placeholder text
    placeholder_text = "Placeholder - Replace with actual certification"
    placeholder_font = ImageFont.load_default()
    placeholder_bbox = draw.textbbox((0, 0), placeholder_text, font=placeholder_font)
    placeholder_width = placeholder_bbox[2] - placeholder_bbox[0]
    placeholder_x = (SIZE[0] - placeholder_width) // 2
    placeholder_y = SIZE[1] - 60
    
    draw.text(
        (placeholder_x, placeholder_y),
        placeholder_text,
        fill=(180, 180, 180),
        font=placeholder_font
    )
    
    # Draw decorative elements
    # Top corners
    corner_size = 30
    draw.rectangle(
        [(inner_border, inner_border), (inner_border + corner_size, inner_border + 4)],
        fill=details['color']
    )
    draw.rectangle(
        [(inner_border, inner_border), (inner_border + 4, inner_border + corner_size)],
        fill=details['color']
    )
    draw.rectangle(
        [(SIZE[0] - inner_border - corner_size, inner_border), (SIZE[0] - inner_border, inner_border + 4)],
        fill=details['color']
    )
    draw.rectangle(
        [(SIZE[0] - inner_border - 4, inner_border), (SIZE[0] - inner_border, inner_border + corner_size)],
        fill=details['color']
    )
    
    # Bottom corners
    draw.rectangle(
        [(inner_border, SIZE[1] - inner_border - 4), (inner_border + corner_size, SIZE[1] - inner_border)],
        fill=details['color']
    )
    draw.rectangle(
        [(inner_border, SIZE[1] - inner_border - corner_size), (inner_border + 4, SIZE[1] - inner_border)],
        fill=details['color']
    )
    draw.rectangle(
        [(SIZE[0] - inner_border - corner_size, SIZE[1] - inner_border - 4), (SIZE[0] - inner_border, SIZE[1] - inner_border)],
        fill=details['color']
    )
    draw.rectangle(
        [(SIZE[0] - inner_border - 4, SIZE[1] - inner_border - corner_size), (SIZE[0] - inner_border, SIZE[1] - inner_border)],
        fill=details['color']
    )
    
    # Save image
    output_path = CERT_DIR / filename
    img.save(output_path, 'JPEG', quality=95)
    print(f"✓ Created: {filename}")

def main():
    print("🎓 Generating Placeholder Certification Images\n")
    print("=" * 60)
    
    # Create directory
    CERT_DIR.mkdir(parents=True, exist_ok=True)
    
    # Check if PIL is available
    try:
        from PIL import Image, ImageDraw, ImageFont
    except ImportError:
        print("❌ Error: PIL (Pillow) is required to generate images.")
        print("   Install it with: pip install Pillow")
        return
    
    # Generate all certification images
    for filename, details in CERTIFICATIONS.items():
        create_cert_image(filename, details)
    
    print("\n" + "=" * 60)
    print("✅ All placeholder certification images created!")
    print("\nNote: These are placeholder images for layout purposes.")
    print("      Replace them with your actual certification images when ready.\n")

if __name__ == '__main__':
    main()



