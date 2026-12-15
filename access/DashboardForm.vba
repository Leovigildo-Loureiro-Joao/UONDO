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
    On Error GoTo LoadError
    Dim userId As Long
    Dim userRole As String
    Dim roleLabel As String
    Dim userName As String
    Dim isAdminView As Boolean
    Dim totalTasks As Long
    Dim completedTasks As Long
    Dim rs As Object
    Dim sql As String

    userId = CLng(TempVars!id_usuario)
    userRole = CurrentRole()
    isAdminView = (userRole = "ADMINISTRADOR")
    userName = Nz(DLookup("nome", "USUARIO", "id_usuario=" & userId), "utilizador")
    Select Case userRole
        Case "ADMINISTRADOR"
            roleLabel = "Administrador"
            Me.lblTitle.Caption = "Painel de administração"
            Me.lblProjectsTitle.Caption = "Todos os projectos"
        Case "LIDER"
            roleLabel = "Líder"
            Me.lblTitle.Caption = "Painel do líder"
            Me.lblProjectsTitle.Caption = "Os meus projectos"
        Case Else
            roleLabel = "Utilizador"
            Me.lblTitle.Caption = "O meu painel"
            Me.lblProjectsTitle.Caption = "Os meus projectos"
    End Select
    Me.lblGreeting.Caption = "Bem-vindo, " & userName & " (" & roleLabel & ")"
    If isAdminView Then
        Me.lblTeamTitle.Caption = "Progresso geral da equipa"
    Else
        Me.lblTeamTitle.Caption = "Progresso das minhas tarefas"
    End If

    sql = "SELECT Count(T.id_tarefa) AS TotalTarefas, " & _
          "Sum(IIf(T.id_tarefa Is Null,0,IIf(T.estado='Concluída',1,0))) AS Concluidas " & _
          "FROM (PROJECTO AS P LEFT JOIN FASE AS F ON P.id_projecto=F.id_projecto) " & _
          "LEFT JOIN TAREFA AS T ON F.id_fase=T.id_fase " & _
          "WHERE P.estado_aprovacao='Aprovado'"
    If Not isAdminView Then
        sql = sql & " AND T.id_tarefa IN (SELECT H.id_tarefa FROM HISTORICO_ATRIBUICAO AS H " & _
                    "WHERE H.id_usuario=" & userId & " AND H.data_fim Is Null)"
    End If
    Set rs = CurrentDb.OpenRecordset(sql, 4)
    If Not rs.EOF Then
        totalTasks = Nz(rs.Fields("TotalTarefas").Value, 0)
        completedTasks = Nz(rs.Fields("Concluidas").Value, 0)
    End If
    rs.Close
    If totalTasks > 0 Then
        Me.lblTeamProgress.Caption = CStr(Round((completedTasks * 100) / totalTasks, 0)) & "%"
    Else
        Me.lblTeamProgress.Caption = "0%"
    End If
    Me.lblTeamSummary.Caption = completedTasks & " de " & totalTasks & " tarefas concluídas"
    sql = "SELECT P.id_projecto, P.nome, P.estado, " & _
          "IIf(Count(T.id_tarefa)=0,0,Round(100*Sum(IIf(T.id_tarefa Is Null,0,IIf(T.estado='Concluída',1,0)))/Count(T.id_tarefa),0)) AS Percentual, " & _
          "Sum(IIf(T.id_tarefa Is Null,0,IIf(T.estado='Concluída',1,0))) & '/' & Count(T.id_tarefa) AS Tarefas " & _
          "FROM (PROJECTO AS P LEFT JOIN FASE AS F ON P.id_projecto=F.id_projecto) " & _
          "LEFT JOIN TAREFA AS T ON F.id_fase=T.id_fase " & _
          "WHERE P.estado_aprovacao='Aprovado'"
    If Not isAdminView Then
        sql = sql & " AND (P.id_estruturador=" & userId & _
          " OR P.id_projecto IN (SELECT F2.id_projecto FROM (FASE AS F2 INNER JOIN TAREFA AS T2 ON F2.id_fase=T2.id_fase) " & _
          "INNER JOIN HISTORICO_ATRIBUICAO AS H ON T2.id_tarefa=H.id_tarefa " & _
          "WHERE H.id_usuario=" & userId & " AND H.data_fim Is Null))"
    End If
    sql = sql & " GROUP BY P.id_projecto, P.nome, P.estado ORDER BY P.nome"
    Me.lstProjetos.RowSource = sql
    Me.lstProjetos.Requery
    Me.btnAprovacoes.Visible = (userRole = "ADMINISTRADOR")
    Me.btnUtilizadores.Visible = (userRole = "ADMINISTRADOR")
    Exit Sub
LoadError:
    MsgBox "Não foi possível carregar o painel: " & Err.Description, vbExclamation
End Sub

Private Sub btnTarefas_Click()
    MsgBox "Esta funcionalidade ainda não foi aplicada. Por agora, o painel demonstra as diferenças entre os perfis.", vbInformation, "Minhas tarefas"
End Sub

Private Sub btnNovoProjecto_Click()
    DoCmd.OpenForm "PROJECTO", acNormal, , , acFormAdd
End Sub

Private Sub btnNovaArquitectura_Click()
    DoCmd.OpenForm "ARQUITECTURA", acNormal, , , acFormAdd
End Sub

Private Sub btnNovaTecnologia_Click()
    DoCmd.OpenForm "TECNOLOGIA", acNormal, , , acFormAdd
End Sub

Private Sub btnAprovacoes_Click()
    If CurrentRole() = "ADMINISTRADOR" Then DoCmd.OpenForm "REVISAO_PENDENTES"
End Sub

Private Sub btnUtilizadores_Click()
    If CurrentRole() = "ADMINISTRADOR" Then DoCmd.OpenForm "USUARIO"
End Sub

Private Sub btnSair_Click()
    On Error Resume Next
    TempVars.Remove "papel"
    TempVars.Remove "id_usuario"
    On Error GoTo 0
    DoCmd.OpenForm "LOGIN"
    DoCmd.Close acForm, Me.Name
End Sub