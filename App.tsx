import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider, useAuth } from './src/context/AuthContext';

import Home from './src/screens/Home';
import Categories from './src/screens/Categories';
import Login from './src/screens/Login';
import Register from './src/screens/Register';
import PartnerRegister from './src/screens/PartnerRegister';


// cria depois
import Dashboard from './src/screens/Dashboard';
import ScanPay from './src/screens/ScanPay';
import PaymentSuccess from './src/screens/PaymentSuccess';
import ScanReceipt from './src/screens/ScanReceipt';
import PartnerDetail from "@/src/screens/PartnerDetail";
import Profile from './src/screens/Profile';

const Stack = createNativeStackNavigator();

function Routes() {
    const { user } = useAuth();

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {user ? (
                <>
                    {/* LOGADO */}
                    <Stack.Screen name="Dashboard" component={Dashboard} />
                    <Stack.Screen name="Categories" component={Categories} />
                    <Stack.Screen name="PartnerDetail" component={PartnerDetail} />
                    <Stack.Screen name="ScanPay" component={ScanPay} />
                    <Stack.Screen name="PaymentSuccess" component={PaymentSuccess} />
                    <Stack.Screen name="ScanReceipt" component={ScanReceipt} />
                    <Stack.Screen name="Profile" component={Profile} />
                </>
            ) : (
                <>
                    {/* DESLOGADO */}
                    <Stack.Screen name="Home" component={Home} />
                    <Stack.Screen name="Login" component={Login} />
                    <Stack.Screen name="Register" component={Register} />
                    <Stack.Screen name="Categories" component={Categories} />
                    <Stack.Screen name="PartnerDetail" component={PartnerDetail} />
                    <Stack.Screen name="PartnerRegister" component={PartnerRegister} />
                </>
            )}
        </Stack.Navigator>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <NavigationContainer>
                <Routes />
            </NavigationContainer>
        </AuthProvider>
    );
}