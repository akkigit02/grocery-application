import { SafeAreaView, ScrollView, StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import { ErrorBoundary } from 'react-error-boundary';
import GlobalError from './GlobalError';
import Navigator from './src/navigation/Index'

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  const sendClientLogs = async (error) => {

  }



  return (
    <>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle={'light-content'}
        // backgroundColor={}
        />
        <ErrorBoundary fallbackRender={GlobalError} onError={(error, stackTrace) => { sendClientLogs(error) }}>
          <Navigator />
        </ErrorBoundary>
      </SafeAreaView>
    </>
  );
}

export default App;
