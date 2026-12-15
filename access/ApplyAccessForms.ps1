$ErrorActionPreference = 'Stop'
$script:application = New-Object -ComObject Access.Application
$script:application.Visible = $false
$script:application.OpenCurrentDatabase((Resolve-Path 'access\DevProject_Manager.accdb').Path)

function Add-Label($form, $name, $caption, $left, $top, $width, $height, $fontSize, $bold) {
    $control = $script:application.CreateControl($form.Name, 100, 0, '', '', $left, $top, $width, $height)
    $control.Name = $name
    $control.Caption = $caption
    $control.FontName = 'Segoe UI'
    $control.FontSize = $fontSize
    $control.FontBold = $bold
}

function Add-Button($form, $name, $caption, $left, $top, $width, $height) {
    $control = $script:application.CreateControl($form.Name, 104, 0, '', '', $left, $top, $width, $height)
    $control.Name = $name
    $control.Caption = $caption
    $control.FontName = 'Segoe UI'
    $control.FontSize = 11
    $control.OnClick = '[Event Procedure]'
}

try {
    if ($script:application.CurrentProject.AllForms | Where-Object { $_.Name -eq 'Formulário1' }) {
        $script:application.DoCmd.DeleteObject(2, 'Formulário1')
    }
    $dashboard = $script:application.CreateForm()
    $dashboardName = $dashboard.Name
    $dashboard.Caption = 'UONDO | Painel de projectos'
    $dashboard.DefaultView = 0
    $dashboard.Width = 15000
    $dashboard.Section(0).Height = 9000
    $dashboard.NavigationButtons = $false
    $dashboard.RecordSelectors = $false
    $dashboard.DividingLines = $false
    $dashboard.ScrollBars = 0
    $dashboard.HasModule = $true
    $dashboard.OnLoad = '[Event Procedure]'
    Add-Label $dashboard 'lblTitle' 'Painel de projectos' 500 350 7000 650 22 $true
    Add-Label $dashboard 'lblGreeting' 'Bem-vindo' 500 1050 7000 400 12 $false
    Add-Label $dashboard 'lblProjectsTitle' 'Projectos ligados a si' 500 1650 8500 400 14 $true
    Add-Label $dashboard 'lblTeamTitle' 'Progresso geral da equipa' 9800 400 4600 400 12 $true
    Add-Label $dashboard 'lblTeamProgress' '0%' 9800 850 4600 750 24 $true
    Add-Label $dashboard 'lblTeamSummary' '0 tarefas concluídas' 9800 1600 4600 400 10 $false
    $list = $script:application.CreateControl($dashboardName, 110, 0, '', '', 500, 2150, 9000, 5200)
    $list.Name = 'lstProjetos'
    $list.RowSourceType = 'Table/Query'
    $list.ColumnCount = 5
    $list.BoundColumn = 1
    $list.ColumnHeads = $true
    $list.ColumnWidths = '0;4400;2200;1000;1200'
    Add-Label $dashboard 'lblQuick' 'Acessos rápidos' 9800 2200 4600 400 14 $true
    Add-Button $dashboard 'btnTarefas' 'Minhas tarefas' 9800 2700 4600 550
    Add-Button $dashboard 'btnNovoProjecto' 'Criar projecto' 9800 3400 4600 550
    Add-Button $dashboard 'btnNovaArquitectura' 'Adicionar arquitectura' 9800 4100 4600 550
    Add-Button $dashboard 'btnNovaTecnologia' 'Adicionar tecnologia' 9800 4800 4600 550
    Add-Button $dashboard 'btnAprovacoes' 'Rever aprovações' 9800 5700 4600 550
    Add-Button $dashboard 'btnUtilizadores' 'Gerir utilizadores' 9800 6400 4600 550
    Add-Button $dashboard 'btnSair' 'Terminar sessão' 9800 7300 4600 550
    $dashboard.Module.InsertLines(1, (Get-Content 'access\DashboardForm.vba' -Raw -Encoding UTF8))
    $script:application.DoCmd.Save(2, $dashboardName)
    $script:application.DoCmd.Close(2, $dashboardName, 2)
    $script:application.DoCmd.Rename('DASHBOARD', 2, $dashboardName)

    $review = $script:application.CreateForm()
    $reviewName = $review.Name
    $review.Caption = 'Revisão administrativa | UONDO'
    $review.DefaultView = 0
    $review.Width = 15000
    $review.Section(0).Height = 8000
    $review.NavigationButtons = $false
    $review.RecordSelectors = $false
    $review.DividingLines = $false
    $review.ScrollBars = 0
    $review.HasModule = $true
    $review.OnLoad = '[Event Procedure]'
    Add-Label $review 'lblReviewTitle' 'Revisão de conteúdos pendentes' 500 350 12000 650 20 $true
    Add-Label $review 'lblReviewInfo' 'Seleccione um registo para aprovar ou rejeitar.' 500 1050 12000 400 11 $false
    $pending = $script:application.CreateControl($reviewName, 110, 0, '', '', 500, 1650, 14000, 4300)
    $pending.Name = 'lstPendentes'
    $pending.RowSourceType = 'Table/Query'
    $pending.ColumnCount = 4
    $pending.BoundColumn = 2
    $pending.ColumnHeads = $true
    $pending.ColumnWidths = '1700;0;4200;6000'
    Add-Button $review 'btnAprovar' 'Aprovar' 500 6250 2200 550
    Add-Button $review 'btnRejeitar' 'Rejeitar' 3000 6250 2200 550
    Add-Button $review 'btnFecharRevisao' 'Fechar' 5500 6250 2200 550
    $review.Module.InsertLines(1, (Get-Content 'access\ReviewPendingForm.vba' -Raw -Encoding UTF8))
    $script:application.DoCmd.Save(2, $reviewName)
    $script:application.DoCmd.Close(2, $reviewName, 2)
    $script:application.DoCmd.Rename('REVISAO_PENDENTES', 2, $reviewName)
    'Created DASHBOARD and REVISAO_PENDENTES'
}
finally {
    try { $script:application.CloseCurrentDatabase() } catch { }
    try { $script:application.Quit() } catch { }
}