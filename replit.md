# Overview

This project is "The Forgotten Hospital," a psychological horror game built using Phaser.js for the game engine and Express.js for the backend. The game follows Dr. Sarah Chen, a psychiatrist investigating the mysterious disappearance of her colleague June Morrison at Mercy General Hospital. Players navigate through a dark, atmospheric hospital environment while being stalked by supernatural entities and uncovering evidence to solve the mystery.

The application combines a traditional web stack (Express backend, React frontend components) with a Phaser.js game engine that takes over the main application flow. The game features procedural scares, atmospheric audio, visual effects, and an evidence collection system.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The project uses a hybrid approach combining React and Phaser.js:
- **Phaser.js Game Engine**: Handles the core game logic, scenes, physics, and rendering
- **React Components**: Provides UI overlays and interfaces when needed
- **Vite Build System**: Manages bundling and development server with TypeScript support
- **Tailwind CSS**: Handles styling for React components and UI elements

The main game entry point is `src/main.ts` which initializes the Phaser game with multiple scenes (Boot, Menu, Prologue, HospitalEntry, EvidenceBoard). The React components in `client/src` are minimal and primarily serve as fallbacks or overlay interfaces.

## Backend Architecture
- **Express.js Server**: Provides API endpoints and serves static files
- **TypeScript**: Used throughout for type safety
- **Modular Route System**: Routes are registered through a central system in `server/routes.ts`
- **Memory Storage**: Currently uses in-memory storage with an interface that can be swapped for database implementations
- **Development Integration**: Vite middleware integration for hot reloading during development

## Game Architecture
The Phaser.js game is organized into several key systems:
- **Scene Management**: Separate scenes for different game states (boot, menu, gameplay, evidence)
- **Systems Architecture**: Modular systems for camera effects, scare management, audio, and AI behavior
- **Entity System**: Ghost entities (like June) with AI behaviors and vent navigation
- **Physics Integration**: Arcade physics for player movement and collision detection

## Data Storage Solutions
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect
- **Schema Definition**: Centralized schema definitions in `shared/schema.ts`
- **Development Storage**: In-memory storage implementation for development
- **Database Migrations**: Drizzle handles schema migrations in the `migrations` directory

## Audio and Visual Effects
- **Procedural Graphics**: Canvas-based generation for ghost faces and visual effects
- **Audio System**: Web Audio API integration with spatial audio effects
- **Camera Effects**: Custom camera shake, vignette, and chromatic aberration effects
- **Shader Support**: GLSL shader support through Vite plugin for advanced visual effects

## Game Systems
- **Scare Director**: AI system that manages when and how to trigger scares based on player behavior
- **Vent Graph**: Pathfinding system for AI entities to navigate through ventilation systems
- **Evidence System**: Collectible evidence items that build the game's narrative
- **Atmospheric Controls**: Dynamic lighting, sound dampening, and visual distortion effects

# External Dependencies

## Game Engine and Graphics
- **Phaser.js**: Core game engine for 2D game development
- **React Three Fiber & Drei**: 3D graphics support for enhanced visual effects
- **GLSL Shaders**: Custom shader support for advanced visual effects

## UI and Styling
- **Radix UI**: Comprehensive component library for accessible UI elements
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for UI elements

## Backend Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe database operations and migrations

## Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS & Autoprefixer**: CSS processing and vendor prefixing

## Audio Assets
- **Pixabay**: Creative Commons audio clips for atmospheric sounds, stings, and ambient effects
- **Web Audio API**: For audio processing and spatial audio effects

## State Management
- **Zustand**: Lightweight state management for React components
- **TanStack Query**: Server state management and caching

The application architecture supports both the interactive game experience through Phaser.js and traditional web application features through the Express/React stack, allowing for a seamless blend of game and web technologies.