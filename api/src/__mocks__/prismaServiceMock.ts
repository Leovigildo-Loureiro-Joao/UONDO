export class PrismaService {
  cliente: any;
  chamado: any;
  perfil: any;
  papelUsuario: any;
  tipoCliente: any;
  statusOrcamento: any;
  statusOrdemServico: any;
  // allow any property access
  constructor(..._args: any[]) {}
  $connect = jest.fn();
  $disconnect = jest.fn();
}
