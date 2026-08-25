import { Test, TestingModule } from '@nestjs/testing';
import { PreferenciasAtendimentoService } from './preferencias_atendimento.service';

describe('PreferenciasAtendimentoService', () => {
  let service: PreferenciasAtendimentoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PreferenciasAtendimentoService],
    }).compile();

    service = module.get<PreferenciasAtendimentoService>(PreferenciasAtendimentoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should be instantiable', () => {
    expect(service).toBeInstanceOf(PreferenciasAtendimentoService);
  });
});
