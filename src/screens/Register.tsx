import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';

export default function Register() {
    const navigation: any = useNavigation();
    const { login } = useAuth();

    const [step, setStep] = useState(1);

    const [cpf, setCpf] = useState('');
    const [password, setPassword] = useState('');
    const [cause, setCause] = useState('');

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');

    function formatCPF(value: string) {
        const cleaned = value.replace(/\D/g, '');

        return cleaned
            .replace(/^(\d{3})(\d)/, '$1.$2')
            .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
            .replace(/\.(\d{3})(\d)/, '.$1-$2')
            .slice(0, 14);
    }

    function formatPhone(value: string) {
        const cleaned = value.replace(/\D/g, '').slice(0, 11);

        if (cleaned.length <= 10) {
            // telefone fixo (opcional)
            return cleaned
                .replace(/^(\d{2})(\d)/, '($1) $2')
                .replace(/(\d{4})(\d)/, '$1-$2');
        }

        // celular
        return cleaned
            .replace(/^(\d{2})(\d)/, '($1) $2')
            .replace(/(\d{5})(\d)/, '$1-$2');
    }

    function handleNext() {
        if (step === 1) {
            if (!cpf || !password) return;
            setStep(2);
        }

        else if (step === 2) {
            if (!cause) return;
            setStep(3);
        }

        else {
            // 💥 FINALIZA CADASTRO + LOGIN AUTOMÁTICO
            login(cpf, password);
        }
    }

    return (
        <View style={styles.container}>

            {/* STEP 1 */}
            {step === 1 && (
                <>
                    <Text style={styles.title}>Crie sua conta</Text>
                    <Text style={styles.subtitle}>
                        Comece em segundos e transforme suas compras em impacto.
                    </Text>

                    <TextInput
                        placeholder="CPF"
                        style={styles.input}
                        keyboardType="numeric"
                        value={cpf}
                        onChangeText={(text) => {
                            const formatted = formatCPF(text);
                            setCpf(formatted);
                        }}
                    />

                    <TextInput
                        placeholder="Senha"
                        secureTextEntry
                        style={styles.input}
                        value={password}
                        onChangeText={setPassword}
                    />
                </>
            )}

            {/* STEP 2 */}
            {step === 2 && (
                <>
                    <Text style={styles.title}>Escolha uma causa</Text>
                    <Text style={styles.subtitle}>
                        Toda compra sua vai gerar impacto automaticamente.
                    </Text>

                    {['Educação 📚', 'Animais 🐶', 'Saúde ❤️', 'Meio ambiente 🌱'].map((c) => (
                        <TouchableOpacity
                            key={c}
                            style={[
                                styles.causeCard,
                                cause === c && styles.causeSelected
                            ]}
                            onPress={() => setCause(c)}
                        >
                            <Text
                                style={[
                                    styles.causeText,
                                    cause === c && styles.causeTextSelected
                                ]}
                            >
                                {c}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </>
            )}

            {/* STEP 3 */}
            {step === 3 && (
                <>
                    <Text style={styles.title}>Finalize seu cadastro</Text>

                    <TextInput
                        placeholder="Nome"
                        style={styles.input}
                        value={name}
                        onChangeText={setName}
                    />

                    <TextInput
                        placeholder="E-mail"
                        style={styles.input}
                        value={email}
                        onChangeText={setEmail}
                    />

                    <TextInput
                        placeholder="Telefone"
                        style={styles.input}
                        keyboardType="numeric"
                        value={phone}
                        onChangeText={(text) => setPhone(formatPhone(text))}
                    />
                </>
            )}

            {/* BOTÃO */}
            <TouchableOpacity style={styles.button} onPress={handleNext}>
                <Text style={styles.buttonText}>
                    {step === 3 ? 'Criar conta' : 'Continuar'}
                </Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F8FA',
        padding: 20,
        justifyContent: 'center',
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10,
    },

    subtitle: {
        color: '#666',
        marginBottom: 30,
    },

    input: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 14,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E5E5E5',
    },

    button: {
        backgroundColor: '#000',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 20,
    },

    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
    },

    causeCard: {
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#E5E5E5',
    },

    causeSelected: {
        backgroundColor: '#000',
    },

    causeText: {
        fontSize: 16,
    },

    causeTextSelected: {
        color: '#FFF',
        fontWeight: 'bold',
    },
});