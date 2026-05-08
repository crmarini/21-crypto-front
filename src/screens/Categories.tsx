import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {useNavigation} from "@react-navigation/native";



const categories = [
  { name: 'Fashion', stores: '250+', icon: 'shirt-outline' },
  { name: 'Electronics', stores: '180+', icon: 'phone-portrait-outline' },
  { name: 'Home', stores: '320+', icon: 'home-outline' },
  { name: 'Food', stores: '150+', icon: 'restaurant-outline' },
  { name: 'Travel', stores: '95+', icon: 'airplane-outline' },
  { name: 'Beauty', stores: '140+', icon: 'sparkles-outline' },
];

export default function Categories() {
  const navigation: any = useNavigation();
  return (
    <View style={styles.container}>
      
      <Text style={styles.title}>Veja nossas Categorias</Text>
      <Text style={styles.subtitle}>
        Encontre ofertas de cashback em todas as suas categorias favoritas.
      </Text>

      <View style={styles.grid}>
        {categories.map((item, index) => (
          <TouchableOpacity key={index} style={styles.card} onPress={() => navigation.navigate('PartnerDetail')}>
            
            <Ionicons name={item.icon as any} size={32} color="#000" style={styles.icon} />

            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.stores}>{item.stores} lojas</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Botões */}
      <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.primaryText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },

  subtitle: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 18,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEE',
  },

  icon: {
    marginBottom: 10,
  },

  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },

  stores: {
    color: '#777',
    marginTop: 5,
  },

  primaryButton: {
    backgroundColor: '#000',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },

  primaryText: {
    color: '#FFF',
    fontWeight: 'bold',
  }
});