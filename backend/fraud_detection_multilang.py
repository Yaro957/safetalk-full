import tensorflow as tf
import numpy as np
import json
import pickle
import speech_recognition as sr
from tensorflow.keras.preprocessing.sequence import pad_sequences
from pydub import AudioSegment
import os

MODEL_PATH = "fraud_detector_multilang.keras"
TOKENIZER_PATH = "tokenizer.pkl"
LABEL_MAPPING_PATH = "label_mapping.json"
MAX_LEN = 60
ALERT_THRESHOLD = 0.65

print("🔄 Loading multi-language model...")
model = tf.keras.models.load_model(MODEL_PATH)
print("✅ Model loaded successfully!")

with open(TOKENIZER_PATH, "rb") as f:
    tokenizer = pickle.load(f)
print("🧠 Tokenizer loaded.")

with open(LABEL_MAPPING_PATH, "r") as f:
    data = json.load(f)
label_classes = data["classes"]

recognizer = sr.Recognizer()

def preprocess_text(text):
    """Preprocess text for prediction (works with all 3 languages!)"""
    seq = tokenizer.texts_to_sequences([text])
    padded = pad_sequences(seq, maxlen=MAX_LEN, padding='post', truncating='post')
    return padded

def predict_text(text):
    """Predict fraud directly from any language"""
    processed = preprocess_text(text)
    preds = model.predict(processed, verbose=0)
    class_idx = np.argmax(preds, axis=1)[0]
    confidence = float(np.max(preds))
    label = label_classes[class_idx]
    return label, confidence

# Multi-language fraud keywords
fraud_keywords = {
    'english': [
        "lucky winner", "won", "prize", "reward", "gift", "claim",
        "congratulations", "selected", "lottery", "cashback", "jackpot",
        "voucher", "free", "offer", "verification code", "otp", "bank",
        "sbi", "credit", "debit", "account blocked", "urgent", "verify",
        "suspended", "confirm", "winner", "scratch card"
    ],
    'hindi': [
        "भाग्यशाली", "विजेता", "जीता", "पुरस्कार", "इनाम", "उपहार",
        "दावा", "बधाई", "चयनित", "लॉटरी", "कैशबैक", "मुफ्त",
        "ऑफर", "ओटीपी", "बैंक", "खाता", "ब्लॉक", "जरूरी",
        "सत्यापन", "निलंबित", "पुष्टि", "क्रेडिट", "डेबिट"
    ],
    'marathi': [
        "भाग्यवान", "विजेता", "जिंकले", "बक्षीस", "पुरस्कार", "भेट",
        "दावा", "अभिनंदन", "निवडले", "लॉटरी", "कॅशबॅक", "मोफत",
        "ऑफर", "ओटीपी", "बँक", "खाते", "ब्लॉक", "तातडीचे",
        "पडताळणी", "निलंबित", "पुष्टी", "क्रेडिट", "डेबिट"
    ]
}

def detect_language(text):
    """Detect language based on script and keywords"""
    # Check for Devanagari script (Hindi/Marathi)
    has_devanagari = any('\u0900' <= c <= '\u097F' for c in text)
    
    if not has_devanagari:
        return 'english'
    
    # Distinguish between Hindi and Marathi
    marathi_specific = ['आहे', 'होते', 'जाते', 'येते', 'तुम्ही']
    hindi_specific = ['है', 'हैं', 'था', 'थी', 'आप']
    
    text_lower = text.lower()
    
    marathi_count = sum(1 for word in marathi_specific if word in text)
    hindi_count = sum(1 for word in hindi_specific if word in text)
    
    if marathi_count > hindi_count:
        return 'marathi'
    elif hindi_count > 0:
        return 'hindi'
    
    return 'hindi'  # Default to Hindi for Devanagari

def check_fraud_keywords(text, language):
    """Check if text contains fraud keywords"""
    text_lower = text.lower()
    keywords = fraud_keywords.get(language, [])
    
    found_keywords = [kw for kw in keywords if kw in text_lower]
    return len(found_keywords) > 0, found_keywords

def recognize_speech_multilang(audio_file):
    """Recognize speech in English, Hindi, or Marathi"""
    languages = {
        'en-IN': 'English',
        'hi-IN': 'Hindi', 
        'mr-IN': 'Marathi'
    }
    
    with sr.AudioFile(audio_file) as source:
        audio = recognizer.record(source)
    
    # Try each language
    for lang_code, lang_name in languages.items():
        try:
            print(f"🔊 Trying {lang_name}...")
            text = recognizer.recognize_google(audio, language=lang_code)
            if text.strip():  # If we got non-empty text
                return text, lang_code.split('-')[0]
        except sr.UnknownValueError:
            continue
        except sr.RequestError as e:
            print(f"❌ Recognition error: {e}")
            continue
    
    raise sr.UnknownValueError("Could not recognize speech in any supported language")

# --- Main Processing ---
AUDIO_FILE = "Elevanlabs_Fake.wav"  # Change to your audio file

print(f"\n🎧 Processing audio: {AUDIO_FILE}")

if not os.path.exists(AUDIO_FILE):
    print("❌ Error: Audio file not found.")
    exit()

# Convert MP3 to WAV if needed
if AUDIO_FILE.lower().endswith(".mp3"):
    print("🔁 Converting MP3 to WAV...")
    sound = AudioSegment.from_mp3(AUDIO_FILE)
    wav_file = AUDIO_FILE.replace(".mp3", ".wav")
    sound.export(wav_file, format="wav")
    AUDIO_FILE = wav_file
    print(f"✅ Converted to {AUDIO_FILE}")

try:
    # Step 1: Recognize speech in multiple languages
    text, detected_lang = recognize_speech_multilang(AUDIO_FILE)
    
    # Step 2: Detect specific language
    lang_names = {'en': 'English', 'hi': 'Hindi', 'mr': 'Marathi'}
    detected_language = detect_language(text)
    
    print(f"\n🌐 Detected Language: {detected_language.title()}")
    print(f"🗣 Transcribed Text: {text}")
    
    # Step 3: Check for fraud keywords
    has_keywords, found_keywords = check_fraud_keywords(text, detected_language)
    if has_keywords:
        print(f"⚠ Fraud keywords found: {', '.join(found_keywords[:3])}")
    
    # Step 4: Direct prediction (NO translation needed!)
    print("\n🤖 Running fraud detection...")
    label, confidence = predict_text(text)
    
    label_map = {"0": "SAFE", "1": "FRAUD"}
    readable_label = label_map.get(label, "UNKNOWN")
    
    # Step 5: Boost confidence if fraud keywords detected
    if has_keywords and readable_label == "FRAUD":
        confidence = max(confidence, 0.88)
        print("✓ Keyword match confirmed fraud detection!")
    
    print(f"\n🎯 Prediction: {readable_label} (confidence: {confidence:.2f})")
    
    # Step 6: Display result with alerts
    if readable_label == "FRAUD" and confidence >= ALERT_THRESHOLD:
        print(f"\n{'='*50}")
        print(f"🚨 ALERT! FRAUD CALL DETECTED! 🚨")
        print(f"{'='*50}")
        print(f"Language: {detected_language.title()}")
        print(f"Confidence: {confidence:.2%}")
        print(f"Action: BLOCK THIS CALL")
        print(f"{'='*50}\n")
    elif readable_label == "FRAUD":
        print(f"\n⚠ Suspicious call detected (low confidence: {confidence:.2f})")
        print("Recommendation: Review manually\n")
    else:
        if confidence >= ALERT_THRESHOLD:
            print(f"\n✅ SAFE CALL - High confidence ({confidence:.2f})")
        else:
            print(f"\n✅ SAFE CALL - Lower confidence ({confidence:.2f})")
            print("May need manual verification\n")

except sr.UnknownValueError:
    print("\n⚠ Could not understand audio in any supported language.")
    print("Please check audio quality or try a different file.")
except sr.RequestError as e:
    print(f"\n❌ Recognition service error: {e}")
    print("Check your internet connection.")
except Exception as e:
    print(f"\n❌ Unexpected error: {e}")