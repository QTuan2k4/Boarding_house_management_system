import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutAsync } from '@/features/auth/authSlice';
import type { AppDispatch, RootState } from '@/app/store';
import NotificationDropdown from '@/components/header/NotificationDropdown';

const AdminLayout = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state: RootState) => state.auth);
  const displayName = user?.fullName || user?.username || 'Quản trị viên';

  const handleLogout = async () => {
    await dispatch(logoutAsync());
    navigate('/login');
  };

  const navItems = [
    { label: 'Tổng quan', icon: 'dashboard', path: '/admin/dashboard' },
    { label: 'Quản lý phòng', icon: 'bed', path: '/admin/rooms' },
    { label: 'Hợp đồng & User', icon: 'description', path: '/admin/contracts' },
    { label: 'Quản lý dịch vụ', icon: 'settings_suggest', path: '/admin/services' },
    { label: 'Quản lý Hóa đơn', icon: 'payments', path: '/admin/invoices' },
    { label: 'Cài đặt', icon: 'settings', path: '/admin/settings' },
  ];

  return (
    <div className="font-body-md bg-surface min-h-screen flex text-on-surface">
      {/* Desktop SideNav */}
      <aside className="hidden md:flex flex-col h-full fixed left-0 w-[280px] bg-surface-container-low py-lg px-md space-y-base border-r border-outline-variant z-10">
        <div className="mb-xl">
          <h1 className="font-headline-sm text-headline-sm font-bold text-primary-container">BHMS</h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant">Quản lý nhà trọ</p>
        </div>
        
        <button className="bg-primary-container text-on-primary font-label-md text-label-md rounded-lg py-3 px-6 mb-md flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-sm">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
          Thêm bản ghi mới
        </button>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname.includes(item.path);
            return (
              <a
                key={item.label}
                href={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container font-semibold opacity-80 scale-[0.98]'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.path);
                }}
              >
                <span className="material-symbols-outlined" style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>{item.icon}</span>
                <span className="font-label-md text-label-md">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="mt-auto space-y-2 border-t border-outline-variant pt-4">
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-container-high transition-colors rounded-lg"
          >
            <span className="material-symbols-outlined">help</span>
            <span className="font-label-md text-label-md">Trung tâm trợ giúp</span>
          </a>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-error hover:bg-error-container transition-colors rounded-lg"
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="font-label-md text-label-md">Đăng xuất</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-[280px] flex flex-col w-full h-screen overflow-y-auto">
        {/* Mobile TopNavBar */}
        <header className="md:hidden flex justify-between items-center w-full px-gutter h-16 bg-surface shadow-sm z-20 sticky top-0">
          <h1 className="font-headline-md text-headline-md font-bold text-primary-container">BHMS</h1>
          <div className="flex items-center gap-4 text-on-surface-variant">
            <span className="material-symbols-outlined cursor-pointer hover:text-primary-container transition-colors">search</span>
            <span className="material-symbols-outlined cursor-pointer hover:text-primary-container transition-colors">menu</span>
          </div>
        </header>

        {/* Desktop Top Actions */}
        <div className="hidden md:flex justify-end items-center w-full px-gutter max-w-container-max mx-auto min-h-16 h-16 bg-surface shadow-sm sticky top-0 z-10">
          <div className="flex items-center gap-6 text-on-surface-variant">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
              <input
                className="pl-10 pr-4 py-2 border border-outline-variant rounded-full bg-surface-container-lowest focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all font-body-sm text-body-sm w-64"
                placeholder="Tìm kiếm..."
                type="text"
              />
            </div>
            <NotificationDropdown />
            <span className="material-symbols-outlined cursor-pointer hover:text-primary-container transition-colors">help_outline</span>
            <div className="flex items-center gap-2 cursor-pointer hover:opacity-85 transition-opacity" onClick={() => navigate('/admin/settings')}>
              <div className="h-8 w-8 rounded-full bg-surface-variant overflow-hidden border border-outline-variant">
                <img
                  alt="Manager Profile"
                  className="w-full h-full object-cover"
                  src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=4F46E5&color=ffffff`}
                />
              </div>
              <span className="hidden sm:inline font-label-md text-label-md text-on-surface">{displayName}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Page Content */}
        <div className="flex-1 w-full bg-surface">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
