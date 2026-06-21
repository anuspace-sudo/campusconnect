# Previewing the CareerCompass Project

This workflow details the commands needed to run the local Next.js development server and preview the application.

## Prerequisites

- Node.js >= v20
- Project dependencies installed via `npm install`

## Step 1: Start the Development Server

To start the local development server on port 9002, run:

```bash
npm run dev
```

This runs:
```bash
cross-env NEXT_TURBO_DISABLE=1 next dev -p 9002
```

## Step 2: Access the Application

Once the server compiles successfully and shows `✓ Ready`, open the following URL in your web browser:

- Local: `http://localhost:9002`
