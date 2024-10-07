
import React from 'react';
import { SafeAreaView, ScrollView, StatusBar, useColorScheme, View } from 'react-native';
import { ErrorBoundary } from 'react-error-boundary';
import GlobalError from './GlobalError';
import Navigator from './src/navigation/Index'

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  const sendClientLogs = async (error) => {

  }



  return (
    <SafeAreaView style={{}}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'}
      // backgroundColor={}
      />
      <ScrollView contentInsetAdjustmentBehavior="automatic" style={{}}>
        <View>
          <ErrorBoundary fallbackRender={GlobalError} onError={(error, stackTrace) => { sendClientLogs(error) }}>
          </ErrorBoundary>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}


export default App;
