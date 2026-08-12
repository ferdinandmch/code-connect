import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';

jest.mock('bcrypt', () => ({
  hash: jest.fn(),
  compare: jest.fn(),
}));

const mockUsersService = {
  findByEmail: jest.fn(),
};

const mockJwtService = {
  signAsync: jest.fn(),
};

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: mockUsersService },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('returns access_token when credentials are valid', async () => {
      const dto = { email: 'john@example.com', password: 'secret123' };
      const user = { id: 'uuid-1', name: 'John', email: dto.email, password: 'hashed_secret' };

      mockUsersService.findByEmail.mockReturnValue(user);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);
      mockJwtService.signAsync.mockResolvedValue('signed.jwt.token');

      const result = await service.login(dto);

      expect(mockUsersService.findByEmail).toHaveBeenCalledWith(dto.email);
      expect(bcrypt.compare).toHaveBeenCalledWith(dto.password, user.password);
      expect(mockJwtService.signAsync).toHaveBeenCalledWith(
        { sub: user.id, email: user.email },
        expect.objectContaining({ secret: expect.any(String) }),
      );
      expect(result).toEqual({ access_token: 'signed.jwt.token' });
    });

    it('throws UnauthorizedException when user is not found', async () => {
      mockUsersService.findByEmail.mockReturnValue(undefined);

      await expect(service.login({ email: 'unknown@example.com', password: 'secret' })).rejects.toThrow(
        UnauthorizedException,
      );
      expect(bcrypt.compare).not.toHaveBeenCalled();
    });

    it('throws UnauthorizedException when password does not match', async () => {
      const dto = { email: 'john@example.com', password: 'wrongpassword' };
      const user = { id: 'uuid-1', name: 'John', email: dto.email, password: 'hashed_secret' };

      mockUsersService.findByEmail.mockReturnValue(user);
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(service.login(dto)).rejects.toThrow(UnauthorizedException);
      expect(mockJwtService.signAsync).not.toHaveBeenCalled();
    });
  });
});
