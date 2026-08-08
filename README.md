# Research AI Assistant

Act as a Senior UI/UX Designer and Frontend Engineer. Design and build a world-class, ultra-minimal, high-end AI Chat Interface (inspired by ChatGPT 5 / DeepAI modern aesthetics) for an "AI Research Assistant (Multi-Source RAG)".

### Preferred Frontend Tech Stack:

- Framework: React (TypeScript) + Vite

- Styling: Tailwind CSS (with Glassmorphism & custom subtle borders)

- UI Library: Shadcn UI + Lucide React Icons

- Animations: Framer Motion (for smooth transitions, collapsible expansion, and message fade-ins)

---

### Key Visual & Layout Architecture:

1. Sleek Minimal Sidebar (Collapsible):

   - Left floating sidebar with smooth collapse toggle icon (`<` / `>`).

   - Top: Clean "+ New Chat" button with keyboard shortcut badge (`Ctrl+K`).

   - Nav items with smooth hover state: "📄 Uploaded Knowledge Base", "⚙️ RAG Settings", "📜 Chat History".

   - Bottom: Minimalist User Profile pill ("Muhammad Musa") with quick settings dropdown.

2. Center Hero & Floating Interface (ChatGPT Minimal Aesthetic):

   - Center Heading: Elegant light text "AI Research Assistant" with subtitle "Multi-Source Knowledge Base & Dual Groq RAG".

   - Central Floating Input Box:

     - Broad, clean input container with rounded soft borders (`rounded-2xl` or `rounded-full`).

     - Inside input box:

       - Left: `+` Attachment button (triggers multi-file upload dropzone for PDF, DOCX, TXT, CSV with visual file chip tags).

       - Center: Dynamic placeholder ("Ask anything about your research documents...").

       - Right: Interactive Model Dropdown Pill ("Dual Groq: Mixtral + Llama 3.1" with model selector) + Voice Mic icon + Submit arrow button.

3. Interactive Clickable Feature Pills (Below Input Bar):

   Create smooth, clickable filter/action chips (inspired by ChatGPT/DeepAI pill tags):

   - `🔍 Top-K Retrieval: 4` (Click opens smooth slider popover)

   - `🔑 Groq API: Configured` (Click opens key config modal)

   - `📚 View Uploaded Files (3)` (Click toggles document drawer)

   - `⚡ Summarize Context` (Quick prompt trigger)

   - `📊 Extract Key Findings` (Quick prompt trigger)

4. Conversational Chat & Clean Response Styling:

   - Floating chat messages with smooth Framer Motion entrance.

   - Assistant Response Card: Minimal typography with rich Markdown formatting.

   - Interactive Sleek Citation Accordions below responses (No heavy boxes! Use subtle text pills):

     - `[ 🔍 4 Retrieved Chunks ]` -> Click expands smooth glassmorphic drawer showing source snippets with document tags & page numbers.

     - `[ 📝 Model 1 Context Summary ]` -> Click expands Mixtral-compressed facts.

     - `[ 📚 Source References ]` -> Click expands document-wise footnotes.

5. Micro-Interactions & Polish:

   - Dark/Light Mode toggle in top right corner.

   - Smooth pulse animation during document indexing and AI response streaming.

   - Toast notifications (Shadcn Toast) for file upload success or API errors.

   - High-contrast typography, desaturated muted accent colors (Slate/Indigo/Violet dark theme).
i strictly warn you to stop hallucinate anything 
dont add any feature from your own wish 
just strictly follow the pdf and png which I attached in attach files section

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://mind-mesh-ai-92.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f0ee78b2-53d0-4c1e-8907-3740fbaca0f9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
