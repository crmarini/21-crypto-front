import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';
import {useNavigation} from "@react-navigation/native";

export default function Profile() {

    const [name, setName] = useState('Carlos Raphael Puorro Marini');
    const [phone, setPhone] = useState('(11) 999102-8949');
    const [email, setEmail] = useState('raphael.marini@icloud.com');

    const [ong, setOng] = useState('Criança Feliz');
    const [percOng, setPercOng] = useState('4%');
    const navigation: any = useNavigation();
    return (
        <View style={styles.container}>

            <Text style={styles.title}>Meus dados</Text>

            <TextInput style={styles.input} value={name} onChangeText={setName} />
            <TextInput style={styles.input} value={email} onChangeText={setEmail} />
            <TextInput style={styles.input} value={phone} onChangeText={setPhone} />

            <Text style={styles.section}>ONG selecionada</Text>

            <TouchableOpacity style={styles.ongCard}>
                <Text style={styles.ongText}>{ong}</Text>
                <Text style={styles.change}>Alterar</Text>
            </TouchableOpacity>

            <Text style={styles.section}>Doação</Text>

            <TouchableOpacity style={styles.ongCard}>
                <Text style={styles.ongText}>{percOng}</Text>
                <Text style={styles.change}>Alterar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Dashboard')}>
                <Text style={styles.buttonText}>Salvar alterações</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F8FA',
        padding: 20,
    },

    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
    },

    input: {
        backgroundColor: '#FFF',
        padding: 14,
        borderRadius: 12,
        marginBottom: 10,
    },

    section: {
        marginTop: 20,
        marginBottom: 10,
        color: '#666',
    },

    ongCard: {
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },

    ongText: {
        fontWeight: 'bold',
    },

    change: {
        color: '#999',
    },

    button: {
        backgroundColor: '#000',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },

    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
});