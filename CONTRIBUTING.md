# Contributing to EMDR BLS

Thank you for your interest in contributing to this clinical EMDR BLS application!

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/[your-username]/emdr-bls.git`
3. Create a feature branch: `git checkout -b feature/your-feature-name`
4. Set up environment: Copy `.env.example` to `.env.local` and fill in values
5. Install dependencies: `npm install`
6. Start dev server: `npm run dev`

## Development Workflow

- Make your changes in the feature branch
- Test thoroughly before committing
- Commit with clear, descriptive messages
- Push to your fork
- Submit a pull request to `main` with a detailed description

## Code Style

- Use TypeScript for all new code
- Follow the existing code style (Tailwind for CSS, React hooks)
- No comments unless the "why" is non-obvious
- Write tests for new features (when available)

## Clinical Considerations

This is a medical/therapeutic tool. Any changes should:
- Not alter core BLS timing/precision
- Preserve user privacy and data security
- Maintain HIPAA compliance
- Include clear warnings if changing behavior

## Testing

- Always test BLS functionality manually (go to /test-bls)
- Verify dashboard flows with test client creation
- Check responsive design on mobile
- Test audio on different devices

## Pull Request Guidelines

- Keep PRs focused on a single feature or fix
- Include a clear description of what changed and why
- Reference any related issues
- Ensure CI checks pass
- Request review from maintainers

## Questions?

Open an issue or reach out to the maintainers.

---

Thanks for helping make EMDR BLS better for therapists and clients!
