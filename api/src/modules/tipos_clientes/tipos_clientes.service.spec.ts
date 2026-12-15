import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { TiposClientesService } from './tipos_clientes.service';
import { PrismaService } from 'src/modules/prisma/prisma.service';

describe('TiposClientesService', () => {
  let service: TiposClientesService;
  let prisma: {
    tipoCliente: { count: jest.Mock; create: jest.Mock; findUnique: jest.Mock };
  };

  beforeEach(async () => {
    prisma = {
      tipoCliente: {
        count: jest.fn(),
        create: jest.fn(),
        findUnique: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TiposClientesService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<TiposClientesService>(TiposClientesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('InitializingDefaultsValues', () => {
    it('should return early when count > 0', async () => {
      prisma.tipoCliente.count.mockResolvedValue(3);
      await service.InitializingDefaultsValues();
      expect(prisma.tipoCliente.count).toHaveBeenCalled();
      expect(prisma.tipoCliente.create).not.toHaveBeenCalled();
    });

    it('should create defaults when count is 0', async () => {
      prisma.tipoCliente.count.mockResolvedValue(0);
      prisma.tipoCliente.create.mockResolvedValue({});
      await service.InitializingDefaultsValues();
      expect(prisma.tipoCliente.create).toHaveBeenCalled();
    });
  });

  describe('findByCodigo', () => {
    it('should return id when found', async () => {
      prisma.tipoCliente.findUnique.mockResolvedValue({ id: 'uuid-1' });
      const result = await service.findByCodigo('cliente');
      expect(prisma.tipoCliente.findUnique).toHaveBeenCalledWith({
        where: { codigo: 'cliente' },
        select: { id: true },
      });
      expect(result).toBe('uuid-1');
    });

    it('should throw BadRequestException when not found', async () => {
      prisma.tipoCliente.findUnique.mockResolvedValue(null);
      await expect(service.findByCodigo('invalid')).rejects.toThrow(BadRequestException);
    });

    it('should throw when findUnique returns falsy (undefined)', async () => {
      prisma.tipoCliente.findUnique.mockResolvedValue(undefined);
      await expect(service.findByCodigo('x')).rejects.toThrow(BadRequestException);
    });
  });
});
