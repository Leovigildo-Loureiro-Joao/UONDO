import { Test, TestingModule } from '@nestjs/testing';
import { DefaultsService } from './defaults.service';
import { PapeisUsuarioRepository } from 'src/modules/papeis_usuario/papeis_usuario.repository';
import { TiposClientesService } from 'src/modules/tipos_clientes/tipos_clientes.service';
import { PreferenciasAtendimentoRepository } from 'src/modules/preferencias_atendimento/preferencias_atendimento.repository';
import { ChamadoEstadosRepository } from 'src/modules/chamado_estados/chamado_estados.repository';
import { ChamadoPrioridadesRepository } from 'src/modules/chamado_prioridades/chamado_prioridades.repository';
import { StatusOrcamentosService } from 'src/modules/status_orcamentos/status_orcamentos.service';
import { StatusOrdensServicoService } from 'src/modules/status_ordens_servico/status_ordens_servico.service';
import { CategoriasProblemaRepository } from 'src/modules/categorias_problema/categorias_problema.repository';
import { TiposServicoRepository } from 'src/modules/tipos_servico/tipos_servico.repository';

describe('DefaultsService', () => {
  let service: DefaultsService;
  let mocks: Record<string, { InitializingDefaultsValues: jest.Mock }>;

  beforeEach(async () => {
    mocks = {
      papeis: { InitializingDefaultsValues: jest.fn() },
      tipos: { InitializingDefaultsValues: jest.fn() },
      preferencia: { InitializingDefaultsValues: jest.fn() },
      estados: { InitializingDefaultsValues: jest.fn() },
      prioridades: { InitializingDefaultsValues: jest.fn() },
      statusOrcamento: { InitializingDefaultsValues: jest.fn() },
      statusOrdem: { InitializingDefaultsValues: jest.fn() },
      categorias: { InitializingDefaultsValues: jest.fn() },
      tiposServico: { InitializingDefaultsValues: jest.fn() },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DefaultsService,
        { provide: PapeisUsuarioRepository, useValue: mocks.papeis },
        { provide: TiposClientesService, useValue: mocks.tipos },
        { provide: PreferenciasAtendimentoRepository, useValue: mocks.preferencia },
        { provide: ChamadoEstadosRepository, useValue: mocks.estados },
        { provide: ChamadoPrioridadesRepository, useValue: mocks.prioridades },
        { provide: StatusOrcamentosService, useValue: mocks.statusOrcamento },
        { provide: StatusOrdensServicoService, useValue: mocks.statusOrdem },
        { provide: CategoriasProblemaRepository, useValue: mocks.categorias },
        { provide: TiposServicoRepository, useValue: mocks.tiposServico },
      ],
    }).compile();

    service = module.get<DefaultsService>(DefaultsService);
    // Constructor already called Initializing, so clear to test explicit call
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call InitializingDefaultsValues on all dependencies via Initializing', () => {
    service.Initializing();

    expect(mocks.papeis.InitializingDefaultsValues).toHaveBeenCalledTimes(1);
    expect(mocks.tipos.InitializingDefaultsValues).toHaveBeenCalledTimes(1);
    expect(mocks.preferencia.InitializingDefaultsValues).toHaveBeenCalledTimes(1);
    expect(mocks.estados.InitializingDefaultsValues).toHaveBeenCalledTimes(1);
    expect(mocks.prioridades.InitializingDefaultsValues).toHaveBeenCalledTimes(1);
    expect(mocks.statusOrcamento.InitializingDefaultsValues).toHaveBeenCalledTimes(1);
    expect(mocks.statusOrdem.InitializingDefaultsValues).toHaveBeenCalledTimes(1);
    expect(mocks.categorias.InitializingDefaultsValues).toHaveBeenCalledTimes(1);
    expect(mocks.tiposServico.InitializingDefaultsValues).toHaveBeenCalledTimes(1);
  });

  it('should invoke Initializing on construction', async () => {
    // Create a fresh instance to verify constructor calls Initializing
    const spy = jest.spyOn(DefaultsService.prototype, 'Initializing');
    const mod = await Test.createTestingModule({
      providers: [
        DefaultsService,
        { provide: PapeisUsuarioRepository, useValue: mocks.papeis },
        { provide: TiposClientesService, useValue: mocks.tipos },
        { provide: PreferenciasAtendimentoRepository, useValue: mocks.preferencia },
        { provide: ChamadoEstadosRepository, useValue: mocks.estados },
        { provide: ChamadoPrioridadesRepository, useValue: mocks.prioridades },
        { provide: StatusOrcamentosService, useValue: mocks.statusOrcamento },
        { provide: StatusOrdensServicoService, useValue: mocks.statusOrdem },
        { provide: CategoriasProblemaRepository, useValue: mocks.categorias },
        { provide: TiposServicoRepository, useValue: mocks.tiposServico },
      ],
    }).compile();
    // Constructor should have triggered Initializing
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
    // cleanup
    mod.close();
  });
});
