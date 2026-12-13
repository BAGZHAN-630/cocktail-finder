# Cocktail Finder

IITU · SFT6311 Front-end Development · React 19 and Vite 7

Home hosts can browse by first letter, search by name, filter drinks by category and alcohol type, sort results and save recipes in this browser. Try opening a Mojito, switching to Instructions and saving it. The Contact page validates input locally and never delivers a message.

![Home page](docs/home1280.png)
![Recipe catalogue](docs/catalog1280.png)
![Keyboard focus on the Instructions tab](docs/keyboard.png)

## Run from GitHub

Use Node.js 22.12+ or Node 24 with npm. Live data and photography need internet access. In a terminal run

```sh
git clone https://github.com/BAGZHAN-630/cocktail-finder.git
cd cocktail-finder
npm install
npm start
```

Use the printed Vite URL. On Windows PowerShell use `npm.cmd` in place of `npm` if script execution is blocked. GitHub's Download ZIP contains source only. Extract it and start at the install step inside the folder containing package.json.

## Run the separate Windows package with dist

Extract the entire release ZIP. With Node installed, double-click START-WINDOWS.cmd and keep the terminal open. If the browser does not open, use the printed loopback URL. The launcher serves dist without installing packages. On other systems use `node scripts/serve-build.mjs`. To use the launcher from source, install dependencies and run `npm run build` first. Rebuild after source changes.

## Verification

```sh
npm test
npm run lint
npm run build
npm run preview
```

On 13 December 2026, 11 Vitest checks passed (3 utility, 3 component, 5 interaction), ESLint passed and Vite built dist. Local Chrome Lighthouse 13.8.0 Accessibility scored 100 on all six routes below, using 11000 for details and /missing for the fallback. At 360, 768 and 1280 CSS pixels all 18 document widths matched the viewport. [Mobile example](docs/recipe360.png) · [Keyboard validation](docs/invalid.png)

Try Tab and Enter on the skip link, Space on the heart, then arrow keys, Home and End on the tabs. On Contact, leave a one-letter name, use Shift+Tab to fix it, complete the form and press Enter. Focus returns to Full Name.

## Routes

| Path | Screen |
| --- | --- |
| / | Home, featured drinks and a random pick |
| /cocktails | Search, A–Z browsing, filters and sorting |
| /cocktails/:id | Ingredients, instructions and information |
| /favourites | Saved drinks, remove and clear |
| /contact | Controlled validation demo |
| * | 404 with a home link |

## Responsibilities

The pair confirmed the following division of responsibility. Git authorship is recorded separately in the commit history.

| Requirement | Owner | Implementation |
| --- | --- | --- |
| F1 | Orazbek Bagzhan (BAGZHAN-630) | Header, Footer, Hero, SearchBar, Filters, CocktailList, CocktailCard, FavouriteButton and shared feedback components |
| F2 | Orazbek Bagzhan | Search, category, alcohol type, sorting and favourites via state hooks |
| F3 | Orazbek Bagzhan | Fetch effects, abort cleanup and debounce timer cleanup |
| F4 | Orazbek Bagzhan | AppProvider shares theme and favourites across routes |
| F5 | Orazbek Bagzhan | BrowserRouter, navigation, detail parameter and fallback |
| F6 | Orazbek Bagzhan | Contact fields, inline errors, disabled submit and local success |
| F7 | Kuralbek Dauren (Kuralbek-Dauren) | TheCocktailDB requests, loading, failures and empty responses |
| F8 | Kuralbek Dauren | Reusable useFetch and useLocalStorage |
| F9 | Kuralbek Dauren | Debounced queries, memoized filtering and memoized cards |
| F10 | Kuralbek Dauren | Compound Tabs and Tabs.Tab with keyboard selection |
| F11 | Kuralbek Dauren | Responsive CSS grids and wrapping controls |
| F12 | Kuralbek Dauren | Semantic landmarks, skip link, visible focus, alt text and theme contrast |

## Hosting and credits

Use the local run for the defense until a public URL is verified. Vercel required an account login and declined temporary deployment. Import this repository as Vite, build with `npm run build`, serve dist and retain vercel.json for SPA deep links. Verify /cocktails/11000 in a fresh browser and reload it.

- React and React DOM render the interface. React Router DOM v6 handles navigation. Lucide React supplies icons. Styling uses plain CSS.
- [TheCocktailDB](https://www.thecocktaildb.com/api.php) supplies recipes and drink photos via the educational v1/1 endpoints search.php (s or f), lookup.php (i) and random.php. The catalogue filters the returned set. [Unsplash](https://images.unsplash.com/photo-1470337458703-46ad1756a187) supplies the hero photograph.
- Vite and its React plugin provide development and builds. Vitest, jsdom and Testing Library (React, user-event, jest-dom) support tests. ESLint uses the JS, React, hooks and refresh packages plus globals. Chrome Lighthouse and Playwright were used for external checks.
- OpenAI Codex assisted with review, accessibility and error handling changes, regression tests, browser checks, documentation and defense materials. Both students should review and explain the code they present. Any additional earlier template or snippet sources remain to be confirmed by the pair.
