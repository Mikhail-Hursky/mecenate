import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { Text } from '@/components/Text';
import { COLORS, typography, typographySize } from '@/theme/tokens';

type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export const Button = ({ label, loading = false, disabled, style, ...rest }: ButtonProps) => (
  <Pressable
    disabled={disabled || loading}
    style={({ pressed }) => [
      styles.base,
      style,
      (disabled || loading) && styles.disabled,
      pressed && !disabled && !loading && styles.pressed,
    ]}
    {...rest}
  >
    {loading ? (
      <ActivityIndicator color={COLORS.white} />
    ) : (
      <Text variant="bold" style={[styles.label, disabled && styles.labelDisabled]}>
        {label}
      </Text>
    )}
  </Pressable>
);

const styles = StyleSheet.create({
  base: {
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary100,
  },
  disabled: {
    backgroundColor: COLORS.primary50,
  },
  pressed: {
    backgroundColor: COLORS.primary200,
  },
  label: {
    ...typography.bold,
    ...typographySize.md,
    color: COLORS.white,
  },
  labelDisabled: {
    color: COLORS.white,
    opacity: 0.6,
  },
});
