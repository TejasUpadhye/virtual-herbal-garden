import os
from flask import Flask, request, jsonify
from keras.models import load_model
import numpy as np
import cv2
from flask_cors import CORS

# --- Initialization ---
app = Flask(__name__)
# Restrict CORS to allow requests ONLY from your frontend at http://localhost:8000
CORS(app, resources={r"/predict": {"origins": "http://localhost:8000"}})

# --- Load the Model and Class Names ---
MODEL_PATH = 'Model.h5'
print(f"Loading model from: {MODEL_PATH}")
model = load_model(MODEL_PATH)
print("Model loaded successfully.")

# --- CLASS NAMES (As provided) ---
class_names = [
    'Aloevera', 'Alpinia Galanga (Rasna)', 'Amaranthus Viridis (Arive-Dantu)',
    'Amla', 'Amruthaballi', 'Arali', 'Astma_weed', 'Badipala', 'Balloon_Vine',
    'Bamboo', 'Basella Alba (Basale)', 'Beans', 'Betel', 'Bhrami',
    'Brassica Juncea (Indian Mustard)', 'Bringaraja', 'Caricature',
    'Carissa Carandas (Karanda)', 'Castor', 'Catharanthus', 'Chakte',
    'Chilly', 'Citron lime (herelikai)', 'Coffee', 'Common rue(naagdalli)',
    'Coriender', 'Curry', 'Doddpathre', 'Drumstick', 'Ekka',
    'Eucalyptus', 'Ficus Auriculata (Roxburgh fig)', 'Ficus Religiosa (Peepal Tree)',
    'Ganigale', 'Ganike', 'Gasagase', 'Ginger', 'Globe Amarnath',
    'Guava', 'Henna', 'Hibiscus', 'Honge', 'Insulin',
    'Jackfruit', 'Jasmine', 'Kambajala', 'Kasambruga', 'Kohlrabi',
    'Lantana', 'Lemon', 'Lemongrass', 'Malabar_Nut', 'Malabar_Spinach',
    'Mango', 'Marigold', 'Mint', 'Muntingia Calabura (Jamaica Cherry-Gasagase)',
    'Neem', 'Nelavembu', 'Nerale', 'Nerium Oleander (Oleander)', 'Nooni',
    'Onion', 'Padri', 'Palak(Spinach)', 'Papaya', 'Parijatha',
    'Pea', 'Pepper', 'Plectranthus Amboinicus (Mexican Mint)', 'Pomoegranate',
    'Pongamia Pinnata (Indian Beech)', 'Pumpkin', 'Punica Granatum (Pomegranate)',
    'Raddish', 'Rose', 'Sampige', 'Santalum Album (Sandalwood)', 'Sapota',
    'Seethaashoka', 'Seethapala', 'Spinach1', 'Syzygium Cumini (Jamun)',
    'Syzygium Jambos (Rose Apple)', 'Tabernaemontana Divaricata (Crape Jasmine)',
    'Tamarind', 'Taro', 'Tecoma', 'Thumbe', 'Tomato',
    'Trigonella Foenum-graecum (Fenugreek)', 'Tulsi', 'Turmeric', 'ashoka',
    'camphor', 'kamakasturi', 'kepala',
]

def model_predict(img_bytes, model):
    # Convert the image bytes to a numpy array
    nparr = np.frombuffer(img_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

    # Pre-process the image
    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    img_resized = cv2.resize(img_rgb, (224, 224))
    img_normalized = img_resized / 255.0
    img_for_prediction = img_normalized.reshape(1, 224, 224, 3)

    # Make prediction
    prediction_scores = model.predict(img_for_prediction)
    return prediction_scores

# --- API Route ---
# Removed the '/' route that rendered HTML
@app.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
    
    if file:
        # Read the image file in bytes
        img_bytes = file.read()
        
        # Get prediction
        try:
            preds = model_predict(img_bytes, model)
            
            # Get the final answer
            predicted_class_index = np.argmax(preds)
            predicted_plant_name = class_names[predicted_class_index]
            prediction_confidence = np.max(preds) * 100
            
            # Return the result as JSON
            return jsonify({
                'prediction': predicted_plant_name,
                'confidence': f"{prediction_confidence:.2f}%"
            })
        except Exception as e:
            return jsonify({'error': f'Prediction failed: {str(e)}'}), 500

if __name__ == '__main__':
    # Running the API backend on port 5000
    app.run(debug=True, host='0.0.0.0', port=5000)