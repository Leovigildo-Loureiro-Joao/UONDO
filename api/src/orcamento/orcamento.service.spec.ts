import { Test, TestingModule } from '@nestjs/testing';
import { OrcamentoService } from './orcamento.service';
import { OrcamentoRepository } from './orcamento.repository';

describe('OrcamentoService', () => {
  let service: OrcamentoService;
  let repository: { findByChamadoId: jest.Mock; findById: jest.Mock };

  beforeEach(async () => {
    repository = {
      findByChamadoId: jest.fn(),
      findById: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrcamentoService,
        { provide: OrcamentoRepository, useValue: repository },
      ],
    }).compile();

    service = module.get<OrcamentoService>(OrcamentoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('quantiaChamado', () => {
    it('should sum valorTotal from orcamentos', async () => {
      repository.findByChamadoId.mockResolvedValue([
        { valorTotal: { toNumber: () => 100.5 } },
        { valorTotal: { toNumber: () => 200 } },
        { valorTotal: { toNumber: () => 50.25 } },
      ]);

      const result = await service.quantiaChamado('chamado-1');
      expect(repository.findByChamadoId).toHaveBeenCalledWith('chamado-1');
      expect(result).toBeCloseTo(350.75);
    });

    it('should return 0 when no orcamentos', async () => {
      repository.findByChamadoId.mockResolvedValue([]);
      const result = await service.quantiaChamado('chamado-1');
      expect(result).toBe(0);
    });

    it('should handle single orcamento', async () => {
      repository.findByChamadoId.mockResolvedValue([{ valorTotal: { toNumber: () => 999.99 } }]);
      const result = await service.quantiaChamado('id');
      expect(result).toBe(999.99);
    });

    it('should propagate repository errors', async () => {
      repository.findByChamadoId.mockRejectedValue(new Error('db error'));
      await expect(service.quantiaChamado('id')).rejects.toThrow('db error');
    });
  });
});
