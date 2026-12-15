import { Test, TestingModule } from '@nestjs/testing';
import { ForbiddenException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { JsonWebTokenError } from '@nestjs/jwt';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { AuthService } from './auth.service';
import { PapeisUsuarioRepository } from 'src/modules/papeis_usuario/papeis_usuario.repository';
import { PerfilRepository } from 'src/modules/perfil/perfil.repository';
import * as argon from 'argon2';

jest.mock('argon2', () => ({
  verify: jest.fn(),
}));

describe('AuthService', () => {
  let service: AuthService;
  let configService: { get: jest.Mock };
  let jwtService: { signAsync: jest.Mock; verifyAsync: jest.Mock };
  let papelRepository: { findById: jest.Mock; findByCodigo: jest.Mock };
  let perfilRepository: { findByEmail: jest.Mock; createPerfil: jest.Mock };

  beforeEach(async () => {
    configService = { get: jest.fn().mockReturnValue('test-secret') };
    jwtService = { signAsync: jest.fn(), verifyAsync: jest.fn() };
    papelRepository = { findById: jest.fn(), findByCodigo: jest.fn() };
    perfilRepository = { findByEmail: jest.fn(), createPerfil: jest.fn() };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: ConfigService, useValue: configService },
        { provide: JwtService, useValue: jwtService },
        { provide: PapeisUsuarioRepository, useValue: papelRepository },
        { provide: PerfilRepository, useValue: perfilRepository },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    jest.clearAllMocks();
    configService.get.mockReturnValue('test-secret');
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('sing_in', () => {
    const dto = { email: 'test@test.com', password: '123456' } as any;

    it('should return acessToken on valid credentials', async () => {
      perfilRepository.findByEmail.mockResolvedValue({
        id: 'user-1',
        email: 'test@test.com',
        hash: 'hashed',
      });
      (argon.verify as jest.Mock).mockResolvedValue(true);
      jwtService.signAsync.mockResolvedValue('jwt-token');

      const result = await service.sing_in(dto);

      expect(perfilRepository.findByEmail).toHaveBeenCalledWith(dto.email);
      expect(argon.verify).toHaveBeenCalledWith('hashed', dto.password);
      expect(jwtService.signAsync).toHaveBeenCalledWith(
        { sub: 'user-1', email: 'test@test.com', table: 'perfil' },
        { secret: 'test-secret', expiresIn: '15m' },
      );
      expect(result).toEqual({ acessToken: 'jwt-token' });
    });

    it('should throw ForbiddenException when user not found', async () => {
      perfilRepository.findByEmail.mockResolvedValue(null);
      await expect(service.sing_in(dto)).rejects.toThrow(ForbiddenException);
    });

    it('should throw ForbiddenException when user has no hash', async () => {
      perfilRepository.findByEmail.mockResolvedValue({ id: '1', email: 'a@a.com', hash: null });
      await expect(service.sing_in(dto)).rejects.toThrow(ForbiddenException);
    });

    it('should throw ForbiddenException when user has no email', async () => {
      perfilRepository.findByEmail.mockResolvedValue({ id: '1', email: null, hash: 'h' });
      await expect(service.sing_in(dto)).rejects.toThrow(ForbiddenException);
    });

    it('should throw ForbiddenException when password invalid', async () => {
      perfilRepository.findByEmail.mockResolvedValue({ id: '1', email: 'a@a.com', hash: 'hash' });
      (argon.verify as jest.Mock).mockResolvedValue(false);
      await expect(service.sing_in(dto)).rejects.toThrow(ForbiddenException);
    });
  });

  describe('AllowSingUp', () => {
    it('should return true when papel is cliente', async () => {
      const result = await service.AllowSingUp({ papel: 'cliente' } as any);
      expect(result).toBe(true);
    });

    it('should delegate to AllowOtherAccounts when papel is not cliente', async () => {
      const dto = { papel: 'tecnico', auth_token: 'token' } as any;
      const spy = jest.spyOn(service as any, 'AllowOtherAccounts').mockResolvedValue(undefined);
      // Also need AllowTokenByPaper mock to avoid real call
      jest.spyOn(service as any, 'AllowTokenByPaper').mockResolvedValue(true);
      await service.AllowSingUp(dto);
      expect(spy).toHaveBeenCalledWith(dto);
    });
  });

  describe('AllowOtherAccounts', () => {
    it('should throw when auth_token missing', async () => {
      await expect(service.AllowOtherAccounts({ papel: 'admin' } as any)).rejects.toThrow(ForbiddenException);
    });

    it('should throw when AllowTokenByPaper returns false', async () => {
      jest.spyOn(service as any, 'AllowTokenByPaper').mockResolvedValue(false);
      await expect(
        service.AllowOtherAccounts({ papel: 'admin', auth_token: 'tok' } as any),
      ).rejects.toThrow(ForbiddenException);
    });

    it('should not throw when permission is true', async () => {
      jest.spyOn(service as any, 'AllowTokenByPaper').mockResolvedValue(true);
      await expect(
        service.AllowOtherAccounts({ papel: 'admin', auth_token: 'tok' } as any),
      ).resolves.toBeUndefined();
    });
  });

  describe('sing_up', () => {
    it('should create perfil when AllowSingUp passes', async () => {
      const dto = { papel: 'cliente', email: 'a@a.com' } as any;
      perfilRepository.createPerfil.mockResolvedValue({ id: '1', email: 'a@a.com' });
      const result = await service.sing_up(dto);
      expect(perfilRepository.createPerfil).toHaveBeenCalledWith(dto);
      expect(result).toEqual({ id: '1', email: 'a@a.com' });
    });

    it('should throw ForbiddenException on Prisma P2002', async () => {
      const dto = { papel: 'cliente' } as any;
      const prismaError = new PrismaClientKnownRequestError('msg', { code: 'P2002', clientVersion: '1' });
      perfilRepository.createPerfil.mockRejectedValue(prismaError);
      await expect(service.sing_up(dto)).rejects.toThrow(ForbiddenException);
      await expect(service.sing_up(dto)).rejects.toThrow('Credentials taken');
    });

    it('should throw ForbiddenException on JsonWebTokenError', async () => {
      const dto = { papel: 'cliente' } as any;
      perfilRepository.createPerfil.mockRejectedValue(new JsonWebTokenError('jwt malformed'));
      await expect(service.sing_up(dto)).rejects.toThrow(ForbiddenException);
    });

    it('should rethrow unknown errors', async () => {
      const dto = { papel: 'cliente' } as any;
      const err = new Error('unknown');
      perfilRepository.createPerfil.mockRejectedValue(err);
      await expect(service.sing_up(dto)).rejects.toThrow('unknown');
    });

    it('should handle ForbiddenException from AllowOtherAccounts wrapping JWT error', async () => {
      const dto = { papel: 'tecnico', auth_token: 'bad' } as any;
      jwtService.verifyAsync.mockRejectedValue(new JsonWebTokenError('invalid token'));
      await expect(service.sing_up(dto)).rejects.toThrow(ForbiddenException);
    });
  });

  describe('AllowTokenByPaper (private via sing_up flow)', () => {
    it('should return true when papel is administrador', async () => {
      jwtService.verifyAsync.mockResolvedValue({ email: 'admin@a.com' });
      papelRepository.findById.mockResolvedValue({ codigo: 'administrador' });
      const dto = { papel: 'tecnico', auth_token: 'valid-token' } as any;
      // Trigger via AllowOtherAccounts
      await expect(service.AllowOtherAccounts(dto)).resolves.toBeUndefined();
      expect(jwtService.verifyAsync).toHaveBeenCalledWith('valid-token', { secret: 'test-secret' });
      expect(papelRepository.findById).toHaveBeenCalledWith('admin@a.com');
    });

    it('should throw when papel is not administrador', async () => {
      jwtService.verifyAsync.mockResolvedValue({ email: 'user@a.com' });
      papelRepository.findById.mockResolvedValue({ codigo: 'tecnico' });
      const dto = { papel: 'tecnico', auth_token: 'token' } as any;
      await expect(service.AllowOtherAccounts(dto)).rejects.toThrow(ForbiddenException);
    });
  });
});
