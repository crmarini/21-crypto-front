import { registerRootComponent } from 'expo';
import App from './App';

// registerRootComponent garante que o ambiente (Web, iOS ou Android)
// carregue o componente principal corretamente.
registerRootComponent(App);