import { StatusBar, Text, useColorScheme, View } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import {
  SafeAreaView,
} from 'react-native-safe-area-context';
import { CalculatorScreen } from './presentation/screens/CalculatorScreen';
import { styles } from './config/theme/app-theme';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <View style={styles.background}>
      <StatusBar barStyle={'light-content'} />
      <CalculatorScreen />
    </View>
  );
}

export default App;