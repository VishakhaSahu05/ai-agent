import OpenAI from "openai";
import dotenv from "dotenv";
import { getMenu } from "./menu.js";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

const config = {
  model: "openai/gpt-oss-120b",
  instructions:
    "You are a helpful assistant that helps answer questions about Namaste Eats Restaurant.",
};

const question = process.argv[2] ?? "What is the cost of Paneer Roll at Namaste Eats?";
const menuItems = await getMenu();
const input = question + "\n\nMenu Items:\n" + JSON.stringify(menuItems);

const response = await client.responses.create({
  ...config,
  input: input,
});

console.log(response.output_text);
