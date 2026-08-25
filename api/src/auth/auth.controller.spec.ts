import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  let service: { sing_in: jest.Mock; sing_up: jest.Mock };

  beforeEach(async () => {
    service = {
      sing_in: jest.fn(),
      sing_up: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: service }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('singin POST /sing_in', () => {
    it('should delegate to authservice.sing_in', async () => {
      const dto = { email: 'a@a.com', password: '123' } as any;
      const expected = { acessToken: 'token' };
      service.sing_in.mockResolvedValue(expected);

      const result = await controller.singin(dto);

      expect(service.sing_in).toHaveBeenCalledWith(dto);
      expect(result).toBe(expected);
    });

    it('should propagate errors from service', async () => {
      const dto = { email: 'a@a.com', password: 'wrong' } as any;
      service.sing_in.mockRejectedValue(new Error('invalid'));
      await expect(controller.singin(dto)).rejects.toThrow('invalid');
    });
  });

  describe('singup POST /sing_up', () => {
    it('should delegate to authservice.sing_up', async () => {
      const dto = { email: 'a@a.com', password: '123', nome: 'John', papel: 'cliente' } as any;
      const expected = { id: '1' };
      service.sing_up.mockResolvedValue(expected);

      const result = await controller.singup(dto);

      expect(service.sing_up).toHaveBeenCalledWith(dto);
      expect(result).toBe(expected);
    });

    it('should propagate errors', async () => {
      service.sing_up.mockRejectedValue(new Error('taken'));
      await expect(controller.singup({} as any)).rejects.toThrow('taken');
    });
  });
});
