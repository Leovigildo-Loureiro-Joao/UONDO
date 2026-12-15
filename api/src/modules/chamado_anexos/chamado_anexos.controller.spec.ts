import { Test, TestingModule } from '@nestjs/testing';
import { ChamadoAnexosController } from './chamado_anexos.controller';

describe('ChamadoAnexosController', () => {
  let controller: ChamadoAnexosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ChamadoAnexosController],
    }).compile();

    controller = module.get<ChamadoAnexosController>(ChamadoAnexosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
