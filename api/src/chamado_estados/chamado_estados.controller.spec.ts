import { Test, TestingModule } from '@nestjs/testing';
import { ChamadoEstadosController } from './chamado_estados.controller';
import { ChamadoEstadosService } from './chamado_estados.service';

describe('ChamadoEstadosController', () => {
  let controller: ChamadoEstadosController;
  let service: {
    getChamadoEstado: jest.Mock;
    changeChamadoEstado: jest.Mock;
    getChamadoEstadoAll: jest.Mock;
    insertChamadpEstado: jest.Mock;
    DeleteChamadoEstado: jest.Mock;
  };

  beforeEach(async () => {
    service = {
      getChamadoEstado: jest.fn(),
      changeChamadoEstado: jest.fn(),
      getChamadoEstadoAll: jest.fn(),
      insertChamadpEstado: jest.fn(),
      DeleteChamadoEstado: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ChamadoEstadosController],
      providers: [{ provide: ChamadoEstadosService, useValue: service }],
    }).compile();

    controller = module.get<ChamadoEstadosController>(ChamadoEstadosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should expose estadoService', () => {
    expect(controller.estadoService).toBe(service);
  });

  it('getChamadoEstado should be defined', () => {
    expect(controller.getChamadoEstado).toBeDefined();
    const result = controller.getChamadoEstado();
    expect(result).toBeUndefined();
  });

  it('changeChamadoEstado should be defined', () => {
    expect(() => controller.changeChamadoEstado()).not.toThrow();
  });

  it('getChamadoEstadoAll should be defined', () => {
    expect(() => controller.getChamadoEstadoAll()).not.toThrow();
  });

  it('insertChamadpEstado should be defined', () => {
    expect(() => controller.insertChamadpEstado()).not.toThrow();
  });

  it('DeleteChamadoEstado should be defined', () => {
    expect(() => controller.DeleteChamadoEstado()).not.toThrow();
  });
});
