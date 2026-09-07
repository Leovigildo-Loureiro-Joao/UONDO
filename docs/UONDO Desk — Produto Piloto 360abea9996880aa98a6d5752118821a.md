# UONDO Desk — Produto Piloto

<aside>

# 01 Visão do Produto

</aside>

<aside>

O **UONDO Desk** é o sistema piloto da UONDO para gestão de chamados, diagnóstico técnico, acompanhamento de atendimentos e organização do suporte tecnológico.

A primeira versão será usada internamente pela UONDO para estruturar os próprios atendimentos, antes de evoluir para uma plataforma vendável para outras empresas.

O objetivo inicial não é competir diretamente com Zendesk, Freshdesk ou Zoho Desk, mas criar uma solução simples, local, adaptada à realidade de empresas angolanas que ainda não possuem suporte tecnológico organizado.

</aside>

<aside>

# 02 Problema que o Sistema Resolve

</aside>

<aside>

Muitas empresas lidam com suporte técnico de forma informal:

- pedidos feitos apenas por WhatsApp ou chamada;
- ausência de histórico;
- falta de prioridade nos atendimentos;
- diagnósticos não documentados;
- ausência de relatórios;
- dificuldade em saber o que foi feito, por quem e quando;
- dependência de técnicos externos sem controlo.

O UONDO Desk resolve este problema ao transformar pedidos soltos em chamados organizados, acompanhados e documentados.

</aside>

<aside>

# 03 Público-Alvo

</aside>

<aside>

Primeiro público:(Seguindo a ordem numérica)

1. UONDO, uso interno;
2. pequenas empresas;
3. clínicas;
4. escolas;
5. centros de formação;
6. escritórios;
7. lojas;
8. espaços comerciais;
9. instituições sem área de TI estruturada.

Foco inicial:
Empresas e espaços que ainda dependem de suporte informal, mas precisam de maior controlo, histórico e organização.

</aside>

<aside>

# 04 Fluxo do Sistema

</aside>

<aside>

1. Cliente abre chamado
2. Sistema regista o pedido
3. UONDO recebe no painel interno
4. Chamado é classificado por tipo e prioridade
5. Técnico é atribuído
6. Diagnóstico é registado
7. Se necessário, é gerado orçamento
8. Serviço é executado
9. Relatório é preenchido
10. Chamado é concluído
11. Histórico fica guardado
</aside>

<aside>

# 05 Funcionalidades do MVP

</aside>

<aside>

MVP do UONDO Desk:

1. Página inicial simples
2. Formulário de abertura de chamado
3. Página de confirmação do chamado
4. Painel interno da UONDO
5. Lista de chamados
6. Detalhe do chamado
7. Alteração de estado do chamado
8. Campo para diagnóstico
9. Campo para intervenção realizada
10. Campo para recomendações
11. Upload ou registo de evidências
12. Cadastro simples de clientes
13. Prioridade do chamado
14. Tipo de serviço relacionado

Fase futura:

- login completo do cliente;
- dashboard com métricas;
- geração automática de PDF;
- integração com WhatsApp;
- notificações por email;
- pagamentos;
- planos mensais;
- multiempresa;
- venda do sistema para terceiros;
- app mobile;
- integração com inventário;
- assinatura digital.
</aside>

<aside>

# 06 Páginas/Telas do Sistema

</aside>

<aside>

1. **Home / Landing Page**
Objetivo: apresentar o UONDO Desk e direcionar para abertura de chamado.
2. **Abrir Chamado**
Formulário onde o cliente ou operador informa o problema.
3. **Chamado Enviado**
Página de confirmação com número do chamado.
4. **Painel Interno**
Área da UONDO para visualizar chamados.
5. **Lista de Chamados**
Tabela com chamados por estado, prioridade, cliente e data.
6. **Detalhe do Chamado**
Página para ver informações completas e atualizar o atendimento.
7. **Cadastro de Cliente**
Registo simples de cliente/empresa.
8. **Relatório / Conclusão**
Área para preencher resultado final do atendimento.
</aside>

<aside>

### Prioridade:

- Baixa
- Média
- Alta
- Crítica
</aside>

<aside>

### Campos necessários:

- Nome do cliente
- Empresa
- Contacto
- Email
- Localização
- Tipo de cliente
- Tipo de serviço
- Categoria do problema
- Descrição do problema
- Urgência
- Upload de imagem ou evidência
- Preferência de atendimento: remoto/presencial
</aside>

<aside>

### **Estados:**

- Recebido
- Em triagem
- Diagnóstico agendado
- Em diagnóstico
- Aguardando aprovação
- Em execução
- Concluído
- Cancelado
</aside>

<aside>

# 07 Perfis de Utilizador

</aside>

<aside>

1. **Cliente**
Pode abrir chamado e futuramente acompanhar estado.
2. **Operador UONDO**
Recebe, organiza e atualiza chamados.
3. **Técnico**
Regista diagnóstico, intervenção e recomendações.
4. **Administrador**
Gere clientes, chamados, técnicos, estados e relatórios.
</aside>

<aside>

# 08 Regras de Negócio

</aside>

<aside>

1. Todo chamado deve ter um código único.
Exemplo: **UONDO-CH-0001/2026**
2. Nenhum chamado deve ser concluído sem estado final.
3. Chamados críticos devem aparecer com destaque no painel.
4. Chamados podem estar ligados a um serviço:
    - UONDO Scan
    - UONDO Fix
    - UONDO Network
    - UONDO Secure
    - UONDO Care
5. Um chamado pode gerar orçamento, ordem de serviço ou relatório.
6. A conclusão deve guardar:
    - problema identificado;
    - intervenção realizada;
    - recomendações;
    - estado final.
7. O sistema deve guardar histórico por cliente.
8. O MVP deve ser simples, rápido e funcional antes de ser bonito demais.
</aside>

<aside>

# 09 Conteúdos e Textos do Sistema

</aside>

<aside>

### Texto da Home

**UONDO Desk**

Sistema de gestão de chamados para suporte tecnológico estruturado.

Abra, acompanhe e organize pedidos técnicos com mais clareza, diagnóstico e histórico.

</aside>

<aside>

### Confirmação

Chamado recebido com sucesso.

A UONDO irá analisar a solicitação e orientar o próximo passo.
Guarde o código do chamado para acompanhamento.

</aside>

<aside>

### Botão principal

Abrir chamado

</aside>

<aside>

### Texto da Página Abrir Chamado

Descreva o problema técnico para que a UONDO possa analisar, classificar e orientar o atendimento.

</aside>

<aside>

### Texto interno do painel

Painel de chamados UONDO

Organize solicitações, acompanhe diagnósticos e mantenha o histórico técnico dos clientes.

</aside>

<aside>

# 10 Referências Visuais

</aside>

<aside>

Link do site semi-estático: [https://only-oneillb.github.io/Uondo-Desk/index.html](https://only-oneillb.github.io/Uondo-Desk/index.html)

[UONDO Desk | Suporte Tecnológico Estruturado](https://only-oneillb.github.io/Uondo-Desk/index.html)

</aside>

## Prints das telas:

![Tela Inicial](assets/UONDO_Desk_Inicio.png)

Tela Inicial

![Abrir Chamado](assets/UONDO_Desk_Abrir_Chamado.png)

Abrir Chamado

![Chamado Enviado](assets/UONDO_Desk_Chamado_enviado_com_sucesso.png)

Chamado Enviado

![Detalhes do Chamado](assets/UONDO_Desk_Detalhe_dos_chamado.png)

Detalhes do Chamado

![Painel de Equipa](assets/UONDO_Desk_Painel_da_Equipa.png)

Painel de Equipa

## Paleta da UONDO:

![Paleta.png](assets/Paleta.png)

## Logo:

![1.png](assets/1.png)

![2.png](assets/2.png)

![3.png](assets/3.png)

![4.png](assets/4.png)

![5.png](assets/5.png)

![6.png](assets/6.png)

![7.png](assets/7.png)

![8.png](assets/8.png)

![9.png](assets/9.png)

![ChatGPT Image 25_04_2026, 17_04_52.png](assets/ChatGPT_Image_25_04_2026_17_04_52.png)

## Ícone:

![icone uondo branco.png](assets/icone_uondo_branco.png)

![icone uondo verde.png](assets/icone_uondo_verde.png)

![icone uondo preto.png](assets/icone_uondo_preto.png)

![ChatGPT Image 14_05_2026, 19_07_41.png](assets/ChatGPT_Image_14_05_2026_19_07_41.png)

## Exemplos de sistemas como Zendesk, Freshdesk e Zoho Desk;

<aside>

## Observações do que queres adaptar e do que não queres copiar

</aside>

<aside>

O UONDO Desk deve ser simples, limpo e profissional.
Não deve parecer cópia do Zendesk.
Deve parecer uma solução própria da UONDO, adaptada à realidade local.

</aside>

<aside>

# 11 Tarefas para o Dev

</aside>

<aside>

### Cria uma base de dados no Notion chamada:

Dev Tasks — UONDO Desk

</aside>

<aside>

### Com estas colunas:

Tarefa
Descrição
Prioridade
Estado
Responsável
Prazo
Observações

</aside>

<aside>

### Estados:

Backlog
A fazer
Em desenvolvimento
Em revisão
Concluído
Bloqueado

</aside>

<aside>

### Primeiras tarefas:

1. Rever site semi-estático existente
2. Mapear telas atuais
3. Definir stack técnica
4. Criar estrutura do projeto
5. Criar formulário de abertura de chamado
6. Criar painel interno
7. Criar lista de chamados
8. Criar página de detalhe do chamado
9. Implementar estados do chamado
10. Implementar cadastro simples de cliente
11. Testar fluxo completo
12. Preparar versão piloto para demonstração
</aside>

<aside>

# 12 Decisões Técnicas

</aside>

<aside>

### Espaço para o dev preencher:

> Stack sugerida:
>

> Frontend: React Vite(TypeScript)
>

> Backend: Supabase/Firebase, depois pode mudar-se para NodeJS
>

> Base de dados: PostgresSql
>

> Hospedagem: SpaceShip
>

> Autenticação: A definir
>

> Repositório: GitHub/GitLab
>

> Ambiente de testes: A definir
>

> A primeira versão deve priorizar estabilidade e simplicidade.
Não vamos construir uma plataforma gigante no MVP.
Vamos construir um fluxo funcional de chamados.
>
</aside>

<aside>

# 13 Perguntas em Aberto

</aside>

> O cliente terá login já no MVP?
>

<aside>
🤔

Acho desnécessario por ser um MVP simples focado apenas em resolver o problema, apesar de ter uma conta reduz os dados dos formularios mas a simplicidade e nosso foco atual

</aside>

> O sistema enviará email de confirmação?
>

<aside>
💡

Acho mrlhor so para ser mais profissional

</aside>

> O upload de imagens será obrigatório?
>

<aside>
💡

Melhor caso nao ter um outro comprovativo

</aside>

> Haverá geração de PDF no piloto?
>

<aside>
🤔

Sem IA dara muito trabalho para gerar um pdf elegante e bem formatado

</aside>

> Quem poderá alterar o estado do chamado?
>

> O sistema será usado apenas pela UONDO ou já preparado para multiempresa?
>

<aside>
✅

Concordo plenamente ficamos apenas com UONDO  quanto mais delimitarmos mas rapido terminamos o projecto

</aside>

> Qual será a stack técnica escolhida?
>

<aside>
🤔

Acho melhor o React para o frontend com Supabase para backend pois sera possivel criar o projecto mas rapido do que montar todo backend do zero

</aside>

> Onde será hospedado o piloto?
>

> Como será feito o backup dos dados?
>

> O sistema terá versão mobile responsiva?
>

<aside>
📎

Melhor opcional ja que nem sempre o user tera uma imagem otima mas como ja foi mencionado ou evidencia so devemos pedir como obrigacao uma evidencia

</aside>

> **UONDO Desk!** Quem e a UONDO e uma empresa existente financiadora ou a empresa criada pela corporacao para ser a prestadora do serviço?
>

<aside>
➡️

A Uondo é uma empresa que presta serviço e que está a desenvolver o sistema Uondo Desk para uso pessoal e para futura venda como software pago.

</aside>

> O design planejado sao as imagens que contam no Notion ou havera actualizacoes do mesmo
>

<aside>
💡

Sim são as imagens fornecidas aqui no Notion com possível mudanças futuras, um rebrading

</aside>

> Mais alguma questâo?
>

<aside>
⁉️

Posso iniciar ou teremos um encontro pessoal????

R: Sim podes iniciar já… Obrigado por hoje na Unitel, 3min depois de te acompanhar fui chamado para receber os SIM

</aside>