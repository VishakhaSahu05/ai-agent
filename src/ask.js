import OpenAI from "openai";
import dotenv from "dotenv";
import { getMenu } from "./menu.js";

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

const availableFunctions = { getMenu };

const config = {
  model: "openai/gpt-oss-120b",
  instructions:
    "You are a helpful assistant that helps answer questions about Namaste Eats Restaurant.",
  tools: [{ type: "browser_search" }, menuTool],
};

const question = process.argv[2] ?? "What is the cost of Paneer Roll at Namaste Eats?";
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
