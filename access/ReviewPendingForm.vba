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
        MsgBox "Apenas administradores podem rever conteúdos.", vbExclamation
        DoCmd.Close acForm, Me.Name
        Exit Sub
    End If
    RefreshPending
End Sub

Private Sub RefreshPending()
    Me.lstPendentes.RowSource = "SELECT 'PROJECTO' AS Tipo, id_projecto AS ItemID, nome AS Titulo, estado AS Detalhe FROM PROJECTO WHERE estado_aprovacao='Pendente' " & _
        "UNION ALL SELECT 'TECNOLOGIA', id_tecnologia, nome, categoria FROM TECNOLOGIA WHERE estado_aprovacao='Pendente' " & _
        "UNION ALL SELECT 'ARQUITECTURA', id_arquitectura, nome, descricao FROM ARQUITECTURA WHERE estado_aprovacao='Pendente'"
    Me.lstPendentes.Requery
End Sub

Private Sub btnAprovar_Click()
    UpdateSelected "Aprovado"
End Sub

Private Sub btnRejeitar_Click()
    UpdateSelected "Rejeitado"
End Sub

Private Sub UpdateSelected(ByVal newState As String)
    Dim recordType As String
    Dim recordId As Long
    Dim sql As String
    If CurrentRole() <> "ADMINISTRADOR" Then Exit Sub
    If Me.lstPendentes.ListIndex < 0 Then
        MsgBox "Seleccione um registo pendente.", vbExclamation
        Exit Sub
    End If
    recordType = UCase$(Nz(Me.lstPendentes.Column(0), ""))
    recordId = CLng(Me.lstPendentes.Column(1))
    Select Case recordType
        Case "PROJECTO"
            sql = "UPDATE PROJECTO SET estado_aprovacao='" & newState & "' WHERE id_projecto=" & recordId
        Case "TECNOLOGIA"
            sql = "UPDATE TECNOLOGIA SET estado_aprovacao='" & newState & "' WHERE id_tecnologia=" & recordId
        Case "ARQUITECTURA"
            sql = "UPDATE ARQUITECTURA SET estado_aprovacao='" & newState & "' WHERE id_arquitectura=" & recordId
        Case Else
            MsgBox "Tipo de registo inválido.", vbCritical
            Exit Sub
    End Select
    CurrentDb.Execute sql, 128
    RefreshPending
End Sub

Private Sub btnFecharRevisao_Click()
    DoCmd.Close acForm, Me.Name
End Sub