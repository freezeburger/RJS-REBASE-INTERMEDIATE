/* Global Imports */
import { memo, type FC } from 'react';

/* Application Level Imports */
// import * as Hooks from '@/hooks';

/* Local Imports */
import './TemplateName.style.css';


export interface TemplateNameProps { }


const TemplateName: FC<TemplateNameProps> = () => {

   // Hooks.useGlobalEvent('click', () => console.log('click event'));

   return (
      <div className="TemplateName" data-testid="TemplateName">
         TemplateName Component
      </div>
   );

}

/**
 * USAGE: TemplateName description to complete.
 * @example
 * <TemplateName />
 */
const TemplateNameMemo = memo(TemplateName, (prevProps, nextProps) => {
   /*
   Compare props to prevent unnecessary re-renders
   return true if props are equal
   return false if props are not equal
   */
   console.log(prevProps, nextProps)
   return false;
});
TemplateNameMemo.displayName = 'TemplateName Memoized';

export default TemplateNameMemo;
