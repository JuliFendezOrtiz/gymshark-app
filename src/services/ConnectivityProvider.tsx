import React, {createContext, useContext, useEffect, useState} from 'react';
import NetInfo from '@react-native-community/netinfo';

interface ConnectivityContextValue {
  isConnected: boolean;
  isInternetReachable: boolean;
}

const ConnectivityContext = createContext<ConnectivityContextValue>({
  isConnected: true,
  isInternetReachable: true,
});

export const ConnectivityProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const [state, setState] = useState<ConnectivityContextValue>({
    isConnected: true,
    isInternetReachable: true,
  });

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(netState => {
      setState({
        isConnected: Boolean(netState.isConnected),
        isInternetReachable: Boolean(netState.isInternetReachable ?? true),
      });
    });
    return unsubscribe;
  }, []);

  return (
    <ConnectivityContext.Provider value={state}>
      {children}
    </ConnectivityContext.Provider>
  );
};

export const useConnectivity = (): ConnectivityContextValue =>
  useContext(ConnectivityContext);
