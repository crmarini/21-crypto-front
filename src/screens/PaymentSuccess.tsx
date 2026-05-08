import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { paymentSuccessStyles as styles } from '../styles/paymentSuccessStyles';
export default function PaymentSuccess() {
    const navigation: any = useNavigation();

    return (
        <View style={styles.container}>

            <Ionicons name="checkmark-circle" size={80} color="#16C784" />

            <Text style={styles.title}>Pagamento realizado</Text>

            <Text style={styles.subtitle}>
                Seu pagamento foi concluído com sucesso.
            </Text>

            {/* Comprovante */}
            <View style={styles.card}>
                <Text style={styles.label}>Loja</Text>
                <Text style={styles.value}>Amazon</Text>

                <Text style={styles.label}>Valor</Text>
                <Text style={styles.value}>R$ 42,90</Text>

                <Text style={styles.label}>21C$</Text>
                <Text style={styles.value}>21C$ 38,3354</Text>

                <Text style={styles.label}>Data</Text>
                <Text style={styles.value}>
                    {new Date().toLocaleString()}
                </Text>

                <Text style={styles.label}>ID</Text>
                <Text style={styles.value}>TXN-98234</Text>
            </View>

            {/* Botão */}
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Dashboard')}>
                <Text style={styles.buttonText}>OK</Text>
            </TouchableOpacity>

        </View>
    );
}