import { StyleSheet } from 'react-native';

export const statementStyles = StyleSheet.create({
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderColor: '#EEE',
    },

    info: {
        flex: 1,
        marginLeft: 10,
    },

    name: {
        fontWeight: 'bold',
    },

    meta: {
        fontSize: 12,
        color: '#666',
    },

    valueBox: {
        alignItems: 'flex-end',
    },

    value: {
        fontWeight: 'bold',
    },

    token: {
        fontSize: 12,
        color: '#666',
    },
});