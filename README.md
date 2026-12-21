# Bootcamp Directory

A responsive React directory for browsing bootcamp students. Search by student name or course to find learners instantly.

## Features

- 12 sample student profiles with locally generated initials avatars
- Live, case-insensitive search with clear and no-results states
- Responsive student cards with email, course, and student ID

## Getting started

**Prerequisite:** Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/   Reusable directory components
  data/         Sample student records
  styles/       Global and component styles
  App.jsx       Search state and filtered directory
  main.jsx      Application entry point
```
