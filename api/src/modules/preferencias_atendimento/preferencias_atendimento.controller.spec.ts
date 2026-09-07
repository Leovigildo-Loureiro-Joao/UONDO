import { Test, TestingModule } from '@nestjs/testing';
import { PreferenciasAtendimentoController } from './preferencias_atendimento.controller';

describe('PreferenciasAtendimentoController', () => {
  let controller: PreferenciasAtendimentoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PreferenciasAtendimentoController],
    }).compile();

    controller = module.get<PreferenciasAtendimentoController>(PreferenciasAtendimentoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
