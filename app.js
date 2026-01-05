import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import mongoose from "mongoose";
import imageModel from "./models/storage.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/ai-images")
  .then(() => console.log("📦 MongoDB Connected"))
  .catch(err => console.log("❗ DB Error:", err));

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send("AI Image Generator is running!");
});

app.post("/generate", async (req, res) => {
  try {
    const prompt = req.body.prompt;
    if (!prompt) return res.status(400).json({ error: "Prompt is required" });

    console.log("🧠 Generating image for:", prompt);

    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`;

    // SAVE to DB properly
    const saved = await imageModel.create({
      title: prompt,
      image: {
        url: imageUrl
      }
    });

    console.log("💾 Saved Image:", saved._id);

    return res.json({ 
      image: imageUrl,
      id: saved._id 
    });
    
  } catch (error) {
    console.error("🔥 Server error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.get("/allimages", async (req, res) => {
  try {
    const all = await imageModel.find({});
    res.render('listimages.ejs',{images:all});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
