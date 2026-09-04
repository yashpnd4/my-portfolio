# 3D Portfolio

A personal portfolio built with modern web technologies, featuring a 3D interactive experience using React Three Fiber.

## Tech Stack

- **Framework**: [React](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **3D Graphics**: [Three.js](https://threejs.org/)
- **React 3D Renderer**: [React Three Fiber](https://r3f.docs.pmnd.rs/)
- **3D Helpers**: [Drei](https://github.com/pmndrs/drei)
- **Postprocessing**: [@react-three/postprocessing](https://github.com/pmndrs/react-postprocessing)

## Prerequisites

Before you begin, ensure you have met the following requirements:
- Node.js (v18 or higher recommended)
- npm or yarn or pnpm

## Installation

1. Clone the repository or extract the files.
2. Navigate to the project directory:
   ```bash
   cd portfolio
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
   *(or use `yarn install` / `pnpm install` depending on your package manager)*

## Running Locally

To start the development server with hot-module replacement (HMR), run:

```bash
npm run dev
```

Open your browser and visit `http://localhost:5173` (or the URL provided in the terminal) to view the portfolio.

## Building for Production

To create a production-ready build, run:

```bash
npm run build
```

This will generate an optimized build in the `dist` folder. You can preview the production build locally by running:

```bash
npm run preview
```
