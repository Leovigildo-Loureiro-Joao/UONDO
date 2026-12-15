$ErrorActionPreference = 'Stop'

$databasePath = Join-Path $PSScriptRoot 'DevProject_Manager.accdb'
if (-not (Test-Path -LiteralPath $databasePath)) {
    throw "Base de dados não encontrada: $databasePath"
}

if (Get-Process -Name MSACCESS -ErrorAction SilentlyContinue) {
    throw 'Fecha todas as janelas do Microsoft Access antes de continuar.'
}

Write-Host 'ATENÇÃO: este script vai apagar os registos das tabelas do projecto e criar dados fictícios.'
Write-Host 'Será criada uma cópia de segurança automática antes de qualquer alteração.'
if ((Read-Host 'Escreve RECRIAR para confirmar') -cne 'RECRIAR') {
    Write-Host 'Operação cancelada. Nenhum dado foi alterado.'
    exit 0
}

$backupPath = Join-Path $PSScriptRoot ("DevProject_Manager_backup_seed_{0}.accdb" -f (Get-Date -Format 'yyyyMMdd_HHmmss'))
if (Test-Path -LiteralPath $backupPath) {
    throw "A cópia de segurança já existe: $backupPath"
}
Copy-Item -LiteralPath $databasePath -Destination $backupPath

$application = $null
$transactionStarted = $false

function Add-AccessRecord {
    param(
        [Parameter(Mandatory = $true)]$Database,
        [Parameter(Mandatory = $true)][string]$Table,
        [Parameter(Mandatory = $true)][hashtable]$Values,
        [string]$IdField
    )

    $recordset = $Database.OpenRecordset("[$Table]", 2)
    try {
        $recordset.AddNew()
        foreach ($entry in $Values.GetEnumerator()) {
            $recordset.Fields.Item($entry.Key).Value = $entry.Value
        }
        $recordset.Update()

        if ($IdField) {
            $recordset.Bookmark = $recordset.LastModified
            return [int]$recordset.Fields.Item($IdField).Value
        }
    }
    finally {
        $recordset.Close()
    }
}

function Get-RecordCount {
    param(
        [Parameter(Mandatory = $true)]$Database,
        [Parameter(Mandatory = $true)][string]$Table
    )

    $recordset = $Database.OpenRecordset("SELECT Count(*) AS Total FROM [$Table]", 4)
    try {
        return [int]$recordset.Fields.Item('Total').Value
    }
    finally {
        $recordset.Close()
    }
}

try {
    $application = New-Object -ComObject Access.Application
    $application.Visible = $false
    $application.OpenCurrentDatabase($databasePath)
    $database = $application.CurrentDb()
    $workspace = $application.DBEngine.Workspaces.Item(0)
    $workspace.BeginTrans()
    $transactionStarted = $true

    $deleteOrder = @(
        'PROGRESSO',
        'VALIDACAO_ENTREGA',
        'DIFICULDADE',
        'PAUSA',
        'TAREFA_OPERACAO',
        'HISTORICO_ATRIBUICAO',
        'OPERACAO',
        'ENTREGA',
        'TAREFA',
        'HISTORICO_ESTADO',
        'RELATORIO',
        'FASE',
        'PROJECTO_ARQUITECTURA',
        'PROJECTO_TECNOLOGIA',
        'PROJECTO',
        'ARQUITECTURA',
        'TECNOLOGIA',
        'Cópia de USUARIO',
        'USUARIO'
    )
    foreach ($table in $deleteOrder) {
        $database.Execute("DELETE FROM [$table]", 128)
    }

    $today = [DateTime]::Today
    $users = @(
        @{
            nome = 'Ana Paula'
            email = 'admin.demo@uondo.local'
            senha_hash = 'Demo123!'
            papel = 'ADMINISTRADOR'
        },
        @{
            nome = 'João Manuel'
            email = 'lider.demo@uondo.local'
            senha_hash = 'Demo123!'
            papel = 'LIDER'
        },
        @{
            nome = 'Marta Isabel'
            email = 'utilizador.demo@uondo.local'
            senha_hash = 'Demo123!'
            papel = 'UTILIZADOR'
        }
    )

    $userIds = @{}
    foreach ($user in $users) {
        $user.estado = 'activo'
        $user.criado_em = $today
        $userIds[$user.papel] = Add-AccessRecord $database 'USUARIO' $user 'id_usuario'

        $copyUser = @{
            nome = $user.nome
            email = $user.email
            senha_hash = $user.senha_hash
            estado = $user.estado
            criado_em = $user.criado_em
        }
        Add-AccessRecord $database 'Cópia de USUARIO' $copyUser | Out-Null
    }

    $architectures = @(
        (Add-AccessRecord $database 'ARQUITECTURA' @{
            nome = 'Arquitectura em Camadas'
            descricao = 'Separa apresentação, regras de negócio e acesso aos dados.'
            estado_aprovacao = 'Aprovado'
        } 'id_arquitectura'),
        (Add-AccessRecord $database 'ARQUITECTURA' @{
            nome = 'Monólito Modular'
            descricao = 'Organiza funcionalidades em módulos com responsabilidades claras.'
            estado_aprovacao = 'Aprovado'
        } 'id_arquitectura'),
        (Add-AccessRecord $database 'ARQUITECTURA' @{
            nome = 'Serviços Independentes'
            descricao = 'Divide o sistema em serviços com limites funcionais definidos.'
            estado_aprovacao = 'Aprovado'
        } 'id_arquitectura')
    )

    $technologies = @(
        (Add-AccessRecord $database 'TECNOLOGIA' @{
            nome = 'TypeScript'
            categoria = 'Linguagem'
            descricao = 'Linguagem tipada usada na aplicação web.'
            tipo = 'Frontend'
            estado_aprovacao = 'Aprovado'
        } 'id_tecnologia'),
        (Add-AccessRecord $database 'TECNOLOGIA' @{
            nome = 'React'
            categoria = 'Framework'
            descricao = 'Biblioteca para construção da interface.'
            tipo = 'Frontend'
            estado_aprovacao = 'Aprovado'
        } 'id_tecnologia'),
        (Add-AccessRecord $database 'TECNOLOGIA' @{
            nome = 'Java'
            categoria = 'Linguagem'
            descricao = 'Linguagem utilizada nos serviços de negócio.'
            tipo = 'Backend'
            estado_aprovacao = 'Aprovado'
        } 'id_tecnologia'),
        (Add-AccessRecord $database 'TECNOLOGIA' @{
            nome = 'PostgreSQL'
            categoria = 'Base de dados'
            descricao = 'Sistema relacional para armazenamento de dados.'
            tipo = 'Dados'
            estado_aprovacao = 'Aprovado'
        } 'id_tecnologia')
    )

    $projects = @(
        (Add-AccessRecord $database 'PROJECTO' @{
            id_estruturador = $userIds['UTILIZADOR']
            nome = 'Gestão do Ciclo de Software'
            descricao = 'Aplicação de demonstração para organizar fases, tarefas e entregas.'
            estado = 'Em desenvolvimento'
            prioridade = 'Alta'
            data_inicio = $today.AddDays(-28)
            data_prevista_fim = $today.AddDays(45)
            estado_aprovacao = 'Aprovado'
        } 'id_projecto'),
        (Add-AccessRecord $database 'PROJECTO' @{
            id_estruturador = $userIds['LIDER']
            nome = 'Sistema Académico Integrado'
            descricao = 'Protótipo para gerir inscrições, avaliações e notificações.'
            estado = 'Planeado'
            prioridade = 'Média'
            data_inicio = $today.AddDays(-7)
            data_prevista_fim = $today.AddDays(70)
            estado_aprovacao = 'Aprovado'
        } 'id_projecto'),
        (Add-AccessRecord $database 'PROJECTO' @{
            id_estruturador = $userIds['ADMINISTRADOR']
            nome = 'Portal de Atendimento Comunitário'
            descricao = 'Portal fictício para acompanhar pedidos e serviços comunitários.'
            estado = 'Em desenvolvimento'
            prioridade = 'Alta'
            data_inicio = $today.AddDays(-14)
            data_prevista_fim = $today.AddDays(56)
            estado_aprovacao = 'Aprovado'
        } 'id_projecto')
    )

    $projectArchitecture = @(
        @{ id_projecto = $projects[0]; id_arquitectura = $architectures[0] },
        @{ id_projecto = $projects[0]; id_arquitectura = $architectures[1] },
        @{ id_projecto = $projects[1]; id_arquitectura = $architectures[0] },
        @{ id_projecto = $projects[2]; id_arquitectura = $architectures[2] }
    )
    foreach ($link in $projectArchitecture) {
        Add-AccessRecord $database 'PROJECTO_ARQUITECTURA' $link | Out-Null
    }

    $projectTechnology = @(
        @{ id_projecto = $projects[0]; id_tecnologia = $technologies[0] },
        @{ id_projecto = $projects[0]; id_tecnologia = $technologies[1] },
        @{ id_projecto = $projects[1]; id_tecnologia = $technologies[2] },
        @{ id_projecto = $projects[1]; id_tecnologia = $technologies[3] },
        @{ id_projecto = $projects[2]; id_tecnologia = $technologies[0] },
        @{ id_projecto = $projects[2]; id_tecnologia = $technologies[3] }
    )
    foreach ($link in $projectTechnology) {
        Add-AccessRecord $database 'PROJECTO_TECNOLOGIA' $link | Out-Null
    }

    $reports = @()
    foreach ($index in 0..2) {
        $reports += Add-AccessRecord $database 'RELATORIO' @{
            id_projecto = $projects[$index]
            titulo = @(
                'Relatório de análise e requisitos',
                'Relatório de planeamento académico',
                'Relatório de implementação do portal'
            )[$index]
            descricao = 'Resumo fictício do trabalho realizado e dos próximos passos.'
            criado_em = $today.AddDays(-2 + $index)
        } 'id_relatorio'
    }

    $phases = @()
    $phaseNames = @(
        @('Levantamento de Requisitos', 'Implementação'),
        @('Análise Académica', 'Construção do Protótipo'),
        @('Desenho da Solução', 'Desenvolvimento do Portal')
    )
    for ($projectIndex = 0; $projectIndex -lt 3; $projectIndex++) {
        for ($phaseIndex = 0; $phaseIndex -lt 2; $phaseIndex++) {
            $phaseState = if ($phaseIndex -eq 0) { 'Concluída' } else { 'Em andamento' }
            $phases += Add-AccessRecord $database 'FASE' @{
                id_projecto = $projects[$projectIndex]
                nome = $phaseNames[$projectIndex][$phaseIndex]
                descricao = 'Etapa de demonstração com objectivos e critérios definidos.'
                ordem = $phaseIndex + 1
                estado = $phaseState
                data_inicio_prevista = $today.AddDays(-20 + ($projectIndex * 3) + ($phaseIndex * 10))
                data_fim_prevista = $today.AddDays(-10 + ($projectIndex * 3) + ($phaseIndex * 10))
            } 'id_fase'
        }
    }

    $tasks = @()
    $taskTitles = @(
        'Documentar requisitos',
        'Validar o modelo de dados',
        'Criar os formulários principais',
        'Preparar os dados de demonstração',
        'Desenhar o fluxo de atendimento',
        'Rever acessibilidade da interface',
        'Definir os perfis de utilizador',
        'Implementar a pesquisa',
        'Preparar o painel administrativo',
        'Validar os indicadores',
        'Escrever o guia de utilização',
        'Rever a apresentação final'
    )
    for ($index = 0; $index -lt 12; $index++) {
        $phaseIndex = [math]::Floor($index / 2)
        $taskState = if (($index % 4) -eq 0) { 'Concluída' } else { 'Em andamento' }
        $taskPriority = if (($index % 3) -eq 0) { 'Alta' } else { 'Média' }
        $taskValues = @{
            id_fase = $phases[$phaseIndex]
            titulo = $taskTitles[$index]
            descricao = 'Actividade fictícia para demonstrar acompanhamento e atribuição de tarefas.'
            prioridade = $taskPriority
            estado = $taskState
            data_inicio_prevista = $today.AddDays(-5 + $index)
            data_fim_prevista = $today.AddDays(5 + $index)
        }
        if ($taskState -eq 'Concluída') {
            $taskValues.data_conclusao = $today.AddDays(-1 + $index)
        }
        $tasks += Add-AccessRecord $database 'TAREFA' $taskValues 'id_tarefa'
    }

    $historyStates = @(
        @{ id_projecto = $projects[0]; estado_anterior = 'Planeado'; estado_novo = 'Em desenvolvimento'; observacao = 'Projecto iniciado após a aprovação do plano.' },
        @{ id_projecto = $projects[1]; estado_anterior = 'Em análise'; estado_novo = 'Planeado'; observacao = 'Requisitos académicos organizados para demonstração.' },
        @{ id_projecto = $projects[2]; estado_anterior = 'Planeado'; estado_novo = 'Em desenvolvimento'; observacao = 'Início da construção do portal fictício.' }
    )
    foreach ($history in $historyStates) {
        $history.alterado_em = $today.AddDays(-3)
        Add-AccessRecord $database 'HISTORICO_ESTADO' $history 'id_historico' | Out-Null
    }

    $operations = @()
    for ($index = 0; $index -lt 3; $index++) {
        $operationState = if ($index -eq 2) { 'Em andamento' } else { 'Concluída' }
        $operationValues = @{
            id_relatorio = $reports[$index]
            id_usuario = @($userIds['UTILIZADOR'], $userIds['LIDER'], $userIds['ADMINISTRADOR'])[$index]
            descricao = @(
                'Revisão dos requisitos e validação das relações entre entidades.',
                'Preparação das fases e tarefas do protótipo académico.',
                'Revisão do painel e dos indicadores de demonstração.'
            )[$index]
            estado = $operationState
            iniciada_em = $today.AddDays(-2 + $index)
        }
        if ($index -lt 2) {
            $operationValues.terminada_em = $today.AddDays(-2 + $index).AddHours(2)
        }
        $operations += Add-AccessRecord $database 'OPERACAO' $operationValues 'id_operacao'
    }

    for ($index = 0; $index -lt 6; $index++) {
        Add-AccessRecord $database 'TAREFA_OPERACAO' @{
            id_tarefa = $tasks[$index]
            id_operacao = $operations[[math]::Floor($index / 2)]
            tempo_contribuicao = 1.5 + ($index / 2)
            descricao_contribuicao = 'Contribuição registada para a tarefa de demonstração.'
        } | Out-Null
    }

    $assignedUsers = @(
        $userIds['UTILIZADOR'], $userIds['UTILIZADOR'],
        $userIds['LIDER'], $userIds['LIDER'],
        $userIds['UTILIZADOR'], $userIds['LIDER'],
        $userIds['ADMINISTRADOR'], $userIds['UTILIZADOR'],
        $userIds['LIDER'], $userIds['ADMINISTRADOR'],
        $userIds['UTILIZADOR'], $userIds['LIDER']
    )
    for ($index = 0; $index -lt 12; $index++) {
        Add-AccessRecord $database 'HISTORICO_ATRIBUICAO' @{
            id_tarefa = $tasks[$index]
            id_usuario = $assignedUsers[$index]
            id_atribuido_por = $userIds['ADMINISTRADOR']
            data_inicio = $today.AddDays(-2 + $index)
        } 'id_atribuicao' | Out-Null
    }

    Add-AccessRecord $database 'PAUSA' @{
        id_operacao = $operations[0]
        natureza = 'pessoal'
        descricao = 'Pausa curta durante a revisão da documentação.'
        iniciada_em = $today.AddDays(-2).AddHours(11)
        terminada_em = $today.AddDays(-2).AddHours(11).AddMinutes(20)
    } 'id_pausa' | Out-Null
    Add-AccessRecord $database 'PAUSA' @{
        id_operacao = $operations[2]
        natureza = 'externa'
        descricao = 'Aguardar validação dos critérios de aceitação.'
        iniciada_em = $today.AddDays(-1).AddHours(14)
    } 'id_pausa' | Out-Null

    Add-AccessRecord $database 'DIFICULDADE' @{
        id_operacao = $operations[0]
        assunto = 'Critérios de aceitação incompletos'
        descricao = 'Algumas tarefas precisavam de critérios de conclusão mais claros.'
        nivel_impacto = 'médio'
        estado = 'resolvida'
        metodo_resolucao = 'Os critérios foram revistos e registados na documentação.'
        identificada_em = $today.AddDays(-2).AddHours(10)
        resolvida_em = $today.AddDays(-2).AddHours(12)
    } 'id_dificuldade' | Out-Null
    Add-AccessRecord $database 'DIFICULDADE' @{
        id_operacao = $operations[2]
        assunto = 'Validação pendente'
        descricao = 'A demonstração aguarda revisão final dos indicadores.'
        nivel_impacto = 'baixo'
        estado = 'pendente'
        identificada_em = $today.AddDays(-1).AddHours(15)
    } 'id_dificuldade' | Out-Null

    $deliveries = @()
    for ($index = 0; $index -lt 6; $index++) {
        $deliveryState = if (($index % 2) -eq 0) { 'Aprovada' } else { 'Em preparação' }
        $deliveryValues = @{
            id_fase = $phases[$index]
            nome = @(
                'Especificação de requisitos',
                'Formulários do projecto',
                'Modelo académico',
                'Protótipo navegável',
                'Desenho do portal',
                'Painel de atendimento'
            )[$index]
            descricao = 'Entrega fictícia para ilustrar validação e progresso.'
            criterios_aceitacao = 'A entrega deve estar documentada, ligada à fase e validável pelo administrador.'
            estado = $deliveryState
            data_prevista = $today.AddDays(7 + $index)
        }
        if (($index % 2) -eq 0) {
            $deliveryValues.data_submissao = $today.AddDays(-1)
        }
        $deliveries += Add-AccessRecord $database 'ENTREGA' $deliveryValues 'id_entrega'
    }

    for ($index = 0; $index -lt 3; $index++) {
        Add-AccessRecord $database 'PROGRESSO' @{
            id_entrega = $deliveries[$index * 2]
            descricao_marco = 'Marco de demonstração concluído e validado.'
            registado_em = $today.AddDays(-1)
        } 'id_progresso' | Out-Null
    }

    for ($index = 0; $index -lt 6; $index++) {
        $validationResult = if (($index % 2) -eq 0) { 'Aprovada' } else { 'Em revisão' }
        Add-AccessRecord $database 'VALIDACAO_ENTREGA' @{
            id_entrega = $deliveries[$index]
            id_validador = $userIds['ADMINISTRADOR']
            resultado = $validationResult
            observacao = 'Validação fictícia registada para a demonstração.'
            validada_em = $today.AddDays(-1 + $index)
        } 'id_validacao' | Out-Null
    }

    foreach ($table in $deleteOrder) {
        if ((Get-RecordCount $database $table) -eq 0) {
            throw "A tabela [$table] ficou sem dados de demonstração."
        }
    }

    $workspace.CommitTrans()
    $transactionStarted = $false
    Write-Host ''
    Write-Host 'Base de demonstração recriada com sucesso.'
    Write-Host "Cópia de segurança: $backupPath"
    Write-Host 'Contas para demonstração (palavra-passe: Demo123!):'
    Write-Host '  admin.demo@uondo.local'
    Write-Host '  lider.demo@uondo.local'
    Write-Host '  utilizador.demo@uondo.local'
}
catch {
    if ($transactionStarted) {
        $workspace.Rollback()
        $transactionStarted = $false
    }
    throw
}
finally {
    if ($application) {
        try { $application.CloseCurrentDatabase() } catch { }
        try { $application.Quit() } catch { }
    }
}
