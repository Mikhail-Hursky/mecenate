import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import { typography } from '@/theme/tokens';

type TextVariant = 'default' | 'bold';

type TextProps = RNTextProps & {
  variant?: TextVariant;
};

export const Text = ({ variant = 'default', style, ...rest }: TextProps) => (
  <RNText style={[styles.base, styles[variant], style]} {...rest} />
);

const styles = StyleSheet.create({
  base: {
    fontVariant: ['lining-nums', 'tabular-nums'],
  },
  default: {
    ...typography.medium,
  },
  bold: {
    ...typography.bold,
  },
});
