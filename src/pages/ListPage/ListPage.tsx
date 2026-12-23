import type { FC } from 'react';
import './ListPage.css';

interface ListPageProps {}

const ListPage: FC<ListPageProps> = () => (
  <div className="ListPage card card-body text-center text-body-secondary py-5" data-testid="ListPage">
    ListPage Component
  </div>
);

export default ListPage;
