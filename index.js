import { Client, GatewayIntentBits } from "discord.js";
import OpenAI from "openai";
import express from "express";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.get("/", (req, res) => res.send("Bottle AI Bot is online."));
app.listen(3000, () => console.log("Web server running."));

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const openai = new OpenAI({ apiKey: process.env.OPENAI_KEY });

client.once("ready", () => {
  console.log(`🤖 Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (msg) => {
  if (msg.author.bot) return;
  if (!msg.content.startsWith("!ai")) return;

  const prompt = msg.content.slice(3).trim();
  if (!prompt) return msg.reply("Please say something after !ai");

  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: prompt }],
  });

  msg.reply(response.choices[0].message.content);
});

client.login(process.env.TOKEN);

