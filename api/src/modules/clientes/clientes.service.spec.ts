import { Test, TestingModule } from '@nestjs/testing';
import { ClientesService } from './clientes.service';
import { ClientesRepository } from './clientes.repository';

describe('ClientesService', () => {
  let service: ClientesService;
  let repository: Record<string, jest.Mock>;

  beforeEach(async () => {
    repository = {
      criarLead: jest.fn(),
      findByEmail: jest.fn(),
      findById: jest.fn(),
      processClientLeadId: jest.fn(),
      IsClienteEmailNotExists: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ClientesService,
        { provide: ClientesRepository, useValue: repository },
      ],
    }).compile();

    service = module.get<ClientesService>(ClientesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should expose repository', () => {
    expect(service.repository).toBeDefined();
    expect(service.repository).toBe(repository);
  });
});
