# Tasty Recipes (React)

A recipe website where you can search for recipes, read the ingredients and steps, and save your favorites.

This was a university course project for learning React.

## Features

- Search recipes by name
- Browse all recipes in a responsive grid
- Click a recipe to see its ingredients and instructions
- Save favorites, which stay saved in the browser after a refresh
- Clear messages while loading, when nothing is found, and when the connection fails

## Built with

- React 19 and Vite
- React Router for the pages
- React Context for the shared favorites
- Tailwind CSS
- [DummyJSON](https://dummyjson.com/docs/recipes) for the recipe data (no API key needed)

## Getting started

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Project structure

```
src/
  components/   Header, footer and recipe card
  context/      Favorites shared between pages
  pages/        Home, all recipes and favorites
```

## Author

Jona Imeri
