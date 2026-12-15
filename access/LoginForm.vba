Option Compare Database
Option Explicit

Private Sub btnEntrar_Click()
    Dim email As String
    Dim password As String
    Dim criteria As String
    Dim userId As Variant
    Dim userRole As String

    email = Trim$(Nz(Me.Controls("txtUsuario").Value, ""))
    password = Nz(Me.Controls("txtSenha").Value, "")
    If email = "" Or password = "" Then
        MsgBox "Preencha o email e a palavra-passe.", vbExclamation
        Exit Sub
    End If

    criteria = "email='" & Replace(email, "'", "''") & "' AND " & _
               "senha_hash='" & Replace(password, "'", "''") & "' AND estado='activo'"
    userId = DLookup("id_usuario", "USUARIO", criteria)
    If IsNull(userId) Then
        MsgBox "Email ou palavra-passe incorrectos, ou conta inactiva.", vbCritical
        Me.txtSenha = ""
        Me.txtSenha.SetFocus
        Exit Sub
    End If

    userRole = UCase$(Nz(DLookup("papel", "USUARIO", "id_usuario=" & CLng(userId)), "UTILIZADOR"))
    On Error Resume Next
    TempVars.Remove "id_usuario"
    TempVars.Remove "papel"
    On Error GoTo 0
    TempVars.Add "id_usuario", CLng(userId)
    TempVars.Add "papel", userRole
    DoCmd.OpenForm "DASHBOARD"
    DoCmd.Close acForm, Me.Name
End Sub