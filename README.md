# Trello React

A responsive Trello-style board application built with React, Vite, and Ant Design. It connects directly to the Trello REST API so boards, lists, cards, and checklists can be managed from the browser.

## Features

- View, create, rename, and delete Trello boards
- Search boards by name
- Choose a background image when creating a board
- Open a board and view its lists and cards
- Create, rename, and archive lists
- Create, rename, open, and delete cards
- Add checklists and checklist items to cards
- Mark checklist items complete or incomplete
- Responsive desktop and compact mobile navigation

## Tech Stack

- React 19
- Vite 8
- React Router
- Ant Design
- Axios
- Trello REST API
- ESLint

## Prerequisites

- Node.js 20 or newer
- npm
- A Trello account
- A Trello API key and token

## Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/divyam-kalwar/trello-react-divyam.git
   cd trello-react-divyam
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```env
   VITE_TRELLO_API_KEY=your_trello_api_key
   VITE_TRELLO_TOKEN=your_trello_token
   ```

   Create API credentials through [Trello's developer portal](https://trello.com/power-ups/admin). The token must grant the permissions required for the operations performed by this app.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed by Vite, usually `http://localhost:5173`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Application Routes

| Route | Page |
| --- | --- |
| `/` | Redirects to `/home` |
| `/home` | Board overview and board creation |
| `/home/:boardId` | Board detail view with lists and cards |
| Any unknown route | Redirects to `/home` |

## Project Structure

```text
src/
  api/            Trello Axios client
  components/     Reusable UI components
  data/           Static board background choices
  pages/          Boards and board detail pages
  services/       Trello API operations
  App.jsx         Application routes
  main.jsx        React entry point
```

## Environment Variables

| Variable | Description |
| --- | --- |
| `VITE_TRELLO_API_KEY` | Trello API key used for REST API requests |
| `VITE_TRELLO_TOKEN` | Trello API token with access to your boards |

Never commit `.env` or credentials to source control. The repository's `.gitignore` already excludes `.env` files.

## Building for Production

```bash
npm run build
npm run preview
```

The generated `dist/` directory can be deployed to a static hosting provider that supports a single-page application fallback to `index.html`.
