import { Test, TestingModule } from '@nestjs/testing';
import { ChamadoPrioridadesController } from './chamado_prioridades.controller';

describe('ChamadoPrioridadesController', () => {
  let controller: ChamadoPrioridadesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ChamadoPrioridadesController],
    }).compile();

    controller = module.get<ChamadoPrioridadesController>(ChamadoPrioridadesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
