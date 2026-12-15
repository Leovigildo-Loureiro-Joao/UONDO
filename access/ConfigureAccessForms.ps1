$ErrorActionPreference = 'Stop'
$script:application = New-Object -ComObject Access.Application
$script:application.Visible = $false
$script:application.OpenCurrentDatabase((Resolve-Path 'access\DevProject_Manager.accdb').Path)

function Set-FormModule($formName, $modulePath) {
    $script:application.DoCmd.OpenForm($formName, 1)
    $form = $script:application.Forms.Item($formName)
    $form.HasModule = $true
    if ($form.Module.CountOfLines -gt 0) {
        $form.Module.DeleteLines(1, $form.Module.CountOfLines)
    }
    $form.Module.InsertLines(1, (Get-Content $modulePath -Raw -Encoding UTF8))
    $script:application.DoCmd.Save(2, $formName)
    $script:application.DoCmd.Close(2, $formName, 2)
}

try {
    foreach ($staleName in @('UONDO | Painel de projectos', 'Formulário1')) {
        if ($script:application.CurrentProject.AllForms | Where-Object { $_.Name -eq $staleName }) {
            $script:application.DoCmd.DeleteObject(2, $staleName)
        }
    }

    $script:application.DoCmd.OpenForm('LOGIN', 1)
    $login = $script:application.Forms.Item('LOGIN')
    $login.Controls | Where-Object { $_.ControlType -eq 100 -and $_.Caption -eq 'CRIAR CONTA' } | ForEach-Object { $_.Visible = $false }
    $login.Controls.Item('txtSenha').InputMask = 'Password'
    if ($login.Module.CountOfLines -gt 0) { $login.Module.DeleteLines(1, $login.Module.CountOfLines) }
    $login.Module.InsertLines(1, (Get-Content 'access\LoginForm.vba' -Raw -Encoding UTF8))
    $script:application.DoCmd.Save(2, 'LOGIN')
    $script:application.DoCmd.Close(2, 'LOGIN', 2)

    $script:application.DoCmd.OpenForm('DASHBOARD', 1)
    $dashboard = $script:application.Forms.Item('DASHBOARD')
    $dashboard.Controls.Item('btnUtilizadores').Caption = 'Criar utilizador'
    $script:application.DoCmd.Save(2, 'DASHBOARD')
    $script:application.DoCmd.Close(2, 'DASHBOARD', 2)

    Set-FormModule 'DASHBOARD' 'access\DashboardForm.vba'
    Set-FormModule 'REVISAO_PENDENTES' 'access\ReviewPendingForm.vba'
    Set-FormModule 'USUARIO' 'access\UserForm.vba'
    Set-FormModule 'PROJECTO' 'access\ApprovalGuard.vba'
    Set-FormModule 'TECNOLOGIA' 'access\ApprovalGuard.vba'
    Set-FormModule 'ARQUITECTURA' 'access\ApprovalGuard.vba'

    $script:application.DoCmd.OpenForm('USUARIO', 1)
    $userForm = $script:application.Forms.Item('USUARIO')
    $userForm.Section(0).Height = 4600
    if (-not ($userForm.Controls | Where-Object { $_.Name -eq 'papel' })) {
        $label = $script:application.CreateControl('USUARIO', 100, 0, '', '', 345, 4050, 2473, 360)
        $label.Name = 'lblPapel'
        $label.Caption = 'Papel'
        $combo = $script:application.CreateControl('USUARIO', 111, 0, '', '', 2880, 4050, 9825, 360)
        $combo.Name = 'papel'
        $combo.ControlSource = 'papel'
        $combo.RowSourceType = 'Value List'
        $combo.RowSource = 'UTILIZADOR;LIDER;ADMINISTRADOR'
        $combo.ColumnCount = 1
        $combo.LimitToList = $true
    }
    $script:application.DoCmd.Save(2, 'USUARIO')
    $script:application.DoCmd.Close(2, 'USUARIO', 2)

    $database = $script:application.CurrentDb()
    try {
        $startupProperty = $database.Properties.Item('StartupForm')
        $startupProperty.Value = 'LOGIN'
    } catch {
        $startupProperty = $database.CreateProperty('StartupForm', 10, 'LOGIN')
        $database.Properties.Append($startupProperty)
    }
    'Configured login, dashboard, roles, and approval guards'
}
finally {
    try { $script:application.CloseCurrentDatabase() } catch { }
    try { $script:application.Quit() } catch { }
}