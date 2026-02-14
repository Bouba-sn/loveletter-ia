const express = require("express");
const cors = require("cors");
const db = require("./db");
const OpenAI = require("openai");

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: "TA_CLE_API_OPENAI",
});

app.post("/generate", async (req, res) => {
  const { sender, recipient, relation, tone, memory } = req.body;

  if (!sender || !recipient) {
    return res.status(400).json({ error: "Champs manquants" });
  }

  const prompt = `
Tu es un écrivain romantique expert.
Écris une lettre d'amour naturelle et humaine.

Expéditeur : ${sender}
Destinataire : ${recipient}
Relation : ${relation}
Ton : ${tone}
Souvenir : ${memory}
`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  const letter = completion.choices[0].message.content;

  db.run(
    `INSERT INTO letters (sender, recipient, relation, tone, content)
     VALUES (?, ?, ?, ?, ?)`,
    [sender, recipient, relation, tone, letter]
  );

  res.json({ letter });
});

app.listen(5000, () => {
  console.log("Serveur lancé sur http://localhost:5000");
});
