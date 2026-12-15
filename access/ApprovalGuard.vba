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
    If CurrentRole() <> "ADMINISTRADOR" Then Me.DataEntry = True
End Sub

Private Sub Form_BeforeInsert(Cancel As Integer)
    Dim userRole As String
    userRole = CurrentRole()
    If userRole = "ADMINISTRADOR" Or userRole = "LIDER" Then
        Me!estado_aprovacao = "Aprovado"
    Else
        Me!estado_aprovacao = "Pendente"
    End If
End Sub