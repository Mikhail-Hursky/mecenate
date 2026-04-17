import { ActivityIndicator, NativeScrollEvent, NativeSyntheticEvent, RefreshControl, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useInfinitePosts } from '@/api/hooks/useInfinitePosts';
import { CardPost } from '@/components/CardPost';
import { ErrorScreen } from '@/components/ErrorScreen';
import { SkeletonCard } from '@/components/SkeletonCard';
import { COLORS } from '@/theme/tokens';

const SKELETON_COUNT = 5;

export default function HomeScreen() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isRefetching, isError, refetch } = useInfinitePosts();

  const onScroll = ({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { layoutMeasurement, contentOffset, contentSize } = nativeEvent;
    const isNearBottom = layoutMeasurement.height + contentOffset.y >= contentSize.height - 200;
    if (isNearBottom && hasNextPage && !isFetchingNextPage) {
      fetchNextPage().then();
    }
  };

  if (isError) {
    return <ErrorScreen onRetry={refetch} />;
  }

  if (isLoading) {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container}>
          {Array.from({ length: SKELETON_COUNT }, (_, i) => (
            <SkeletonCard key={i} />
          ))}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={styles.container}
        onScroll={onScroll}
        scrollEventThrottle={400}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            colors={[COLORS.primary100]}
            tintColor={COLORS.primary100}
          />
        }
      >
        {data?.map((post) => (
          <CardPost key={post.id} {...post} />
        ))}
        {isFetchingNextPage && (
          <ActivityIndicator color={COLORS.primary100} style={styles.pageLoader} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  pageLoader: {
    paddingVertical: 16,
  },
});
