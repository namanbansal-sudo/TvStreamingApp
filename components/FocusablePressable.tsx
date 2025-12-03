import React from 'react';
import { Pressable, StyleSheet, ViewStyle, Platform, StyleProp } from 'react-native';
import { useTVFocus } from '@/hooks/useFocus';

interface FocusablePressableProps {
  children: React.ReactNode;
  onPress?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
  style?: StyleProp<ViewStyle>;
  focusedStyle?: StyleProp<ViewStyle>;
  nextFocusUp?: number;
  nextFocusDown?: number;
  nextFocusLeft?: number;
  nextFocusRight?: number;
  hasTVPreferredFocus?: boolean;
  testID?: string;
}

export const FocusablePressable: React.FC<FocusablePressableProps> = ({
  children,
  onPress,
  onFocus,
  onBlur,
  style,
  focusedStyle,
  nextFocusUp,
  nextFocusDown,
  nextFocusLeft,
  nextFocusRight,
  hasTVPreferredFocus = false,
  testID,
}) => {
  const { isFocused, focusProps, onFocus: internalFocus, onBlur: internalBlur } = useTVFocus();

  const handleFocus = () => {
    if (Platform.isTV) {
      (focusProps as { onFocus?: () => void })?.onFocus?.();
    } else {
      internalFocus();
    }
    onFocus?.();
  };

  const handleBlur = () => {
    if (Platform.isTV) {
      (focusProps as { onBlur?: () => void })?.onBlur?.();
    } else {
      internalBlur();
    }
    onBlur?.();
  };

  const tvProps = Platform.isTV ? {
    ...focusProps,
    nextFocusUp,
    nextFocusDown,
    nextFocusLeft,
    nextFocusRight,
    hasTVPreferredFocus,
    onFocus: handleFocus,
    onBlur: handleBlur,
  } : {};

  const combinedStyle: StyleProp<ViewStyle> = [
    styles.default,
    style,
    isFocused ? styles.focused : null,
    isFocused ? focusedStyle : null,
  ];

  return (
    <Pressable
      onPress={onPress}
      style={combinedStyle}
      testID={testID}
      {...tvProps}
    >
      {children}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  default: {
    borderRadius: 8,
  },
  focused: {
    transform: [{ scale: 1.08 }],
    shadowColor: '#E50914',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 12,
    elevation: 12,
    borderColor: '#E50914',
    borderWidth: 3,
    zIndex: 10,
  },
});