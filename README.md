# Cocktail Finder

A React and Vite recipe finder for the IITU Front-end Development course. Recipes and drink photography come from [TheCocktailDB](https://www.thecocktaildb.com/). The hero uses an Unsplash image.

## Run the downloaded ZIP on Windows

1. Extract the entire ZIP.
2. Open the `cocktail-finder` folder and double-click `START-WINDOWS.cmd`.
3. Keep the terminal window open. If your browser does not open, copy the local URL printed there.

The included build needs Node.js. It needs an internet connection to load live recipes and images. The contact form demonstrates client-side validation.

## Open the source in VS Code

Use Node.js 22.12+ or 24 LTS for development. Open the project folder and run:

```sh
npm ci
npm start
```

```sh
npm test
npm run lint
npm run build
```

You can also run the included build on other platforms with `node scripts/serve-build.mjs` and open the printed URL. To publish using Vercel, import the repository as a Vite project and deploy the output directory `dist`.
