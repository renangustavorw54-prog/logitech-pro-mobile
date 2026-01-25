# Guia de Build e Distribuição - LogiTech Pro Mobile

Este documento fornece instruções detalhadas para compilar e distribuir o LogiTech Pro Mobile nas lojas de aplicativos.

## Índice

1. [Pré-requisitos](#pré-requisitos)
2. [Configuração Inicial](#configuração-inicial)
3. [Build para Android](#build-para-android)
4. [Build para iOS](#build-para-ios)
5. [Publicação na Google Play Store](#publicação-na-google-play-store)
6. [Publicação na App Store](#publicação-na-app-store)
7. [Versionamento](#versionamento)
8. [Troubleshooting](#troubleshooting)

## Pré-requisitos

### Contas Necessárias

1. **Conta Expo (Gratuita)**
   - Acesse [expo.dev](https://expo.dev)
   - Crie uma conta gratuita
   - Faça login: `eas login`

2. **Conta Google Play Developer (Android)**
   - Acesse [play.google.com/console](https://play.google.com/console)
   - Taxa única de $25 USD
   - Tempo de aprovação: 2-4 horas

3. **Conta Apple Developer (iOS)**
   - Acesse [developer.apple.com](https://developer.apple.com)
   - Taxa anual de $99 USD
   - Tempo de aprovação: 24-48 horas

### Software Necessário

```bash
# Node.js 16+
node --version

# Expo CLI
npm install -g expo-cli

# EAS CLI (para builds)
npm install -g eas-cli

# Verificar instalação
eas --version
```

## Configuração Inicial

### 1. Fazer Login no Expo

```bash
eas login
```

Insira suas credenciais da conta Expo.

### 2. Configurar Projeto no Expo

```bash
eas init
```

Isso criará um arquivo `eas.json` na raiz do projeto.

### 3. Atualizar app.json

Edite o arquivo `app.json` com informações do seu app:

```json
{
  "expo": {
    "name": "LogiTech Pro",
    "slug": "logitech-pro",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#0066CC"
    },
    "assetBundlePatterns": [
      "**/*"
    ],
    "ios": {
      "supportsTabletMode": true,
      "bundleIdentifier": "com.logitech.pro"
    },
    "android": {
      "package": "com.logitech.pro",
      "versionCode": 1
    },
    "web": {
      "favicon": "./assets/favicon.png"
    }
  }
}
```

### 4. Criar Ícones e Splash Screen

Você precisa de:
- `assets/icon.png` (1024x1024 px)
- `assets/splash.png` (1242x2436 px)
- `assets/favicon.png` (192x192 px)

Recomendação: Use [Expo Icon Generator](https://www.npmjs.com/package/expo-icon-generator)

```bash
npm install -g expo-icon-generator
expo-icon-generator --input ./assets/icon.png
```

## Build para Android

### Opção 1: Build Gerenciado (Recomendado)

```bash
# Build para Google Play Store (AAB)
eas build --platform android --release-channel production

# Build para testes (APK)
eas build --platform android --release-channel development
```

### Opção 2: Build Local

```bash
# Instalar Android SDK
# Configurar ANDROID_HOME
# Executar build
eas build --platform android --local
```

### Configurar eas.json para Android

```json
{
  "build": {
    "production": {
      "android": {
        "release": true,
        "buildType": "app-bundle"
      }
    },
    "development": {
      "android": {
        "buildType": "apk"
      }
    }
  }
}
```

### Gerar Chave de Assinatura

```bash
# Gerar keystore
keytool -genkey -v -keystore logitech-pro.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias logitech-pro

# Salvar credenciais de forma segura
# Você precisará delas para atualizações futuras
```

## Build para iOS

### Pré-requisitos

- Computador com macOS (obrigatório para iOS)
- Xcode instalado
- Conta Apple Developer ativa

### Executar Build

```bash
# Build para App Store
eas build --platform ios --release-channel production

# Build para TestFlight (testes)
eas build --platform ios --release-channel development
```

### Configurar eas.json para iOS

```json
{
  "build": {
    "production": {
      "ios": {
        "buildType": "app-store"
      }
    },
    "development": {
      "ios": {
        "buildType": "simulator"
      }
    }
  }
}
```

## Publicação na Google Play Store

### 1. Criar App na Console

1. Acesse [play.google.com/console](https://play.google.com/console)
2. Clique em "Criar aplicativo"
3. Preencha:
   - Nome: "LogiTech Pro"
   - Categoria: "Produtividade" ou "Negócios"
   - Tipo: "App"

### 2. Preencher Informações do App

**Seção: Detalhes do App**
- Nome: LogiTech Pro
- Descrição curta: Gestão de estoque em tempo real
- Descrição completa: [Copiar do README.md]
- Screenshots (mínimo 2, máximo 8)
- Ícone do app (512x512 px)
- Imagem de destaque (1024x500 px)

**Seção: Classificação de Conteúdo**
- Preencher questionário de classificação
- Resultado: Geralmente "Todos"

**Seção: Preço e Distribuição**
- Preço: Gratuito ou pago (recomendado: Gratuito)
- Países: Selecionar todos ou específicos
- Consentimento: Aceitar termos

### 3. Fazer Upload do Build

```bash
# Fazer download do AAB gerado
# Ou fazer upload direto via Console
```

1. Na Console, vá para "Versão" > "Produção"
2. Clique em "Criar nova versão"
3. Faça upload do arquivo AAB
4. Preencha as notas de lançamento

### 4. Enviar para Revisão

1. Revise todas as informações
2. Clique em "Enviar para revisão"
3. Aguarde aprovação (2-4 horas)

## Publicação na App Store

### 1. Criar App no App Store Connect

1. Acesse [appstoreconnect.apple.com](https://appstoreconnect.apple.com)
2. Clique em "Meus Apps"
3. Clique em "+" e "Novo App"
4. Preencha:
   - Plataforma: iOS
   - Nome: LogiTech Pro
   - SKU: com.logitech.pro
   - Bundle ID: com.logitech.pro

### 2. Preencher Informações do App

**Seção: Informações do App**
- Nome: LogiTech Pro
- Descrição: [Copiar do README.md]
- Palavras-chave: estoque, inventário, gestão
- Suporte: seu@email.com
- Política de Privacidade: [URL da sua política]

**Seção: Classificação**
- Preencher questionário de classificação
- Resultado: Geralmente "4+"

**Seção: Preço**
- Preço: Gratuito ou pago
- Disponibilidade: Selecionar regiões

### 3. Fazer Upload do Build

```bash
# Fazer upload via Xcode ou Transporter
# Transporter é mais simples
```

1. Baixe o Transporter da App Store
2. Abra o arquivo `.ipa` gerado
3. Clique em "Enviar"

### 4. Completar Informações de Compilação

1. No App Store Connect, vá para "Compilações"
2. Selecione a compilação enviada
3. Preencha:
   - Notas de Lançamento
   - Informações de Classificação
   - Informações de Conformidade

### 5. Enviar para Revisão

1. Revise todas as informações
2. Clique em "Enviar para Revisão"
3. Aguarde aprovação (24-48 horas)

## Versionamento

### Atualizar Versão

Edite `app.json`:

```json
{
  "expo": {
    "version": "1.1.0"
  }
}
```

E `eas.json`:

```json
{
  "build": {
    "production": {
      "android": {
        "versionCode": 2
      }
    }
  }
}
```

### Semântica de Versão

- **MAJOR** (1.0.0): Mudanças incompatíveis
- **MINOR** (1.1.0): Novas funcionalidades compatíveis
- **PATCH** (1.0.1): Correções de bugs

## Troubleshooting

### Erro: "Build failed"

```bash
# Limpar cache
eas build:clean

# Tentar novamente
eas build --platform android
```

### Erro: "Invalid keystore"

```bash
# Regenerar keystore
keytool -genkey -v -keystore logitech-pro.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias logitech-pro
```

### Erro: "Certificate expired"

Para iOS, renovar certificado:
1. Acesse Developer.apple.com
2. Vá para "Certificates, Identifiers & Profiles"
3. Renove o certificado

### Erro: "App rejected"

Motivos comuns:
- Funcionalidade incompleta
- Privacidade não clara
- Conteúdo inapropriado

Solução:
1. Leia feedback da Apple/Google
2. Corrija os problemas
3. Reenvie

## Monitoramento Pós-Lançamento

### Google Play Console

- Acesse "Estatísticas" para downloads
- Monitore "Avaliações" para feedback
- Verifique "Crashes" para erros

### App Store Connect

- Acesse "Vendas e Tendências"
- Monitore "Avaliações"
- Verifique "Relatórios de Falhas"

## Próximos Passos

1. Crie ícones e splash screen profissionais
2. Prepare screenshots para as lojas
3. Escreva descrição atraente
4. Configure preço e regiões
5. Faça build e envie para revisão

---

**Dica:** Sempre teste em dispositivo real antes de enviar para as lojas!
