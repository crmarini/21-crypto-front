import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { statementStyles as styles } from '../styles/statementStyles';

type Donation = {
    id: number;
    ngo: string;
    date: string;
    value: string;
    token: string;
};

const data: Donation[] = [
    {
        id: 1,
        ngo: 'ONG Educação Brasil',
        date: '25 Fev 2026',
        value: 'R$ 3,50',
        token: '21C$ 3,12',
    },
    {
        id: 2,
        ngo: 'Animais do Bem',
        date: '14 Fev 2026',
        value: 'R$ 1,20',
        token: '21C$ 1,07',
    },
];

export default function Donations() {
    return (
        <View>
            {data.map(item => (
                <View key={item.id} style={styles.item}>
                    <Ionicons name="heart-outline" size={20} color="#E74C3C" />

                    <View style={styles.info}>
                        <Text style={styles.name}>{item.ngo}</Text>
                        <Text style={styles.meta}>{item.date}</Text>
                    </View>

                    <View style={styles.valueBox}>
                        <Text style={styles.value}>{item.value}</Text>
                        <Text style={styles.token}>{item.token}</Text>
                    </View>
                </View>
            ))}
        </View>
    );
}