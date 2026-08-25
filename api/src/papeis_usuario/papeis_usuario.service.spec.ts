import { Test, TestingModule } from '@nestjs/testing';
import { PapeisUsuarioService } from './papeis_usuario.service';

describe('PapeisUsuarioService', () => {
  let service: PapeisUsuarioService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PapeisUsuarioService],
    }).compile();

    service = module.get<PapeisUsuarioService>(PapeisUsuarioService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should be instantiable', () => {
    expect(service).toBeInstanceOf(PapeisUsuarioService);
  });
});
