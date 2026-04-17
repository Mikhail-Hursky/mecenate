import { StyleSheet, View } from 'react-native';
import { Button } from '@/components/Button';
import { DonateIcon } from '@/components/icons/DonateIcon';
import { Img } from '@/components/Img';
import { Text } from '@/components/Text';
import { COLORS } from '@/theme/tokens';

type ContentProps = {
  coverUrl: string;
  isPaidContent: boolean;
};

export const Content = ({ coverUrl, isPaidContent }: ContentProps) => (
  <View style={styles.container}>
    <Img blurRadius={isPaidContent ? 100 : 0} style={styles.image} uri={coverUrl} />
    {isPaidContent && (
      <View style={styles.paidContent}>
        <View style={styles.donate}>
          <DonateIcon />
        </View>
        <Text style={styles.text}>
          Контент скрыт пользователем. Доступ откроется после доната
        </Text>
        <Button style={styles.button} label="Отправить донат" />
      </View>
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    height: 393,
  },
  image: {
    height: 393,
    width: '100%',
  },
  donate: {
    backgroundColor: COLORS.primary100,
    borderRadius: 16,
    width: 42,
    height: 42,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  paidContent: {
    position: 'absolute',
    alignSelf: 'center',
    width: 260,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  text: {
    alignSelf: 'center',
    textAlign: 'center',
    color: COLORS.white,
    marginTop: 8,
    marginBottom: 13,
  },
  button: {
    width: 239,
    alignSelf: 'center',
  },
});
