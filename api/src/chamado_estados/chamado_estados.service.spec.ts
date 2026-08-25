import { Test, TestingModule } from '@nestjs/testing';
import { ChamadoEstadosService } from './chamado_estados.service';
import { ChamadosRepository } from '../chamados/chamados.repository';

describe('ChamadoEstadosService', () => {
  let service: ChamadoEstadosService;
  let repository: { findByCodigo: jest.Mock };

  beforeEach(async () => {
    repository = { findByCodigo: jest.fn().mockResolvedValue({ id: '1' }) };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ChamadoEstadosService,
        { provide: ChamadosRepository, useValue: repository },
      ],
    }).compile();

    service = module.get<ChamadoEstadosService>(ChamadoEstadosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should expose repository', () => {
    expect(service.repository).toBe(repository);
  });

  describe('getChamadoEstado', () => {
    it('should delegate to repository.findByCodigo', () => {
      service.getChamadoEstado('aguardando_aprovacao');
      expect(repository.findByCodigo).toHaveBeenCalledWith('aguardando_aprovacao');
    });

    it('should accept any codigo string', () => {
      service.getChamadoEstado('test-codigo');
      expect(repository.findByCodigo).toHaveBeenCalledWith('test-codigo');
    });
  });

  describe('stub methods', () => {
    it('changeChamadoEstado should be defined and not throw', () => {
      expect(() => service.changeChamadoEstado()).not.toThrow();
    });

    it('getChamadoEstadoAll should be defined and not throw', () => {
      expect(() => service.getChamadoEstadoAll()).not.toThrow();
    });

    it('insertChamadpEstado should be defined and not throw', () => {
      expect(() => service.insertChamadpEstado()).not.toThrow();
    });

    it('DeleteChamadoEstado should be defined and not throw', () => {
      expect(() => service.DeleteChamadoEstado()).not.toThrow();
    });
  });
});
