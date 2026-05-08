import { StyleSheet } from 'react-native';

export const paymentSuccessStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F8FA',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },

    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 10,
    },

    subtitle: {
        color: '#666',
        marginBottom: 20,
    },

    card: {
        width: '100%',
        backgroundColor: '#FFF',
        padding: 20,
        borderRadius: 16,
        marginBottom: 20,
    },

    label: {
        fontSize: 12,
        color: '#888',
        marginTop: 10,
    },

    value: {
        fontSize: 16,
        fontWeight: 'bold',
    },

    button: {
        backgroundColor: '#000',
        padding: 16,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
    },

    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
});