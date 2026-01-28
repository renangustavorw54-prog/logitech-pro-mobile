# LogiTech Pro Mobile - Design & Architecture

## App Overview

**LogiTech Pro Mobile** é um aplicativo de gestão de estoque inteligente para Android/iOS, permitindo que gerentes e operadores monitorem e gerenciem inventário em tempo real, com alertas automáticos e relatórios detalhados.

---

## Screen List

1. **Home (Dashboard)** - Visão geral do estoque em tempo real
2. **Produtos** - Lista de produtos com filtros e busca
3. **Produto Detalhe** - Informações completas de um produto
4. **Movimentações** - Histórico de entradas e saídas
5. **Adicionar Movimentação** - Registrar entrada/saída de estoque
6. **Alertas** - Notificações de estoque mínimo
7. **Relatórios** - Gráficos e análises de estoque
8. **Configurações** - Preferências do usuário

---

## Primary Content & Functionality

### 1. Home (Dashboard)
**Content:**
- Cards com KPIs: Total de Produtos, Valor Total do Estoque, Produtos em Alerta, Movimentações Hoje
- Gráfico de estoque (últimos 7 dias)
- Lista rápida dos 5 produtos com menor estoque
- Botão flutuante para adicionar movimentação

**Functionality:**
- Atualização em tempo real dos dados
- Tap em card de alerta para ir para Alertas
- Tap em produto para ir para Detalhe

### 2. Produtos
**Content:**
- Lista de todos os produtos com: Nome, Categoria, Quantidade, Status (OK/Alerta)
- Barra de busca no topo
- Filtros por categoria e status
- Ícone de edição e exclusão por produto

**Functionality:**
- Busca em tempo real
- Filtros aplicáveis
- Tap em produto para Detalhe
- Swipe para deletar (com confirmação)

### 3. Produto Detalhe
**Content:**
- Nome, Categoria, SKU, Preço
- Quantidade atual, Estoque mínimo, Estoque máximo
- Histórico das últimas 10 movimentações
- Gráfico de tendência de estoque
- Botões: Editar, Adicionar Entrada, Adicionar Saída

**Functionality:**
- Editar informações do produto
- Registrar movimentações rápidas
- Voltar para lista

### 4. Movimentações
**Content:**
- Lista de todas as movimentações (entrada/saída)
- Filtros por tipo, data, produto
- Data, Tipo, Produto, Quantidade, Usuário, Observação

**Functionality:**
- Filtrar por período
- Buscar por produto
- Tap para ver detalhes completos
- Exportar relatório

### 5. Adicionar Movimentação
**Content:**
- Tipo (Entrada/Saída)
- Seletor de Produto
- Quantidade
- Observação (opcional)
- Data/Hora (pré-preenchida)

**Functionality:**
- Validação de quantidade
- Prevenção de saída com estoque insuficiente
- Salvar movimentação
- Cancelar

### 6. Alertas
**Content:**
- Lista de produtos em alerta (estoque ≤ mínimo)
- Cada item mostra: Produto, Quantidade Atual, Estoque Mínimo, Diferença
- Botão para registrar entrada rápida

**Functionality:**
- Marcar como resolvido
- Registrar entrada diretamente
- Filtrar por prioridade

### 7. Relatórios
**Content:**
- Gráfico de movimentações (entrada vs saída)
- Gráfico de produtos mais movimentados
- Tabela de valor total de estoque por categoria
- Período selecionável (7 dias, 30 dias, 90 dias, customizado)

**Functionality:**
- Mudar período
- Exportar como PDF
- Compartilhar relatório

### 8. Configurações
**Content:**
- Perfil do usuário
- Preferências de notificação
- Tema (claro/escuro)
- Idioma
- Versão do app

**Functionality:**
- Editar perfil
- Ativar/desativar notificações
- Mudar tema
- Logout

---

## Key User Flows

### Flow 1: Registrar Entrada de Estoque
1. Usuário toca botão flutuante na Home
2. Seleciona "Entrada"
3. Escolhe produto da lista
4. Digita quantidade
5. Adiciona observação (opcional)
6. Toca "Confirmar"
7. Volta para Home com confirmação de sucesso

### Flow 2: Verificar Produto em Alerta
1. Usuário vê card de alerta na Home
2. Toca no card
3. Vai para tela de Alertas
4. Toca em produto específico
5. Vai para Detalhe do Produto
6. Toca "Adicionar Entrada"
7. Registra quantidade
8. Volta para Alertas

### Flow 3: Gerar Relatório
1. Usuário vai para Relatórios
2. Seleciona período (padrão: últimos 7 dias)
3. Visualiza gráficos e tabelas
4. Toca "Exportar"
5. Escolhe formato (PDF/CSV)
6. Compartilha via email/WhatsApp

---

## Color Choices

**Brand Colors:**
- **Primary**: `#0a7ea4` (Azul LogiTech) - Botões, destaques
- **Secondary**: `#06b6d4` (Azul claro) - Complemento
- **Success**: `#22C55E` (Verde) - Status OK, confirmações
- **Warning**: `#F59E0B` (Laranja) - Alertas, estoque mínimo
- **Error**: `#EF4444` (Vermelho) - Erros, deletar
- **Background**: `#ffffff` (Branco) / `#151718` (Escuro)
- **Surface**: `#f5f5f5` (Cinza claro) / `#1e2022` (Cinza escuro)
- **Text**: `#11181C` (Preto) / `#ECEDEE` (Branco)
- **Muted**: `#687076` (Cinza) / `#9BA1A6` (Cinza claro)

**Usage:**
- Primary para CTAs principais (Confirmar, Adicionar)
- Success para status positivos
- Warning para alertas e estoque mínimo
- Error para ações destrutivas
- Surface para cards e containers

---

## Technical Notes

- **State Management**: React Context + AsyncStorage para dados locais
- **Data Persistence**: AsyncStorage para cache local, sincronização com backend quando disponível
- **Navigation**: Expo Router com tab bar
- **Styling**: NativeWind (Tailwind CSS)
- **API**: tRPC para comunicação com backend
- **Database**: PostgreSQL (opcional, para sincronização)

---

## Assumptions & Decisions

1. **Sem autenticação inicial**: App começa com dados locais (AsyncStorage)
2. **Sem sincronização em nuvem**: Dados armazenados localmente por padrão
3. **Modo offline**: App funciona completamente offline
4. **Notificações**: Apenas locais (sem push notifications inicialmente)
5. **Responsividade**: Portrait mode otimizado, landscape suportado
