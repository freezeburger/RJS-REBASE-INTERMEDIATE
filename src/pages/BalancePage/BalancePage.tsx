import type { FC } from 'react';
import './BalancePage.css';

interface BalancePageProps {}

const BalancePage: FC<BalancePageProps> = () => (
  <div className="BalancePage card card-body text-center text-body-secondary py-5" data-testid="BalancePage">
    BalancePage Component
  </div>
);

export default BalancePage;
