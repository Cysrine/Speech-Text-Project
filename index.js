import express from "express";
import cors from "cors";
import multer from "multer";
import { BatchClient } from "@speechmatics/batch-client";

const app = express();
app.use(cors());
const upload = multer(); // Handles file uploads in memory
const port = 3000;

// Serve the current directory so index.html is accessible
app.use(express.static('./'));

// CONCEPT 3: The Handshake
const API_KEY = 'API Key';

const client = new BatchClient({
    apiKey: API_KEY,
    appId: "Test1",
}); //

app.post('/transcribe', upload.single('audio'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
    }

    console.log(`Received file: ${req.file.originalname}`);

    try {
        // Create a File object from the buffer for the Speechmatics client
        const blob = new Blob([req.file.buffer]);
        const file = new File([blob], req.file.originalname);

        const response = await client.transcribe(
            file,
            {
                transcription_config: {
                    language: "en",
                    operating_point: "enhanced",
                },
            },
            "text",
        );

        console.log("Transcription Finished.");
        res.json({ text: response });
    } catch (error) {
        console.error("Transcription error:", error);
        res.status(500).json({ error: error.message });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});