# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [1.0.0](https://github.com/stephenrice1/campfire-shared/releases/tag/v1.0.0) (2025-01-18)

### Features

* **types**: Initial release of shared types package
* **security**: Implemented type security guidelines and admin type isolation
* **coordination**: Added multi-repository coordination rules
* **automation**: Added automated type generation and versioning

### Documentation

* **README**: Added comprehensive documentation
* **rules**: Added multi-repository architecture guidelines
* **security**: Added type security guidelines

### Build System

* **scripts**: Added build automation and testing scripts
* **versioning**: Added semantic versioning support
* **changelog**: Added automated changelog generation

---

## Development Guidelines

### Commit Message Format

This project uses [Conventional Commits](https://www.conventionalcommits.org/) for commit messages. The format is:

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### Types

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation only changes
- **style**: Changes that do not affect the meaning of the code
- **refactor**: A code change that neither fixes a bug nor adds a feature
- **perf**: A code change that improves performance
- **test**: Adding missing tests or correcting existing tests
- **chore**: Changes to the build process or auxiliary tools

### Scopes

- **types**: Changes to type definitions
- **security**: Security-related changes
- **coordination**: Multi-repository coordination changes
- **automation**: Build and automation changes
- **docs**: Documentation changes

### Examples

```
feat(types): add user preferences interface
fix(security): prevent admin type leakage to mobile app
docs(coordination): update migration coordination guidelines
chore(automation): add automated type generation
```

### Breaking Changes

Breaking changes should be indicated with `BREAKING CHANGE:` in the commit footer:

```
feat(types): add required field to User interface

BREAKING CHANGE: User interface now requires 'email_verified' field
```

### Version Bumping

- **patch**: Bug fixes, documentation updates
- **minor**: New features, new types (backward compatible)
- **major**: Breaking changes, major refactoring

### Release Process

1. Make changes and commit with conventional commit format
2. Run `npm run version:patch|minor|major` to bump version
3. The preversion script will:
   - Generate types from Supabase
   - Build the package
   - Generate changelog
4. The postversion script will:
   - Push changes to git
   - Push tags to git
5. Notify other repositories of the new version

### Multi-Repository Coordination

When making changes that affect other repositories:

1. **Update shared types** with backward compatibility
2. **Test changes** in both mobile and admin apps
3. **Update documentation** for breaking changes
4. **Notify other teams** of new version
5. **Coordinate deployment** across repositories

### Security Guidelines

- Never expose admin types to mobile app
- Always validate shared types for security
- Use proper type isolation between repositories
- Document security implications of changes

### Type Generation

Types are automatically generated from Supabase schema:

- **Local development**: `npm run generate:types -- --local`
- **Remote schema**: `npm run generate:types -- --remote`
- **Force regeneration**: `npm run generate:types -- --force`

### Testing

Before releasing new versions:

1. **Build package**: `npm run build`
2. **Type check**: `npm run type-check`
3. **Test in mobile app**: `npm run sync-shared` in mobile repo
4. **Test in admin app**: `npm run sync-shared` in admin repo
5. **Validate security**: Ensure no admin types leak to mobile

### Common Commands

```bash
# Generate types from Supabase
npm run generate:types

# Build package
npm run build

# Type check
npm run type-check

# Version bumping
npm run version:patch
npm run version:minor
npm run version:major

# Generate changelog
npm run changelog

# Clean build
npm run build:clean
```

### Troubleshooting

#### Type Generation Issues

- Ensure Supabase CLI is installed: `npm install -g supabase`
- Check environment variables are set correctly
- Verify Supabase project is accessible
- Check local Supabase is running for local generation

#### Build Issues

- Run `npm run clean` to clear build artifacts
- Check TypeScript configuration
- Verify all dependencies are installed
- Check for syntax errors in type definitions

#### Version Issues

- Ensure git is clean before versioning
- Check conventional commit format
- Verify changelog generation works
- Test in both repositories after versioning

#### Security Issues

- Review type exports for admin data
- Check mobile app can't access admin types
- Validate RLS policies are properly defined
- Ensure sensitive data is not exposed

### Support

For issues with shared types:

1. Check this changelog for recent changes
2. Review multi-repository coordination rules
3. Check type security guidelines
4. Test in both mobile and admin repositories
5. Create issue in shared types repository

### Contributing

When contributing to shared types:

1. Follow conventional commit format
2. Ensure backward compatibility
3. Test changes in both repositories
4. Update documentation
5. Follow security guidelines
6. Coordinate with other teams


