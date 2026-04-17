import { ReactNode } from 'react';
import { Pressable, PressableProps, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';
import { COLORS, typographySize } from '@/theme/tokens';

type Variant = 'primary' | 'secondary';

type ButtonActionProps = Omit<PressableProps, 'children' | 'style'> & {
  count?: number;
  icon: (color: string) => ReactNode;
  variant?: Variant;
};

const iconColors: Record<Variant, { default: string; pressed: string; disabled: string }> = {
  primary: {
    default: COLORS.like10,
    pressed: COLORS.like10,
    disabled: COLORS.like10,
  },
  secondary: {
    default: COLORS.black100,
    pressed: COLORS.black100,
    disabled: COLORS.black50,
  },
};

const variantStyles = {
  secondary: {
    base: 'secondaryBase',
    pressed: 'secondaryPressed',
    disabled: 'secondaryDisabled',
    count: 'primaryCount',
  },
  primary: {
    base: 'primaryBase',
    pressed: 'primaryPressed',
    disabled: 'primaryDisabled',
    count: 'secondaryCount',
  },
} as const;

export const ButtonAction = ({
  count,
  icon,
  variant = 'primary',
  disabled = false,
  ...rest
}: ButtonActionProps) => {
  const selectVariant = variantStyles[variant];
  const colors = iconColors[variant];

  return (
    <Pressable
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        styles[selectVariant.base],
        pressed && !disabled && styles[selectVariant.pressed],
        disabled && styles[selectVariant.disabled],
      ]}
      {...rest}
    >
      {({ pressed }) => (
        <View style={styles.inner}>
          {icon(disabled ? colors.disabled : pressed ? colors.pressed : colors.default)}
          {count !== undefined && (
            <Text variant="bold" style={styles[selectVariant.count]}>
              {count}
            </Text>
          )}
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: 20,
    paddingVertical: 6,
    paddingLeft: 6,
    paddingRight: 12,
    alignSelf: 'flex-start',
    gap: 4,
  },
  secondaryBase: {
    backgroundColor: COLORS.gray100,
  },
  secondaryPressed: {
    backgroundColor: COLORS.gray200,
  },
  secondaryDisabled: {
    backgroundColor: COLORS.gray100,
    opacity: 0.5,
  },
  primaryBase: {
    backgroundColor: COLORS.like100,
  },
  primaryPressed: {
    backgroundColor: COLORS.like200,
  },
  primaryDisabled: {
    backgroundColor: COLORS.like50,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  primaryCount: {
    ...typographySize.xs,
    color: COLORS.black100,
  },
  secondaryCount: {
    ...typographySize.xs,
    color: COLORS.like10,
  },
});
