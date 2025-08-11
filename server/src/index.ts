import express from "express";
import multer from "multer";
import fs from "fs";
import axios from "axios";
import dotenv from 'dotenv';

const upload = multer({ dest: "/tmp" });
const app = express();
app.use(express.json());
dotenv.config();

const OPENAI_KEY = process.env.OPENAI_API_KEY!;
const DEEPGRAM_KEY = process.env.DEEPGRAM_API_KEY!;

app.post("/api/asr", upload.single("audio"), async (req, res) => {
  const file = (req.file as any).path;
  // Пример: отправляем файл Deepgram (или Whisper, или другой ASR)
  // Здесь — примитивный пример с Deepgram REST upload (pseudo)
  try {
    const audioData = fs.createReadStream(file);
    const dgResp = await axios.post("https://api.deepgram.com/v1/listen?model=general", audioData, {
      headers: {
        "Content-Type": "audio/webm",
        Authorization: `Token ${DEEPGRAM_KEY}`,
      },
    });
    // deepgram response shape => dgResp.data.results.channels[0].alternatives[0].transcript
    const transcript = dgResp.data?.results?.channels?.[0]?.alternatives?.[0]?.transcript || "";
    res.json({ transcript });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "asr_failed" });
  } finally {
    fs.unlinkSync(file);
  }
});

app.post("/api/evaluate", async (req, res) => {
  const { transcript } = req.body;
  // Prompt для OpenAI — даём контекст: ребенок, уровень, что ожидается и попросить оценить/дать подсказку
  const prompt = `
You are a friendly kid's English tutor. The student answered: "${transcript}".
Give: 1) A short score (0-10), 2) Two simple tips to improve pronunciation or vocabulary, 3) A corrected version of what they should have said (one sentence).
Keep it short and kid-friendly.
`;
  try {
    const openaiResp = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini", // пример — используй актуальную модель
        messages: [{ role: "system", content: "You are a kind, concise tutor." }, { role: "user", content: prompt }],
        max_tokens: 200,
      },
      {
        headers: { Authorization: `Bearer ${OPENAI_KEY}` },
      }
    );
    const evaluation = openaiResp.data.choices?.[0]?.message?.content || "";
    res.json({ evaluation });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "evaluate_failed" });
  }
});

app.listen(4000, () => console.log("Server on 4000"));
