# Speech-To-Text Audio Transcriber 🎙️

A web-based application designed to easily ingest audio files and transcribe them into readable text using the powerful [Speechmatics API](https://www.speechmatics.com/).

## 🌟 Features
* **Audio Upload:** Simple interface to upload your local audio files (e.g., `.m4a`, `.mp3`, `.wav`).
* **High-Accuracy Transcription:** Leverages the Speechmatics API for reliable and highly accurate speech-to-text conversion.
* **Web-Based Interface:** Clean and straightforward UI built with standard web technologies.

## 💻 Tech Stack
* **Frontend:** HTML5, CSS3, Vanilla JavaScript
* **Backend/API Integration:** Node.js (with `package.json` for dependency management)
* **Transcription Service:** Speechmatics API

## 📂 Project Structure
```text
├── index.html        # Main web interface
├── style.css         # Styling for the application
├── index.js          # Main application logic and API handling
├── test.html         # Secondary UI/test page
├── Recording.m4a     # Sample audio file for testing
├── testFile.m4a      # Secondary sample audio file
├── package.json      # Node.js dependencies
└── package-lock.json # Dependency lockfile
