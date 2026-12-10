# AInstein Unified AI (Explained Like You're 5!)

Imagine you have a super-smart desk in your bedroom. Normally, to study, write code, check your homework, and change a file from one format to another, you would have to open five different apps and get lost in ten tabs.

**AInstein** puts all of those helpers onto **one calm, clean desk** so you never have to leave the page!

---

## What Can AInstein Do?

Think of AInstein as having **four special hats** it can wear, plus a few handy desk drawers:

### The 4 Smart Modes
1. **General Chat (Everyday Helper)**
   Ask any question, brainstorm ideas, or upload a picture or PDF for instant help.
2. **Study Mode (Your Study Buddy)**
   Give AInstein your notes or a PDF textbook, and it can turn them into:
   - **Flip-over Flashcards** (tap to flip, and tell AInstein if it was Hard, Good, or Easy so it remembers what to review!)
   - **Interactive Quizzes** (click an answer to see right away if you got it right)
   - **Summaries, Mind Maps, ELI5 explanations, 5 Whys, Study Plans, and Mnemonics**
3. **Code Mode (Your Coding Partner)**
   Paste a piece of code and AInstein can:
   - **Explain** what each part does in plain English
   - **Find bugs** and **Refactor** messy code into cleaner code
   - **Translate** code between Python, JavaScript, Java, C++, Go, and Swift
   - **Run JavaScript** right in a safe little sandbox or draw visual **Heatmaps** and **Memory Diagrams**
4. **Plagiarism & AI Check (Your Detective)**
   Paste text or upload an image, and AInstein looks for clues to estimate how much looks human-made versus AI-generated—or helps rewrite stiff text so it sounds natural.
5. **File Converter (Your Shape-Shifter)**
   Drop in a PDF, image, or text file inside your browser and convert it right on your computer (PDF to Word/HTML/Text, or PNG/JPG/WebP image conversions) with a progress bar and download button.

### Built-in Desk Tools (Left Sidebar)
- **Pomodoro Timer**: Set a focus countdown (like 25 minutes) and press Play.
- **To-Do List**: Jot down tasks and check them off as you finish.
- **Quick Notes**: A scratchpad that remembers what you wrote even if you refresh the page.
- **Bookmarks & Recent Chats**: Save helpful answers and jump back into older conversations anytime.

---

## How Does It Work Behind the Scenes? (The Kitchen Analogy)

Think of AInstein like a restaurant:

1. **The Dining Room (`index.html`)** — This is what you see on your screen: the buttons, chat bubbles, flashcards, timer, and dark/light theme.
2. **The Kitchen (`server.ts`)** — A small Node.js & Express server running quietly in the back. Whenever you ask AInstein a question, the Dining Room sends your request to the Kitchen (`/api/gemini/...`).
3. **The Secret Recipe Book (`.env` / `GEMINI_API_KEY`)** — Your Gemini API key stays locked safely inside the Kitchen. The Dining Room never touches or sees the secret key. The Kitchen uses Google's `@google/genai` SDK to ask Gemini for answers or diagrams, and brings the result back to your table!

---

## Project Files at a Glance

- `index.html` — The entire user interface (layout, themes, interactive study tools, file converter, and chat workspace).
- `server.ts` — The Express server that serves the app on port `3000` and safely talks to Gemini.
- `package.json` — Lists the project's tools (`express`, `@google/genai`, `dotenv`, `typescript`) and commands (`dev`, `build`, `lint`, `start`).
- `.env.example` — Shows which secret setting (`GEMINI_API_KEY`) the server expects.
- `metadata.json` — App name, description, and server capability info.

---

## How to Run It Yourself

1. **Install the tools**:
   ```bash
   npm install
   ```
2. **Add your Gemini API key**:
   Create a `.env` file (just like `.env.example`) and put your key inside:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
3. **Start the app**:
   ```bash
   npm run dev
   ```
4. **Open your browser**:
   Visit `http://localhost:3000` and start chatting!
