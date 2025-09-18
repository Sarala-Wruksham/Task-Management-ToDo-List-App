# Task Manager – Frontend Only

A fully functional Angular app simulating a complete task manager with no backend.

## Quick start

```bash
npm install
npm start
# open http://localhost:4200
```

## Demo credentials

- Admin: email `admin123@gmail.com`, password `Admin123`
- Users: sign up on `/user/signup` and then log in

## Features

- User signup/login with localStorage persistence
- Admin login + protected admin routes
- Tasks CRUD (create, list, edit, delete) persisted to localStorage
- Reactive forms, toast notifications, animated UI, dark mode

## Main routes

- `/user/signup` – create account (name, email, password)
- `/user/login` – login
- `/user/landingpage` – hero + nav
- `/user/tasklist` – list, edit, delete
- `/user/taskcreate` – create
- `/user/taskedit` – edit (query param `id`)
- `/user/account` – shows current user session
- `/admin/login`, `/admin/dashboard`, `/admin/systemlogs`

## Notes

- Frontend only: all data is stored in browser localStorage.
- Dark mode uses `document.documentElement.dataset['theme']` and CSS variables.
