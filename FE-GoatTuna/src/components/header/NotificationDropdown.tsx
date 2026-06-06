import React, { useState, useEffect } from 'react';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { Badge, IconButton, Popover, CircularProgress, Typography } from '@mui/material';
import { notificationAPI, Notification } from '@/services/notificationAPI';

import { useSnackbar } from 'notistack';

export default function NotificationDropdown() {
  const [unreadCount, setUnreadCount] = useState(0);
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(false);

  const { enqueueSnackbar } = useSnackbar();
  
  const fetchUnreadCount = async () => {
    try {
      const count = await notificationAPI.getUnreadCount();
      setUnreadCount(count);
    } catch (error) {
      console.error('Failed to fetch unread count', error);
    }
  };

  useEffect(() => {
    fetchUnreadCount();
    // Poll every 30 seconds
    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
    setLoading(true);
    try {
      const res = await notificationAPI.getMyNotifications(0, 10);
      const data = (res as any).data || res;
      setNotifications(data.content || data);
    } catch (error) {
      enqueueSnackbar('Lỗi tải thông báo', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMarkAsRead = async (id: number) => {
    try {
      await notificationAPI.markAsRead(id);
      setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Failed to mark as read', error);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await notificationAPI.markAllAsRead();
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error('Failed to mark all as read', error);
    }
  };

  const open = Boolean(anchorEl);
  const id = open ? 'notification-popover' : undefined;

  return (
    <>
      <IconButton aria-describedby={id} onClick={handleClick} size="small">
        <Badge badgeContent={unreadCount} color="error">
          <NotificationsIcon sx={{ color: 'action.active', width: 20, height: 20 }} />
        </Badge>
      </IconButton>
      
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        PaperProps={{
          sx: { width: 350, maxHeight: 400, mt: -1, ml: 1 }
        }}
      >
        <div className="flex justify-between items-center p-3 border-b border-gray-200">
          <Typography variant="subtitle1" fontWeight="bold">Thông báo</Typography>
          <button 
            className="text-xs text-blue-600 hover:underline"
            onClick={handleMarkAllAsRead}
          >
            Đánh dấu đã đọc tất cả
          </button>
        </div>
        
        <div className="overflow-y-auto max-h-[300px]">
          {loading ? (
            <div className="flex justify-center p-4">
              <CircularProgress size={24} />
            </div>
          ) : notifications.length === 0 ? (
            <div className="p-8 text-center text-gray-500 text-sm">
              Không có thông báo nào.
            </div>
          ) : (
            notifications.map((notif) => (
              <div 
                key={notif.id} 
                className={`p-3 border-b border-gray-100 hover:bg-gray-50 transition cursor-pointer flex flex-col gap-1 ${!notif.isRead ? 'bg-blue-50/50' : ''}`}
                onClick={() => {
                  if (!notif.isRead) handleMarkAsRead(notif.id);
                }}
              >
                <div className="flex justify-between items-start">
                  <span className={`text-sm ${!notif.isRead ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                    {notif.title}
                  </span>
                  {!notif.isRead && <span className="w-2 h-2 rounded-full bg-blue-600 mt-1"></span>}
                </div>
                <p className={`text-xs ${!notif.isRead ? 'text-gray-700' : 'text-gray-500'} line-clamp-2`}>
                  {notif.content}
                </p>
                <span className="text-[10px] text-gray-400 mt-1">
                  {new Date(notif.createdAt).toLocaleString('vi-VN')}
                </span>
              </div>
            ))
          )}
        </div>
      </Popover>
    </>
  );
}
