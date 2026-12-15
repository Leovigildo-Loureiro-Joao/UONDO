import { Test, TestingModule } from '@nestjs/testing';
import { StatusOrcamentosService } from './status_orcamentos.service';
import { PrismaService } from 'src/modules/prisma/prisma.service';

describe('StatusOrcamentosService', () => {
  let service: StatusOrcamentosService;
  let prisma: { statusOrcamento: { count: jest.Mock; create: jest.Mock } };

  beforeEach(async () => {
    prisma = { statusOrcamento: { count: jest.fn(), create: jest.fn() } };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StatusOrcamentosService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<StatusOrcamentosService>(StatusOrcamentosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('InitializingDefaultsValues', () => {
    it('should not create when count > 0', async () => {
      prisma.statusOrcamento.count.mockResolvedValue(2);
      await service.InitializingDefaultsValues();
      expect(prisma.statusOrcamento.create).not.toHaveBeenCalled();
    });

    it('should create defaults when count is 0', async () => {
      prisma.statusOrcamento.count.mockResolvedValue(0);
      prisma.statusOrcamento.create.mockResolvedValue({});
      await service.InitializingDefaultsValues();
      expect(prisma.statusOrcamento.create).toHaveBeenCalled();
    });

    it('should handle empty defaults gracefully', async () => {
      prisma.statusOrcamento.count.mockResolvedValue(0);
      prisma.statusOrcamento.create.mockResolvedValue({});
      await expect(service.InitializingDefaultsValues()).resolves.toBeUndefined();
    });
  });
});
