import { Test, TestingModule } from '@nestjs/testing';
import { StatusOrdensServicoController } from './status_ordens_servico.controller';

describe('StatusOrdensServicoController', () => {
  let controller: StatusOrdensServicoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StatusOrdensServicoController],
    }).compile();

    controller = module.get<StatusOrdensServicoController>(StatusOrdensServicoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
