import { StyleSheet, View } from 'react-native';
import { Skeleton } from '@/components/Skeleton';
import { COLORS } from '@/theme/tokens';

export const SkeletonCard = () => (
  <View style={styles.container}>
    <View style={styles.header}>
      <Skeleton style={styles.avatar} />
      <Skeleton style={styles.name} />
    </View>
    <Skeleton style={styles.cover} />
    <View style={styles.footer}>
      <Skeleton style={styles.title} />
      <Skeleton style={styles.body} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
  },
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
  name: {
    marginLeft: 10,
    height: 16,
    width: 120,
    borderRadius: 8,
  },
  cover: {
    height: 393,
    width: '100%',
  },
  footer: {
    paddingTop: 8,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  title: {
    height: 26,
    width: 164,
    borderRadius: 16,
    marginBottom: 8,
  },
  body: {
    height: 40,
    width: '100%',
    borderRadius: 16,
  },
});
