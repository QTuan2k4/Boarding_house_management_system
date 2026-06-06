import * as React from 'react';
import { useState, useEffect } from 'react';
import { Avatar, Tooltip } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import dashboard_svg from '@/assets/icons/dashboard.svg';

import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '@/app/store';
import { capitalize } from '@/utils/functions';
import LogoutIcon from '@mui/icons-material/Logout';
import { logoutAsync } from '@/features/auth/authSlice';
import NotificationDropdown from './NotificationDropdown';

export default function Header() {
  const [activeItem, setActiveItem] = useState<number | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();

  const emailRef = React.useRef<HTMLSpanElement | null>(null);
  const [isTruncated, setIsTruncated] = useState(false);
  useEffect(() => {
    if (emailRef.current) {
      setIsTruncated(emailRef.current.scrollWidth > emailRef.current.clientWidth);
    }
  }, [user?.username]);
  const handleItemClick = (index: number, path: string) => {
    setActiveItem(index);
    navigate(path);
  };

  useEffect(() => {
    if (location.pathname === '/admin/dashboard') {
      setActiveItem(0);
    }
  }, [location.pathname]);

  const menuItems = [
    {
      icon: dashboard_svg,
      text: 'Dashboard',
      key: 'dashboard',
      path: '/admin/dashboard',
    },
    {
      icon: dashboard_svg, // Placeholder icon
      text: 'Quản lý Hóa đơn',
      key: 'invoices',
      path: '/admin/invoices',
    },
    {
      icon: dashboard_svg, // Placeholder icon
      text: 'Gửi Thông báo',
      key: 'notifications',
      path: '/admin/notifications',
    }
  ];

  return (
    <header className="bg-customBackground flex flex-col justify-between w-60 min-h-screen">
      <div className="mx-auto flex flex-col py-2">
        <div className="h-[70px] flex items-center gap-2">
          <img
            src="/images/tma-logo.png"
            alt="logo TMA"
            loading="lazy"
            onClick={() => navigate('/admin/dashboard')}
            className="cursor-pointer"
          />
          <div className="flex flex-col gap-1">
            <span className="font-semibold text-base text-blue">Room</span>
            <span className="font-normal text-xs">Management System</span>
          </div>
        </div>
        <React.Fragment>
          <div className="flex flex-col gap-3">
            {menuItems.map((item, index) => (
              <React.Fragment key={item.key}>
                <div
                  className={`flex gap-3 h-9 items-center cursor-pointer py-2 px-3 hover:!bg-[#2563EB1F] hover:!rounded-md ${
                    activeItem === index ? '!bg-[#2563EB1F] !text-blue !rounded-md' : ''
                  }`}
                  onClick={() => {
                    if (item.path) {
                      handleItemClick(index, item.path);
                    }
                  }}
                >
                  <div className="flex items-center gap-1">
                    <img
                      src={item.icon}
                      alt={item.text}
                      className={`w-5 h-5 flex ${activeItem === index ? 'text-[#2563EB]' : ''}`}
                    />
                  </div>
                  <div
                    className={`${
                      activeItem === index
                        ? 'text-blue font-semibold'
                        : 'text-secondary font-medium'
                    } text-sm`}
                  >
                    {item.text}
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </React.Fragment>
      </div>
      {/* authentication */}
      <div className="flex flex-row items-center justify-between p-2 gap-2">
        <div
          className="flex flex-row items-center gap-2 flex-1 min-w-0 p-1"
        >
          <Avatar src="/static/images/avatar/1.jpg" alt="avatar">
            {user?.username?.charAt(0).toUpperCase()}
          </Avatar>
          <div className="flex flex-col flex-1 min-w-0">
            {isTruncated ? (
              <Tooltip title={user?.username}>
                <span ref={emailRef} className="truncate text-sm text-black font-medium block">
                  {user?.username}
                </span>
              </Tooltip>
            ) : (
              <span ref={emailRef} className="truncate text-sm text-black font-medium block">
                {user?.username}
              </span>
            )}
            <div className="text-sm text-tertiary truncate">
              <span>{user?.role ? capitalize(user.role) : 'User'}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <NotificationDropdown />
          
          <Tooltip title="Logout">
            <button
              className="w-7 h-7 flex-shrink-0 flex items-center justify-center rounded-full hover:bg-gray-200 transition"
              onClick={() => dispatch(logoutAsync())}
            >
              <LogoutIcon sx={{ width: 20, height: 20, color: 'action.active' }} />
            </button>
          </Tooltip>
        </div>
      </div>
    </header>
  );
}
