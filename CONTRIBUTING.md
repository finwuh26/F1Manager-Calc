# Contributing to F1 Manager Setup Calculator

Thank you for your interest in contributing to F1 Manager Setup Calculator!

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/F1Manager-Calc.git`
3. Install dependencies: `npm install`
4. Copy `.env.example` to `.env.local` and configure your environment variables
5. Start the development server: `npm run dev`

## Development

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Project Structure

```
/components    - React components
/pages         - Next.js pages
/styles        - Global styles
/libs          - Utility libraries and Redux logic
/consts        - Constants and configuration
/public        - Static assets
```

### Running Locally

```bash
npm run dev     # Start development server on http://localhost:3000
npm run build   # Build for production
npm run start   # Start production server
npm run lint    # Run ESLint
```

### Code Style

- This project uses ESLint for linting
- Follow existing code patterns
- Use TypeScript where possible
- Write clear, descriptive commit messages

### Making Changes

1. Create a new branch: `git checkout -b feature/your-feature-name`
2. Make your changes
3. Test your changes thoroughly
4. Run linter: `npm run lint`
5. Build the project: `npm run build`
6. Commit your changes with a clear message
7. Push to your fork
8. Open a Pull Request

### Pull Request Guidelines

- Provide a clear description of the changes
- Reference any related issues
- Ensure all tests pass
- Keep PRs focused on a single feature or fix
- Update documentation if needed

## Reporting Issues

- Use the GitHub issue tracker
- Provide a clear description
- Include steps to reproduce
- Include browser/OS information if relevant

## Code of Conduct

- Be respectful and inclusive
- Help others in the community
- Focus on constructive feedback

## Questions?

Join our [Discord](https://discord.gg/u46QWWaNfV) for discussions and help.

## License

By contributing, you agree that your contributions will be licensed under the same license as the project.
