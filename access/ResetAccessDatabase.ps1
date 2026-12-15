$ErrorActionPreference = 'Stop'

$databasePath = Join-Path $PSScriptRoot 'DevProject_Manager.accdb'
if (-not (Test-Path -LiteralPath $databasePath)) {
    throw "Base de dados não encontrada: $databasePath"
}

if (Get-Process -Name MSACCESS -ErrorAction SilentlyContinue) {
    throw 'Fecha todas as janelas do Microsoft Access antes de continuar.'
}

$tablesInDeleteOrder = @(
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

Write-Host 'ATENÇÃO: todos os registos das tabelas da aplicação serão apagados.'
Write-Host 'As tabelas, relações e formulários serão mantidos. Nenhuma cópia de segurança será criada.'
if ((Read-Host 'Escreve APAGAR TUDO para confirmar') -cne 'APAGAR TUDO') {
    Write-Host 'Operação cancelada. Nenhum dado foi alterado.'
    exit 0
}

$application = $null
$transactionStarted = $false

try {
    $application = New-Object -ComObject Access.Application
    $application.Visible = $false
    $application.OpenCurrentDatabase($databasePath)
    $database = $application.CurrentDb()
    $workspace = $application.DBEngine.Workspaces.Item(0)

    $existingTables = @{}
    foreach ($tableDefinition in $database.TableDefs) {
        $existingTables[$tableDefinition.Name] = $true
    }
    foreach ($table in $tablesInDeleteOrder) {
        if (-not $existingTables.ContainsKey($table)) {
            throw "A tabela esperada [$table] não existe nesta base. Nenhum registo foi apagado."
        }
    }

    $workspace.BeginTrans()
    $transactionStarted = $true

    foreach ($table in $tablesInDeleteOrder) {
        $database.Execute("DELETE FROM [$table]", 128)
    }

    foreach ($table in $tablesInDeleteOrder) {
        $recordset = $database.OpenRecordset("SELECT Count(*) AS Total FROM [$table]", 4)
        try {
            $remaining = [int]$recordset.Fields.Item('Total').Value
        }
        finally {
            $recordset.Close()
        }

        if ($remaining -ne 0) {
            throw "A tabela [$table] ainda contém $remaining registo(s). A operação será revertida."
        }
    }

    $workspace.CommitTrans()
    $transactionStarted = $false
    Write-Host 'Concluído: as 19 tabelas da aplicação estão vazias.'
    Write-Host 'As tabelas, relações e formulários foram mantidos.'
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
