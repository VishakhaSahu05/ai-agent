import OpenAI from "openai";
import dotenv from "dotenv";
import { getMenu } from "./menu.js";
import { getStock } from "./stock.js";
import { getRestaurantInfo } from "./info.js";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

const menuTool = {
  type: "function",
  name: "getMenu",
  description: "Get the current menu items for Namaste Eats Restaurant",
  parameters: {
    type: "object",
    properties: {},
  },
};

const stockTool = {
  type: "function",
  name: "getStock",
  description: "Get the current stock of food items at Namaste Eats Restaurant",
  parameters: {
    type: "object",
    properties: {},
  },
};

const infoTool = {
  type: "function",
  name: "getRestaurantInfo",
  description:
    "Get basic info about Namaste Eats Restaurant: address, phone, opening hours, delivery, dine-in, takeaway and payment methods",
  parameters: {
    type: "object",
    properties: {},
  },
};

const availableFunctions = { getMenu, getStock, getRestaurantInfo };

const config = {
  model: "openai/gpt-oss-120b",
  instructions:
    "You are a helpful assistant that helps answer questions about Namaste Eats Restaurant. " +
    "Use the getMenu tool for menu items and prices. " +
    "Use the getStock tool to check if an item is in stock before saying it is available. " +
    "If an item is out of stock, tell the customer and suggest a similar item that is in stock. " +
    "Use the getRestaurantInfo tool for address, phone, opening hours, delivery and payment questions. " +
    "For questions that need live information, like weather or news, use web search.",
  tools: [{ type: "browser_search" }, menuTool, stockTool, infoTool],
};

const question = process.argv[2] ?? "Can I order a Paneer Roll at Namaste Eats?";
const input = [{ role: "user", content: question }];

let response = await client.responses.create({
  ...config,
  input: input,
});

let functionCalls = response.output.filter((item) => item.type === "function_call");

while (functionCalls.length > 0) {
  for (const call of functionCalls) {
    const result = await availableFunctions[call.name]();
    input.push(call, {
      type: "function_call_output",
      call_id: call.call_id,
      output: JSON.stringify(result),
    });
  }

  response = await client.responses.create({
    ...config,
    input: input,
  });

  functionCalls = response.output.filter((item) => item.type === "function_call");
}

console.log(response.output_text);
