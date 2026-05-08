import { View, Text, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { scanPayStyles as styles } from '@/src/styles/scanPayStyles';

export default function ScanReceipt() {
    const [step, setStep] = useState<'scan' | 'loading' | 'success'>('scan');
    const navigation: any = useNavigation();

    function handleScan() {
        setStep('loading');

        setTimeout(() => {
            setStep('success');
        }, 1200);
    }

    return (
        <View style={styles.container}>

            {/* Header */}
            <Text style={styles.title}>Ganhar cashback</Text>
            <Text style={styles.subtitle}>
                Escaneie a nota fiscal de um parceiro.
            </Text>

            {/* Câmera fake */}
            <View style={styles.cameraBox}>
                <View style={styles.scanArea} />

                {step === 'scan' && (
                    <Text style={styles.scanText}>Posicione a nota aqui</Text>
                )}

                {step === 'loading' && (
                    <Text style={styles.scanText}>Validando nota...</Text>
                )}

                {step === 'success' && (
                    <Text style={styles.scanText}>Nota reconhecida</Text>
                )}
            </View>

            {/* Botões */}
            {step === 'scan' && (
                <TouchableOpacity style={styles.button} onPress={handleScan}>
                    <Text style={styles.buttonText}>Escanear nota</Text>
                </TouchableOpacity>
            )}

            {step === 'loading' && (
                <View style={styles.buttonDisabled}>
                    <Text style={styles.buttonText}>Processando...</Text>
                </View>
            )}

            {step === 'success' && (
                <View style={styles.successBox}>
                    <Text style={styles.successTitle}>Cashback recebido</Text>
                    <Text style={styles.successText}>
                        Você ganhou R$ 8,50 em cashback
                    </Text>

                    <Text style={styles.successText}>
                        21C$ 7,5956 foram adicionados à sua carteira
                    </Text>

                    <Text style={{ color: '#16C784', marginTop: 10 }}>
                        Parte do valor foi doado automaticamente
                    </Text>

                    <TouchableOpacity style={styles.button} onPress={() => navigation.reset({index: 0, routes: [{ name: 'Dashboard' }],})}>
                        <Text style={styles.buttonText}>OK</Text>
                    </TouchableOpacity>
                </View>
            )}

        </View>
    );
}