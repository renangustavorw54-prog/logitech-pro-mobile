import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface DashboardStats {
  totalProducts: number;
  lowStockCount: number;
  totalValue: string;
  recentTransactions: Array<{
    id: number;
    productName: string;
    type: string;
    quantity: number;
    createdAt: string;
  }>;
}

export default function DashboardScreen() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 2,
    lowStockCount: 0,
    totalValue: 'R$ 399,80',
    recentTransactions: [
      {
        id: 1,
        productName: 'Produto Demo 1',
        type: 'ENTRADA',
        quantity: 10,
        createdAt: new Date().toISOString(),
      },
      {
        id: 2,
        productName: 'Produto Demo 2',
        type: 'SAÍDA',
        quantity: 5,
        createdAt: new Date().toISOString(),
      },
    ],
  });
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      // Simular carregamento
      await new Promise(resolve => setTimeout(resolve, 500));
      // Dados já estão no estado
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStats();
    setRefreshing(false);
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0066CC" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Dashboard</Text>
        <Text style={styles.headerSubtitle}>Visão geral do seu estoque</Text>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <View style={styles.statIconContainer}>
            <Ionicons name="cube" size={24} color="#0066CC" />
          </View>
          <Text style={styles.statValue}>{stats?.totalProducts || 0}</Text>
          <Text style={styles.statLabel}>Produtos</Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIconContainer, { backgroundColor: '#ffe6e6' }]}>
            <Ionicons name="alert-circle" size={24} color="#FF4444" />
          </View>
          <Text style={styles.statValue}>{stats?.lowStockCount || 0}</Text>
          <Text style={styles.statLabel}>Estoque Baixo</Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIconContainer, { backgroundColor: '#e6f3ff' }]}>
            <Ionicons name="cash" size={24} color="#00AA00" />
          </View>
          <Text style={styles.statValue}>{stats?.totalValue || 'R$ 0,00'}</Text>
          <Text style={styles.statLabel}>Valor Total</Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIconContainer, { backgroundColor: '#f0e6ff' }]}>
            <Ionicons name="swap-vertical" size={24} color="#7700CC" />
          </View>
          <Text style={styles.statValue}>{stats?.recentTransactions?.length || 0}</Text>
          <Text style={styles.statLabel}>Movimentações</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Movimentações Recentes</Text>
        {stats?.recentTransactions && stats.recentTransactions.length > 0 ? (
          <View>
            {stats.recentTransactions.slice(0, 5).map((transaction) => (
              <View key={transaction.id} style={styles.transactionItem}>
                <View style={styles.transactionLeft}>
                  <View
                    style={[
                      styles.transactionIcon,
                      {
                        backgroundColor:
                          transaction.type === 'ENTRADA' ? '#e6ffe6' : '#ffe6e6',
                      },
                    ]}
                  >
                    <Ionicons
                      name={transaction.type === 'ENTRADA' ? 'arrow-up' : 'arrow-down'}
                      size={16}
                      color={transaction.type === 'ENTRADA' ? '#00AA00' : '#FF4444'}
                    />
                  </View>
                  <View>
                    <Text style={styles.transactionName}>{transaction.productName}</Text>
                    <Text style={styles.transactionDate}>
                      {new Date(transaction.createdAt).toLocaleDateString('pt-BR')}
                    </Text>
                  </View>
                </View>
                <Text
                  style={[
                    styles.transactionQuantity,
                    {
                      color: transaction.type === 'ENTRADA' ? '#00AA00' : '#FF4444',
                    },
                  ]}
                >
                  {transaction.type === 'ENTRADA' ? '+' : '-'}
                  {transaction.quantity}
                </Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.emptyText}>Nenhuma movimentação recente</Text>
        )}
      </View>

      <TouchableOpacity style={styles.actionButton}>
        <Ionicons name="add-circle" size={24} color="#fff" />
        <Text style={styles.actionButtonText}>Registrar Movimentação</Text>
      </TouchableOpacity>

      <View style={styles.demoInfo}>
        <Text style={styles.demoInfoText}>
          ℹ️ Este é o modo de demonstração. Conecte ao backend para dados reais.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#0066CC',
    padding: 20,
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    gap: 12,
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
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#e6f3ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
  section: {
    padding: 16,
    marginTop: 8,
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
  transactionQuantity: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    paddingVertical: 20,
  },
  actionButton: {
    flexDirection: 'row',
    backgroundColor: '#0066CC',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  demoInfo: {
    backgroundColor: '#f0f7ff',
    margin: 16,
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#0066CC',
    marginBottom: 30,
  },
  demoInfoText: {
    fontSize: 12,
    color: '#0066CC',
    fontWeight: '500',
  },
});
