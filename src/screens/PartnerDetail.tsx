import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function PartnerDetail() {
    const navigation: any = useNavigation();

    return (
        <ScrollView style={styles.container}>

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.logo}>21C$</Text>

                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} />
                </TouchableOpacity>
            </View>

            {/* Nome */}
            <Text style={styles.title}>Nike Store</Text>
            <Text style={styles.subtitle}>Moda • 10% cashback</Text>

            {/* Card principal */}
            <View style={styles.card}>
                <Text style={styles.cashback}>10% de cashback</Text>
                <Text style={styles.description}>
                    Ganhe cashback em todas as compras realizadas na loja parceira.
                </Text>
            </View>

            {/* Benefícios */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Benefícios</Text>

                <Text style={styles.item}>• Cashback automático</Text>
                <Text style={styles.item}>• Parte do valor vai para ONG</Text>
                <Text style={styles.item}>• Pagamento com 21C$</Text>
            </View>

            {/* Botões */}
            <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate('Home')}>
                <Text style={styles.primaryText}>Voltar</Text>
            </TouchableOpacity>
            {/*/!*<TouchableOpacity*/}
            {/*    style={styles.primaryButton}*/}
            {/*    onPress={() => navigation.navigate('ScanPay')}*/}
            {/*>*/}
            {/*    <Text style={styles.primaryText}>Pagar com 21</Text>*/}
            {/*</TouchableOpacity>*/}

            {/*<TouchableOpacity*/}
            {/*    style={styles.secondaryButton}*/}
            {/*    onPress={() => navigation.navigate('ScanReceipt')}*/}
            {/*>*/}
            {/*    <Text style={styles.secondaryText}>Escanear nota e ganhar cashback</Text>*/}
            {/*</TouchableOpacity>*!/*/}

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F8FA',
        padding: 20,
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },

    logo: {
        fontSize: 20,
        fontWeight: 'bold',
    },

    title: {
        fontSize: 26,
        fontWeight: 'bold',
    },

    subtitle: {
        color: '#666',
        marginBottom: 20,
    },

    card: {
        backgroundColor: '#FFF',
        padding: 20,
        borderRadius: 16,
        marginBottom: 20,
    },

    cashback: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 10,
    },

    description: {
        color: '#666',
    },

    section: {
        marginBottom: 20,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },

    item: {
        marginBottom: 5,
        color: '#444',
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
    },

    secondaryButton: {
        borderWidth: 1,
        borderColor: '#DDD',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },

    secondaryText: {
        color: '#333',
        fontWeight: '500',
    },
});