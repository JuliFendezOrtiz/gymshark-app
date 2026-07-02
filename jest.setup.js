/* eslint-disable no-undef */
import 'react-native-gesture-handler/jestSetup';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('@react-native-community/netinfo', () => ({
  addEventListener: jest.fn(() => jest.fn()),
  fetch: jest.fn(() => Promise.resolve({isConnected: true})),
}));

jest.mock('react-native-fast-image', () => {
  const React = require('react');
  const {View} = require('react-native');
  const FastImage = (props) => React.createElement(View, props);
  FastImage.resizeMode = {contain: 'contain', cover: 'cover'};
  FastImage.priority = {low: 'low', normal: 'normal', high: 'high'};
  return FastImage;
});

jest.mock('@sentry/react-native', () => ({
  init: jest.fn(),
  captureException: jest.fn(),
  captureMessage: jest.fn(),
  addBreadcrumb: jest.fn(),
}));

global.WebSocket = jest.fn(() => ({
  send: jest.fn(),
  close: jest.fn(),
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
}));
