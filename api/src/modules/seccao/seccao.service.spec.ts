import { Test, TestingModule } from '@nestjs/testing';
import { SeccaoService } from './seccao.service';

describe('SeccaoService', () => {
  let service: SeccaoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SeccaoService],
    }).compile();

    service = module.get<SeccaoService>(SeccaoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
