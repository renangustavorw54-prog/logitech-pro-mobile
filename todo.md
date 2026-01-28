# LogiTech Pro Mobile - TODO

## Core Features

### Navigation & Layout
- [ ] Configurar tab bar com 4 abas principais (Home, Produtos, Movimentações, Alertas)
- [ ] Implementar ScreenContainer em todas as telas
- [ ] Adicionar tela de Configurações
- [ ] Adicionar tela de Relatórios

### Home (Dashboard)
- [ ] Criar cards de KPIs (Total Produtos, Valor Total, Produtos em Alerta, Movimentações Hoje)
- [ ] Implementar gráfico de estoque (últimos 7 dias)
- [ ] Listar 5 produtos com menor estoque
- [ ] Adicionar botão flutuante para nova movimentação
- [ ] Implementar atualização em tempo real

### Produtos
- [ ] Criar lista de produtos com scroll
- [ ] Implementar barra de busca
- [ ] Adicionar filtros por categoria e status
- [ ] Implementar swipe para deletar
- [ ] Criar tela de detalhe do produto
- [ ] Adicionar funcionalidade de editar produto

### Movimentações
- [ ] Criar tela de adicionar movimentação (modal/nova tela)
- [ ] Implementar validação de quantidade
- [ ] Adicionar prevenção de saída com estoque insuficiente
- [ ] Criar lista de histórico de movimentações
- [ ] Implementar filtros por tipo, data, produto

### Alertas
- [ ] Criar tela de alertas (produtos com estoque mínimo)
- [ ] Implementar botão de entrada rápida
- [ ] Adicionar funcionalidade de marcar como resolvido

### Relatórios
- [ ] Criar tela de relatórios
- [ ] Implementar gráficos (entrada vs saída, produtos mais movimentados)
- [ ] Adicionar seletor de período
- [ ] Implementar exportação de PDF/CSV

### Configurações
- [ ] Criar tela de configurações
- [ ] Implementar seletor de tema (claro/escuro)
- [ ] Adicionar opções de notificação
- [ ] Adicionar informações do app

## Data Management

### Local Storage
- [ ] Implementar AsyncStorage para produtos
- [ ] Implementar AsyncStorage para movimentações
- [ ] Implementar AsyncStorage para alertas
- [ ] Criar funções de sincronização de dados

### API Integration
- [ ] Configurar tRPC client
- [ ] Criar endpoints para produtos
- [ ] Criar endpoints para movimentações
- [ ] Criar endpoints para alertas
- [ ] Criar endpoints para relatórios

## UI/UX Refinements

### Visual Polish
- [ ] Implementar animações de transição entre telas
- [ ] Adicionar feedback háptico em botões
- [ ] Implementar loading states
- [ ] Adicionar empty states
- [ ] Implementar error handling visual

### Responsividade
- [ ] Testar em diferentes tamanhos de tela
- [ ] Otimizar para landscape mode
- [ ] Testar em tablets

## Testing & Quality

- [ ] Testar fluxo de adicionar movimentação
- [ ] Testar validação de quantidade
- [ ] Testar busca e filtros
- [ ] Testar sincronização de dados
- [ ] Testar modo offline
- [ ] Testar dark mode

## Deployment

- [ ] Gerar APK para Android
- [ ] Testar em dispositivo real
- [ ] Preparar build para produção
- [ ] Configurar CI/CD

## Documentation

- [ ] Atualizar README.md
- [ ] Documentar API endpoints
- [ ] Criar guia de uso do app
