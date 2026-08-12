import { Test, TestingModule } from '@nestjs/testing';
import { AuthGuard } from '../auth/auth.guard';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

const mockUsersService = {
  create: jest.fn(),
  findById: jest.fn(),
};

describe('UsersController', () => {
  let controller: UsersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: mockUsersService }],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<UsersController>(UsersController);
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('calls service.create and returns the created user', async () => {
      const dto: CreateUserDto = { name: 'John', email: 'john@example.com', password: 'secret123' };
      const expected = { id: 'uuid-1', name: 'John', email: 'john@example.com' };
      mockUsersService.create.mockResolvedValue(expected);

      const result = await controller.create(dto);

      expect(mockUsersService.create).toHaveBeenCalledWith(dto);
      expect(result).toEqual(expected);
    });
  });

  describe('getMe', () => {
    it('returns user data for the authenticated user', () => {
      const user = { id: 'uuid-1', name: 'John', email: 'john@example.com', password: 'hashed' };
      mockUsersService.findById.mockReturnValue(user);

      const result = controller.getMe({ sub: 'uuid-1', email: 'john@example.com' });

      expect(mockUsersService.findById).toHaveBeenCalledWith('uuid-1');
      expect(result).toEqual({ id: 'uuid-1', name: 'John', email: 'john@example.com' });
      expect(result).not.toHaveProperty('password');
    });

    it('returns undefined when user is not found', () => {
      mockUsersService.findById.mockReturnValue(undefined);

      const result = controller.getMe({ sub: 'unknown-id', email: 'unknown@example.com' });

      expect(result).toBeUndefined();
    });
  });
});
