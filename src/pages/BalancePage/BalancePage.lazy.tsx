import { lazy, Suspense, ComponentProps } from 'react';

const LazyBalancePage = lazy(() => import('./BalancePage'));

const BalancePage = (props: ComponentProps<typeof LazyBalancePage>) => (
  <Suspense fallback={null}>
    <LazyBalancePage {...props} />
  </Suspense>
);

export default BalancePage;
