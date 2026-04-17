import { Pressable, PressableProps, StyleProp, StyleSheet, TextStyle } from 'react-native';
import { Text } from '@/components/Text';
import { COLORS } from '@/theme/tokens';

type ButtonLinkProps = Omit<PressableProps, 'children'> & {
  label: string;
  labelStyle?: StyleProp<TextStyle>;
};

export const ButtonLink = ({ label, disabled, labelStyle, ...rest }: ButtonLinkProps) => (
  <Pressable disabled={disabled} {...rest}>
    {({ pressed }) => (
      <Text
        style={[
          styles.label,
          pressed && styles.labelPressed,
          disabled && styles.labelDisabled,
          labelStyle,
        ]}
      >
        {label}
      </Text>
    )}
  </Pressable>
);

const styles = StyleSheet.create({
  label: {
    color: COLORS.primary100,
  },
  labelPressed: {
    color: COLORS.primary200,
  },
  labelDisabled: {
    color: COLORS.primary50,
  },
});
