# React Protected Routes

A React + Vite app that shows how to protect routes with `react-router` and manage basic authentication state with Redux Toolkit.

The project includes a login page, guarded pages, a logout flow, and a shared navigation bar. It is a good starter example for learning client-side route protection in React.

## Features

- Login form with email and password inputs
- Protected routes using a reusable `ProtectedRoute` component
- Global auth state managed with Redux Toolkit
- Navigation between public and private pages
- Logout flow that clears user state
- Responsive UI pages for home, dashboard, actions, settings, and logout screens

## Tech Stack

- React 18
- Vite
- React Router
- Redux Toolkit
- React Redux
- Lucide React
- CSS

## App Flow

1. The user opens the app and lands on the login page.
2. After submitting the form, the email and password are stored in Redux state.
3. Protected pages are unlocked only when user data exists in the store.
4. Visiting logout clears the stored user data.
5. After logout, the user is taken to the post-logout confirmation screen.

## Protected Routes

The following routes are wrapped by `ProtectedRoute`:

- `/home`
- `/dashboard`
- `/actions`
- `/settings`

Public routes:

- `/`
- `/login`
- `/logout`
- `/post-logout`

## Project Structure

```text
src/
  Components/
    Actions.jsx
    Dashboard.jsx
    Homepage.jsx
    LoginPage.jsx
    Logout.jsx
    PostLogout.jsx
    Settings.jsx
  slice/
    userSlice.jsx
  store/
    userStore.js
  App.jsx
  Navbar.jsx
  ProtectedRoute.jsx
  main.jsx
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Then open the local Vite URL shown in the terminal, usually `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Authentication Note

This app uses a simple demo authentication flow. User credentials are stored only in Redux state on the client side, and there is no backend API, token handling, or persistent session storage.

For a real production app, you would usually add:

- Backend authentication
- Secure token or session handling
- Form validation
- Route redirects based on real auth status
- Persistent login state

## Key Files

- `src/ProtectedRoute.jsx` handles route guarding
- `src/slice/userSlice.jsx` defines login/logout reducers
- `src/store/userStore.js` configures the Redux store
- `src/Components/LoginPage.jsx` handles sign-in UI and dispatches login data
- `src/App.jsx` defines public and protected routes

## Future Improvements

- Add form validation and error messages
- Persist login state with local storage or cookies
- Replace mock login with API-based authentication
- Hide navbar actions when the user is logged out
- Add unit tests for route protection and auth state changes

## License

This project is for learning and demo purposes.
