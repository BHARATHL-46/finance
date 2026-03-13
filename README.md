# FinTrack Analytics

A professional SaaS personal finance analytics dashboard with real-time charts, transaction tracking, and savings goals.

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the application:
   ```bash
   npm run dev
   ```

## Project Structure

The project has been organized for maximum cleanliness and separation of concerns:

- `src/components/ui` - Reusable, generic UI components (Buttons, Cards, Modals, Badges)
- `src/components/layout` - Structural layout components (Navbar, Sidebar, DashboardLayout)
- `src/components/dashboard` - Dashboard-specific components (SummaryCards, Charts)
- `src/components/auth` - Authentication-related components (LoginForm)
- `src/components/transactions` - Transaction-specific views (TransactionsTable)
- `src/hooks` - Custom React hooks for functionality like dark mode and click outside
- `src/store` - Local state management stores using Zustand (AuthStore, FinanceStore)
- `src/types` - TypeScript type definitions used across the project
- `src/utils` - Utility functions (formatting, classes concatenation)
- `src/pages` - Top-level page components (Dashboard, Login)
- `src/routes` - Routing configurations and wrapper components (ProtectedRoute)
- `src/data` - Mock data used for the application's finance state
