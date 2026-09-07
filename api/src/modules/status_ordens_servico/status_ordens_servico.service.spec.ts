import { Test, TestingModule } from '@nestjs/testing';
import { StatusOrdensServicoService } from './status_ordens_servico.service';
import { PrismaService } from 'src/modules/prisma/prisma.service';

describe('StatusOrdensServicoService', () => {
  let service: StatusOrdensServicoService;
  let prisma: { statusOrdemServico: { count: jest.Mock; create: jest.Mock } };

  beforeEach(async () => {
    prisma = { statusOrdemServico: { count: jest.fn(), create: jest.fn() } };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StatusOrdensServicoService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<StatusOrdensServicoService>(StatusOrdensServicoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('InitializingDefaultsValues', () => {
    it('should skip creation when already initialized', async () => {
      prisma.statusOrdemServico.count.mockResolvedValue(5);
      await service.InitializingDefaultsValues();
      expect(prisma.statusOrdemServico.create).not.toHaveBeenCalled();
    });

    it('should create defaults when count is 0', async () => {
      prisma.statusOrdemServico.count.mockResolvedValue(0);
      prisma.statusOrdemServico.create.mockResolvedValue({});
      await service.InitializingDefaultsValues();
      expect(prisma.statusOrdemServico.create).toHaveBeenCalled();
    });
  });
});
