import { Test, TestingModule } from '@nestjs/testing';
import { CategoriasProblemaService } from './categorias_problema.service';
import { PrismaService } from 'src/modules/prisma/prisma.service';

describe('CategoriasProblemaService', () => {
  let service: CategoriasProblemaService;
  let prisma: { categoriaProblema: { count: jest.Mock; create: jest.Mock; findUnique: jest.Mock } };

  beforeEach(async () => {
    prisma = {
      categoriaProblema: { count: jest.fn(), create: jest.fn(), findUnique: jest.fn() },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CategoriasProblemaService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<CategoriasProblemaService>(CategoriasProblemaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should expose prismaService', () => {
    expect(service.prismaService).toBeDefined();
  });

  it('should be instance of CategoriasProblemaService', () => {
    expect(service).toBeInstanceOf(CategoriasProblemaService);
  });
});
