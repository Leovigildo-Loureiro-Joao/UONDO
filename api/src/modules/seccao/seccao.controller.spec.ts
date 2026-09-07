import { Test, TestingModule } from '@nestjs/testing';
import { SeccaoController } from './seccao.controller';

describe('SeccaoController', () => {
  let controller: SeccaoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SeccaoController],
    }).compile();

    controller = module.get<SeccaoController>(SeccaoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
