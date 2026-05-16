import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Switch,
} from 'react-native';

interface NcmDiscount {
    id: number;
    ncm: string;
    category: string;
    discount: string;
}

export default function PartnerRegisterScreen() {
    const [companyName, setCompanyName] = useState('');
    const [tradeName, setTradeName] = useState('');
    const [cnpj, setCnpj] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [globalDiscount, setGlobalDiscount] = useState('5');
    const [customDiscounts, setCustomDiscounts] = useState(false);

    const [ncmList, setNcmList] = useState<NcmDiscount[]>([
        {
            id: 1,
            ncm: '',
            category: '',
            discount: '',
        },
    ]);

    function addNcm() {
        setNcmList((prev) => [
            ...prev,
            {
                id: Date.now(),
                ncm: '',
                category: '',
                discount: '',
            },
        ]);
    }

    function updateNcm(
        id: number,
        field: keyof NcmDiscount,
        value: string,
    ) {
        setNcmList((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, [field]: value } : item,
            ),
        );
    }

    return (
        <ScrollView
            style={{
                flex: 1,
                backgroundColor: '#F4F4F4',
            }}
            contentContainerStyle={{
                padding: 24,
                paddingBottom: 80,
            }}
        >

            {/* HEADER */}
            <View
                style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 42,
                }}
            >
                <Text
                    style={{
                        fontSize: 24,
                        fontWeight: '900',
                        color: '#000',
                    }}
                >
                    21C$
                </Text>

                <Text
                    style={{
                        fontSize: 28,
                        fontWeight: '900',
                        color: '#000',
                    }}
                >
                    ≡
                </Text>
            </View>

            {/* HERO */}
            <View style={{ marginBottom: 42 }}>
                <Text
                    style={{
                        fontSize: 46,
                        fontWeight: '900',
                        lineHeight: 52,
                        color: '#000',
                        marginBottom: 24,
                        letterSpacing: -2,
                    }}
                >
                    Cadastre seu negócio no ecossistema 21.
                </Text>

                <Text
                    style={{
                        fontSize: 18,
                        lineHeight: 30,
                        color: '#5C5C5C',
                        marginBottom: 24,
                        fontWeight: '500',
                    }}
                >
                    Configure cashback automático, descontos por categoria e fidelize clientes.
                </Text>

                <Text
                    style={{
                        fontSize: 18,
                        lineHeight: 30,
                        color: '#000',
                        fontWeight: '500',
                    }}
                >
                    Controle regras por NCM, campanhas e benefícios direto pela plataforma.
                </Text>
            </View>

            {/* EMPRESA */}
            <View
                style={{
                    backgroundColor: '#ECECEC',
                    borderRadius: 28,
                    padding: 24,
                    marginBottom: 24,
                }}
            >
                <Text
                    style={{
                        fontSize: 32,
                        fontWeight: '900',
                        color: '#000',
                        marginBottom: 24,
                        letterSpacing: -1,
                    }}
                >
                    Empresa
                </Text>

                <Input
                    label="Razão social"
                    value={companyName}
                    onChangeText={setCompanyName}
                />

                <Input
                    label="Nome fantasia"
                    value={tradeName}
                    onChangeText={setTradeName}
                />

                <Input
                    label="CNPJ"
                    value={cnpj}
                    onChangeText={setCnpj}
                    keyboardType="numeric"
                />

                <Input
                    label="E-mail"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                />

                <Input
                    label="WhatsApp"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                />
            </View>

            {/* CASHBACK */}
            <View
                style={{
                    backgroundColor: '#ECECEC',
                    borderRadius: 28,
                    padding: 24,
                    marginBottom: 24,
                }}
            >
                <Text
                    style={{
                        fontSize: 32,
                        fontWeight: '900',
                        color: '#000',
                        marginBottom: 12,
                        letterSpacing: -1,
                    }}
                >
                    Cashback padrão
                </Text>

                <Text
                    style={{
                        color: '#5C5C5C',
                        fontSize: 16,
                        lineHeight: 26,
                        marginBottom: 24,
                    }}
                >
                    Defina o percentual padrão para todos os produtos da loja.
                </Text>

                <Input
                    label="Percentual global (%)"
                    value={globalDiscount}
                    onChangeText={setGlobalDiscount}
                    keyboardType="numeric"
                />
            </View>

            {/* NCM */}
            <View
                style={{
                    backgroundColor: '#ECECEC',
                    borderRadius: 28,
                    padding: 24,
                    marginBottom: 36,
                }}
            >
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 24,
                    }}
                >
                    <View style={{ flex: 1, paddingRight: 12 }}>
                        <Text
                            style={{
                                fontSize: 32,
                                fontWeight: '900',
                                color: '#000',
                                marginBottom: 12,
                                letterSpacing: -1,
                            }}
                        >
                            Regras por NCM
                        </Text>

                        <Text
                            style={{
                                color: '#5C5C5C',
                                fontSize: 16,
                                lineHeight: 26,
                            }}
                        >
                            Configure descontos específicos por categoria de produto.
                        </Text>
                    </View>

                    <Switch
                        value={customDiscounts}
                        onValueChange={setCustomDiscounts}
                    />
                </View>

                {customDiscounts && (
                    <>
                        {ncmList.map((item, index) => (
                            <View
                                key={item.id}
                                style={{
                                    backgroundColor: '#F7F7F7',
                                    borderRadius: 24,
                                    padding: 20,
                                    marginBottom: 18,
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: 18,
                                        fontWeight: '800',
                                        color: '#000',
                                        marginBottom: 18,
                                    }}
                                >
                                    Regra #{index + 1}
                                </Text>

                                <Input
                                    label="Código NCM"
                                    value={item.ncm}
                                    onChangeText={(value) =>
                                        updateNcm(item.id, 'ncm', value)
                                    }
                                    keyboardType="numeric"
                                />

                                <Input
                                    label="Categoria"
                                    value={item.category}
                                    onChangeText={(value) =>
                                        updateNcm(item.id, 'category', value)
                                    }
                                />

                                <Input
                                    label="Cashback (%)"
                                    value={item.discount}
                                    onChangeText={(value) =>
                                        updateNcm(item.id, 'discount', value)
                                    }
                                    keyboardType="numeric"
                                />
                            </View>
                        ))}

                        <TouchableOpacity
                            onPress={addNcm}
                            style={{
                                height: 64,
                                borderWidth: 3,
                                borderColor: '#000',
                                borderRadius: 22,
                                justifyContent: 'center',
                                alignItems: 'center',
                                marginTop: 12,
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 18,
                                    fontWeight: '800',
                                    color: '#000',
                                }}
                            >
                                Adicionar regra NCM
                            </Text>
                        </TouchableOpacity>
                    </>
                )}
            </View>

            {/* CTA */}
            <TouchableOpacity
                style={{
                    backgroundColor: '#000',
                    height: 74,
                    borderRadius: 26,
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <Text
                    style={{
                        color: '#FFF',
                        fontSize: 22,
                        fontWeight: '900',
                    }}
                >
                    Solicitar parceria
                </Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

interface InputProps {
    label: string;
    value: string;
    onChangeText: (value: string) => void;
    keyboardType?:
        | 'default'
        | 'numeric'
        | 'email-address'
        | 'phone-pad';
}

function Input({
                   label,
                   value,
                   onChangeText,
                   keyboardType = 'default',
               }: InputProps) {
    return (
        <View style={{ marginBottom: 18 }}>
            <Text
                style={{
                    color: '#5C5C5C',
                    marginBottom: 10,
                    fontSize: 14,
                    fontWeight: '700',
                }}
            >
                {label}
            </Text>

            <TextInput
                value={value}
                onChangeText={onChangeText}
                keyboardType={keyboardType}
                placeholder={label}
                placeholderTextColor="#8A8A8A"
                style={{
                    backgroundColor: '#F8F8F8',
                    borderRadius: 22,
                    paddingHorizontal: 18,
                    paddingVertical: 18,
                    color: '#000',
                    fontSize: 16,
                    fontWeight: '600',
                    borderWidth: 2,
                    borderColor: '#DADADA',
                }}
            />
        </View>
    );
}