import { Test, TestingModule } from '@nestjs/testing';
import { ChamadosController } from './chamados.controller';
import { ChamadosService } from './chamados.service';

describe('ChamadosController', () => {
  let controller: ChamadosController;
  let service: {
    abrirChamado: jest.Mock;
    getChamadoClienteView: jest.Mock;
    authenticChamado: jest.Mock;
    getAllChamados: jest.Mock;
    getByIdChamado: jest.Mock;
  };

  beforeEach(async () => {
    service = {
      abrirChamado: jest.fn(),
      getChamadoClienteView: jest.fn(),
      authenticChamado: jest.fn(),
      getAllChamados: jest.fn(),
      getByIdChamado: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ChamadosController],
      providers: [{ provide: ChamadosService, useValue: service }],
    }).compile();

    controller = module.get<ChamadosController>(ChamadosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should expose chamadoService', () => {
    expect(controller.chamadoService).toBeDefined();
  });

  describe('abrirChamado POST /abrir_chamado', () => {
    it('should delegate to service.abrirChamado', async () => {
      const dto = { email: 'a@a.com', codigo: 'x' } as any;
      const expected = { acessToken: 'tok', codigo: '#MAN1000' };
      service.abrirChamado.mockResolvedValue(expected);
      const result = await controller.abrirChamado(dto);
      expect(service.abrirChamado).toHaveBeenCalledWith(dto);
      expect(result).toBe(expected);
    });
  });

  describe('verChamado GET /call_cliente/', () => {
    it('should delegate to service.getChamadoClienteView', async () => {
      const req = { body: { id: '1', codigo: '#A' }, headers: { authorization: 'Bearer t' } };
      const expected = { codigo: '#A' };
      service.getChamadoClienteView.mockResolvedValue(expected);
      const result = await controller.verChamado(req);
      expect(service.getChamadoClienteView).toHaveBeenCalledWith(req);
      expect(result).toBe(expected);
    });
  });

  describe('buscarhamado POST /call_cliente', () => {
    it('should delegate to service.authenticChamado', async () => {
      const dto = { email: 'a@a.com', codigo: '#A' } as any;
      const expected = { acessToken: 'tok' };
      service.authenticChamado.mockResolvedValue(expected);
      const result = await controller.buscarhamado(dto);
      expect(service.authenticChamado).toHaveBeenCalledWith(dto);
      expect(result).toBe(expected);
    });
  });

  describe('verTodos GET /all', () => {
    it('should delegate to service.getAllChamados', async () => {
      const expected = [{ codigo: '#A' }];
      service.getAllChamados.mockResolvedValue(expected);
      const result = await controller.verTodos();
      expect(service.getAllChamados).toHaveBeenCalled();
      expect(result).toBe(expected);
    });
  });

  describe('verSelect GET :id', () => {
    it('should delegate to service.getByIdChamado', async () => {
      const expected = { codigo: '#A', empresa: 'ACME' };
      service.getByIdChamado.mockResolvedValue(expected);
      const result = await controller.verSelect('uuid-1');
      expect(service.getByIdChamado).toHaveBeenCalledWith('uuid-1');
      expect(result).toBe(expected);
    });
  });

  describe('stubs', () => {
    it('alterarChamado should return string', () => {
      expect(controller.alterarChamado()).toBe('alterar chamado');
    });

    it('deletarChamado should return string', () => {
      expect(controller.deletarChamado()).toBe('deletar chamado');
    });
  });
});
