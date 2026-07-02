/**
 * Gymshark Training & Community App
 * Root component: wires up store, navigation, i18n, observability and gesture handling.
 *
 * @format
 */

import React, {useEffect} from 'react';
import {StatusBar, useColorScheme} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {Provider as ReduxProvider} from 'react-redux';

import {store} from '@app/store';
import {RootNavigator} from '@navigation/RootNavigator';
import {initObservability} from '@services/observability';
import {initI18n} from '@i18n/index';
import {ConnectivityProvider} from '@services/ConnectivityProvider';

initI18n();
initObservability();

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    // Warm up the sync engine and replay any pending offline mutations.
    store.dispatch({type: 'sync/bootstrap'});
  }, []);

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <ReduxProvider store={store}>
        <SafeAreaProvider>
          <ConnectivityProvider>
            <StatusBar
              barStyle={isDarkMode ? 'light-content' : 'dark-content'}
            />
            <RootNavigator />
          </ConnectivityProvider>
        </SafeAreaProvider>
      </ReduxProvider>
    </GestureHandlerRootView>
  );
}

export default App;
