import { Test, TestingModule } from '@nestjs/testing';
import { ChamadoHistoricoController } from './chamado_historico.controller';

describe('ChamadoHistoricoController', () => {
  let controller: ChamadoHistoricoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ChamadoHistoricoController],
    }).compile();

    controller = module.get<ChamadoHistoricoController>(ChamadoHistoricoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should be instance of ChamadoHistoricoController', () => {
    expect(controller).toBeInstanceOf(ChamadoHistoricoController);
  });
});
