import { Test, TestingModule } from '@nestjs/testing';
import { StatusOrcamentosController } from './status_orcamentos.controller';

describe('StatusOrcamentosController', () => {
  let controller: StatusOrcamentosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StatusOrcamentosController],
    }).compile();

    controller = module.get<StatusOrcamentosController>(StatusOrcamentosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
