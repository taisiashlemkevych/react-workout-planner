# Workout Planner

A web application for discovering exercises, creating personalized workout plans, and tracking completed workouts.

## About the Project

**Workout Planner** is a React-based single-page application designed to help users organize their workout routines.

The application provides an exercise catalog powered by the [wger API](https://wger.de/en/software/api), allowing users to browse exercises, explore detailed information, and create their own workout plans.

Users can add exercises to multiple personal plans, mark workouts as completed, and review their workout history.

## Features

- **Exercise Catalog** — browse exercises retrieved from the wger API.
- **Search and Filtering** — find exercises by name and filter them by available categories and other characteristics.
- **Sorting and Pagination** — organize catalog results and navigate through exercise lists.
- **Exercise Details** — view detailed information about a selected exercise.
- **Multiple Workout Plans** — create and manage personal workout plans.
- **Workout Tracking** — mark exercises as completed and track progress.
- **Workout History** — view and delete completed workout records.
- **Dashboard** — view workout statistics and an overview of personal plans.
- **Form Validation** — validate user input using React Hook Form and Zod.
- **Dark Theme** — switch between light and dark themes, with the selected preference persisted.
- **Responsive UI** — reusable interface components and consistent styling.

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router
- TanStack Query
- Zustand
- React Hook Form
- Zod
- Axios
- SCSS + BEM
- wger REST API

## Architecture

The project follows the **feature-first architecture** approach, organizing code primarily around application features and responsibilities.

The main architectural principles are:

- Separation of UI components and data-access logic.
- Repository Pattern for communication with the external API.
- Clear separation between server state and client/UI state.
- Reusable components and shared application logic.

### State Management

**Server State — TanStack Query**

TanStack Query manages data retrieved from the wger API. It is responsible for:
- Fetching exercises and related resources.
- Caching server data.
- Managing loading and error states.
- Refetching and retrying failed requests.

**Client/UI State — Zustand**

Zustand manages application data owned by the client, including:
- Personal workout plans.
- Exercises added to personal plans.
- Completed workout records.
- Active plan selection.
- User interface preferences.

The `persist` middleware is used to save client-owned state between sessions.

### Repository Pattern

The Repository Pattern separates API communication from UI components.

The `workoutRepository` handles HTTP requests to the wger API through the centralized Axios HTTP client. TanStack Query hooks use the repository to retrieve server data, while pages and components consume the resulting query data.

Personal workout plans are client-owned data and are managed locally through Zustand.

## Project Structure

```text
src/
├── app/
│   ├── providers/
│   ├── router/
│   └── styles/
├── entities/
│   ├── plan/
│   └── workout/
├── features/
├── pages/
│   ├── dashboard/
│   ├── workouts/
│   ├── workout-details/
│   ├── my-plan/
│   └── history/
└── shared/
    ├── api/
    ├── ui/
    └── ...
```

The structure follows the feature-first approach and separates application setup, domain entities, pages, features, and shared resources.

## Routes

| Route | Description |
|---|---|
| `/` | Dashboard |
| `/workouts` | Exercise catalog |
| `/workouts/:id` | Exercise details |
| `/my-plan` | Personal workout plans |
| `/history` | Workout history |
| `*` | Not Found page |

## Getting Started

### Prerequisites

- Node.js 22.22 or newer
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/taisiashlemkevych/react-workout-planner
```

Navigate to the project directory:

```bash
cd react-workout-planner
```

Install dependencies:

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the application.

### Available Scripts

```bash
npm run dev
```
Starts the development server.

```bash
npm run lint
```
Runs ESLint to check the code.

```bash
npm run build
```
Builds the application for production.

## API

The application uses the public **wger REST API**:

https://wger.de/en/software/api

The API provides exercise information and related resources, including categories, muscles, and equipment.

Server-side data is retrieved through the Repository layer and managed using TanStack Query.

Personal workout plans and completion records are stored locally using Zustand persistence.

## Deployment

**Live Demo:** https://github.com/taisiashlemkevych/react-workout-planner

## Additional Implementations

The project also includes:
- Lazy-loaded routes and code splitting.
- Data prefetching.
- Persistent dark theme.
- Persistent client-owned workout data.
- Reusable UI components.
- Loading, error, empty, success, and pending states.
