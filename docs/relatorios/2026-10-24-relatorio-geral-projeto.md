# Relatório do trabalho realizado — UONDO Desk

**Data:** 24/10/2026  
**Projeto:** UONDO Desk

## Resumo

O UONDO Desk é o sistema interno da UONDO para registar e acompanhar pedidos de suporte técnico. O repositório contém uma aplicação web e uma API organizadas em módulos para autenticação, clientes, chamados, atendimento, orçamentos e ordens de serviço.

Este documento regista o trabalho já realizado e as funcionalidades que estão presentes no projeto. Não é um plano de trabalho nem um relatório de validação de build ou testes.

## Tecnologias e estrutura existentes

- **Frontend:** React, TypeScript e Vite, na pasta `web/`.
- **API:** NestJS e TypeScript, na pasta `api/`.
- **Persistência:** Prisma e PostgreSQL, com integração Supabase no projeto.
- **Documentação da API:** Swagger configurado no backend.
- **Interface:** páginas públicas e áreas internas para gestão de chamados, atendimento, clientes, configurações e administração.

## Trabalho e funcionalidades presentes no projeto

### Autenticação e perfis

- Implementados fluxos de início de sessão e registo.
- Adicionada autenticação com Google.
- Criadas funcionalidades de sessão e refresh token.
- Organizados os acessos da aplicação para os papéis de administrador, operador, técnico e cliente.
- Adicionado o fluxo de criação de conta para clientes associados a registos de lead.

### Chamados

- Implementada a abertura de chamados e a apresentação de confirmação.
- Criadas interfaces para lista, detalhe, acompanhamento e gestão de chamados.
- Incluídos dados de prioridade, estado, categoria, tipo de serviço, cliente e preferência de atendimento.
- Adicionadas operações de triagem e atendimento, além do histórico do chamado.
- Criados componentes para visualização e gestão de anexos.

### Atendimento

- Criadas páginas e componentes para a área de atendimento técnico.
- Incluídos diagnóstico e informação de anexos do chamado.
- Ligada a atualização parcial de atendimento através de `PATCH`.

### Orçamentos

- Criado o módulo de orçamentos no backend.
- Implementadas operações de criação, listagem, atualização de rascunho e envio.
- O envio altera o estado do orçamento e atualiza o estado associado do chamado.
- A edição do orçamento fica limitada ao estado de rascunho.
- Criada a página de orçamentos no frontend.

### Ordens de serviço

- Criado o módulo inicial de ordens de serviço no backend, com controller, service, repository e DTOs.
- Adicionado o modelo de ordem de serviço ao schema Prisma.
- Criada a página de ordens de serviço no frontend.

### Interface administrativa e configurações

- Criadas páginas de painel administrativo, clientes, técnicos e relatórios.
- Adicionadas interfaces de gestão de utilizadores, configurações e catálogos.
- Organizadas funcionalidades do frontend por áreas do produto.

## Alterações recentes registadas

### 12 a 13 de outubro

- Iniciada a estrutura do módulo de ordens de serviço.
- Implementado o módulo de orçamentos.
- Adicionado um relatório de sessão com o estado das alterações desses dias.

### 14 de outubro

- Alteradas para `PATCH` as operações de triagem e atendimento de chamados.
- Alterada para `PATCH` a atualização do diagnóstico e as atualizações parciais de perfil.
- Atualizados os serviços correspondentes do frontend para usar `PATCH`.
- Adicionada a operação `PATCH /orcamento/:id/enviar`.
- Implementadas regras para permitir editar e enviar o orçamento apenas enquanto está em rascunho.
- Ajustado o tratamento de erros do orçamento para manter os códigos HTTP específicos.
- Mantidos como `PUT` os endpoints de catálogo destinados à substituição completa dos respetivos dados.

### 16 de outubro

- Registada uma alteração no relatório de sessão existente.

## Decisões técnicas aplicadas

- O sistema está estruturado como uma aplicação web e uma API partilhadas pelos diferentes papéis de utilizador.
- As atualizações parciais e transições de recurso usam `PATCH`; operações de substituição completa mantêm `PUT`.
- A mudança de verbo HTTP foi feita no backend e nos serviços correspondentes do frontend.
- O produto foi organizado em torno do fluxo de suporte técnico, com funcionalidades adicionais do produto mantidas separadas do núcleo.

## Próximos passos gerais para concluir o projeto

Os passos abaixo descrevem o trabalho de produto que falta para transformar as funcionalidades já existentes num fluxo completo e utilizável. A ordem é sugerida e pode ser ajustada pela equipa.

### 1. Concluir a experiência de orçamentos

- Implementar no frontend a lista de orçamentos com estados, pesquisa e acesso aos detalhes.
- Criar os ecrãs ou modais para consultar, criar e editar um orçamento enquanto estiver em rascunho.
- Disponibilizar a ação de enviar o orçamento e apresentar claramente o resultado e o estado atualizado.
- Definir e implementar o percurso de aprovação ou rejeição pelo cliente, incluindo a apresentação dos valores e condições.
- Apresentar o histórico de alterações e as ações disponíveis conforme o estado do orçamento e o papel do utilizador.

### 2. Completar ordens de serviço

- Transformar a página existente numa área funcional para listar e consultar ordens de serviço.
- Implementar no frontend a criação e atualização da ordem, atribuição do técnico, datas e estado de execução.
- Ligar a ordem ao chamado, ao atendimento e, quando aplicável, ao orçamento aprovado.
- Permitir que o técnico registe o progresso e a conclusão do serviço.
- Definir como a ordem concluída atualiza o chamado e o histórico visível para a equipa e para o cliente.

### 3. Fechar o percurso do chamado até à conclusão

- Integrar abertura, triagem, atribuição, atendimento, diagnóstico, orçamento, execução e encerramento.
- Garantir que cada etapa apresenta ao utilizador o estado atual e a ação seguinte disponível.
- Definir os percursos com orçamento e sem orçamento, incluindo cancelamento e situações em que o cliente não aprova.
- Manter no detalhe do chamado o histórico das alterações e dos registos de atendimento.

### 4. Completar as áreas por perfil

- **Cliente:** acompanhar os seus chamados, consultar atualizações, responder a pedidos de aprovação e ver o resultado do serviço.
- **Operador:** gerir a fila, triar e atribuir chamados, preparar orçamentos e acompanhar o estado dos serviços.
- **Técnico:** consultar trabalhos atribuídos, registar diagnóstico e intervenção e atualizar o progresso da ordem.
- **Administrador:** gerir utilizadores, técnicos, catálogos e configurações do sistema.
- Rever menus, páginas e ações de cada perfil para manter uma experiência coerente com as responsabilidades definidas.

### 5. Completar relatórios, anexos e comunicação

- Finalizar a recolha e consulta de evidências anexadas aos chamados e atendimentos.
- Completar o relatório de conclusão com problema identificado, intervenção realizada e recomendações.
- Definir a apresentação e exportação do relatório final, caso faça parte da entrega pretendida.
- Definir quais os avisos necessários para informar os participantes sobre mudanças de estado e aprovação de orçamento.

### 6. Uniformizar a experiência de utilização

- Rever formulários, tabelas, filtros, estados vazios e mensagens de sucesso ou de orientação.
- Garantir que as páginas principais funcionam em computador e dispositivos móveis.
- Manter termos, nomes de estados, datas, valores e ações consistentes em toda a aplicação.
- Confirmar que o utilizador consegue voltar ao chamado relacionado a partir do atendimento, orçamento ou ordem de serviço.

### 7. Definir e executar a aceitação do produto

- Preparar cenários de utilização para os quatro papéis.
- Percorrer o fluxo completo com exemplos reais de trabalho: chamado simples, chamado com orçamento aprovado e chamado sem aprovação.
- Confirmar que o histórico e o resultado final são compreensíveis para a equipa e para o cliente.
- Reunir a validação dos utilizadores internos e registar o que fica dentro ou fora da primeira entrega.

### Critério geral para considerar o projeto concluído

O projeto poderá ser considerado concluído para a primeira entrega quando os utilizadores conseguirem, de acordo com o seu papel, abrir e acompanhar um chamado, gerir o atendimento, tratar um orçamento quando necessário, executar uma ordem de serviço e consultar o resultado final, mantendo o percurso e o histórico compreensíveis de ponta a ponta.

## Referências

- [Visão do produto piloto](../UONDO%20Desk%20%E2%80%94%20Produto%20Piloto%20360abea9996880aa98a6d5752118821a.md)
- [Arquitetura, estrutura e segurança](../UONDO%20-%20Arquitetura,%20Estrutura%20e%20Seguran%C3%A7a.md)
- [Próximos passos da API](../PROXIMOS_PASSOS_API.md)
- [Relatório de sessão de 14/10](./2026-10-14-resumo.md)
