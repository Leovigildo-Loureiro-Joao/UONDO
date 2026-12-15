Option Compare Database
Option Explicit

Private Function CurrentRole() As String
    On Error GoTo NoRole
    CurrentRole = UCase$(Nz(TempVars!papel, ""))
    Exit Function
NoRole:
    CurrentRole = ""
End Function

Private Sub Form_Load()
    If CurrentRole() <> "ADMINISTRADOR" Then
        MsgBox "Apenas administradores podem criar contas.", vbExclamation
        DoCmd.Close acForm, Me.Name
        Exit Sub
    End If
    Me.DataEntry = True
    Me!papel = "UTILIZADOR"
    Me!estado = "activo"
    Me!criado_em = Now()
    Me.Controls("senha_hash").InputMask = "Password"
End Sub

Private Sub Form_BeforeInsert(Cancel As Integer)
    If CurrentRole() <> "ADMINISTRADOR" Then
        Cancel = True
        MsgBox "Apenas administradores podem criar contas.", vbCritical
    End If
End Sub