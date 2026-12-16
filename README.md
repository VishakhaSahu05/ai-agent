# AI Agent – Namaste Eats

**AI Agent = Intelligence (LLM) + Action (Tools)**

A simple AI agent in Node.js that answers questions about **Namaste Eats Restaurant**.
It uses an LLM on [Groq](https://console.groq.com) and two tools:

- **`getMenu`**: a custom function that returns the restaurant menu (function calling)
- **`browser_search`**: Groq's built-in web search for live information

The AI decides by itself which tool to use, or whether it needs one at all.

## Examples

| Question | Tool used | Answer |
|---|---|---|
| What is the cost of Paneer Roll at Namaste Eats? | `getMenu` | The Paneer Roll is priced at ₹120 at Namaste Eats. |
| What is today's weather in Delhi? | `browser_search` | Live weather from the web |
| Hi | none | Hello! How can I help you today? |

## Tech stack

- Node.js (ES modules)
- [`openai`](https://www.npmjs.com/package/openai) npm package, pointed at Groq's OpenAI-compatible API
- [`dotenv`](https://www.npmjs.com/package/dotenv) for the API key
- Model: `openai/gpt-oss-120b` on Groq (works on the free tier)

## Setup

1. Clone the repo and install packages:
   ```bash
   git clone https://github.com/VishakhaSahu05/ai-agent.git
   cd ai-agent
   npm install
   ```
2. Get a free API key from [console.groq.com](https://console.groq.com) → **API Keys**.
3. Create a `.env` file in the project root:
   ```
   GROQ_API_KEY=your-groq-key-here
   ```

## Run

```bash
# default question: "What is the cost of Paneer Roll at Namaste Eats?"
node src/ask.js

# your own question
node src/ask.js "Is Chicken Biryani veg?"
node src/ask.js "What is today's petrol price in Delhi?"
```

## How it works

1. `src/ask.js` sends the question to the LLM with the list of tools.
2. If the LLM asks for `getMenu`, the code runs `getMenu()` from `src/menu.js` and sends the menu back.
3. Web search runs on Groq's side, so no extra code is needed.
4. The LLM writes the final answer using the tool results.

## Project structure

```
ai-agent/
├── src/
│   ├── ask.js      # LLM call, tools and function-calling loop
│   └── menu.js     # getMenu() – hard-coded sample menu
├── .env            # GROQ_API_KEY (not committed)
├── .gitignore
└── package.json
```

> The menu in `src/menu.js` is sample data for learning.

## Learning steps

- Created an empty repo
- `npm init -y`
- Installed the `openai` package
- Created `src/ask.js`
- Created a `.env` file with the Groq API key
- Installed `dotenv`
- Made a call to the LLM
- Added instructions (system prompt) for Namaste Eats
- Added a hard-coded menu in `src/menu.js`
- Added function calling so the LLM can call `getMenu`
- Added the web search tool
