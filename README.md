# AI Agent – Namaste Eats

**AI Agent = Intelligence (LLM) + Action (Tools)**

A simple AI agent in Node.js that answers questions about **Namaste Eats Restaurant**.
It uses an LLM on [Groq](https://console.groq.com) and four tools:

- **`getMenu`**: a custom function that returns the restaurant menu (function calling)
- **`getStock`**: a custom function that returns how much of each item is in stock
- **`getRestaurantInfo`**: a custom function that returns basic info – address, phone, opening hours, delivery and payment methods
- **`browser_search`**: Groq's built-in web search for live information

The AI decides by itself which tool to use, or whether it needs one at all.

There are two scripts:

- **`src/ask.js`**: the first version, with `getMenu` and web search
- **`src/agent.js`**: the full agent, with `getMenu`, `getStock`, `getRestaurantInfo` and web search. If an item is out of stock, it suggests a similar item that is in stock.

## Examples (`src/agent.js`)

| Question | Tools used | Answer |
|---|---|---|
| Can I order a Paneer Roll? | `getMenu`, `getStock` | Yes! The Paneer Roll is in stock (25 available). It's priced at ₹120. |
| Can I order Chicken Biryani? | `getMenu`, `getStock` | Chicken Biryani is currently out of stock. You might enjoy our Veg Biryani (₹180) instead. |
| What time does Namaste Eats open and close? | `getRestaurantInfo` | Namaste Eats is open from 11:00 AM to 11:00 PM. |
| Do you deliver, and can I pay by UPI? | `getRestaurantInfo` | Yes, we deliver within a 5 km radius (minimum order ₹199). You can pay by UPI, cash or card. |
| What is today's weather in Delhi? | `browser_search` | Live weather from the web |
| Hi | none | Hello! How can I assist you today? |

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
# full agent – default question: "Can I order a Paneer Roll at Namaste Eats?"
node src/agent.js

# your own question
node src/agent.js "Can I order Gulab Jamun?"
node src/agent.js "Do you deliver, and what are your timings?"
node src/agent.js "What is today's petrol price in Delhi?"

# first version (menu + web search only)
node src/ask.js "Is Chicken Biryani veg?"
```

## How it works (agent loop)

1. `src/agent.js` sends the question to the LLM with the list of tools.
2. If the LLM asks for `getMenu`, `getStock` or `getRestaurantInfo`, the code runs that function and sends the result back.
3. Steps 1–2 repeat until the LLM has everything it needs.
4. Web search runs on Groq's side, so no extra code is needed.
5. The LLM writes the final answer using the tool results.

## Project structure

```
ai-agent/
├── src/
│   ├── agent.js    # full agent: menu, stock, info and web search tools + agent loop
│   ├── ask.js      # first version: menu and web search tools
│   ├── info.js     # getRestaurantInfo() – hard-coded restaurant info
│   ├── menu.js     # getMenu() – hard-coded sample menu
│   └── stock.js    # getStock() – hard-coded sample stock
├── .env            # GROQ_API_KEY (not committed)
├── .gitignore
└── package.json
```

> The menu, stock and restaurant info (address, phone) in `src/menu.js`, `src/stock.js` and `src/info.js` are sample data for learning.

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
- Added a hard-coded stock list in `src/stock.js`
- Created `src/agent.js` with `getMenu`, `getStock` and web search tools
- Updated the instructions so the agent checks stock and suggests other items
- Added a `getRestaurantInfo` tool in `src/info.js` for address, timings, delivery and payment info
