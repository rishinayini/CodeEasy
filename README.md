# CodeEasy

A small React app for browsing beginner-friendly competitive programming problems from the [Codeforces API](https://codeforces.com/apiHelp). Built for the React Demo App technical interview task.

## Features

- **Login page**: phone-number login with validation. The field is required, must start with the `+254` country code, and needs 9 digits after it. Login is mocked: only `+254712345678` is accepted. Errors are shown inline, and a successful login redirects to the main page.
- **Main page**: loads problems rated 1000 or below from `GET https://codeforces.com/api/problemset.problems`, most-solved first. The search bar filters live by name, problem ID (e.g. `4A`) or tag. You can also filter with topic chips, press `/` to jump to search, or use "Surprise me" to open a random problem.
- **Detail page**: shows a problem's rating, tags, contest, index and solve count, with a link to the full statement on Codeforces and links back to the main page.
- Loading (skeleton), error (with a "Try again" button), empty-search and not-found states.
- Login and theme are kept in `localStorage`. Signed-out users are redirected to `/login`.
- Light/dark mode toggle, responsive layout and accessible labels.

## Tech stack

| Concern | Choice |
| --- | --- |
| UI | React 19 (JavaScript, functional components, Hooks) |
| Routing | React Router |
| State | Context API (`AuthContext`, `ThemeContext`) plus a custom `useProblems` hook |
| Styling | Tailwind CSS v4, with design tokens from the Figma file in `src/index.css` |
| Build | Vite |
| Tests | Jest + React Testing Library |

## Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

Log in with **`+254712345678`**.

Other scripts:

```bash
npm test           # run the Jest test suite
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Project structure

```
src/
├── components/   # Reusable UI: Header, Footer, SearchBar, TopicFilter, ProblemRow,
│                 # ProblemSummary, ThemeToggle, StatusMessage, ProtectedRoute, CodeBackdrop
├── context/      # AuthContext (mock login + localStorage), ThemeContext (dark mode)
├── hooks/        # useProblems: loading / error / success state for the API call
├── pages/        # LoginPage, MainPage, DetailPage
├── services/     # codeforces.js: API call, response mapping, in-memory cache
├── utils/        # validatePhone, filterProblems, storage helpers
├── __tests__/    # Jest + React Testing Library tests
├── App.jsx       # Routes
└── main.jsx      # Providers + entry point
```

## Tests

The tests live in `src/__tests__/`:

- `validatePhone.test.js`: unit tests for the phone validation rules.
- `filterProblems.test.js`: unit tests for search and topic filtering.
- `LoginPage.test.jsx`: the required, country-code and unregistered-number errors, a successful login that redirects and saves to `localStorage`, and the error clearing when you edit the field.
- `MainPage.test.jsx`: the signed-out redirect, loading then loaded list, live search filtering, the empty result, the error state with retry, and the round trip to the detail page and back. The API service is mocked, so tests never hit the network.
- `ThemeToggle.test.jsx`: dark mode toggling and persistence.

## Notes and decisions

- **Why Codeforces instead of JSONPlaceholder?** The task allows any public REST API. Codeforces fits the design (a coding-practice catalog), needs no API key and allows browser requests.
- The full problem list is about 11k items. It's fetched once and cached in memory so the main and detail pages share it. A failed request isn't cached, so retrying makes a fresh call.
- The list renders the top 50 matches at a time to stay fast. Searching narrows it down.
- The Codeforces API doesn't provide problem statements, so the detail page links to the official statement.
