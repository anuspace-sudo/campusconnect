# Building the CareerCompass Project

This workflow details the steps and commands required to install dependencies, compile, and build the CareerCompass application.

## Prerequisites

- Node.js >= v20 (specifically v24.12.0 or later is recommended)
- npm package manager

## Step 1: Install Dependencies

To install the project dependencies, run:

```bash
npm install
```

## Step 2: Build the Application

To compile and build the Next.js production bundle, run:

```bash
npm run build
```

This will run `cross-env NODE_ENV=production next build` under the hood.

## Step 3: Linting and Type Checking (Optional)

To check for type safety and code quality before building:

- **Type Check**: `npm run typecheck` (runs `tsc --noEmit`)
- **Lint**: `npm run lint` (runs `next lint`)
