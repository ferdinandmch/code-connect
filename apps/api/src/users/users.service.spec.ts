import { ConflictException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import { UsersRepository } from './users.repository';
import { UsersService } from './users.service';

jest.mock('bcrypt', () => ({
  hash: jest.fn(),
  compare: jest.fn(),
}));

const mockUsersRepository = {
  findByEmail: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
};

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: UsersRepository, useValue: mockUsersRepository },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('hashes password, creates user and returns response without password', async () => {
      const dto = { name: 'John', email: 'john@example.com', password: 'secret123' };
      const hashedPassword = 'hashed_secret';
      const createdUser = { id: 'uuid-1', name: dto.name, email: dto.email, password: hashedPassword };

      mockUsersRepository.findByEmail.mockReturnValue(undefined);
      (bcrypt.hash as jest.Mock).mockResolvedValue(hashedPassword);
      mockUsersRepository.create.mockReturnValue(createdUser);
      jest.spyOn(globalThis.crypto, 'randomUUID').mockReturnValue('uuid-1' as `${string}-${string}-${string}-${string}-${string}`);

      const result = await service.create(dto);

      expect(bcrypt.hash).toHaveBeenCalledWith(dto.password, 10);
      expect(mockUsersRepository.create).toHaveBeenCalledWith({
        id: 'uuid-1',
        name: dto.name,
        email: dto.email,
        password: hashedPassword,
      });
      expect(result).toEqual({ id: 'uuid-1', name: dto.name, email: dto.email });
      expect(result).not.toHaveProperty('password');
    });

    it('throws ConflictException when email is already registered', async () => {
      const dto = { name: 'John', email: 'john@example.com', password: 'secret123' };
      mockUsersRepository.findByEmail.mockReturnValue({ id: 'existing', email: dto.email });

      await expect(service.create(dto)).rejects.toThrow(ConflictException);
    });
  });

  describe('findByEmail', () => {
    it('delegates to repository and returns the user', () => {
      const user = { id: 'uuid-1', name: 'John', email: 'john@example.com', password: 'hashed' };
      mockUsersRepository.findByEmail.mockReturnValue(user);

      expect(service.findByEmail('john@example.com')).toBe(user);
      expect(mockUsersRepository.findByEmail).toHaveBeenCalledWith('john@example.com');
    });

    it('returns undefined when user is not found', () => {
      mockUsersRepository.findByEmail.mockReturnValue(undefined);

      expect(service.findByEmail('unknown@example.com')).toBeUndefined();
    });
  });

  describe('findById', () => {
    it('delegates to repository and returns the user', () => {
      const user = { id: 'uuid-1', name: 'John', email: 'john@example.com', password: 'hashed' };
      mockUsersRepository.findById.mockReturnValue(user);

      expect(service.findById('uuid-1')).toBe(user);
      expect(mockUsersRepository.findById).toHaveBeenCalledWith('uuid-1');
    });

    it('returns undefined when user is not found', () => {
      mockUsersRepository.findById.mockReturnValue(undefined);

      expect(service.findById('unknown-id')).toBeUndefined();
    });
  });
});
