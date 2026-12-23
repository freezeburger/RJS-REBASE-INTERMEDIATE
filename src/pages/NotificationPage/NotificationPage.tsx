/* Global Imports */
import type { FC } from 'react';

/* Application Level Imports */
// import * as UI from '@/components';
// import * as Features from '@/features';
import * as Hooks from '@/hooks';

/* Local Imports */
import './NotificationPage.style.css';


interface NotificationPageProps {}

/**
 * Page rendue dans <Outlet /> de AppLayout :
 * la navigation, le titre (route.handle.title) et le footer viennent du layout.
 */
const NotificationPage: FC<NotificationPageProps> = () => {

   Hooks.useDocumentTitle('NotificationPage');

   return (
   <div className="NotificationPage" data-testid="NotificationPage">
      <div className="card card-body text-center text-body-secondary py-5">
         NotificationPage Content
      </div>
   </div>
   )
};

export default NotificationPage;
