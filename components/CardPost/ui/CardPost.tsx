import { StyleSheet, View } from 'react-native';
import { Post } from '@/api';
import { COLORS } from '@/theme/tokens';
import { Content } from './Content';
import { Footer } from './Footer';
import { Header } from './Header';

export const CardPost = ({
  author,
  likesCount,
  coverUrl,
  title,
  body,
  tier,
  isLiked,
  commentsCount,
}: Post) => {
  const { avatarUrl, displayName } = author;
  const isPaidContent = tier === 'paid';

  return (
    <View style={styles.container}>
      <Header avatarUrl={avatarUrl} displayName={displayName} />
      <Content coverUrl={coverUrl} isPaidContent={isPaidContent} />
      <Footer
        commentsCount={commentsCount}
        isLiked={isLiked}
        likesCount={likesCount}
        title={title}
        body={body}
        isPaidContent={isPaidContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
  },
});
