# @stephenrice1/shared-types

Secure shared types for Campfire applications.

## Overview

This package contains TypeScript type definitions that are safe to share between the Campfire mobile app and admin interface. It follows strict security guidelines to ensure that sensitive information is never exposed between applications.

## Security Principles

- ✅ **Safe to share**: User profiles, questions, responses, basic API structures
- ❌ **Never shared**: Admin permissions, authentication secrets, internal database tables
- 🔒 **Security isolation**: Admin types are defined locally in the admin repository

## Installation

Published to **GitHub Packages** (`npm.pkg.github.com`) from [`stephenrice1/campfire-shared`](https://github.com/stephenrice1/campfire-shared) under scope `@stephenrice1`.

In the consuming repo, point npm at the GitHub registry for this scope (no token in the file; use an environment variable):

```ini
@stephenrice1:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Then install a semver range:

```bash
npm install @stephenrice1/shared-types@^1.0.0
```

Use a personal access token with **`read:packages`** (install) or **`write:packages`** (publish) as appropriate. On Vercel and other hosts, set **`NODE_AUTH_TOKEN`** (or **`NPM_TOKEN`**) to that token.

For local development without the registry, you can still use:

```bash
npm install file:../campfire-shared
```

## Usage

### Basic Types

```typescript
import { User, UserProfile, ApiResponse } from '@stephenrice1/shared-types'

// Use shared types in your application
const user: User = {
  id: '123',
  email: 'user@example.com',
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z'
}

// API responses
const response: ApiResponse<User> = {
  data: user,
  success: true,
  message: 'User retrieved successfully'
}
```

### Database Types

```typescript
import { Database, TableRow, TableInsert } from '@stephenrice1/shared-types'

// Type-safe database operations
type UserRow = TableRow<'users'>
type UserInsert = TableInsert<'users'>

const newUser: UserInsert = {
  email: 'newuser@example.com'
}
```

### Type Guards

```typescript
import { isApiResponse, isErrorResponse } from '@stephenrice1/shared-types'

// Runtime type checking
if (isApiResponse(response)) {
  if (isErrorResponse(response)) {
    console.error('API Error:', response.error)
  } else {
    console.log('Success:', response.data)
  }
}
```

## Repository-Specific Extensions

### Mobile App Extensions

```typescript
// In campfire/src/types/index.ts
import { User } from '@stephenrice1/shared-types'

export interface MobileUser extends User {
  push_token?: string
  last_active?: string
}
```

### Admin App Extensions

```typescript
// In campfire-admin/src/types/index.ts
import { User } from '@stephenrice1/shared-types'

export interface AdminUser {
  id: string
  user_id: string
  role: 'super_admin' | 'admin' | 'analyst'
  permissions: string[]
  created_at: string
}
```

## Available Types

### User Types
- `User` - Basic user information
- `UserProfile` - Extended user profile
- `AuthUser` - Authenticated user (safe for sharing)
- `UserDemographics` - User demographic information

### Database Types
- `Database` - Public database schema
- `TableRow<T>` - Database table row type
- `TableInsert<T>` - Database table insert type
- `TableUpdate<T>` - Database table update type

### API Types
- `ApiResponse<T>` - Standard API response wrapper
- `PaginatedResponse<T>` - Paginated API response
- `ErrorResponse` - Error response format
- `SuccessResponse<T>` - Success response format
- `PaginationMeta` - Pagination metadata

### Utility Types
- `Optional<T, K>` - Make specific fields optional
- `RequiredFields<T, K>` - Make specific fields required
- `PartialExcept<T, K>` - Make all fields partial except specified ones

## Security Guidelines

### ✅ Safe to Add to Shared Types
- User profile information (name, email, basic demographics)
- Question and response structures
- Basic database table schemas (public tables only)
- API response formats
- Common utility types

### ❌ Never Add to Shared Types
- Admin-specific types (permissions, roles, admin users)
- Mobile-specific types (push tokens, device info)
- Sensitive database tables (admin_users, internal logs)
- Authentication secrets or tokens
- Internal API endpoints

## Development

### Building

```bash
npm run build
```

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

## Contributing

After cloning, run **`npm install`** then **`npm run build`** so `dist/` exists (install no longer runs a build automatically, so published installs stay reliable).

When adding new types to this package:

1. **Classify the type** as safe, unsafe, or conditional
2. **Get security review** for conditional types
3. **Add proper documentation** with JSDoc comments
4. **Test integration** in both repositories
5. **Update this README** if needed

## License

MIT — see [LICENSE](LICENSE).



