# Expense SPA

Expense SPA is an Angular single-page application for signing in and managing expense records. It uses the `@sriniaspire/expense-ui` web components for expense entry and Angular routing, authentication guards, and an HTTP interceptor for protected API requests.

## Features

- Login with JWT authentication
- Protected add-expense and view-expense routes
- Create, list, update, and delete expense records
- Bearer-token HTTP authentication
- Angular SSR support

## Prerequisites

- Node.js
- npm
- A running expense API at `http://localhost:5000`

The frontend expects the following API endpoints:

- `POST http://localhost:5000/api/auth/login`
- `GET http://localhost:5000/ExpenseRecords`
- `POST http://localhost:5000/ExpenseRecords`
- `PUT http://localhost:5000/ExpenseRecords/{id}`
- `DELETE http://localhost:5000/ExpenseRecords/{id}`

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Open `http://localhost:4200/`. The expense API must be available on port `5000`.

## Configuration

The development API URLs are configured in:

- `src/environments/environment.ts`
- `src/app/auth/auth.ts`

Update these values when the backend runs at another host or port.

## Scripts

```bash
npm start       # Start the Angular development server
npm run build   # Build the application
npm test        # Run unit tests with Vitest
npm run watch   # Rebuild during development on file changes
```

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
