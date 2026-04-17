import { Image, StyleSheet, View } from 'react-native';
import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import { COLORS, typographySize } from '@/theme/tokens';

type ErrorScreenProps = {
  onRetry: () => void;
  title?: string;
};

export const ErrorScreen = ({
  onRetry,
  title = 'Не удалось загрузить публикации',
}: ErrorScreenProps) => (
  <View style={styles.container}>
    <Image source={require('@/assets/image/ops.png')} style={styles.image} />
    <Text variant="bold" style={styles.subtitle}>
      {title}
    </Text>
    <Button label="Попробовать снова" style={styles.button} onPress={onRetry} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 12,
  },
  image: {
    width: 112,
    height: 112,
    resizeMode: 'contain',
  },
  subtitle: {
    ...typographySize.sm,
    color: COLORS.black,
    textAlign: 'center',
    marginTop: 16,
  },
  button: {
    marginTop: 16,
    width: '100%',
  },
});
