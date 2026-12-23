import { lazy, Suspense, type ComponentProps } from 'react';

const LazyTemplateName = lazy(() => import('./TemplateName'));

/**
 * USAGE: TemplateName description to complete.
 * @example
 * <TemplateName />
 */
const TemplateName = (props: ComponentProps<typeof LazyTemplateName>) => (
  <Suspense fallback={null}>
    <LazyTemplateName {...props} />
  </Suspense>
);
TemplateName.displayName = 'TemplateName Lazy Loaded';

export default TemplateName;
