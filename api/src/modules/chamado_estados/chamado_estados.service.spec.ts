import { Test, TestingModule } from '@nestjs/testing';
import { ChamadoEstadosService } from './chamado_estados.service';
import { ChamadoEstadosRepository } from './chamado_estados.repository';

describe('ChamadoEstadosService', () => {
  let service: ChamadoEstadosService;
  let repository: { findByComplet: jest.Mock,findAll: jest.Mock};

  beforeEach(async () => {
    // Cria um "repository fake" para não precisar de banco
    // Cada função é um jest.fn() que imita o repository real
    repository = {
      findByComplet: jest.fn().mockResolvedValue({ id: '1', codigo: 'aberto' }),
      changeChamadoEstado: jest.fn(),
      findAll: jest.fn(),
      createChamadoEstado: jest.fn(),
      delete: jest.fn(),
    } as any;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ChamadoEstadosService,
        { provide: ChamadoEstadosRepository, useValue: repository },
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
    it('deve chamar repository.findByComplet com o codigo certo', async () => {
      // Arrange: prepara o dado fake que o repository vai retornar
      const codigo = 'aguardando_aprovacao';
      repository.findByComplet.mockResolvedValue({ id: '1', codigo });

      // Act: chama o service igual chamaria no controller (codigo normal)
      const result = await service.getChamadoEstado(codigo);

      // Assert: verifica se chamou o repository certo e retornou o valor
      expect(repository.findByComplet).toHaveBeenCalledWith(codigo);
      expect(repository.findByComplet).toHaveBeenCalledTimes(1);
      expect(result).toEqual({ id: '1', codigo });
    });
  });

  describe("getChamadoEstadoAll",()=>{
    it("deve chamar repository.findAll e retornar todos chamado estado",async ()=>{
      const raw=[{id:"1"},{id:"4"}];
      repository.findAll.mockResolvedValue(raw);
      const result = await service.getChamadoEstadoAll();
      expect(repository.findAll).toHaveBeenCalled();
      expect(repository.findAll).toHaveBeenCalledTimes(1);
      expect(result).toEqual(raw);
    })
  })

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
