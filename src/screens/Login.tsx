import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function Login() {
    const { login } = useAuth();
    const navigation: any = useNavigation();

    const [cpf, setCpf] = useState('');
    const [password, setPassword] = useState('');

    function handleLogin() {
        login(cpf, password);
    }

    function formatCPF(value: string) {
        const cleaned = value.replace(/\D/g, '');

        return cleaned
            .replace(/^(\d{3})(\d)/, '$1.$2')
            .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
            .replace(/\.(\d{3})(\d)/, '.$1-$2')
            .slice(0, 14);
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Entrar</Text>

            <TextInput placeholder="CPF" style={styles.input} keyboardType="numeric" value={cpf} onChangeText={(text) => {const formatted = formatCPF(text); setCpf(formatted);}} />

            {/*<TextInput placeholder="CPF" style={styles.input} keyboardType="numeric" onChangeText={(text) => {const onlyNumbers = text.replace(/[^0-9]/g, '');setCpf(onlyNumbers);}} />*/}

            <TextInput placeholder="Senha" secureTextEntry style={styles.input} onChangeText={setPassword} />

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.link}>Criar conta</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
    },

    input: {
        borderWidth: 1,
        borderColor: '#DDD',
        padding: 12,
        borderRadius: 10,
        marginBottom: 10,
    },

    button: {
        backgroundColor: '#000',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
    },

    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
    },

    link: {
        marginTop: 15,
        textAlign: 'center',
    },
});