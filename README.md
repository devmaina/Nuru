# Nuru Stationeries and Services

A React and Vite web application for browsing and requesting school supplies, custom stationery, branding services, and CBC/CBE learning materials for Kenya.

## Features

- Browse a product and services catalog
- View product details and variations
- Submit enquiries and service requests
- Floating support chat
- Firebase-backed data and authentication integration
- Responsive interface for desktop and mobile

## Tech Stack

- React 19
- Vite 6
- JavaScript and TypeScript
- Tailwind CSS 4
- Firebase
- Gemini API

## Prerequisites

- Node.js 18 or newer
- npm
- A Gemini API key for AI features
- Firebase configuration if Firebase features are enabled

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/devmaina/Nuru.git
cd Nuru
```

2. Install dependencies:

```bash
npm install
```

3. Create a local environment file:

```bash
cp .env.example .env.local
```

4. Configure the required values in `.env.local`:

```dotenv
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
APP_URL="http://localhost:3000"
```

Do not commit `.env.local` or real API credentials.

5. Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

## Available Scripts

- `npm run dev` — start the Vite development server
- `npm run build` — build the app for production
- `npm run preview` — preview the production build
- `npm run lint` — run TypeScript checks
- `npm run clean` — remove the `dist` directory

## Project Structure

```text
src/
├── App.jsx             # Main application
├── main.jsx            # React entry point
├── index.css           # Global styles
├── components/         # Chat, admin, and UI components
├── data/catalog.js     # Product and service catalog
└── lib/                # Application utilities

public/                 # Public assets
firebase-*.json         # Firebase app and blueprint configuration
firestore.rules         # Firestore security rules
```

## Firebase

The repository includes Firebase configuration and a Firestore rules file. Configure Firebase credentials and rules appropriately before deploying features that use authentication or database access.

## License

No license has been specified for this repository.
