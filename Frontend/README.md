# Arogya Frontend - React Application

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- Backend API running on `http://localhost:8080`

### Setup Steps

1. **Install Dependencies**
```bash
npm install
# or
yarn install
```

2. **Configure Environment**
   - Copy `.env.example` to `.env`
   - Update API base URL if needed

3. **Run Development Server**
```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

### Project Structure

```
src/
├── components/          # Reusable components
│   ├── common/         # Common UI components
│   └── ...
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── services/           # API service functions
├── store/              # State management (Zustand)
├── utils/              # Utility functions
├── constants/          # Constants and configurations
├── types/              # TypeScript type definitions
├── routes/             # Route definitions
├── styles/             # Global styles
├── App.tsx             # Main App component
└── main.tsx            # Application entry point
```

### Technologies Used

- **React 19** with TypeScript
- **React Router v6** for routing
- **TanStack Query** for server state management
- **Zustand** for client state management
- **Material-UI** for UI components
- **React Hook Form** + **Zod** for forms
- **Axios** for HTTP requests
- **Vite** as build tool

### API Integration

The frontend is configured to proxy API requests to the backend:
- Development: Proxied through Vite to `http://localhost:8080/api`
- Production: Update `VITE_API_BASE_URL` in `.env`

### Code Style

- Use TypeScript for all components
- Follow React best practices (hooks, functional components)
- Use ESLint and Prettier for code formatting
- Follow the established folder structure

### Next Steps

1. Create authentication pages (Login, Register)
2. Set up routing and protected routes
3. Create API service layer
4. Implement state management
5. Build first feature module (e.g., Patient Management)

