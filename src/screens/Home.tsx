import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { homeStyles as styles } from '../styles/homeStyles';

import HowItWorks from '../components/HowItWorks';

// Tipagem das rotas
type RootStackParamList = {
  Home: undefined;
  Categories: undefined;
  Login: undefined;
  Register: undefined;
  PartnerRegister: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export default function Home() {
  const navigation = useNavigation<NavigationProp>();

  return (
      <ScrollView style={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>21C$</Text>
          <Text style={styles.menu}>≡</Text>
        </View>

        {/* Hero */}
        <Text style={styles.title}>
          Transforme suas compras em impacto social.
        </Text>

        <Text style={styles.subtitle}>
          Compre nas suas lojas favoritas e ganhe cashback automaticamente.
          Sem códigos, sem complicações.
        </Text>

        <Text style={styles.description}>
          Um token com oferta máxima de 21 milhões, criado para transformar consumo em impacto social.
        </Text>

        {/* CTA PRINCIPAL */}
        <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Register')}
        >
          <Text style={styles.primaryText}>Criar conta grátis</Text>
        </TouchableOpacity>

          <TouchableOpacity
              style={styles.thirdButton}
              onPress={() => navigation.navigate('PartnerRegister')}
          >
              <Text style={styles.thirdText}>Aceite 21 no seu negócio</Text>
          </TouchableOpacity>

        {/* LOGIN */}
        <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.loginText}>Já tenho conta</Text>
        </TouchableOpacity>



        {/* Stats */}
        <View style={styles.grid}>
          <View style={styles.card}>
            <Text style={styles.big}>21M+</Text>
            <Text style={styles.label}>Tokens emitidos</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.big}>1000+</Text>
            <Text style={styles.label}>Usuários ativos</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.big}>50+</Text>
            <Text style={styles.label}>Lojas parceiras</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.big}>30</Text>
            <Text style={styles.label}>ONGs e associações</Text>
          </View>
        </View>

        {/* Como funciona */}
        <HowItWorks />

        {/* PARCEIROS */}
        <TouchableOpacity
            style={styles.thirdButton}
            onPress={() => navigation.navigate('Categories')}
        >
          <Text style={styles.thirdText}>Veja nossos parceiros</Text>
        </TouchableOpacity>


      </ScrollView>
  );
}

