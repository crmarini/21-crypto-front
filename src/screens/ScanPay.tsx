import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import {scanPayStyles as styles} from "@/src/styles/scanPayStyles";
import { useNavigation } from '@react-navigation/native';

export default function ScanPay() {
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
            <Text style={styles.title}>Pagar com 21</Text>
            <Text style={styles.subtitle}>
                Aponte a câmera para o QR Code do parceiro.
            </Text>

            {/* Área da câmera fake */}
            <View style={styles.cameraBox}>
                <View style={styles.scanArea} />

                {step === 'scan' && (
                    <Text style={styles.scanText}>Posicione o QR Code aqui</Text>
                )}

                {step === 'loading' && (
                    <Text style={styles.scanText}>Lendo código...</Text>
                )}

                {step === 'success' && (
                    <Text style={styles.scanText}>QR Code reconhecido</Text>
                )}
            </View>

            {/* Botões */}
            {step === 'scan' && (
                <TouchableOpacity style={styles.button} onPress={handleScan}>
                    <Text style={styles.buttonText}>Simular leitura</Text>
                </TouchableOpacity>
            )}

            {step === 'loading' && (
                <View style={styles.buttonDisabled}>
                    <Text style={styles.buttonText}>Processando...</Text>
                </View>
            )}

            {step === 'success' && (
                <View style={styles.successBox}>
                    <Text style={styles.successTitle}>Pagamento pronto</Text>
                    <Text style={styles.successText}>
                        Você está pagando R$ 42,90 com 21C$ 38,3354
                    </Text>

                    <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('PaymentSuccess')}>
                        <Text style={styles.buttonText}>Confirmar pagamento</Text>
                    </TouchableOpacity>
                </View>
            )}

        </View>
    );
}