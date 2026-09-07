import { Test, TestingModule } from '@nestjs/testing';
import { TiposClientesController } from './tipos_clientes.controller';

describe('TiposClientesController', () => {
  let controller: TiposClientesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TiposClientesController],
    }).compile();

    controller = module.get<TiposClientesController>(TiposClientesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
