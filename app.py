import os
from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv
from google import genai
from PIL import Image

# Load environment variables
load_dotenv()

# Initialize Flask
app = Flask(__name__)

# Gemini configuration
API_KEY = os.getenv("GEMINI_API_KEY")
MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")

client = genai.Client(api_key=API_KEY) if API_KEY else None


# Home page
@app.route("/")
def home():
    return render_template("index.html")


# Crop diagnosis
@app.route("/analyze", methods=["POST"])
def analyze():

    crop_name = request.form.get("cropName", "").strip()
    symptoms = request.form.get("symptoms", "").strip()
    language = request.form.get("language", "English")
    image = request.files.get("image")

    # Validate crop name
    if not crop_name:
        return jsonify({
            "error": "Please enter crop name."
        }), 400

    # Validate symptoms or image
    if not symptoms and (not image or not image.filename):
        return jsonify({
            "error": "Please describe the problem or upload a crop image."
        }), 400

    # Check Gemini API key
    if not client:
        return jsonify({
            "error": "Gemini API key is missing. Check your .env file."
        }), 500

    try:
        prompt = f"""
You are CropCare AI, an agricultural assistant.

Crop name: {crop_name}
Symptoms: {symptoms}

Analyse the possible crop disease or health problem.

Respond in {language}.

Provide the following:

1. Possible disease or crop problem.
2. Likely causes.
3. Symptoms and their explanation.
4. Safe treatment suggestions.
5. Prevention methods.
6. When to consult an agricultural expert.

Give simple, farmer-friendly explanations.
Avoid claiming certainty without sufficient evidence.
Mention when an image or description is insufficient
for a reliable diagnosis.
"""

        contents = [prompt]

        # Process uploaded image
        if image and image.filename:
            img = Image.open(image.stream)
            img.verify()

            image.stream.seek(0)
            img = Image.open(image.stream).convert("RGB")

            contents.append(img)

        # Generate Gemini AI response
        response = client.models.generate_content(
            model=MODEL,
            contents=contents
        )

        result = response.text

        if not result:
            return jsonify({
                "error": "AI could not generate a response. Please try again."
            }), 502

        return jsonify({
            "result": result
        })

    except Exception as e:
        app.logger.exception("Crop analysis failed")

        return jsonify({
            "error": "Crop analysis failed. Please try again."
        }), 500


# Run Flask application
if __name__ == "__main__":
    app.run(debug=True)