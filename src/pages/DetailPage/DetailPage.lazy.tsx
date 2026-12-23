import { lazy, Suspense, type ComponentProps } from 'react';

const LazyDetailPage = lazy(() => import('./DetailPage'));

/**
 * USAGE: DetailPage description to complete.
 * @example
 * <DetailPage />
 */
const DetailPage = (props: ComponentProps<typeof LazyDetailPage>) => (
  <Suspense fallback={null}>
    <LazyDetailPage {...props} />
  </Suspense>
);
DetailPage.displayName = 'DetailPage Lazy Loaded';

export default DetailPage;
