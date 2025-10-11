import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { InferenceClient } from "@huggingface/inference";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new InferenceClient(process.env.HF_ACCESS_TOKEN);

// console.log("HF API Key loaded:", !!process.env.HF_ACCESS_TOKEN);
// console.log("Type of key:", typeof process.env.HF_ACCESS_TOKEN);

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients.
Format your response in markdown to make it easier to render to a web page.
`;

app.post("/api/recipe", async (req, res) => {
  const { ingredients } = req.body;

  if (!ingredients || !Array.isArray(ingredients)) {
    return res.status(400).json({ error: "Invalid ingredients array." });
  }

  try {
    const response = await client.chatCompletion({
      model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `I have ${ingredients.join(
            ", "
          )}. Please give me a recipe you'd recommend I make!`,
        },
      ],
      max_tokens: 700, 
    });

    const recipe =
      response?.choices?.[0]?.message?.content ?? "No recipe found.";
    res.json({ recipe });
  } catch (error) {
    console.error("Error fetching recipe:", error.message);
    res.status(500).json({ error: "Failed to fetch recipe" });
  }
});

app.get("/", (req, res) => {
  res.send("✅ Backend is running!");
});

const PORT = 4000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
