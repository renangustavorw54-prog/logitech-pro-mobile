import { ScrollView, Text, View, TouchableOpacity, FlatList } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

interface KPICard {
  id: string;
  title: string;
  value: string;
  subtitle: string;
  color: string;
}

const KPI_DATA: KPICard[] = [
  {
    id: "1",
    title: "Total de Produtos",
    value: "1.245",
    subtitle: "em estoque",
    color: "bg-primary",
  },
  {
    id: "2",
    title: "Valor Total",
    value: "R$ 125.4k",
    subtitle: "inventário",
    color: "bg-success",
  },
  {
    id: "3",
    title: "Produtos em Alerta",
    value: "23",
    subtitle: "estoque mínimo",
    color: "bg-warning",
  },
  {
    id: "4",
    title: "Movimentações Hoje",
    value: "47",
    subtitle: "entradas/saídas",
    color: "bg-primary",
  },
];

const LOW_STOCK_PRODUCTS = [
  { id: "1", name: "Parafuso M8", current: 12, minimum: 50, category: "Ferragens" },
  { id: "2", name: "Pneu 185/65R15", current: 3, minimum: 10, category: "Pneus" },
  { id: "3", name: "Óleo Sintético 5L", current: 5, minimum: 20, category: "Lubrificantes" },
  { id: "4", name: "Filtro de Ar", current: 8, minimum: 15, category: "Filtros" },
  { id: "5", name: "Correia Dentada", current: 2, minimum: 10, category: "Correias" },
];

export default function HomeScreen() {
  const colors = useColors();

  const renderKPICard = ({ item }: { item: KPICard }) => (
    <View className={`${item.color} rounded-2xl p-4 flex-1 m-2`}>
      <Text className="text-white text-xs font-medium opacity-90 mb-2">{item.title}</Text>
      <Text className="text-white text-2xl font-bold mb-1">{item.value}</Text>
      <Text className="text-white text-xs opacity-75">{item.subtitle}</Text>
    </View>
  );

  const renderLowStockItem = ({ item }: { item: (typeof LOW_STOCK_PRODUCTS)[0] }) => (
    <View className="bg-surface rounded-xl p-4 mb-3 border border-border">
      <View className="flex-row justify-between items-start mb-2">
        <View className="flex-1">
          <Text className="text-foreground font-semibold text-base">{item.name}</Text>
          <Text className="text-muted text-xs mt-1">{item.category}</Text>
        </View>
        <View className="bg-warning rounded-full px-2 py-1">
          <Text className="text-white text-xs font-bold">{item.current}</Text>
        </View>
      </View>
      <View className="flex-row justify-between">
        <Text className="text-muted text-xs">Atual: {item.current}</Text>
        <Text className="text-muted text-xs">Mínimo: {item.minimum}</Text>
      </View>
    </View>
  );

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Header */}
        <View className="mb-6">
          <Text className="text-3xl font-bold text-foreground">Dashboard</Text>
          <Text className="text-muted text-sm mt-1">Bem-vindo ao LogiTech Pro</Text>
        </View>

        {/* KPI Grid */}
        <View className="flex-row flex-wrap mb-6">
          <FlatList
            data={KPI_DATA}
            renderItem={renderKPICard}
            keyExtractor={(item) => item.id}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={{ flex: 1 }}
          />
        </View>

        {/* Low Stock Section */}
        <View className="mb-4">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-foreground">Produtos em Alerta</Text>
            <TouchableOpacity>
              <Text className="text-primary text-sm font-semibold">Ver Todos</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={LOW_STOCK_PRODUCTS}
            renderItem={renderLowStockItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        </View>

        {/* Quick Action Button */}
        <TouchableOpacity className="bg-primary rounded-xl py-4 items-center mt-4">
          <Text className="text-white font-bold text-base">+ Registrar Movimentação</Text>
        </TouchableOpacity>
      </ScrollView>
    </ScreenContainer>
  );
}
