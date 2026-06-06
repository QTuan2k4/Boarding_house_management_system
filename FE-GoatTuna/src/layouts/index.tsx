import Header from '@/components/header';
import { Outlet } from 'react-router-dom';

export default function WareHoseLayout() {
  return (
    <div className="flex">
      <Header />
      <main className="w-full bg-white">
        <Outlet />
      </main>
    </div>
  );
}
