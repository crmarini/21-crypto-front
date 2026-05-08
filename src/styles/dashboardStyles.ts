import { StyleSheet } from 'react-native';

export const dashboardStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F8FA',
        padding: 20
    },

    handle: {
        width: 40,
        height: 5,
        backgroundColor: '#DDD',
        borderRadius: 10,
        alignSelf: 'center',
        marginBottom: 10
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20
    },

    logo: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000'
    },

    title: {
        fontSize: 22,
        color: '#666',
        marginBottom: 5
    },

    subtitle: {
        color: '#777',
        marginBottom: 20
    },

    card: {
        backgroundColor: '#FFF',
        padding: 20,
        borderRadius: 18,
        marginBottom: 15,

        shadowColor: '#000',
        shadowOpacity: 0.03,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2
    },

    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10
    },

    cardLabel: {
        color: '#888'
    },

    balance: {
        fontSize: 34,
        color: '#000',
        fontWeight: 'bold'
    },

    token: {
        color: '#000',
        marginBottom: 15
    },

    primaryButton: {
        backgroundColor: '#000',
        padding: 14,
        borderRadius: 12,
        alignItems: 'center'
    },

    primaryText: {
        color: '#FFF',
        fontWeight: 'bold'
    },

    secondaryButton: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        backgroundColor: '#FAFAFA',
        padding: 14,
        borderRadius: 12,
        alignItems: 'center'
    },

    secondaryText: {
        color: '#333',
        fontWeight: '500'
    },

    cta: {
        marginTop: 24, // 👈 aumenta aqui
        backgroundColor: '#111',
        padding: 18,
        borderRadius: 14,
        alignItems: 'center'
    },

    ctaText: {
        color: '#fff',
        fontWeight: 'bold'
    },

    secondaryCta: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        marginTop: 10, // 👈 aumenta aqui
        backgroundColor: '#FAFAFA',
        padding: 14,
        borderRadius: 14,
        alignItems: 'center'
    },

    secondaryCtaText: {
        color: '#333',
        fontWeight: 'bold'
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'flex-end', // 👈 ESSA LINHA resolve 80%
    },

    modalContent: {
        backgroundColor: '#F5F5F5',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        minHeight: 200,
        maxHeight: '85%',
        paddingTop: 10
    },

    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10, // 👈 menor
    },

    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold'
    },

    close: {
        color: '#666'
    }
});