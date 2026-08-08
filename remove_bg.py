from rembg import remove
from PIL import Image
import os

input_path = 'public/profile.jpg'
output_path = 'public/profile_no_bg.png'

try:
    print(f"Opening {input_path}...")
    input_image = Image.open(input_path)
    print("Removing background (this may take a few seconds)...")
    output_image = remove(input_image)
    print(f"Saving to {output_path}...")
    output_image.save(output_path)
    print("Done!")
except Exception as e:
    print(f"Error: {e}")
