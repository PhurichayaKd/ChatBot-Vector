# Oak Bot - AI Chat Assistant with RAG & n8n

![Oak Bot Banner](https://img.shields.io/badge/Status-Active-success) ![Next.js](https://img.shields.io/badge/Next.js-16.1-black) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-blue) ![n8n](https://img.shields.io/badge/n8n-Workflow-orange)

**Oak Bot** is a modern, responsive AI chat interface designed to interact with intelligent workflows powered by **n8n**. It features a polished UI/UX with dark mode support, session management, and seamless integration with RAG (Retrieval-Augmented Generation) pipelines.

## Key Features

- **Intelligent Chat Interface**: Clean and intuitive chat UI for interacting with AI agents.
- **Dark & Light Mode**: Fully supported theming system with persistent user preference.
- **Interactive Effects**: Optional snow effect for aesthetic enhancement (toggleable in settings).
- **Session Management**: 
  - Automatic session persistence via `localStorage`.
  - Smart history management (remembers past conversations).
  - New session creation on page reload/revisit.
- **Responsive Design**: Optimized for both desktop and mobile devices.
- **Seamless n8n Integration**: Direct connection to n8n webhooks for handling complex AI workflows (RAG, Memory, etc.).

## Tech Stack

- **Frontend Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Backend/Logic**: [n8n](https://n8n.io/) (Workflow Automation)

## Project Structure

```bash
Demo-RAG-n8n/
├── web/                  # Next.js Frontend Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── api/      # API Routes (Bridge to n8n)
│   │   │   ├── components/# UI Components (Sidebar, Snow, etc.)
│   │   │   ├── page.tsx  # Main Chat Interface & Logic
│   │   │   └── globals.css # Global Styles & Theme Variables
│   ├── public/           # Static Assets
│   └── package.json      # Dependencies & Scripts
└── README.md             # Project Documentation
```

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**
- An active **n8n** instance with a chat workflow (Webhook)

### Installation

1. Navigate to the web directory:
   ```bash
   cd web
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Configuration

Create a `.env.local` file in the `web` directory to configure the connection to your n8n workflow:

```env
# URL of your n8n Chat Webhook
N8N_CHAT_WEBHOOK_URL=https://your-n8n-instance.com/webhook/your-uuid
```

### Running the Application

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to start chatting with Oak Bot.

## n8n Integration Details

The application sends chat data to n8n via a `POST` request to the configured webhook. The payload structure is:

```json
{
  "message": "User's input text",
  "history": [ ... ], // Array of previous messages
  "sessionId": "conv-1736...", // Unique session ID for memory persistence
  "chatInput": "User's input text"
}
```

**Recommended n8n Nodes:**
- **Webhook (Chat Trigger)**: To receive the message.
- **AI Agent / Chain**: For processing logic (RAG, LLM).
- **Window Buffer Memory**: Use the `sessionId` from the payload to maintain context.

## Customization

- **Themes**: Colors are defined in `globals.css` using CSS variables for easy theming.
- **Sidebar**: Adjustable settings including snow effects and theme toggles are located in `Sidebar.tsx`.

---
Developed for seamless RAG interactions.
