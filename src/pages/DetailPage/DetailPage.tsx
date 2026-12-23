/* Global Imports */
import type { FC } from 'react';
import { useParams, useLoaderData } from 'react-router';

/* Application Level Imports */
// import * as UI from '@/components';
// import * as Features from '@/features';
import * as Hooks from '@/hooks';
import * as Core from '@/core';

/* Local Imports */
import './DetailPage.style.css';


interface DetailPageProps { }

/**
 * Page rendue dans <Outlet /> de AppLayout :
 * la navigation, le titre (route.handle.title) et le footer viennent du layout.
 */
const DetailPage: FC<DetailPageProps> = () => {

   Hooks.useDocumentTitle('DetailPage');

   const params = useParams();

   const data = useLoaderData<Core.Products.ProductDTO>(); 

   return (
      <div className="DetailPage" data-testid="DetailPage">
         <div className="card card-body text-center text-body-secondary py-5">
            DetailPage Content
            <hr />
            <pre>{JSON.stringify(params, null, 2)}</pre>
            <hr />
            <pre>{JSON.stringify(data, null, 2)}</pre>
         </div>
      </div>
   )
};

export default DetailPage;
