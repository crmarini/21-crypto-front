import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { statementStyles as styles } from '../styles/statementStyles';

type HistoryItem = {
    id: number;
    name: string;
    type: 'gain' | 'payment' | 'donation';
    date: string;
    value: string;
};

const data: HistoryItem[] = [
    { id: 1, name: 'Amazon Cashback', type: 'gain', date: '25 Fev', value: '+R$ 12,50' },
    { id: 2, name: 'Pagamento QR', type: 'payment', date: '20 Fev', value: '-R$ 30,00' },
    { id: 3, name: 'Doação ONG', type: 'donation', date: '14 Fev', value: '-R$ 3,50' },
];

export default function History() {
    const getColor = (type: string) => {
        if (type === 'gain') return '#16C784';
        if (type === 'payment') return '#000';
        return '#E74C3C';
    };

    return (
        <View>
            {data.map(item => (
                <View key={item.id} style={styles.item}>
                    <Ionicons name="time-outline" size={20} />

                    <View style={styles.info}>
                        <Text style={styles.name}>{item.name}</Text>
                        <Text style={styles.meta}>{item.date}</Text>
                    </View>

                    <Text style={[styles.value, { color: getColor(item.type) }]}>
                        {item.value}
                    </Text>
                </View>
            ))}
        </View>
    );
}