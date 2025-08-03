# Basti Ki Pathshala - NGO Website

A modern React-based website for the NGO "Basti Ki Pathshala" built with Vite, TypeScript, and Tailwind CSS.

## Features

- Modern, responsive design
- Client-side routing with React Router
- Beautiful UI components with Radix UI
- Tailwind CSS for styling
- TypeScript for type safety

## Development

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd NGO
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run typecheck` - Type check with TypeScript

## Deployment

### Vercel Deployment

This project is configured for easy deployment on Vercel:

1. **Connect to Vercel:**
   - Install Vercel CLI: `npm i -g vercel`
   - Run `vercel` in the project directory
   - Follow the prompts to connect your repository

2. **Automatic Deployment:**
   - Push to your main branch
   - Vercel will automatically build and deploy your site

3. **Manual Deployment:**
   ```bash
   vercel --prod
   ```

### Build Configuration

The project includes:
- `vercel.json` - Vercel deployment configuration
- `.vercelignore` - Files to exclude from deployment
- Optimized Vite configuration for production builds

### Environment Variables

If you need to add environment variables:
1. Create a `.env` file for local development
2. Add environment variables in your Vercel dashboard for production

## Project Structure

```
├── client/                 # React application source
│   ├── components/        # Reusable UI components
│   ├── pages/            # Page components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   └── global.css        # Global styles
├── public/               # Static assets
├── dist/                 # Build output (generated)
├── vercel.json           # Vercel configuration
└── package.json          # Dependencies and scripts
```

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible UI primitives
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **Framer Motion** - Animations

## License

This project is licensed under the MIT License. 