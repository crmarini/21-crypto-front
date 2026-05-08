import { StyleSheet } from 'react-native';

export const homeStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        padding: 20,
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },

    logo: {
        fontSize: 20,
        fontWeight: 'bold',
    },

    menu: {
        fontSize: 24,
    },

    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 20,
    },

    subtitle: {
        fontSize: 18,
        color: '#555',
        marginBottom: 20,
    },

    description: {
        fontSize: 16,
        marginBottom: 20,
    },

    primaryButton: {
        backgroundColor: '#000',
        padding: 18,
        borderRadius: 14,
        alignItems: 'center',
        marginBottom: 10,
    },

    primaryText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },

    loginLink: {
        alignItems: 'center',
        marginBottom: 20,
    },

    loginText: {
        fontWeight: 'bold',
        color: '#000',
    },

    secondaryButton: {
        borderWidth: 2,
        borderColor: '#000',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 20,
    },

    secondaryText: {
        fontWeight: 'bold',
    },

    thirdButton: {
        borderWidth: 2,
        borderColor: '#000',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 20,
        marginTop: 20,
    },

    thirdText: {
        fontWeight: 'bold',
    },

    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },

    card: {
        width: '48%',
        backgroundColor: '#EAEAEA',
        padding: 20,
        borderRadius: 16,
        marginBottom: 10,
    },

    big: {
        fontSize: 28,
        fontWeight: 'bold',
    },

    label: {
        marginTop: 5,
        color: '#555',
    },
});