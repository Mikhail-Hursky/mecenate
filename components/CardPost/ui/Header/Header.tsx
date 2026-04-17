import { StyleSheet, View } from 'react-native';
import { Img } from '@/components/Img';
import { Text } from '@/components/Text';
import { COLORS, typographySize } from '@/theme/tokens';

type HeaderProps = {
  avatarUrl: string;
  displayName: string;
};

export const Header = ({ avatarUrl, displayName }: HeaderProps) => (
  <View style={styles.header}>
    <Img uri={avatarUrl} style={styles.avatar} />
    <View style={styles.content}>
      <Text variant="bold" style={styles.name}>
        {displayName}
      </Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  header: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  content: {
    flex: 1,
    marginLeft: 10,
  },
  name: {
    ...typographySize.md,
    color: COLORS.black,
  },
});
