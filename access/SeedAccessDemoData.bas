Attribute VB_Name = "SeedAccessDemoData"
Option Compare Database
Option Explicit

Private Function AddDemoRecord( _
    ByVal database As DAO.Database, _
    ByVal tableName As String, _
    ByVal idField As String, _
    ParamArray fieldValues() As Variant) As Long

    Dim recordset As DAO.Recordset
    Dim fieldIndex As Long
    Dim errorNumber As Long
    Dim errorSource As String
    Dim errorMessage As String

    On Error GoTo AddRecordError
    If (UBound(fieldValues) - LBound(fieldValues) + 1) Mod 2 <> 0 Then
        Err.Raise vbObjectError + 1000, "AddDemoRecord", "Os campos têm de ser pares nome/valor."
    End If

    Set recordset = database.OpenRecordset("[" & tableName & "]", dbOpenDynaset)
    recordset.AddNew
    For fieldIndex = LBound(fieldValues) To UBound(fieldValues) Step 2
        recordset.Fields(CStr(fieldValues(fieldIndex))).Value = fieldValues(fieldIndex + 1)
    Next fieldIndex
    recordset.Update

    If Len(idField) > 0 Then
        recordset.Bookmark = recordset.LastModified
        AddDemoRecord = CLng(recordset.Fields(idField).Value)
    End If

    recordset.Close
    Set recordset = Nothing
    Exit Function

AddRecordError:
    errorNumber = Err.Number
    errorSource = Err.Source
    errorMessage = Err.Description
    On Error Resume Next
    If Not recordset Is Nothing Then recordset.Close
    On Error GoTo 0
    Err.Raise errorNumber, errorSource, errorMessage
End Function

Private Function GetOrCreateDemoUser( _
    ByVal database As DAO.Database, _
    ByVal fullName As String, _
    ByVal email As String, _
    ByVal roleName As String, _
    ByVal createdAt As Date) As Long

    Dim recordset As DAO.Recordset
    Dim sql As String

    sql = "SELECT [id_usuario], [papel] FROM [USUARIO] WHERE [email]='" & _
          Replace(email, "'", "''") & "'"
    Set recordset = database.OpenRecordset(sql, dbOpenSnapshot)

    If Not recordset.EOF Then
        If UCase$(Nz(recordset.Fields("papel").Value, "")) <> roleName Then
            recordset.Close
            Err.Raise vbObjectError + 1001, "GetOrCreateDemoUser", _
                      "O email " & email & " já existe com outro papel. Nenhum projecto foi criado."
        End If
        GetOrCreateDemoUser = CLng(recordset.Fields("id_usuario").Value)
        recordset.Close
        Exit Function
    End If
    recordset.Close

    GetOrCreateDemoUser = AddDemoRecord(database, "USUARIO", "id_usuario", _
        "nome", fullName, _
        "email", email, _
        "senha_hash", "Demo123!", _
        "estado", "activo", _
        "criado_em", createdAt, _
        "papel", roleName)
End Function

Public Sub SeedAccessDemoData()
    Dim database As DAO.Database
    Dim workspace As DAO.Workspace
    Dim projectNames As Variant
    Dim projectDescriptions As Variant
    Dim phaseNames As Variant
    Dim taskTitles As Variant
    Dim projectStates As Variant
    Dim phaseTaskTitles As Variant
    Dim userIds(0 To 3) As Long
    Dim projectId As Long
    Dim reportId As Long
    Dim phaseId As Long
    Dim taskIds(0 To 1) As Long
    Dim operationId As Long
    Dim projectIndex As Long
    Dim phaseIndex As Long
    Dim taskIndex As Long
    Dim operationUserIndex As Long
    Dim taskUserIndex As Long
    Dim startDate As Date
    Dim deadline As Date
    Dim phaseState As String
    Dim taskState As String
    Dim operationState As String
    Dim transactionStarted As Boolean
    Dim errorNumber As Long
    Dim errorMessage As String

    On Error GoTo SeedError
    Set database = CurrentDb
    Set workspace = DBEngine.Workspaces(0)

    If DCount("*", "PROJECTO", _
        "[nome]='Demonstração 01 - Gestão do Ciclo de Software'") > 0 Then
        MsgBox "Os dados de demonstração já existem. Não foi acrescentado nenhum registo.", _
               vbInformation, "Dados de demonstração"
        Exit Sub
    End If

    projectNames = Array( _
        "Demonstração 01 - Gestão do Ciclo de Software", _
        "Demonstração 02 - Sistema Académico Integrado", _
        "Demonstração 03 - Portal de Atendimento Comunitário", _
        "Demonstração 04 - Biblioteca Digital", _
        "Demonstração 05 - Gestão de Inventário", _
        "Demonstração 06 - Plataforma de Cursos", _
        "Demonstração 07 - Aplicação de Saúde", _
        "Demonstração 08 - Comércio Electrónico", _
        "Demonstração 09 - Reserva de Salas", _
        "Demonstração 10 - Monitorização de Redes")

    projectDescriptions = Array( _
        "Planeamento de fases, tarefas, entregas e operações de desenvolvimento.", _
        "Gestão de inscrições, unidades curriculares, avaliações e notificações.", _
        "Acompanhamento de pedidos e serviços prestados à comunidade.", _
        "Organização de livros, leitores, empréstimos e devoluções.", _
        "Controlo de produtos, fornecedores, entradas e saídas de stock.", _
        "Publicação de cursos, inscrições, aulas e progresso dos estudantes.", _
        "Gestão de consultas, pacientes, horários e acompanhamento clínico.", _
        "Catálogo de produtos, encomendas, pagamentos e entregas.", _
        "Consulta de disponibilidade e reserva de salas e equipamentos.", _
        "Registo de dispositivos, alertas e estado da infraestrutura de rede.")

    phaseNames = Array("Planeamento e requisitos", "Desenvolvimento", "Testes e entrega")
    taskTitles = Array( _
        Array("Levantar requisitos", "Validar o âmbito do projecto"), _
        Array("Implementar funcionalidades principais", "Rever a interface e os dados"), _
        Array("Executar testes de aceitação", "Preparar a entrega e documentação"))
    projectStates = Array( _
        "Em desenvolvimento", "Planeado", "Em desenvolvimento", "Em desenvolvimento", _
        "Planeado", "Em desenvolvimento", "Em desenvolvimento", "Planeado", _
        "Em desenvolvimento", "Planeado")

    workspace.BeginTrans
    transactionStarted = True

    userIds(0) = GetOrCreateDemoUser(database, "Ana Paula", _
        "admin.demo@uondo.local", "ADMINISTRADOR", Date)
    userIds(1) = GetOrCreateDemoUser(database, "João Manuel", _
        "lider.demo@uondo.local", "LIDER", Date)
    userIds(2) = GetOrCreateDemoUser(database, "Marta Isabel", _
        "utilizador.demo@uondo.local", "UTILIZADOR", Date)
    userIds(3) = GetOrCreateDemoUser(database, "Pedro António", _
        "utilizador2.demo@uondo.local", "UTILIZADOR", Date)

    For projectIndex = LBound(projectNames) To UBound(projectNames)
        startDate = DateAdd("d", -30 + (projectIndex * 2), Date)
        deadline = DateAdd("d", 60 + (projectIndex * 3), Date)

        projectId = AddDemoRecord(database, "PROJECTO", "id_projecto", _
            "id_estruturador", userIds((projectIndex Mod 3) + 1), _
            "nome", projectNames(projectIndex), _
            "descricao", projectDescriptions(projectIndex), _
            "estado", projectStates(projectIndex), _
            "prioridade", IIf(projectIndex Mod 3 = 0, "Alta", "Média"), _
            "data_inicio", startDate, _
            "data_prevista_fim", deadline, _
            "estado_aprovacao", "Aprovado")

        AddDemoRecord database, "HISTORICO_ESTADO", "id_historico", _
            "id_projecto", projectId, _
            "estado_anterior", "Planeado", _
            "estado_novo", projectStates(projectIndex), _
            "alterado_em", startDate, _
            "observacao", "Registo inicial criado para a demonstração.")

        reportId = AddDemoRecord(database, "RELATORIO", "id_relatorio", _
            "id_projecto", projectId, _
            "titulo", "Acompanhamento do projecto", _
            "descricao", "Relatório fictício das actividades e decisões do projecto.", _
            "criado_em", Date)

        For phaseIndex = LBound(phaseNames) To UBound(phaseNames)
            phaseState = IIf(phaseIndex = 0, "Concluída", "Em andamento")
            phaseTaskTitles = taskTitles(phaseIndex)
            phaseId = AddDemoRecord(database, "FASE", "id_fase", _
                "id_projecto", projectId, _
                "nome", phaseNames(phaseIndex), _
                "descricao", "Fase de demonstração com objectivos definidos.", _
                "ordem", phaseIndex + 1, _
                "estado", phaseState, _
                "data_inicio_prevista", DateAdd("d", phaseIndex * 12, startDate), _
                "data_fim_prevista", DateAdd("d", (phaseIndex + 1) * 12, startDate))

            For taskIndex = LBound(phaseTaskTitles) To UBound(phaseTaskTitles)
                taskState = IIf(phaseIndex = 0, "Concluída", "Em andamento")
                taskUserIndex = (projectIndex + phaseIndex + taskIndex + 1) Mod 4
                taskIds(taskIndex) = AddDemoRecord(database, "TAREFA", "id_tarefa", _
                    "id_fase", phaseId, _
                    "titulo", phaseTaskTitles(taskIndex), _
                    "descricao", "Actividade de demonstração atribuída a um utilizador.", _
                    "prioridade", IIf(taskIndex = 0, "Alta", "Média"), _
                    "estado", taskState, _
                    "data_inicio_prevista", DateAdd("d", phaseIndex * 12, startDate), _
                    "data_fim_prevista", DateAdd("d", (phaseIndex * 12) + 10, startDate))

                AddDemoRecord database, "HISTORICO_ATRIBUICAO", "id_atribuicao", _
                    "id_tarefa", taskIds(taskIndex), _
                    "id_usuario", userIds(taskUserIndex), _
                    "id_atribuido_por", userIds(0), _
                    "data_inicio", DateAdd("d", phaseIndex * 12, startDate)
            Next taskIndex

            operationUserIndex = (projectIndex + phaseIndex + 1) Mod 4
            operationState = IIf(phaseIndex = 0, "Concluída", "Em andamento")
            operationId = AddDemoRecord(database, "OPERACAO", "id_operacao", _
                "id_relatorio", reportId, _
                "id_usuario", userIds(operationUserIndex), _
                "descricao", "Execução de actividades da fase " & phaseNames(phaseIndex) & ".", _
                "estado", operationState, _
                "iniciada_em", DateAdd("d", phaseIndex * 12, startDate), _
                "terminada_em", IIf(phaseIndex = 0, _
                    DateAdd("h", 2, DateAdd("d", phaseIndex * 12, startDate)), Null))

            For taskIndex = LBound(taskIds) To UBound(taskIds)
                AddDemoRecord database, "TAREFA_OPERACAO", "", _
                    "id_tarefa", taskIds(taskIndex), _
                    "id_operacao", operationId, _
                    "tempo_contribuicao", 2, _
                    "descricao_contribuicao", "Contribuição registada na operação da fase.")
            Next taskIndex
        Next phaseIndex
    Next projectIndex

    workspace.CommitTrans
    transactionStarted = False
    MsgBox "Dados criados: 10 projectos, 30 fases, 60 tarefas, 30 operações e 4 utilizadores." & _
           vbCrLf & "Palavra-passe das contas de demonstração: Demo123!", _
           vbInformation, "Demonstração concluída"
    Exit Sub

SeedError:
    errorNumber = Err.Number
    errorMessage = Err.Description
    On Error Resume Next
    If transactionStarted Then workspace.Rollback
    On Error GoTo 0
    MsgBox "Não foi possível criar os dados. A transacção foi revertida." & vbCrLf & _
           "Erro " & errorNumber & ": " & errorMessage, vbCritical, "Erro na demonstração"
End Sub
