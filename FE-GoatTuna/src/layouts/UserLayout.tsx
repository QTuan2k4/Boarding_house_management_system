import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutAsync } from '@/features/auth/authSlice';
import type { AppDispatch, RootState } from '@/app/store';
import NotificationDropdown from '@/components/header/NotificationDropdown';

const UserLayout = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state: RootState) => state.auth);
  const displayName = user?.fullName || user?.username || 'Khách thuê';

  const handleLogout = async () => {
    await dispatch(logoutAsync());
    navigate('/login');
  };

  const navItems = [
    { label: 'Tổng quan', icon: 'dashboard', path: '/dashboard' },
    { label: 'Thanh toán', icon: 'payments', path: '/invoices' },
    { label: 'Hợp đồng & Tài liệu', icon: 'description', path: '/contracts' },
    { label: 'Cài đặt', icon: 'settings', path: '/settings' },
  ];

  return (
    <div className="font-sans bg-[#F9FAFB] min-h-screen flex text-[#111827]">
      {/* Desktop SideNav */}
      <aside className="hidden md:flex flex-col h-full fixed left-0 w-[260px] bg-[#F3F4F6] py-8 px-4 border-r border-gray-200 z-10">
        <div className="mb-10 px-2">
          <h1 className="text-xl font-bold text-[#3525cd]">BHMS</h1>
          <p className="text-xs text-gray-500 mt-1">Cổng thông tin khách thuê</p>
        </div>

        <nav className="flex-1 space-y-1.5">
          {navItems.map((item) => {
            const isActive = location.pathname.includes(item.path);
            return (
              <a
                key={item.label}
                href={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                  isActive
                    ? 'bg-[#3525cd] text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.path);
                }}
              >
                <span className="material-symbols-outlined text-[20px]" style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>{item.icon}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="mt-auto space-y-2 pt-4">
          <button className="w-full bg-[#3525cd] text-white text-sm font-medium rounded-lg py-3 px-4 mb-2 hover:bg-[#2d1eb3] transition-colors shadow-sm">
            Gửi yêu cầu
          </button>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-200 transition-colors rounded-lg text-sm font-medium"
          >
            <span className="material-symbols-outlined text-[20px]">help_outline</span>
            <span>Trung tâm trợ giúp</span>
          </a>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-200 transition-colors rounded-lg text-sm font-medium"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-[260px] flex flex-col w-full min-h-screen">
        {/* Desktop TopNavBar */}
        <header className="hidden md:flex justify-between items-center w-full px-8 h-[80px] bg-white border-b border-gray-200 sticky top-0 z-10">
          <h2 className="text-xl font-semibold text-gray-800">Chào mừng quay trở lại, {displayName}</h2>
          <div className="flex items-center gap-6">
            <NotificationDropdown />
            <div className="h-6 w-px bg-gray-300"></div>
            <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => navigate('/settings')}>
              <div className="h-9 w-9 rounded-full bg-gray-200 overflow-hidden border border-gray-300">
                <img
                  alt="User Profile"
                  className="w-full h-full object-cover"
                  src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=E5E7EB&color=374151`}
                />
              </div>
              <span className="text-sm font-medium text-gray-700">{displayName}</span>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="flex-1 w-full bg-[#F9FAFB]">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default UserLayout;
