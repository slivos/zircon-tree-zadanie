# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` - Start dev server with HMR
- `npm run build` - Type-check and build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build locally

## Tech Stack

- **React 19** with TypeScript
- **Vite** for build tooling and dev server
- **Chakra UI v3** - Component library (installed but not yet integrated in App.tsx)

## Project Structure

- `src/App.tsx` - Main application component
- `src/main.tsx` - Application entry point with React 19 createRoot
- `src/index.css` - Global styles
- `public/` - Static assets served directly

## TypeScript Configuration

Uses project references with two configs:
- `tsconfig.app.json` - Application code
- `tsconfig.node.json` - Vite/build config files
