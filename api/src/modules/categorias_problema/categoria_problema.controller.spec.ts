import { CategoriaProblemaController } from './categoria_problema.controller';

describe('CategoriaProblemaController', () => {
  let controller: CategoriaProblemaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CategoriaProblemaController],
    }).compile();

    controller = module.get<CategoriaProblemaController>(CategoriaProblemaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
