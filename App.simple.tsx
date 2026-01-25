import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('demo@logitech.com');
  const [password, setPassword] = useState('demo123456');
  const [loading, setLoading] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('dashboard');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setIsLoggedIn(true);
      setLoading(false);
      Alert.alert('Sucesso', 'Login realizado!');
    }, 1000);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail('demo@logitech.com');
    setPassword('demo123456');
    setCurrentScreen('dashboard');
  };

  if (!isLoggedIn) {
    return (
      <ScrollView contentContainerStyle={styles.loginContainer}>
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>📦</Text>
          <Text style={styles.title}>LogiTech Pro</Text>
          <Text style={styles.subtitle}>Gestão de Estoque</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="seu@email.com"
            value={email}
            onChangeText={setEmail}
            editable={!loading}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Sua senha"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            editable={!loading}
          />

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Entrar</Text>
            )}
          </TouchableOpacity>

          <View style={styles.demoBox}>
            <Text style={styles.demoTitle}>Demo</Text>
            <Text style={styles.demoText}>demo@logitech.com</Text>
            <Text style={styles.demoText}>demo123456</Text>
          </View>
        </View>
      </ScrollView>
    );
  }

  // Dashboard Screen
  if (currentScreen === 'dashboard') {
    return (
      <View style={styles.appContainer}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Dashboard</Text>
          <TouchableOpacity onPress={handleLogout}>
            <Ionicons name="log-out" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Ionicons name="cube" size={32} color="#0066CC" />
              <Text style={styles.statValue}>2</Text>
              <Text style={styles.statLabel}>Produtos</Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons name="alert-circle" size={32} color="#FF4444" />
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Estoque Baixo</Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons name="cash" size={32} color="#00AA00" />
              <Text style={styles.statValue}>R$ 400</Text>
              <Text style={styles.statLabel}>Valor Total</Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons name="swap-vertical" size={32} color="#7700CC" />
              <Text style={styles.statValue}>2</Text>
              <Text style={styles.statLabel}>Movimentações</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Movimentações Recentes</Text>
            <View style={styles.transactionItem}>
              <View style={styles.transactionLeft}>
                <View style={[styles.transactionIcon, { backgroundColor: '#e6ffe6' }]}>
                  <Ionicons name="arrow-up" size={16} color="#00AA00" />
                </View>
                <View>
                  <Text style={styles.transactionName}>Produto Demo 1</Text>
                  <Text style={styles.transactionDate}>25/01/2026</Text>
                </View>
              </View>
              <Text style={[styles.transactionQty, { color: '#00AA00' }]}>+10</Text>
            </View>

            <View style={styles.transactionItem}>
              <View style={styles.transactionLeft}>
                <View style={[styles.transactionIcon, { backgroundColor: '#ffe6e6' }]}>
                  <Ionicons name="arrow-down" size={16} color="#FF4444" />
                </View>
                <View>
                  <Text style={styles.transactionName}>Produto Demo 2</Text>
                  <Text style={styles.transactionDate}>25/01/2026</Text>
                </View>
              </View>
              <Text style={[styles.transactionQty, { color: '#FF4444' }]}>-5</Text>
            </View>
          </View>
        </ScrollView>

        <View style={styles.navBar}>
          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="home" size={24} color="#0066CC" />
            <Text style={[styles.navLabel, { color: '#0066CC' }]}>Dashboard</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('products')}>
            <Ionicons name="cube-outline" size={24} color="#999" />
            <Text style={styles.navLabel}>Produtos</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('movements')}>
            <Ionicons name="swap-vertical-outline" size={24} color="#999" />
            <Text style={styles.navLabel}>Movimentações</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('alerts')}>
            <Ionicons name="alert-circle-outline" size={24} color="#999" />
            <Text style={styles.navLabel}>Alertas</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Products Screen
  if (currentScreen === 'products') {
    return (
      <View style={styles.appContainer}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Produtos</Text>
          <TouchableOpacity onPress={handleLogout}>
            <Ionicons name="log-out" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          <View style={styles.productCard}>
            <View style={styles.productHeader}>
              <View>
                <Text style={styles.productName}>Produto Demo 1</Text>
                <Text style={styles.productCategory}>Categoria A</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: '#e6ffe6' }]}>
                <Text style={[styles.statusText, { color: '#00AA00' }]}>OK</Text>
              </View>
            </View>
            <View style={styles.productDetails}>
              <View>
                <Text style={styles.detailLabel}>Quantidade</Text>
                <Text style={styles.detailValue}>50</Text>
              </View>
              <View>
                <Text style={styles.detailLabel}>Mínimo</Text>
                <Text style={styles.detailValue}>10</Text>
              </View>
              <View>
                <Text style={styles.detailLabel}>Preço</Text>
                <Text style={styles.detailValue}>R$ 20,00</Text>
              </View>
            </View>
          </View>

          <View style={styles.productCard}>
            <View style={styles.productHeader}>
              <View>
                <Text style={styles.productName}>Produto Demo 2</Text>
                <Text style={styles.productCategory}>Categoria B</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: '#e6ffe6' }]}>
                <Text style={[styles.statusText, { color: '#00AA00' }]}>OK</Text>
              </View>
            </View>
            <View style={styles.productDetails}>
              <View>
                <Text style={styles.detailLabel}>Quantidade</Text>
                <Text style={styles.detailValue}>30</Text>
              </View>
              <View>
                <Text style={styles.detailLabel}>Mínimo</Text>
                <Text style={styles.detailValue}>5</Text>
              </View>
              <View>
                <Text style={styles.detailLabel}>Preço</Text>
                <Text style={styles.detailValue}>R$ 19,90</Text>
              </View>
            </View>
          </View>
        </ScrollView>

        <View style={styles.navBar}>
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('dashboard')}>
            <Ionicons name="home-outline" size={24} color="#999" />
            <Text style={styles.navLabel}>Dashboard</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="cube" size={24} color="#0066CC" />
            <Text style={[styles.navLabel, { color: '#0066CC' }]}>Produtos</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('movements')}>
            <Ionicons name="swap-vertical-outline" size={24} color="#999" />
            <Text style={styles.navLabel}>Movimentações</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('alerts')}>
            <Ionicons name="alert-circle-outline" size={24} color="#999" />
            <Text style={styles.navLabel}>Alertas</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Movements Screen
  if (currentScreen === 'movements') {
    return (
      <View style={styles.appContainer}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Movimentações</Text>
          <TouchableOpacity onPress={handleLogout}>
            <Ionicons name="log-out" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          <Text style={styles.placeholder}>Registre entradas e saídas de estoque aqui</Text>
        </ScrollView>

        <View style={styles.navBar}>
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('dashboard')}>
            <Ionicons name="home-outline" size={24} color="#999" />
            <Text style={styles.navLabel}>Dashboard</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('products')}>
            <Ionicons name="cube-outline" size={24} color="#999" />
            <Text style={styles.navLabel}>Produtos</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="swap-vertical" size={24} color="#0066CC" />
            <Text style={[styles.navLabel, { color: '#0066CC' }]}>Movimentações</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('alerts')}>
            <Ionicons name="alert-circle-outline" size={24} color="#999" />
            <Text style={styles.navLabel}>Alertas</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Alerts Screen
  return (
    <View style={styles.appContainer}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Alertas</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Ionicons name="log-out" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.placeholder}>Nenhum alerta no momento</Text>
      </ScrollView>

      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('dashboard')}>
          <Ionicons name="home-outline" size={24} color="#999" />
          <Text style={styles.navLabel}>Dashboard</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('products')}>
          <Ionicons name="cube-outline" size={24} color="#999" />
          <Text style={styles.navLabel}>Produtos</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('movements')}>
          <Ionicons name="swap-vertical-outline" size={24} color="#999" />
          <Text style={styles.navLabel}>Movimentações</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="alert-circle" size={24} color="#0066CC" />
          <Text style={[styles.navLabel, { color: '#0066CC' }]}>Alertas</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  loginContainer: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0066CC',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: '#f9f9f9',
  },
  button: {
    backgroundColor: '#0066CC',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  demoBox: {
    marginTop: 20,
    padding: 12,
    backgroundColor: '#f0f7ff',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#0066CC',
  },
  demoTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0066CC',
    marginBottom: 8,
  },
  demoText: {
    fontSize: 12,
    color: '#0066CC',
    fontFamily: 'monospace',
    marginBottom: 4,
  },
  appContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#0066CC',
    paddingTop: 40,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    flex: 1,
    padding: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  transactionDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  transactionQty: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  productCategory: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  productDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  detailLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  navBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingBottom: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  navLabel: {
    fontSize: 11,
    color: '#999',
    marginTop: 4,
  },
  placeholder: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginTop: 40,
  },
});
