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
- Track checklist completion with a progress bar that updates as items are checked or unchecked
- Responsive desktop and compact mobile navigation

## Tech Stack

- React 19
- Vite 8
- React Router
- Redux Toolkit and React Redux for application state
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
   VITE_BASE_URL=base_url
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed by Vite, usually `http://localhost:5173`.

## Project Structure

```text
src/
  api/            Trello Axios client
  app/            Redux store configuration
  components/     Reusable UI components
  data/           Static board background choices
  features/       Redux slices for boards, lists, cards, and checklists
  pages/          Boards and board detail pages
  services/       Trello API operations and central export barrel
    boards/       Board operations
    cards/        Card operations
    checklists/   Checklist operations
    lists/        List operations
  App.jsx         Application routes
  main.jsx        React entry point
```

## Environment Variables

| Variable | Description |
| --- | --- |
| `VITE_TRELLO_API_KEY` | Trello API key |
| `VITE_TRELLO_TOKEN` | Trello API token |
| `VITE_BASE_URL` | Trello REST API base URL (for example, `https://api.trello.com/1`) |

