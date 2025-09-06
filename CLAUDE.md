# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production (runs TypeScript check first)
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build locally

## Architecture

This is a minimal React + TypeScript + Vite application:

- **Entry point**: `src/main.tsx` renders the root App component
- **Main component**: `src/App.tsx` contains a simple counter demo
- **Build tool**: Vite with React plugin for fast development and HMR
- **TypeScript**: Uses project references with separate configs for app (`tsconfig.app.json`) and build tools (`tsconfig.node.json`)
- **Linting**: ESLint with TypeScript, React Hooks, and React Refresh plugins

## Key Files

- `src/App.tsx` - Main application component
- `src/main.tsx` - Application entry point
- `vite.config.ts` - Vite configuration
- `eslint.config.js` - ESLint configuration using flat config format
- `tsconfig.json` - TypeScript project references configuration