# Users Management App

Simple users management application built with React and TypeScript.

## Features

- Users list displayed in a table
- Create new user
- Edit existing user
- Delete user
- Dynamic skills field (add / remove)
- Client-side pagination
- Form validation (required fields, email format)

## Tech Stack

- React
- TypeScript
- React Router
- React Hook Form
- Tailwind CSS
- Axios

## Project Structure

- `api/` – API layer (users fetching)
- `context/` – global users state (in-memory)
- `pages/` – application pages (list, create/edit)
- `types/` – shared TypeScript types

## Data Handling

The application uses the DummyJSON API only for initial data loading.

Since DummyJSON does not persist data changes, all create, update, and delete operations are handled on the client side using in-memory state.

## Getting Started

```bash
npm install
npm run dev
