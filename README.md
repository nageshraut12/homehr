# SmartHRO Pro

A professional and international HR management system built with React, TypeScript, Vite, and Material-UI.

## Features

- **Dashboard**: Overview with colorful cards and charts
- **Employee Management**: Add, edit, delete employees with photo upload and status
- **Task Management**: Assign tasks to employees with status tracking
- **Attendance**: Date-wise tracking with calendar UI
- **Salary Module**: Monthly salary management with paid/pending status
- **Performance**: Employee performance scores and charts
- **Leaves**: Leave request management
- **AI Insights**: Automated insights based on data

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
```

## Technologies Used

- React 19
- TypeScript
- Vite
- Material-UI
- React Router
- Recharts
- Date-fns
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
