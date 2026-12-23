import { lazy, Suspense, ComponentProps } from 'react';

const LazyListPage = lazy(() => import('./ListPage'));

const ListPage = (props: ComponentProps<typeof LazyListPage>) => (
  <Suspense fallback={null}>
    <LazyListPage {...props} />
  </Suspense>
);

export default ListPage;
