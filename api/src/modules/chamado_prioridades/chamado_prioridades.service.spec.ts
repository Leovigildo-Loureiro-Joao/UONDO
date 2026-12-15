import { Test, TestingModule } from '@nestjs/testing';
import { ChamadoPrioridadesService } from './chamado_prioridades.service';

describe('ChamadoPrioridadesService', () => {
  let service: ChamadoPrioridadesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ChamadoPrioridadesService],
    }).compile();

    service = module.get<ChamadoPrioridadesService>(ChamadoPrioridadesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should be instantiable', () => {
    expect(service).toBeInstanceOf(ChamadoPrioridadesService);
  });
});
