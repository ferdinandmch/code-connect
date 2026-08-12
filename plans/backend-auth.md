# Backend: Users + Auth (In-Memory)

## Context

The API (`apps/api/`) is a bare NestJS 11 starter with only a hello-world endpoint. We need to implement user registration, login, and a protected "get current user" endpoint — all with in-memory storage and Swagger docs.

## Endpoints

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| POST | /users | Register (name, email, password) | No |
| POST | /auth/login | Login (email, password) → JWT | No |
| GET | /users/me | Get logged-in user data | Yes (Bearer) |

## Dependencies to Install

```bash
pnpm add @nestjs/swagger @nestjs/jwt class-validator class-transformer bcrypt
pnpm add -D @types/bcrypt
```

No passport needed — we'll use the NestJS docs `CanActivate` guard pattern with `@nestjs/jwt` directly.

## Module Structure

```
src/
├── main.ts                          (add Swagger + ValidationPipe)
├── app.module.ts                    (import UsersModule, AuthModule)
├── users/
│   ├── users.module.ts
│   ├── users.controller.ts          (POST /users, GET /users/me)
│   ├── users.service.ts             (create, findByEmail, findById)
│   ├── users.repository.ts          (in-memory array)
│   ├── users.service.spec.ts        (unit tests)
│   ├── users.controller.spec.ts     (unit tests)
│   ├── dto/
│   │   ├── create-user.dto.ts
│   │   └── user-response.dto.ts
│   └── entities/
│       └── user.entity.ts
├── auth/
│   ├── auth.module.ts
│   ├── auth.controller.ts           (POST /auth/login)
│   ├── auth.service.ts              (validate + sign JWT)
│   ├── auth.service.spec.ts         (unit tests)
│   ├── auth.guard.ts                (CanActivate, extracts Bearer token)
│   ├── auth.guard.spec.ts           (unit tests)
│   ├── dto/
│   │   ├── login.dto.ts
│   │   └── login-response.dto.ts
│   └── decorators/
│       └── current-user.decorator.ts
```

## Key Decisions

- **Auth guard**: Custom `CanActivate` guard (NestJS 11 docs pattern) — extracts Bearer token, verifies with `JwtService.verifyAsync`, attaches payload to `request['user']`
- **Storage**: Plain array in `UsersRepository` injectable service
- **IDs**: `crypto.randomUUID()` (native, no extra dep)
- **Password hashing**: `bcrypt.hash(password, 10)` on register, `bcrypt.compare` on login
- **JWT payload**: `{ sub: user.id, email: user.email }`
- **JWT secret**: Hardcoded constant (acceptable for exercise)
- **Swagger**: Available at `/api/docs`, with `addBearerAuth()` for protected endpoints

## Error Handling

| Scenario | Status | Exception |
|----------|--------|-----------|
| Duplicate email | 409 | `ConflictException` |
| Bad credentials | 401 | `UnauthorizedException` |
| Missing/invalid JWT | 401 | `UnauthorizedException` (guard) |
| Validation failure | 400 | Automatic (ValidationPipe) |

## Unit Tests

Test files to create (co-located with source, following existing `*.spec.ts` convention):

### `src/users/users.service.spec.ts`

Mock `UsersRepository` (`jest.fn()` for `findByEmail`, `findById`, `create`) and `jest.mock('bcrypt')`.

| Test case | Expectation |
|-----------|-------------|
| `create` — success | hashes password, calls repository.create, returns `{ id, name, email }` (no password) |
| `create` — duplicate email | throws `ConflictException` (409) |
| `findByEmail` — delegates to repo | returns user or undefined |
| `findById` — delegates to repo | returns user or undefined |

### `src/users/users.controller.spec.ts`

Mock `UsersService`. Override `AuthGuard` with `{ canActivate: () => true }`.

| Test case | Expectation |
|-----------|-------------|
| `POST /users` — valid body | calls service.create, returns 201 |
| `GET /users/me` — authenticated | returns user data from service.findById |

### `src/auth/auth.service.spec.ts`

Mock `UsersService.findByEmail` and `JwtService.signAsync`. `jest.mock('bcrypt')`.

| Test case | Expectation |
|-----------|-------------|
| `login` — valid credentials | calls bcrypt.compare, signs JWT, returns `{ access_token }` |
| `login` — user not found | throws `UnauthorizedException` |
| `login` — wrong password | throws `UnauthorizedException` |

### `src/auth/auth.guard.spec.ts`

Mock `JwtService.verifyAsync`. Create mock `ExecutionContext` with configurable headers.

| Test case | Expectation |
|-----------|-------------|
| Valid Bearer token | verifies token, attaches payload to request, returns true |
| Missing Authorization header | throws `UnauthorizedException` |
| Invalid/expired token | throws `UnauthorizedException` |

### Mocking strategy

- Use `Test.createTestingModule` with manual mock providers (same pattern as existing `app.controller.spec.ts`)
- Mock `bcrypt` at module level: `jest.mock('bcrypt', () => ({ hash: jest.fn(), compare: jest.fn() }))`
- Mock `crypto.randomUUID` via `jest.spyOn(globalThis.crypto, 'randomUUID')`

## Implementation Order

1. ~~Install deps~~ ✅
2. ~~Create user entity + repository~~ ✅
3. ~~Create DTOs~~ ✅
4. ~~Create UsersService + UsersController~~ ✅
5. ~~Create AuthService + AuthGuard + AuthController + CurrentUser decorator~~ ✅
6. ~~Create modules~~ ✅
7. ~~Update AppModule + main.ts~~ ✅
8. **Create unit tests** (4 spec files listed above)
9. Run `pnpm api:test` and ensure all pass

## Verification

1. `pnpm api:test` — all unit tests pass
2. `pnpm api:dev` — server starts without errors
3. Open `http://localhost:3000/api/docs` — Swagger shows all 3 endpoints
4. POST /users with valid body → 201 + user data (no password)
5. POST /users with same email → 409
6. POST /auth/login with correct creds → 200 + `{ access_token }`
7. POST /auth/login with wrong password → 401
8. GET /users/me without token → 401
9. GET /users/me with valid Bearer token → 200 + user data
