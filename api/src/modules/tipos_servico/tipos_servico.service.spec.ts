import { Test, TestingModule } from '@nestjs/testing';
import { TiposServicoService } from './tipos_servico.service';

describe('TiposServicoService', () => {
  let service: TiposServicoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TiposServicoService],
    }).compile();

    service = module.get<TiposServicoService>(TiposServicoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should be instantiable', () => {
    expect(service).toBeInstanceOf(TiposServicoService);
  });
});
