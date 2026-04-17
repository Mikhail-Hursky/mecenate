import { StyleSheet, View } from 'react-native';
import { ButtonAction } from '@/components/ButtonAction';
import { ExpandableText } from '@/components/ExpandableText';
import { CommentIcon } from '@/components/icons/CommentIcon';
import { LikeFilledIcon } from '@/components/icons/LikeFilledIcon';
import { LikeIcon } from '@/components/icons/LikeIcon';
import { Skeleton } from '@/components/Skeleton';
import { Text } from '@/components/Text';
import { typographySize } from '@/theme/tokens';

type FooterProps = {
  title: string;
  isPaidContent: boolean;
  isLiked: boolean;
  body?: string;
  likesCount?: number;
  commentsCount?: number;
};

export const Footer = ({
  title,
  body,
  isPaidContent,
  likesCount,
  isLiked,
  commentsCount,
}: FooterProps) => (
  <View style={styles.footer}>
    {isPaidContent ? (
      <>
        <Skeleton style={styles.titleSkeleton} />
        <Skeleton style={styles.bodySkeleton} />
      </>
    ) : (
      <>
        <Text variant="bold" style={typographySize.xl}>
          {title}
        </Text>
        {body && (
          <ExpandableText
            text={body}
            style={{
              ...typographySize.md,
              ...styles.body,
            }}
          />
        )}
        <View style={styles.buttonContainer}>
          <ButtonAction
            variant={isLiked ? 'primary' : 'secondary'}
            count={likesCount}
            icon={(color) =>
              isLiked ? <LikeFilledIcon color={color} /> : <LikeIcon color={color} />
            }
          />
          <ButtonAction
            variant="secondary"
            count={commentsCount}
            icon={(color) => <CommentIcon color={color} />}
          />
        </View>
      </>
    )}
  </View>
);

const styles = StyleSheet.create({
  footer: {
    paddingTop: 8,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  body: {
    marginTop: 8,
  },
  titleSkeleton: {
    height: 26,
    width: 164,
    borderRadius: 16,
    marginBottom: 8,
  },
  bodySkeleton: {
    height: 40,
    width: '100%',
    borderRadius: 16,
  },
  buttonContainer: {
    gap: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    marginTop: 16,
  },
});
