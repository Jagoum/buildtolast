# BuildToLast

BuildToLast is a modern blog and video platform that allows users to upload content, interact with posts, and receive notifications. The platform supports both blog posts and YouTube videos with comprehensive engagement features.

## Features

- User authentication with Google OAuth
- Blog post creation and management
- Video upload (YouTube URL storage)
- View tracking and like functionality
- Comment system
- Duration display for videos
- Sharing functionality
- Subscription system for notifications
- Theme switching (light/dark mode)
- Responsive design
- Motion effects with Framer Motion
- Contact form for user messages
- TTS functionality with Groq API

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS with custom themes
- **State Management**: React Context API + Supabase Realtime
- **Authentication**: Google OAuth via Supabase
- **Database**: Supabase PostgreSQL
- **Storage**: Supabase Storage
- **UI Components**: Framer Motion for animations, next-themes for theme switching
- **TTS**: Groq API
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account
- Groq account (for TTS functionality)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd buildtolast
```

2. Install dependencies:
```bash
npm install
```

3. Create environment variables:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
GROQ_API_KEY=your_groq_api_key
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3002](http://localhost:3002) in your browser

## Project Structure

```
buildtolast/
├── src/
│   ├── app/                    # Next.js app directory
│   ├── components/             # Reusable UI components
│   │   ├── auth/               # Authentication components
│   │   ├── blog/               # Blog post components
│   │   ├── video/              # Video components
│   │   ├── content/            # Content components
│   │   ├── comments/           # Comment components
│   │   ├── layout/             # Layout components
│   │   └── ui/                 # Basic UI components
│   ├── lib/                    # Utility functions and Supabase client
│   ├── context/                # React context providers
│   ├── hooks/                  # Custom React hooks
│   └── types/                  # TypeScript types
├── public/                     # Static assets
└── docs/                       # Documentation
```

## Environment Variables

Create a `.env` file with the following variables:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key |
| `GROQ_API_KEY` | Groq API key for TTS functionality |

## Deployment

Deploy to Vercel by connecting your GitHub repository and setting the environment variables in the Vercel dashboard.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.
