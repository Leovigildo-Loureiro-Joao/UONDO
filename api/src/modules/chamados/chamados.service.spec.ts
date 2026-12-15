import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { ChamadosService } from './chamados.service';
import { ClientesRepository } from 'src/modules/clientes/clientes.repository';
import { PerfilRepository } from 'src/modules/perfil/perfil.repository';
import { ChamadosRepository } from './chamados.repository';
import { ChamadoMapper } from './chamados.mapper';
import { ChamadosSecurity } from './chamados.security';
import { PapeisUsuarioRepository } from 'src/modules/papeis_usuario/papeis_usuario.repository';

describe('ChamadosService', () => {
  let service: ChamadosService;
  let clienteRepository: any;
  let perfilRepository: any;
  let repository: any;
  let mapper: any;
  let security: any;
  let papeisRepo: any;

  beforeEach(async () => {
    clienteRepository = {
      findByEmail: jest.fn(),
      processClientLeadId: jest.fn(),
    };
    perfilRepository = { findByEmail: jest.fn() };
    repository = {
      create: jest.fn(),
      findAll: jest.fn(),
      findByCodigo: jest.fn(),
      findByIdRelationAll: jest.fn(),
      findByProvisory: jest.fn(),
    };
    mapper = {
      formattedChamadoCliente: jest.fn(),
      formattedChamadoTech: jest.fn(),
      formattedChamadoTechAll: jest.fn(),
    };
    security = {
      gerarTokenProvisorio: jest.fn(),
      verifyToken: jest.fn(),
    };
    papeisRepo = { findByCodigo: jest.fn() };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ChamadosService,
        { provide: ClientesRepository, useValue: clienteRepository },
        { provide: PerfilRepository, useValue: perfilRepository },
        { provide: ChamadosRepository, useValue: repository },
        { provide: ChamadoMapper, useValue: mapper },
        { provide: ChamadosSecurity, useValue: security },
        { provide: PapeisUsuarioRepository, useValue: papeisRepo },
      ],
    }).compile();

    service = module.get<ChamadosService>(ChamadosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('abrirChamado', () => {
    const dto: any = {
      email: 'client@a.com',
      categoriaProblema: 'cliente',
      preferenciaAtendimento: 'remoto',
      tipoServico: 'manutencao',
      prioridade: 'alta',
      descricaoProblema: 'desc',
      urgenciaRelatada: 'sim',
      nome: 'John',
      empresa: 'ACME',
      telefone: '123',
      localizacao: 'SP',
    };

    it('should create chamado and return token and codigo for categoria cliente', async () => {
      clienteRepository.processClientLeadId.mockResolvedValue(undefined);
      repository.create.mockResolvedValue({ id: '1', codigo: '#MAN1000' });
      security.gerarTokenProvisorio.mockResolvedValue('prov-token');

      const result = await service.abrirChamado(dto);

      expect(clienteRepository.processClientLeadId).toHaveBeenCalledWith(dto);
      expect(repository.create).toHaveBeenCalledWith(dto);
      expect(security.gerarTokenProvisorio).toHaveBeenCalledWith({
        email: dto.email,
        subCod: '#MAN1000',
      });
      expect(result).toEqual({ acessToken: 'prov-token', codigo: '#MAN1000' });
    });

    it('should handle categoria interna via perfil and papel', async () => {
      const internDto = { ...dto, categoriaProblema: 'tecnico' };
      perfilRepository.findByEmail.mockResolvedValue({ papelId: 'papel-1' });
      papeisRepo.findByCodigo.mockResolvedValue({ codigo: 'tecnico' });
      repository.create.mockResolvedValue({ id: '1', codigo: '#TEC1001' });
      security.gerarTokenProvisorio.mockResolvedValue('tok2');

      const result = await service.abrirChamado(internDto);
      expect(perfilRepository.findByEmail).toHaveBeenCalledWith(internDto.email);
      expect(result.codigo).toBe('#TEC1001');
    });

    it('should throw BadRequest when categoriaProblema mismatches papel', async () => {
      const internDto = { ...dto, categoriaProblema: 'tecnico' };
      perfilRepository.findByEmail.mockResolvedValue({ papelId: 'p1' });
      papeisRepo.findByCodigo.mockResolvedValue({ codigo: 'cliente' });
      await expect(service.abrirChamado(internDto)).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException on Prisma error', async () => {
      clienteRepository.processClientLeadId.mockResolvedValue(undefined);
      const prismaErr = new PrismaClientKnownRequestError('err', {
        code: 'P2002',
        clientVersion: '1',
        meta: { model: 'Chamado' },
      } as any);
      repository.create.mockRejectedValue(prismaErr);
      await expect(service.abrirChamado(dto)).rejects.toThrow(BadRequestException);
    });

    it('should wrap generic error in BadRequestException', async () => {
      clienteRepository.processClientLeadId.mockRejectedValue(new Error('fail'));
      await expect(service.abrirChamado(dto)).rejects.toThrow(BadRequestException);
    });
  });

  describe('getAllChamados', () => {
    it('should map all chamados via mapper', async () => {
      const raw = [{ id: '1' }, { id: '2' }];
      repository.findAll.mockResolvedValue(raw);
      mapper.formattedChamadoTech.mockResolvedValueOnce({ codigo: 'A' }).mockResolvedValueOnce({ codigo: 'B' });

      const result = await service.getAllChamados();
      expect(repository.findAll).toHaveBeenCalled();
      expect(mapper.formattedChamadoTech).toHaveBeenCalledTimes(2);
      expect(result).toEqual([{ codigo: 'A' }, { codigo: 'B' }]);
    });

    it('should return empty array when no chamados', async () => {
      repository.findAll.mockResolvedValue([]);
      const result = await service.getAllChamados();
      expect(result).toEqual([]);
    });
  });

  describe('authenticChamado', () => {
    it('should return token when credentials valid', async () => {
      repository.findByCodigo.mockResolvedValue({ codigo: '#MAN1000', clienteId: 'c1' });
      clienteRepository.findByEmail.mockResolvedValue({ id: 'c1' });
      security.gerarTokenProvisorio.mockResolvedValue('tok');

      const result = await service.authenticChamado({ email: 'a@a.com', codigo: '#MAN1000' } as any);
      expect(result).toEqual({ acessToken: 'tok' });
      expect(security.gerarTokenProvisorio).toHaveBeenCalledWith({ email: 'a@a.com', subCod: '#MAN1000' });
    });

    it('should throw Forbidden when cliente not found', async () => {
      repository.findByCodigo.mockResolvedValue({ codigo: '#MAN1000', clienteId: 'c1' });
      clienteRepository.findByEmail.mockResolvedValue(null);
      await expect(service.authenticChamado({ email: 'a@a.com', codigo: '#MAN1000' } as any)).rejects.toThrow(
        ForbiddenException,
      );
    });

    it('should throw Forbidden when clienteId mismatch', async () => {
      repository.findByCodigo.mockResolvedValue({ codigo: '#MAN1000', clienteId: 'c1' });
      clienteRepository.findByEmail.mockResolvedValue({ id: 'other' });
      await expect(service.authenticChamado({ email: 'a@a.com', codigo: '#MAN1000' } as any)).rejects.toThrow(
        ForbiddenException,
      );
    });
  });

  describe('getByIdChamado', () => {
    it('should return mapped chamado', async () => {
      const chamado = { id: '1', codigo: '#A' };
      const mapped = { codigo: '#A', empresa: 'ACME' };
      repository.findByIdRelationAll.mockResolvedValue(chamado);
      mapper.formattedChamadoTechAll.mockResolvedValue(mapped);
      const result = await service.getByIdChamado('1');
      expect(repository.findByIdRelationAll).toHaveBeenCalledWith('1');
      expect(result).toBe(mapped);
    });
  });

  describe('getChamadoClienteView', () => {
    it('should return mapped cliente view when auth valid', async () => {
      const req = {
        body: { id: 'uuid-1', codigo: '#MAN1000' },
        headers: { authorization: 'Bearer token' },
      };
      const chamadoDb = { id: 'uuid-1', codigo: '#MAN1000' };
      security.verifyToken.mockResolvedValue({ sub: '#MAN1000' });
      repository.findByProvisory.mockResolvedValue(chamadoDb);
      mapper.formattedChamadoCliente.mockResolvedValue({ codigo: '#MAN1000' } as any);

      const result = await service.getChamadoClienteView(req);
      expect(security.verifyToken).toHaveBeenCalledWith('Bearer token');
      expect(repository.findByProvisory).toHaveBeenCalledWith(req.body);
      expect(result).toEqual({ codigo: '#MAN1000' });
    });

    it('should throw BadRequest when body missing id/codigo', async () => {
      const req = { body: { id: null, codigo: null }, headers: { authorization: 'Bearer x' } };
      await expect(service.getChamadoClienteView(req)).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequest when token sub mismatches codigo', async () => {
      const req = {
        body: { id: 'uuid-1', codigo: '#MAN1000' },
        headers: { authorization: 'Bearer token' },
      };
      security.verifyToken.mockResolvedValue({ sub: 'other' });
      await expect(service.getChamadoClienteView(req)).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequest when chamado not found (null)', async () => {
      const req = {
        body: { id: 'uuid-1', codigo: '#MAN1000' },
        headers: { authorization: 'Bearer token' },
      };
      security.verifyToken.mockResolvedValue({ sub: '#MAN1000' });
      repository.findByProvisory.mockResolvedValue(null);
      await expect(service.getChamadoClienteView(req)).rejects.toThrow(BadRequestException);
    });
  });
});
