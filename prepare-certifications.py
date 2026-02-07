#!/usr/bin/env python3
"""
Certification Image Preparation Script
This script helps prepare and organize certification images for the portfolio.
"""

import os
import shutil
from pathlib import Path

# Required certification filenames
REQUIRED_CERTS = {
    'azure-ai-102.jpg': 'Azure AI Engineer Associate (AI-102)',
    'azure-fundamentals.jpg': 'Azure Fundamentals (AZ-900)',
    'aws-solutions-architect.jpg': 'AWS Solutions Architect (Cloud Quest)',
    'aws-cloud-practitioner.jpg': 'AWS Cloud Practitioner',
    'google-cybersecurity.jpg': 'Google Cloud Cybersecurity Professional Certificate',
    'terraform-associate.jpg': 'HashiCorp Certified Terraform Associate (003)',
    'isc2-cc.jpg': '(ISC)² Certified in Cybersecurity (CC)'
}

CERT_DIR = Path('images/certifications')
SUPPORTED_FORMATS = {'.jpg', '.jpeg', '.png', '.webp'}

def main():
    print("📜 Certification Image Preparation Tool\n")
    print("=" * 50)
    
    # Create directory if it doesn't exist
    CERT_DIR.mkdir(parents=True, exist_ok=True)
    print(f"✓ Checking directory: {CERT_DIR}\n")
    
    # Check existing files
    existing_files = list(CERT_DIR.glob('*'))
    image_files = [f for f in existing_files if f.suffix.lower() in SUPPORTED_FORMATS]
    
    print("Current certification images:")
    print("-" * 50)
    if image_files:
        for img_file in sorted(image_files):
            status = "✓" if img_file.name in REQUIRED_CERTS else "⚠️"
            print(f"{status} {img_file.name}")
    else:
        print("  No images found yet.")
    
    print("\n" + "=" * 50)
    print("\nRequired certification images:")
    print("-" * 50)
    
    missing = []
    for filename, description in REQUIRED_CERTS.items():
        filepath = CERT_DIR / filename
        if filepath.exists():
            print(f"✓ {filename:35} - {description}")
        else:
            print(f"✗ {filename:35} - {description} [MISSING]")
            missing.append(filename)
    
    print("\n" + "=" * 50)
    
    if missing:
        print(f"\n⚠️  {len(missing)} certification image(s) missing:")
        for filename in missing:
            print(f"   - {filename}")
        print("\nTo add images:")
        print("1. Save your certification images")
        print("2. Rename them to match the filenames above")
        print("3. Place them in the 'images/certifications/' folder")
        print("4. Run this script again to verify")
    else:
        print("\n✅ All certification images are present!")
    
    print("\n" + "=" * 50)
    print("\nTip: You can also use the add-certifications.html helper page")
    print("     to preview and organize your images before adding them.\n")

if __name__ == '__main__':
    main()



