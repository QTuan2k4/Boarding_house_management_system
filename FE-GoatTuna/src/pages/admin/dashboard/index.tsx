import React, { useEffect, useState } from 'react';
import { dashboardAPI, DashboardResponse } from '@/services/dashboardAPI';
import { useSnackbar } from 'notistack';

const AdminDashboard = () => {
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await dashboardAPI.getDashboardData();
      const result = (res as any).data || res;
      setData(result);
    } catch (error) {
      console.error('Failed to fetch dashboard data', error);
      enqueueSnackbar('Lỗi tải dữ liệu thống kê', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (loading || !data) {
    return <div className="p-8 text-center text-gray-500 animate-pulse">Đang tải dữ liệu tổng quan...</div>;
  }

  const { stats, revenueTrend, expiringContracts } = data;

  // Calculate dynamic heights for Revenue Chart
  const maxRevenue = Math.max(...revenueTrend.map(r => r.revenue), 1); // prevent division by zero
  const getBarHeight = (revenue: number) => {
    const percentage = (revenue / maxRevenue) * 90; // max height is 90%
    return `${Math.max(percentage, 5)}%`; // min height 5% for visibility
  };

  // Sort trend to be ascending (from oldest to newest) if it's descending.
  // Actually the BE generates from month i=5 to 0 (oldest first).
  const trendData = [...revenueTrend];

  return (
    <div className="p-margin-mobile md:p-gutter max-w-container-max mx-auto w-full space-y-gutter animate-fade-in font-sans">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="font-display-lg-mobile md:font-display-lg text-on-background">Tổng quan Dashboard Admin</h2>
          <p className="font-body-md text-on-surface-variant mt-1">Chào mừng trở lại. Đây là những gì đang diễn ra hôm nay.</p>
        </div>
        <button className="bg-surface-container-lowest border border-outline-variant text-on-surface font-label-md text-label-md rounded-lg py-2 px-4 flex items-center gap-2 hover:bg-surface-container-low transition-colors shadow-soft-focus">
          <span className="material-symbols-outlined">download</span>
          Xuất báo cáo
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-soft-focus border border-outline-variant/50 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-4xl text-primary-container">payments</span>
          </div>
          <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-2">Doanh thu hàng tháng</p>
          <div className="flex items-baseline gap-2">
            <h3 className="font-headline-md text-headline-md text-on-background">{stats.monthlyRevenue.toLocaleString()} ₫</h3>
            {stats.revenueGrowth >= 0 ? (
              <span className="font-label-sm text-label-sm text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center">
                <span className="material-symbols-outlined text-[14px]">arrow_upward</span> {stats.revenueGrowth.toFixed(1)}%
              </span>
            ) : (
              <span className="font-label-sm text-label-sm text-red-600 bg-red-50 px-2 py-0.5 rounded-full flex items-center">
                <span className="material-symbols-outlined text-[14px]">arrow_downward</span> {Math.abs(stats.revenueGrowth).toFixed(1)}%
              </span>
            )}
          </div>
        </div>
        
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-soft-focus border border-outline-variant/50 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-4xl text-primary-container">meeting_room</span>
          </div>
          <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-2">Tỷ lệ lấp đầy</p>
          <div className="flex items-baseline gap-2">
            <h3 className="font-headline-md text-headline-md text-on-background">{stats.occupancyRate.toFixed(1)}%</h3>
            <span className="font-body-sm text-body-sm text-on-surface-variant">{stats.occupiedRooms}/{stats.totalRooms} Phòng</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-soft-focus border border-outline-variant/50 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-4xl text-primary-container">groups</span>
          </div>
          <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-2">Khách thuê đang ở</p>
          <div className="flex items-baseline gap-2">
            <h3 className="font-headline-md text-headline-md text-on-background">{stats.activeTenants}</h3>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-soft-focus border border-outline-variant/50 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-4xl text-error">warning</span>
          </div>
          <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-2">Hóa đơn chưa thanh toán</p>
          <div className="flex items-baseline gap-2">
            <h3 className="font-headline-md text-headline-md text-error">{stats.unpaidInvoices}</h3>
            {stats.unpaidInvoices > 0 && <span className="font-body-sm text-body-sm text-on-surface-variant">Cần chú ý</span>}
          </div>
        </div>
      </div>

      {/* Bento Grid: Charts & Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {/* Revenue Chart */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-soft-focus border border-outline-variant/50 lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline-sm text-headline-sm text-on-background">Xu hướng doanh thu</h3>
            <select className="bg-surface text-on-surface font-body-sm text-body-sm border border-outline-variant rounded-md px-3 py-1 focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none">
              <option>6 Tháng qua</option>
            </select>
          </div>
          
          <div className="h-64 w-full flex items-end justify-between gap-2 px-2 pb-6 relative">
            <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-xs text-outline font-body-sm pr-2 border-r border-outline-variant/30 w-16 text-right">
              <span>{maxRevenue > 1000000 ? (maxRevenue / 1000000).toFixed(0) + 'tr' : maxRevenue.toLocaleString()} ₫</span>
              <span>{maxRevenue > 1000000 ? ((maxRevenue * 0.66) / 1000000).toFixed(0) + 'tr' : (maxRevenue * 0.66).toLocaleString()} ₫</span>
              <span>{maxRevenue > 1000000 ? ((maxRevenue * 0.33) / 1000000).toFixed(0) + 'tr' : (maxRevenue * 0.33).toLocaleString()} ₫</span>
              <span>0</span>
            </div>
            <div className="absolute left-16 right-0 top-0 bottom-6 flex flex-col justify-between z-0">
              <div className="w-full border-t border-outline-variant/20 h-0"></div>
              <div className="w-full border-t border-outline-variant/20 h-0"></div>
              <div className="w-full border-t border-outline-variant/20 h-0"></div>
              <div className="w-full border-t border-outline-variant/50 h-0"></div>
            </div>
            
            <div className="ml-16 w-full h-full flex items-end justify-around z-10">
              {trendData.map((item, index) => (
                <div key={index} className="w-1/8 bg-primary-container rounded-t hover:opacity-80 transition-opacity cursor-pointer relative group flex-1 mx-2" style={{ height: getBarHeight(item.revenue) }}>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                    {item.revenue.toLocaleString()} ₫
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-around text-outline text-xs font-body-sm pl-16 mt-2">
            {trendData.map((item, index) => (
              <span key={index} className={index === trendData.length - 1 ? "font-semibold text-primary-container" : ""}>
                Thg {item.month.split('/')[0]}
              </span>
            ))}
          </div>
        </div>

        {/* Notifications Placeholder */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-soft-focus border border-outline-variant/50 lg:col-span-1 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline-sm text-headline-sm text-on-background">Thông báo</h3>
            <a className="text-primary-container font-label-sm text-label-sm hover:underline" href="#">Đánh dấu đã đọc tất cả</a>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
             <span className="material-symbols-outlined text-[48px] mb-2 opacity-50">notifications_off</span>
             <p className="text-sm">Chưa có thông báo nào</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter pb-xl">
        {/* Occupancy Trend Chart */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-soft-focus border border-outline-variant/50">
          <h3 className="font-headline-sm text-headline-sm text-on-background mb-6">Xu hướng lấp đầy</h3>
          <div className="h-48 w-full relative">
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 400 150">
              <defs>
                <linearGradient id="areaGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.3"></stop>
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity="0"></stop>
                </linearGradient>
              </defs>
              <line stroke="#e2e8f0" strokeDasharray="4" x1="0" x2="400" y1="25" y2="25"></line>
              <line stroke="#e2e8f0" strokeDasharray="4" x1="0" x2="400" y1="75" y2="75"></line>
              <line stroke="#e2e8f0" strokeDasharray="4" x1="0" x2="400" y1="125" y2="125"></line>
              
              <path fill="none" stroke="#4f46e5" strokeWidth="2" d="M0,100 Q50,110 100,90 T200,60 T300,50 T400,20"></path>
              <path fill="url(#areaGradient)" opacity="0.2" d="M0,100 Q50,110 100,90 T200,60 T300,50 T400,20 L400,150 L0,150 Z"></path>
              
              <circle cx="100" cy="90" fill="#ffffff" r="4" stroke="#4f46e5" strokeWidth="2"></circle>
              <circle cx="200" cy="60" fill="#ffffff" r="4" stroke="#4f46e5" strokeWidth="2"></circle>
              <circle cx="300" cy="50" fill="#ffffff" r="4" stroke="#4f46e5" strokeWidth="2"></circle>
              <circle cx="400" cy="20" fill="#4f46e5" r="4"></circle>
            </svg>
          </div>
        </div>

        {/* Contracts Expiring Soon Table */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-soft-focus border border-outline-variant/50 overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-headline-sm text-headline-sm text-on-background">Hợp đồng sắp hết hạn (30 ngày)</h3>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-variant transition-colors text-on-surface-variant">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/50">
                  <th className="pb-3 font-label-md text-label-md text-on-surface-variant">Khách thuê</th>
                  <th className="pb-3 font-label-md text-label-md text-on-surface-variant">Phòng</th>
                  <th className="pb-3 font-label-md text-label-md text-on-surface-variant">Ngày hết hạn</th>
                  <th className="pb-3 font-label-md text-label-md text-on-surface-variant">Hành động</th>
                </tr>
              </thead>
              <tbody className="font-body-sm text-body-sm">
                {expiringContracts.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-gray-500">
                      Không có hợp đồng nào sắp hết hạn.
                    </td>
                  </tr>
                ) : (
                  expiringContracts.map((contract) => (
                    <tr key={contract.contractId} className="border-b border-outline-variant/30 hover:bg-surface-container-low transition-colors h-[56px]">
                      <td className="font-medium text-on-background">{contract.tenantName}</td>
                      <td className="text-on-surface-variant">{contract.roomNumber}</td>
                      <td className="text-error font-medium">
                        {contract.daysRemaining === 0 ? 'Hôm nay' : `Trong ${contract.daysRemaining} ngày`} ({new Date(contract.endDate).toLocaleDateString('vi-VN')})
                      </td>
                      <td>
                        <button className="text-primary-container font-label-sm hover:underline">Gia hạn</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
