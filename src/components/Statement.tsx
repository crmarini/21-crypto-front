import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons'
import { statementStyles as styles } from '../styles/statementStyles';

type Transaction = {
    id: number;
    name: string;
    date: string;
    percent: string;
    value: string;
    token: string;
    icon: string;
};

const data: Transaction[] = [
    {
        id: 1,
        name: 'Amazon',
        date: '25 Fev 2026',
        percent: '5%',
        value: '+R$ 12,50',
        token: '21C$ 11,17',
        icon: 'bag-outline'
    },
    {
        id: 2,
        name: 'Padaria Tipão',
        date: '14 Fev 2026',
        percent: '8%',
        value: '+R$ 4,80',
        token: '21C$ 4,29',
        icon: 'restaurant-outline'
    },
    {
        id: 3,
        name: 'Emporio Store',
        date: '12 Fev 2026',
        percent: '10%',
        value: '+R$ 18,90',
        token: '21C$ 16,9036',
        icon: 'shirt-outline'
    },
    {
        id: 4,
        name: 'Gloria Turismo',
        date: '10 Fev 2026',
        percent: '3%',
        value: '+R$ 22,50',
        token: '21C$ 20,1233',
        icon: 'airplane-outline'
    }
];

export default function Statement() {
    return (
        <View>
            {data.map(item => (
                <View key={item.id} style={styles.item}>
                    <Ionicons name={item.icon as any} size={20} />
                    <View style={styles.info}>
                        <Text style={styles.name}>{item.name}</Text>
                        <Text style={styles.meta}>
                            {item.date} • {item.percent} de volta
                        </Text>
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