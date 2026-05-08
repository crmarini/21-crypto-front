import { StyleSheet } from 'react-native';

export const scanPayStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F8FA',
        padding: 20,
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },

    subtitle: {
        color: '#666',
        marginBottom: 20,
    },

    cameraBox: {
        height: 300,
        backgroundColor: '#000',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },

    scanArea: {
        width: 200,
        height: 200,
        borderWidth: 2,
        borderColor: '#FFF',
        borderRadius: 10,
    },

    scanText: {
        color: '#FFF',
        marginTop: 15,
    },

    button: {
        backgroundColor: '#000',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },

    buttonDisabled: {
        backgroundColor: '#999',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },

    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
    },

    successBox: {
        marginTop: 20,
    },

    successTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },

    successText: {
        marginBottom: 15,
        color: '#444',
    },
});