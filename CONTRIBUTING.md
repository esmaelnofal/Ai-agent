# Contributing to AI Study Assistant

Thank you for your interest in contributing! Here's how you can help.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Create a feature branch: `git checkout -b feature/your-feature`
4. Install dependencies: `npm install`
5. Start dev server: `npm run dev`

## Development Guidelines

### Code Style
- Use ES6+ features
- Follow the existing code structure
- Use meaningful variable and function names
- Add comments for complex logic

### Components
- Keep components small and focused
- Use functional components with hooks
- Export components as default
- Place styles inline using Tailwind classes

### Commits
- Write clear commit messages
- Reference issues if applicable
- Keep commits atomic (one feature per commit)

### Testing
- Test your changes before submitting
- Ensure no console errors
- Check responsiveness across devices

## Pull Request Process

1. Update README.md if needed
2. Run `npm run lint` to check code quality
3. Create a pull request with a clear title and description
4. Link any related issues
5. Wait for review and address feedback

## File Structure Guidelines

```
src/
├── components/        # Reusable UI components
├── hooks/            # Custom React hooks
├── context/          # React context providers
├── utils/            # Helper functions
├── config/           # Configuration files
├── styles/           # Global styles
└── App.jsx           # Main component
```

## Coding Standards

### Component Example
```javascript
import { useState } from 'react'

export default function MyComponent({ prop1, prop2 }) {
  const [state, setState] = useState(null)

  const handleClick = () => {
    setState(value => value + 1)
  }

  return (
    <div className="your-classes">
      {/* Component JSX */}
    </div>
  )
}
```

### Hook Example
```javascript
import { useState, useCallback } from 'react'

export function useMyHook() {
  const [state, setState] = useState(null)

  const myFunction = useCallback(() => {
    // Function logic
  }, [])

  return { state, myFunction }
}
```

## Reporting Issues

- Use clear, descriptive titles
- Include steps to reproduce
- Share error messages and screenshots
- Mention your browser and OS

## Questions?

Feel free to open an issue or discussion for any questions.

---

Happy Contributing! 🎉
