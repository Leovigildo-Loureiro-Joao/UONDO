import { Test, TestingModule } from '@nestjs/testing';
import { ChamadoHistoricoService } from './chamado_historico.service';

describe('ChamadoHistoricoService', () => {
  let service: ChamadoHistoricoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ChamadoHistoricoService],
    }).compile();

    service = module.get<ChamadoHistoricoService>(ChamadoHistoricoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should be instantiable', () => {
    expect(service).toBeInstanceOf(ChamadoHistoricoService);
  });
});
