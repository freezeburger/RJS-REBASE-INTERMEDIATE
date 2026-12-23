import { lazy, Suspense, type ComponentProps } from 'react';

const LazyNotificationPage = lazy(() => import('./NotificationPage'));

/**
 * USAGE: NotificationPage description to complete.
 * @example
 * <NotificationPage />
 */
const NotificationPage = (props: ComponentProps<typeof LazyNotificationPage>) => (
  <Suspense fallback={null}>
    <LazyNotificationPage {...props} />
  </Suspense>
);
NotificationPage.displayName = 'NotificationPage Lazy Loaded';

export default NotificationPage;
