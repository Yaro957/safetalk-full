import os
import io
import json
import pickle
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
from tensorflow.keras.preprocessing.sequence import pad_sequences
import speech_recognition as sr
import threading
import time
import uuid
import tempfile

# Optional audio converters for non-WAV uploads (e.g., MP3)
try:
    from pydub import AudioSegment  # requires ffmpeg installed
    HAS_PYDUB = True
except Exception:
    HAS_PYDUB = False

try:
    import librosa
    import soundfile as sf
    HAS_LIBROSA = True
except Exception:
    HAS_LIBROSA = False

# ==============================
# CONFIGURATION
# ==============================
app = Flask(__name__)
CORS(app)

MODEL_PATH = "fraud_detector_multilang.keras"
TOKENIZER_PATH = "tokenizer.pkl"
LABEL_MAPPING_PATH = "label_mapping.json"
MAX_LEN = 60
THRESHOLD = 0.65

# ==============================
# SIMPLE ASYNC TASK STORE
# ==============================
tasks = {}
tasks_lock = threading.Lock()

def new_task():
    task_id = str(uuid.uuid4())
    with tasks_lock:
        tasks[task_id] = {
            "status": "queued",
            "logs": [],
            "result": None,
            "error": None,
            "done": False,
            "started_at": time.time(),
        }
    return task_id

def append_log(task_id, message):
    with tasks_lock:
        if task_id in tasks:
            tasks[task_id]["logs"].append(message)

def set_error(task_id, message):
    with tasks_lock:
        if task_id in tasks:
            tasks[task_id]["error"] = message
            tasks[task_id]["status"] = "error"
            tasks[task_id]["done"] = True

def set_result(task_id, result):
    with tasks_lock:
        if task_id in tasks:
            tasks[task_id]["result"] = result
            tasks[task_id]["status"] = "completed"
            tasks[task_id]["done"] = True

# ==============================
# LOAD MODEL AND ASSETS
# ==============================
print("🔄 Loading model...")
model = tf.keras.models.load_model(MODEL_PATH)
print("✅ Model loaded successfully!")

with open(TOKENIZER_PATH, "rb") as f:
    tokenizer = pickle.load(f)
print("🧠 Tokenizer loaded.")

with open(LABEL_MAPPING_PATH, "r") as f:
    label_mapping = json.load(f)
print("✅ Label mapping loaded.")

# Common fraud-related words for rule-based boosting
fraud_keywords = [
    "winner", "prize", "reward", "otp", "bank", "sbi", "lottery",
    "selected", "cashback", "claim", "congratulations", "credit", "debit"
]

# ==============================
# HELPER FUNCTIONS
# ==============================
def predict_text(text):
    """Predict if given text is fraud or safe."""
    seq = tokenizer.texts_to_sequences([text])
    padded = pad_sequences(seq, maxlen=MAX_LEN, padding="post", truncating="post")

    preds = model.predict(padded)
    label_idx = int(np.argmax(preds, axis=1)[0])
    confidence = float(np.max(preds))

    # Fix: Prevent index out of range
    label_values = list(label_mapping.values())
    if label_idx >= len(label_values):
        raw_label = "UNKNOWN"
    else:
        raw_label = label_values[label_idx]

    readable = "FRAUD" if str(raw_label).lower() in ["fraud", "1"] else "SAFE"
    
    # --- START OF MODIFIED LOGIC FOR FRONTEND COMPATIBILITY ---
    detected_keywords = [] # Initialize list for keywords

    # Simple keyword-based adjustment
    for word in fraud_keywords:
        if word in text.lower():
            # If a fraud keyword is found, boost confidence and mark as FRAUD
            readable = "FRAUD"
            detected_keywords.append(word) # Add detected keyword

    print(f"🧩 Prediction={readable}, Confidence={confidence:.2f}")
    
    # *** RETURN DATA FORMAT MATCHING index.html ***
    return {
        "label": readable.lower(),         # Frontend expects 'label' key and lower-case ('fraud' or 'safe')
        "confidence": confidence, 
        "transcription": text,             # Use 'transcription' for consistency with audio path
        "keywords": detected_keywords      # Frontend expects 'keywords' array
    }
    # --- END OF MODIFIED LOGIC ---


def transcribe_audio(audio_path):
    """Convert speech to text using SpeechRecognition."""
    recognizer = sr.Recognizer()
    with sr.AudioFile(audio_path) as source:
        audio_data = recognizer.record(source)
    try:
        transcription = recognizer.recognize_google(audio_data)
        print("🗣 Transcribed Text:", transcription)
        return transcription
    except sr.UnknownValueError:
        return ""
    except sr.RequestError:
        return ""


# ==============================
# API ROUTES
# ==============================
@app.route("/predict", methods=["POST"])
def predict():
    try:
        # Handle text input (JSON)
        if request.is_json:
            data = request.get_json()
            text = data.get("text", "").strip()
            if not text:
                return jsonify({"error": "No text provided"}), 400
                
            result = predict_text(text)
            # For text input, the 'transcription' key in result will just be the input text
            return jsonify(result)

        # Handle audio file
        elif "audio_file" in request.files:
            audio_file = request.files["audio_file"]

            # Save original upload to tmp dir with original extension
            tmp_dir = os.path.join(tempfile.gettempdir(), "fraud_ai_uploads")
            os.makedirs(tmp_dir, exist_ok=True)
            _, ext = os.path.splitext(audio_file.filename or "upload")
            ext = ext.lower() or ".wav"
            raw_path = os.path.join(tmp_dir, f"upload{ext}")
            audio_file.save(raw_path)

            # Ensure we have a WAV file for SpeechRecognition
            wav_path = raw_path
            try:
                if ext not in [".wav", ".aiff", ".aif", ".flac"]:
                    # Convert to WAV
                    wav_path = os.path.join(tmp_dir, "converted.wav")
                    if HAS_PYDUB:
                        AudioSegment.from_file(raw_path).set_channels(1).set_frame_rate(16000).export(wav_path, format="wav")
                    elif HAS_LIBROSA:
                        y, sr_val = librosa.load(raw_path, sr=16000, mono=True)
                        sf.write(wav_path, y, 16000, subtype="PCM_16")
                    else:
                        return jsonify({"error": "MP3 not supported on server. Install ffmpeg+pydub or librosa+soundfile."}), 400

                transcription = transcribe_audio(wav_path)
            finally:
                # Cleanup temporary files
                try:
                    if os.path.exists(raw_path):
                        os.remove(raw_path)
                    if wav_path != raw_path and os.path.exists(wav_path):
                        os.remove(wav_path)
                except Exception as cleanup_error:
                    print("⚠️ Cleanup warning:", cleanup_error)

            if not transcription:
                return jsonify({"error": "Could not transcribe audio"}), 400

            # The predict_text function handles setting the transcription key
            result = predict_text(transcription)

            return jsonify(result)

        else:
            return jsonify({"error": "Please send text or audio file"}), 400

    except Exception as e:
        print("❌ Error:", e)
        return jsonify({"error": str(e)}), 500

@app.route("/predict_async", methods=["POST"])
def predict_async():
    """Enqueue a prediction task and return task_id immediately."""
    task_id = new_task()
    append_log(task_id, "Received request")
    # Capture payload inside request context
    payload = {
        "mode": None,          # "text" | "audio"
        "text": None,          # str
        "raw_path": None,      # path to uploaded file
        "ext": None            # original extension
    }
    try:
        if request.is_json:
            data = request.get_json()
            payload["mode"] = "text"
            payload["text"] = (data.get("text") or "").strip()
        elif "audio_file" in request.files:
            payload["mode"] = "audio"
            audio_file = request.files["audio_file"]
            tmp_dir = os.path.join(tempfile.gettempdir(), "fraud_ai_uploads")
            os.makedirs(tmp_dir, exist_ok=True)
            _, ext = os.path.splitext(audio_file.filename or "upload")
            ext = ext.lower() or ".wav"
            raw_path = os.path.join(tmp_dir, f"{task_id}{ext}")
            audio_file.save(raw_path)
            payload["raw_path"] = raw_path
            payload["ext"] = ext
        else:
            set_error(task_id, "Please send text or audio file")
    except Exception as e:
        set_error(task_id, f"Failed to read request: {e}")

    def worker(captured):
        try:
            append_log(task_id, "Starting processing")
            # TEXT JSON (data captured)
            if captured.get("mode") == "text":
                text = captured.get("text") or ""
                if not text.strip():
                    set_error(task_id, "No text provided")
                    return
                append_log(task_id, "Running text model inference")
                result = predict_text(text)
                set_result(task_id, result)
                return

            # AUDIO FILE (paths captured)
            if captured.get("mode") == "audio":
                raw_path = captured.get("raw_path")
                ext = captured.get("ext") or ".wav"
                if not raw_path or not os.path.exists(raw_path):
                    set_error(task_id, "Uploaded file missing")
                    return
                append_log(task_id, f"Saved upload: {raw_path}")

                wav_path = raw_path
                try:
                    if ext not in [".wav", ".aiff", ".aif", ".flac"]:
                        append_log(task_id, "Converting to WAV")
                        tmp_dir = os.path.dirname(raw_path)
                        wav_path = os.path.join(tmp_dir, f"{task_id}.wav")
                        if HAS_PYDUB:
                            AudioSegment.from_file(raw_path).set_channels(1).set_frame_rate(16000).export(wav_path, format="wav")
                        elif HAS_LIBROSA:
                            y, sr_val = librosa.load(raw_path, sr=16000, mono=True)
                            sf.write(wav_path, y, 16000, subtype="PCM_16")
                        else:
                            set_error(task_id, "MP3 not supported. Install ffmpeg+pydub or librosa+soundfile.")
                            return

                    append_log(task_id, "Transcribing audio")
                    transcription = transcribe_audio(wav_path)
                finally:
                    try:
                        if os.path.exists(raw_path):
                            os.remove(raw_path)
                        if wav_path != raw_path and os.path.exists(wav_path):
                            os.remove(wav_path)
                    except Exception as cleanup_error:
                        append_log(task_id, f"Cleanup warning: {cleanup_error}")

                if not transcription:
                    set_error(task_id, "Could not transcribe audio")
                    return

                append_log(task_id, "Running text model inference")
                result = predict_text(transcription)
                set_result(task_id, result)
                return

            set_error(task_id, "Please send text or audio file")
        except Exception as e:
            set_error(task_id, str(e))

    threading.Thread(target=worker, args=(payload,), daemon=True).start()
    with tasks_lock:
        tasks[task_id]["status"] = "processing"
    return jsonify({"task_id": task_id, "status": "processing"}), 202

@app.route("/status", methods=["GET"])
def status():
    task_id = request.args.get("task_id", "")
    with tasks_lock:
        data = tasks.get(task_id)
    if not data:
        return jsonify({"error": "Unknown task_id"}), 404
    return jsonify({
        "task_id": task_id,
        "status": data["status"],
        "logs": data["logs"],
        "done": data["done"],
        "result": data["result"],
        "error": data["error"],
    })

# ==============================
# MAIN
# ==============================
if __name__ == "__main__":
    app.run(debug=True)