import { useEffect, useState } from 'react';
import './Dashboard.scss';
import { DashboardSkeleton } from '../../../components/skeletons/DashboardSkeleton';
import { Stats } from './Stats';
import { fetchEmployees } from '../../../utils/counter';

export function Dashboard() {
  const [ isLoading, setIsLoading ] = useState<boolean>(true);
  const [ targetEmployees, setTargetEmployees ] = useState<number>(0);

  useEffect(() => {
    fetchEmployees(setIsLoading, setTargetEmployees);
  }, []);

  return (
    <section className="admin-dashboard-container skeleton">
      {

        isLoading 
        ? <DashboardSkeleton />
        : <Stats targetEmployees={targetEmployees}/>

      }
    </section>
  );
};