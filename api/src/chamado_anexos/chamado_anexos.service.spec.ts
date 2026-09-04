import { Test, TestingModule } from '@nestjs/testing';
import { ChamadoAnexosService } from './chamado_anexos.service';

describe('ChamadoAnexosService', () => {
  let service: ChamadoAnexosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ChamadoAnexosService],
    }).compile();

    service = module.get<ChamadoAnexosService>(ChamadoAnexosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
