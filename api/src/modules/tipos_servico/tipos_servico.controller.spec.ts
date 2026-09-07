import { Test, TestingModule } from '@nestjs/testing';
import { TiposServicoController } from './tipos_servico.controller';

describe('TiposServicoController', () => {
  let controller: TiposServicoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TiposServicoController],
    }).compile();

    controller = module.get<TiposServicoController>(TiposServicoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
