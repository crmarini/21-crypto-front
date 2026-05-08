import { Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';

import { dashboardStyles as styles } from '../styles/dashboardStyles';

import Statement from '../components/Statement';
import Donations from '../components/Donations';
import History from '../components/History';

export default function Dashboard() {
    const { logout } = useAuth();
    const navigation: any = useNavigation();
    const [activeModal, setActiveModal] = useState<'statement' | 'donations' | 'history' | null>(null);

    return (
        <>
        <ScrollView style={styles.container}>

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.logo}>21C$</Text>

                {/* Perfil */}
                <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                    <Ionicons name="person-circle-outline" size={28} color="#000" />
                </TouchableOpacity>

                <TouchableOpacity onPress={logout}>
                    <Ionicons name="log-out-outline" size={26} color="#000" />
                </TouchableOpacity>
            </View>

            {/* Title */}
            <Text style={styles.title}>Carteira de Cashback</Text>
            <Text style={styles.subtitle}>
                Acompanhe seus ganhos e gerencie suas recompensas em um só lugar.
            </Text>

            {/* Saldo */}
            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardLabel}>Saldo disponível</Text>
                    <Ionicons name="wallet-outline" size={22} color="#999" />
                </View>

                <Text style={styles.balance}>R$ 247,50</Text>
                <Text style={styles.token}>21C$ 221,3562</Text>

                <TouchableOpacity style={styles.primaryButton} onPress={() => setActiveModal('statement')}>
                    <Text style={styles.primaryText}>Extrato</Text>
                </TouchableOpacity>
            </View>

            {/* Doações */}
            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardLabel}>Total doado para ONGs</Text>
                    <Ionicons name="heart-outline" size={22} color="#999" />
                </View>

                <Text style={styles.balance}>R$ 189,25</Text>
                <Text style={styles.token}>21C$ 169,2592</Text>

                <TouchableOpacity style={styles.secondaryButton} onPress={() => setActiveModal('donations')}>
                    <Text style={styles.secondaryText}>Detalhes</Text>
                </TouchableOpacity>
            </View>

            {/* Acumulado */}
            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardLabel}>Total acumulado</Text>
                    <Ionicons name="trending-up-outline" size={22} color="#999" />
                </View>

                <Text style={styles.balance}>R$ 436,75</Text>
                <Text style={styles.token}>21C$ 390,6155</Text>

                <TouchableOpacity style={styles.secondaryButton} onPress={() => setActiveModal('history')}>
                    <Text style={styles.secondaryText}>Histórico</Text>
                </TouchableOpacity>
            </View>

            {/* CTA */}
            <TouchableOpacity style={styles.cta} onPress={() => navigation.navigate('ScanPay')}>
                <Text style={styles.ctaText}>Pagar com 21</Text>
            </TouchableOpacity>

            {/* CTA */}
            <TouchableOpacity style={styles.secondaryCta} onPress={() => navigation.navigate('ScanReceipt')}>
                <Text style={styles.secondaryText}>Escanear nota e ganhar cashback</Text>
            </TouchableOpacity>
        </ScrollView>

        {/* Modal */}
        <Modal visible={activeModal !== null} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <TouchableOpacity style={{ flex: 1 }} onPress={() => setActiveModal(null)} />
                <View style={styles.modalContent}>

                    {/* Header */}
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>
                            {activeModal === 'statement' && 'Extrato'}
                            {activeModal === 'donations' && 'Doações'}
                            {activeModal === 'history' && 'Histórico'}
                        </Text>

                        <TouchableOpacity onPress={() => setActiveModal(null)}>
                            <Ionicons name="close" size={24} />
                        </TouchableOpacity>
                    </View>

                    {/* Conteúdo dinâmico */}
                    <ScrollView showsVerticalScrollIndicator={false}>
                        {activeModal === 'statement' && <Statement />}
                        {activeModal === 'donations' && <Donations />}
                        {activeModal === 'history' && <History />}
                    </ScrollView>
                </View>
            </View>
        </Modal>
        </>
    );
}

