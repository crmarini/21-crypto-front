import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HowItWorks() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Como funciona</Text>

            <View style={styles.steps}>

                {/* STEP 1 */}
                <View style={styles.step}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="person-add-outline" size={20} color="#FFF" />
                    </View>
                    <Text style={styles.stepTitle}>Criar conta</Text>
                    <Text style={styles.stepText}>Leva menos de 1 minuto</Text>
                </View>

                {/* STEP 2 */}
                <View style={styles.step}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="scan-outline" size={20} color="#FFF" />
                    </View>
                    <Text style={styles.stepTitle}>Escanear nota</Text>
                    <Text style={styles.stepText}>Comprou? escaneou</Text>
                </View>

                {/* STEP 3 */}
                <View style={styles.step}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="wallet-outline" size={20} color="#FFF" />
                    </View>
                    <Text style={styles.stepTitle}>Receber cashback</Text>
                    <Text style={styles.stepText}>Cai direto na carteira</Text>
                </View>

            </View>

            <Text style={styles.extra}>
                E ainda ajuda uma ONG automaticamente
            </Text>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        marginTop: 30,
    },

    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
    },

    steps: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    step: {
        width: '30%',
        alignItems: 'center',
    },

    iconCircle: {
        backgroundColor: '#000',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },

    stepTitle: {
        fontWeight: 'bold',
        textAlign: 'center',
    },

    stepText: {
        fontSize: 12,
        color: '#666',
        textAlign: 'center',
    },

    extra: {
        marginTop: 15,
        fontSize: 13,
        color: '#666',
    },
});