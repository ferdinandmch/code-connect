import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import { AuthGuard } from './auth.guard';

const mockJwtService = {
  verifyAsync: jest.fn(),
};

function createMockExecutionContext(authorizationHeader?: string): ExecutionContext {
  const mockRequest = {
    headers: { authorization: authorizationHeader },
    user: undefined as unknown,
  };
  return {
    switchToHttp: () => ({ getRequest: () => mockRequest }),
  } as ExecutionContext;
}

describe('AuthGuard', () => {
  let guard: AuthGuard;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthGuard,
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    guard = module.get<AuthGuard>(AuthGuard);
    jest.clearAllMocks();
  });

  it('returns true and attaches payload to request when token is valid', async () => {
    const payload = { sub: 'uuid-1', email: 'john@example.com' };
    const context = createMockExecutionContext('Bearer valid.jwt.token');
    mockJwtService.verifyAsync.mockResolvedValue(payload);

    const result = await guard.canActivate(context);
    const request = context.switchToHttp().getRequest<{ user: typeof payload }>();

    expect(result).toBe(true);
    expect(mockJwtService.verifyAsync).toHaveBeenCalledWith('valid.jwt.token', expect.objectContaining({ secret: expect.any(String) }));
    expect(request.user).toEqual(payload);
  });

  it('throws UnauthorizedException when Authorization header is missing', async () => {
    const context = createMockExecutionContext(undefined);

    await expect(guard.canActivate(context)).rejects.toThrow(UnauthorizedException);
    expect(mockJwtService.verifyAsync).not.toHaveBeenCalled();
  });

  it('throws UnauthorizedException when token type is not Bearer', async () => {
    const context = createMockExecutionContext('Basic sometoken');

    await expect(guard.canActivate(context)).rejects.toThrow(UnauthorizedException);
    expect(mockJwtService.verifyAsync).not.toHaveBeenCalled();
  });

  it('throws UnauthorizedException when token is invalid or expired', async () => {
    const context = createMockExecutionContext('Bearer invalid.token');
    mockJwtService.verifyAsync.mockRejectedValue(new Error('invalid signature'));

    await expect(guard.canActivate(context)).rejects.toThrow(UnauthorizedException);
  });
});
