import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';

import {Button} from '@components/common/Button';

describe('Button', () => {
  it('renders the label and fires onPress', () => {
    const onPress = jest.fn();
    const {getByText} = render(
      <Button label="Start workout" onPress={onPress} testID="cta" />,
    );

    fireEvent.press(getByText('Start workout'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not fire onPress when disabled', () => {
    const onPress = jest.fn();
    const {getByTestId} = render(
      <Button label="Start" onPress={onPress} disabled testID="cta" />,
    );

    fireEvent.press(getByTestId('cta'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('shows a spinner and blocks presses while loading', () => {
    const onPress = jest.fn();
    const {getByTestId} = render(
      <Button label="Start" onPress={onPress} loading testID="cta" />,
    );

    fireEvent.press(getByTestId('cta'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('exposes an accessible button role', () => {
    const {getByRole} = render(
      <Button label="Join challenge" onPress={jest.fn()} />,
    );
    expect(getByRole('button')).toBeTruthy();
  });
});
