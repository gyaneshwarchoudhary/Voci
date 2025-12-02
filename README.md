# Voci - AI Voice Tutoring SaaS

**Voci** is a voice-first educational SaaS platform that allows users to create, customize, and interact with AI "Companions." These companions function as personalized tutors, utilizing real-time speech-to-speech technology to conduct interactive teaching sessions on specific subjects and topics.

Built with **Next.js 15**, **Supabase**, and **Vapi**, Voci bridges the gap between static learning materials and interactive, conversational pedagogy.

---

## 🚀 Key Features

- **Custom AI Companions**: Users can configure tutors with specific attributes:
  - **Subject Domain**: Math, Science, History, Coding, etc.
  - **Voice & Style**: Select between male/female voices and formal/casual teaching styles.
  - **Topic Specificity**: Define exact learning goals (e.g., "Derivatives & Integrals").
- **Real-Time Voice Interaction**: Powered by **Vapi**, providing low-latency, full-duplex voice conversations.
- **Pedagogical System Prompting**: The AI is strictly instructed to segment topics into digestible units, check for comprehension, and manage session duration.
- **Session Management**: Tracks learning history, duration, and completed sessions.
- **SaaS Monetization**: Integrated logic for subscription tiers (Free vs. Pro), limiting companion creation and monthly conversation quotas.
- **Modern UI/UX**: Responsive design using Tailwind CSS v4, Shadcn UI, and Lottie animations.

---

## 🛠 Tech Stack

### Core Framework

- **Frontend**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **Icons/Motion**: Lucide React, Lottie React

### Backend & Data

- **Database**: [Supabase](https://supabase.com/) (PostgreSQL)
- **Authentication**: [Clerk](https://clerk.com/)
- **Server Actions**: Native Next.js server actions for data mutation and fetching

### AI & Voice Infrastructure

- **Voice Orchestration**: [Vapi](https://vapi.ai/)
- **LLM Provider**: Google Gemini 2.0 Flash (via Vapi configuration)
- **Transcriber/Voice**: Deepgram / Google (configurable in `lib/utils.ts`)

---

## 📂 Project Structure

```
├── app/                  # Next.js App Router pages and layouts
│   ├── companions/       # Companion library and creation routes
│   ├── my-journey/       # User profile and session history
│   ├── subscription/     # Pricing and plan management
│   └── api/              # API routes (if applicable)
├── components/           # Reusable UI components
│   ├── ui/               # Shadcn UI primitives
│   ├── CompanionComponent.tsx # Core voice interaction logic
│   └── CompanionForm.tsx      # Zod-validated creation form
├── lib/                  # Utilities and SDK configurations
│   ├── actions/          # Server Actions (Supabase interactions)
│   ├── supabase.ts       # Supabase client initialization
│   ├── vapi.sdk.ts       # Vapi instance configuration
│   └── utils.ts          # Helper functions & AI System Prompts
├── types/                # TypeScript type definitions
└── constants/            # Static data (Subjects, Colors, Voices)
```

---

## ⚡ Getting Started

### Prerequisites

- Node.js v22+
- npm or yarn
- Accounts for: [Clerk](https://clerk.com/), [Supabase](https://supabase.com/), and [Vapi](https://vapi.ai/)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/voci.git
   cd voci
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**  
   Create a `.env.local` file in the root directory and add the following keys:

   ```env
   # Clerk Auth
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
   CLERK_SECRET_KEY=sk_test_...

   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

   # Vapi (Voice AI)
   NEXT_PUBLIC_VAPI_WEB_TOKEN=your-public-key
   ```

4. **Database Setup (Supabase)**  
   Ensure your Supabase project has the following tables:

   - `companions`: Stores tutor configurations
   - `session_history`: Logs user interactions

   **Note**: Ensure RLS policies allow authenticated users to read/write their own data.

5. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

---

## 🧠 AI Configuration

The core teaching logic is defined in `lib/utils.ts`. The `configureAssistant` function sets the system prompt that enforces the "Tutor" persona:

> "You are a voice-based tutor conducting a live teaching session... Segment the topic into digestible teaching units... Check comprehension periodically..."

To modify the teaching style or switch LLM providers (e.g., to OpenAI or Groq), update the `vapiAssistant` object in this file.

---

## 🛡️ Permissions & Limits

Access control is handled in `lib/actions/companion.actions.ts`:

- **Free Plan**: Limited number of companions and monthly conversations
- **Pro Plan**: Unlocks higher limits (logic checks `has({ plan: "pro" })` via Clerk metadata)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 🙏 Acknowledgments

- [Vapi](https://vapi.ai/) for voice AI infrastructure
- [Supabase](https://supabase.com/) for backend services
- [Clerk](https://clerk.com/) for authentication
- [Shadcn UI](https://ui.shadcn.com/) for beautiful components

---

**Made with ❤️ for transforming education through AI**
