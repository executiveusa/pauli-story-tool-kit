# StoryToolkitAI Web Dashboard

A modern, responsive web dashboard for managing AI-powered film editing projects and transcriptions.

## Features

- **Project Management** - Create, view, and manage film editing projects
- **Real-time Processing Queue** - Monitor active transcription and processing tasks
- **Dashboard Statistics** - Overview of total projects, active tasks, and completed transcriptions
- **Dark Mode** - Professional dark-mode interface optimized for creative professionals
- **Responsive Design** - Works seamlessly on desktop and mobile devices

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Modern utility-first CSS

## Getting Started

### Prerequisites

- Node.js 18+
- Backend API running on `http://localhost:8000`

### Installation

Dependencies are already installed. To start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

## Configuration

Edit `.env.local` to change the API URL:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx           # Root layout with header
│   ├── page.tsx             # Dashboard home page
│   ├── projects/
│   │   └── page.tsx         # Projects list and management
│   ├── processing/
│   │   └── page.tsx         # Processing queue monitor
│   └── globals.css          # Global styles and design tokens
├── components/
│   ├── Header.tsx           # Navigation header
│   └── ProjectCard.tsx      # Project card component
├── lib/
│   ├── api.ts              # API client functions
│   └── utils.ts            # Utility functions
└── package.json
```

## API Integration

The dashboard communicates with the backend API at `/api/*`:

- `GET /api/projects` - Fetch all projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project details
- `GET /api/queue` - Fetch processing queue
- `POST /api/queue/:id/cancel` - Cancel a task
- `GET /api/stats` - Dashboard statistics

## Design System

### Colors (Dark Mode)

- **Primary**: #06b6d4 (Cyan)
- **Accent**: #8b5cf6 (Violet)
- **Success**: #10b981 (Green)
- **Warning**: #f59e0b (Amber)
- **Destructive**: #ef4444 (Red)

### Typography

- **Sans**: Geist Sans
- **Mono**: Geist Mono

## License

This project is part of StoryToolkitAI.
