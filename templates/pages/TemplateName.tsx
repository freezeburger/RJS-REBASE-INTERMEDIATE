/* Global Imports */
import type { FC } from 'react';

/* Application Level Imports */
// import * as UI from '@/components';
// import * as Features from '@/features';
import * as Hooks from '@/hooks';

/* Local Imports */
import './TemplateName.style.css';


interface TemplateNameProps {}

/**
 * Page rendue dans <Outlet /> de AppLayout :
 * la navigation, le titre (route.handle.title) et le footer viennent du layout.
 */
const TemplateName: FC<TemplateNameProps> = () => {

   Hooks.useDocumentTitle('TemplateName');

   return (
   <div className="TemplateName" data-testid="TemplateName">
      <div className="card card-body text-center text-body-secondary py-5">
         TemplateName Content
      </div>
   </div>
   )
};

export default TemplateName;
