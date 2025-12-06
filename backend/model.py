# train_and_save_tf_model.py ✅ Balanced & Retuned for better precision

import os
import pandas as pd
import numpy as np
import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.preprocessing.text import Tokenizer
from tensorflow.keras.preprocessing.sequence import pad_sequences
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.utils import resample
import json
import pickle

# -------------------- USER SETTINGS --------------------
CSV_PATH = "training_data.csv"
TEXT_COL = "text"
LABEL_COL = "label"
MODEL_NAME = "fraud_detector"
MAX_TOKENS = 20000
MAX_LEN = 60
EMBED_DIM = 48            # smaller embedding = smoother generalization
EPOCHS = 10               # slightly longer training
BATCH_SIZE = 16
# -------------------------------------------------------

# 1️⃣ Load + Merge
print("📂 Loading dataset...")
df = pd.read_csv(CSV_PATH)

extra_path = "fraud_keyword.csv"
if os.path.exists(extra_path):
    print("➕ Merging extra fraud keyword samples...")
    df_extra = pd.read_csv(extra_path)
    df = pd.concat([df, df_extra], ignore_index=True)
    df.drop_duplicates(subset=[TEXT_COL], inplace=True)
else:
    print("⚠ No extra fraud keyword file found.")

# 🧹 Clean + normalize
df = df.dropna(subset=[TEXT_COL, LABEL_COL])
df[LABEL_COL] = df[LABEL_COL].astype(str).str.strip()
df[LABEL_COL] = df[LABEL_COL].replace({
    "1.0": "1", "fraud": "1", "Fraud": "1",
    "0.0": "0", "safe": "0", "Safe": "0"
})
df = df[df[LABEL_COL].isin(["0", "1"])]

print("🧾 Before balancing:")
print(df[LABEL_COL].value_counts())

# ⚖ Balance classes
df_majority = df[df[LABEL_COL] == "1"]  # fraud
df_minority = df[df[LABEL_COL] == "0"]  # safe

if len(df_minority) > 0:
    df_minority_upsampled = resample(
        df_minority,
        replace=True,
        n_samples=len(df_majority),
        random_state=42
    )
    df_balanced = pd.concat([df_majority, df_minority_upsampled])
else:
    df_balanced = df

df_balanced = df_balanced.sample(frac=1, random_state=42).reset_index(drop=True)
print("✅ After balancing:")
print(df_balanced[LABEL_COL].value_counts())

texts = df_balanced[TEXT_COL].astype(str).tolist()
labels = df_balanced[LABEL_COL].astype(str).tolist()

# 2️⃣ Encode labels
print("🔤 Encoding labels...")
le = LabelEncoder()
y = le.fit_transform(labels)
num_classes = len(le.classes_)
print("Classes:", le.classes_)

# Save label map
with open("label_mapping.json", "w") as f:
    json.dump({"classes": le.classes_.tolist()}, f)

# 3️⃣ Split
X_train, X_val, y_train, y_val = train_test_split(
    texts, y, test_size=0.2, random_state=42, stratify=y
)

# 4️⃣ Tokenize
print("🧠 Tokenizing...")
tokenizer = Tokenizer(num_words=MAX_TOKENS, oov_token="<OOV>")
tokenizer.fit_on_texts(X_train)

X_train_seq = tokenizer.texts_to_sequences(X_train)
X_val_seq = tokenizer.texts_to_sequences(X_val)

X_train_pad = pad_sequences(X_train_seq, maxlen=MAX_LEN, padding='post', truncating='post')
X_val_pad = pad_sequences(X_val_seq, maxlen=MAX_LEN, padding='post', truncating='post')

with open("tokenizer.pkl", "wb") as f:
    pickle.dump(tokenizer, f)
print("✅ Tokenizer saved.")

# 5️⃣ Build improved model
print("🏗 Building balanced model...")
inputs = tf.keras.Input(shape=(MAX_LEN,), dtype=tf.int32, name="text_input")
x = layers.Embedding(input_dim=MAX_TOKENS, output_dim=EMBED_DIM, mask_zero=True)(inputs)
x = layers.GlobalAveragePooling1D()(x)
x = layers.Dense(64, activation='relu')(x)
x = layers.Dropout(0.35)(x)  # increased dropout
outputs = layers.Dense(num_classes, activation='softmax', name="predictions")(x)

model = models.Model(inputs, outputs)
model.compile(loss='sparse_categorical_crossentropy', optimizer='adam', metrics=['accuracy'])
model.summary()

# 6️⃣ Train
print("\n🚀 Training model...")
history = model.fit(
    X_train_pad, y_train,
    validation_data=(X_val_pad, y_val),
    epochs=EPOCHS,
    batch_size=BATCH_SIZE,
    verbose=1
)

# 7️⃣ Save
keras_path = MODEL_NAME + ".keras"
model.save(keras_path)
print(f"✅ Keras model saved as: {keras_path}")

# 8️⃣ Export TFLite
print("⚙ Converting model to TFLite...")
converter = tf.lite.TFLiteConverter.from_keras_model(model)
tflite_model = converter.convert()
with open(MODEL_NAME + ".tflite", "wb") as f:
    f.write(tflite_model)
print(f"✅ TFLite model saved as: {MODEL_NAME}.tflite")

print("🎉 Training complete!")