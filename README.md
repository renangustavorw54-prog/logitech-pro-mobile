# LogiTech Pro Mobile

Aplicativo mobile multiplataforma (iOS e Android) para gerenciamento de estoque em tempo real. Desenvolvido com React Native e Expo.

## 🎯 Características

- **Dashboard em Tempo Real** - Visualize estatísticas do seu estoque instantaneamente
- **Gerenciamento de Produtos** - Acesse e gerencie produtos em qualquer lugar
- **Registro de Movimentações** - Registre entradas e saídas de estoque
- **Alertas de Estoque** - Receba notificações de estoque baixo
- **Sincronização Automática** - Dados sempre sincronizados com o servidor
- **Autenticação Segura** - Login seguro com token JWT
- **Interface Responsiva** - Design otimizado para todos os tamanhos de tela

## 📋 Pré-requisitos

- Node.js 16+ ou superior
- npm ou yarn
- Expo CLI instalado globalmente: `npm install -g expo-cli`
- Aplicativo Expo Go instalado no seu dispositivo (para testes)

## 🚀 Começando

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
EXPO_PUBLIC_API_URL=http://seu-servidor:3000/api
```

### 3. Iniciar o App

```bash
npm start
```

Isso abrirá o Expo CLI. Você pode:
- Pressionar `i` para abrir no simulador iOS (macOS apenas)
- Pressionar `a` para abrir no emulador Android
- Escanear o QR code com Expo Go para abrir no seu dispositivo

## 📱 Estrutura do Projeto

```
logitech-pro-mobile/
├── src/
│   ├── screens/          # Telas do aplicativo
│   │   ├── LoginScreen.tsx
│   │   ├── DashboardScreen.tsx
│   │   ├── ProductsScreen.tsx
│   │   ├── MovementsScreen.tsx
│   │   ├── AlertsScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── services/         # Serviços de API
│   │   └── api.ts
│   ├── components/       # Componentes reutilizáveis
│   ├── types/            # Tipos TypeScript
│   └── utils/            # Utilitários
├── App.tsx               # Componente raiz
├── app.json              # Configuração do Expo
└── package.json          # Dependências
```

## 🔐 Autenticação

O aplicativo usa autenticação baseada em token JWT. O token é armazenado de forma segura usando `expo-secure-store`.

### Fluxo de Login

1. Usuário insere email e senha
2. Requisição POST para `/api/auth/login`
3. Servidor retorna token JWT
4. Token é armazenado em secure storage
5. Token é incluído em todas as requisições subsequentes

## 🔌 Integração com Backend

O app se comunica com o backend LogiTech Pro através de uma API REST. Certifique-se de que:

1. O servidor backend está rodando
2. A URL da API está corretamente configurada em `.env`
3. Os endpoints estão disponíveis

### Endpoints Utilizados

- `POST /api/auth/login` - Login
- `GET /api/dashboard/stats` - Estatísticas do dashboard
- `GET /api/products/list` - Lista de produtos
- `GET /api/transactions/list` - Histórico de transações

## 📦 Build para Produção

### Android

```bash
eas build --platform android
```

Isso criará um APK ou AAB que pode ser publicado na Google Play Store.

### iOS

```bash
eas build --platform ios
```

Isso criará um IPA que pode ser publicado na App Store.

### Pré-requisitos para Build

1. Conta Expo (gratuita)
2. Conta Apple Developer (para iOS)
3. Conta Google Play Developer (para Android)

## 🧪 Testes

```bash
npm test
```

## 🐛 Troubleshooting

### Erro: "Cannot find module"

```bash
rm -rf node_modules
npm install
```

### Erro: "API connection refused"

1. Verifique se o servidor backend está rodando
2. Verifique a URL da API em `.env`
3. Certifique-se de que o dispositivo pode acessar o servidor

### Erro: "Token expired"

O app automaticamente faz logout se o token expirar. Faça login novamente.

## 📚 Documentação Adicional

- [Expo Documentation](https://docs.expo.dev)
- [React Native Documentation](https://reactnative.dev)
- [LogiTech Pro Backend](../README.md)

## 📄 Licença

MIT License - veja [LICENSE](../LICENSE) para detalhes.

## 🤝 Suporte

Para problemas ou sugestões, abra uma issue no repositório.

---

**LogiTech Pro Mobile** - Gestão de estoque na palma da sua mão 📱
