# User Management Dashboard

A responsive React dashboard to view, search, sort, filter, add, edit, and delete users using the JSONPlaceholder `/users` endpoint.

## Features

- Fetches users from `https://jsonplaceholder.typicode.com/users`.
- Displays users in a sortable table with:
  - ID
  - First Name
  - Last Name
  - Email
  - Department
- CRUD actions:
  - **Add** user (POST `/users`)
  - **Edit** user (GET `/users/:id` then PUT `/users/:id`)
  - **Delete** user (DELETE `/users/:id`)
- Search across first name, last name, email, and department.
- Filter popup for first name, last name, email, and department.
- Pagination with page sizes `10`, `25`, `50`, and `100`.
- Client-side form validation with inline error messages.
- API error handling and success toasts.
- Mobile-friendly responsive layout.

## Tech Stack

- React 19 + Vite
- Fetch API for backend calls
- Vitest + Testing Library for unit/component tests

## Project Structure

```text
src/
  components/
    ConfirmDialog.jsx
    FilterDialog.jsx
    PaginationControls.jsx
    ToastList.jsx
    Toolbar.jsx
    UserFormDialog.jsx
    UserTable.jsx
  constants/
    departments.js
  services/
    userService.js
    userService.test.js
  utils/
    userTransformers.js
    userTransformers.test.js
  App.jsx
  App.css
  index.css
```

## Setup and Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Open the local URL printed by Vite (typically `http://localhost:5173`).

## Testing

Run all tests:

```bash
npm run test
```

Watch mode:

```bash
npm run test:watch
```

## Validation Rules

- First name: required, minimum 2 characters, letters/spaces/hyphen/apostrophe only.
- Last name: required, minimum 2 characters, letters/spaces/hyphen/apostrophe only.
- Email: required, valid format, max length 254.
- Department: required.

## Assumptions

- JSONPlaceholder does not persist POST/PUT/DELETE changes.
- The app updates local state after successful API responses to simulate real CRUD behavior.
- The API does not provide departments; department values are assigned from a local department list.

## Challenges Faced

- **Non-persistent mock backend**: JSONPlaceholder responses are simulated and do not save changes server-side.
- **Combining data operations**: Search, filter, sort, and pagination must work together predictably and efficiently.
- **Good UX under async operations**: Required clear loading/error/success feedback and disabled actions during processing.

## Improvements Implemented

- Added success toasts for create, update, delete, and filter reset actions.
- Added stronger validation rules beyond basic required fields.
- Added component and utility unit tests for critical flows.
- Improved responsive styling for smaller screens and dialog actions.

## Future Improvements

- Add full integration test suite for complete CRUD user journeys.
- Replace JSONPlaceholder with a persistent backend.
- Add accessibility audit and keyboard interaction improvements for dialogs/table actions.

## Scripts

- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run oxlint
- `npm run test` - Run tests once
- `npm run test:watch` - Run tests in watch mode

## Submission

See [SUBMISSION.md](./SUBMISSION.md) for step-by-step instructions to complete all three submissions (deploy, GitHub + Drive ZIP, screen recording).
