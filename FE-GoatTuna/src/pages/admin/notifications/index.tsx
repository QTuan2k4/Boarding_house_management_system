import React, { useState } from 'react';
import { notificationAPI } from '@/services/notificationAPI';
import { useSnackbar } from 'notistack';

export default function AdminNotificationsPage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [type, setType] = useState('GENERAL');
  const [targetType, setTargetType] = useState<'ALL' | 'SPECIFIC'>('ALL');
  const [userId, setUserId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ title?: string; content?: string; userId?: string }>({});

  const { enqueueSnackbar } = useSnackbar();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate
    const newErrors: any = {};
    if (!title.trim()) newErrors.title = 'Tiêu đề không được để trống';
    if (!content.trim()) newErrors.content = 'Nội dung không được để trống';
    if (targetType === 'SPECIFIC' && !userId.trim()) newErrors.userId = 'Vui lòng nhập ID người dùng';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setErrors({});
    setIsSubmitting(true);

    try {
      await notificationAPI.sendNotification({
        title,
        content,
        type,
        userId: targetType === 'SPECIFIC' ? Number(userId) : null
      });
      enqueueSnackbar('Đã gửi thông báo thành công', { variant: 'success' });
      setTitle('');
      setContent('');
      setTargetType('ALL');
      setUserId('');
    } catch (error) {
      console.error('Failed to send notification', error);
      enqueueSnackbar('Gửi thông báo thất bại', { variant: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-margin-mobile md:p-gutter max-w-container-max mx-auto w-full space-y-gutter">
      <div className="mb-6">
        <h2 className="font-display-lg text-on-background">Gửi thông báo (Broadcast)</h2>
        <p className="text-on-surface-variant font-body-md mt-1">Gửi thông báo cho toàn bộ khách thuê hoặc một người dùng cụ thể.</p>
      </div>

      <div className="bg-surface-container-lowest p-6 rounded-xl shadow-soft-focus border border-outline-variant/50 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="space-y-2">
            <label className="font-label-md text-on-background block">Tiêu đề thông báo *</label>
            <input 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 bg-surface border border-outline-variant rounded-md focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none"
              placeholder="Nhập tiêu đề..."
            />
            {errors.title && <span className="text-error text-sm">{errors.title}</span>}
          </div>

          <div className="space-y-2">
            <label className="font-label-md text-on-background block">Loại thông báo</label>
            <select 
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-4 py-2 bg-surface border border-outline-variant rounded-md focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none"
            >
              <option value="GENERAL">Thông báo chung (GENERAL)</option>
              <option value="BILLING">Hóa đơn/Thanh toán (BILLING)</option>
              <option value="CONTRACT">Hợp đồng (CONTRACT)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="font-label-md text-on-background block">Đối tượng nhận</label>
            <div className="flex gap-4 items-center">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="targetType"
                  value="ALL" 
                  checked={targetType === 'ALL'} 
                  onChange={() => setTargetType('ALL')}
                  className="accent-primary-container" 
                />
                Tất cả người dùng
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="targetType"
                  value="SPECIFIC" 
                  checked={targetType === 'SPECIFIC'} 
                  onChange={() => setTargetType('SPECIFIC')}
                  className="accent-primary-container" 
                />
                Người dùng cụ thể
              </label>
            </div>
          </div>

          {targetType === 'SPECIFIC' && (
            <div className="space-y-2 animate-fade-in">
              <label className="font-label-md text-on-background block">ID Người dùng *</label>
              <input 
                type="number"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                className="w-full px-4 py-2 bg-surface border border-outline-variant rounded-md focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none"
                placeholder="Ví dụ: 1"
              />
              {errors.userId && <span className="text-error text-sm">{errors.userId}</span>}
            </div>
          )}

          <div className="space-y-2">
            <label className="font-label-md text-on-background block">Nội dung chi tiết *</label>
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
              className="w-full px-4 py-2 bg-surface border border-outline-variant rounded-md focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none resize-none"
              placeholder="Nhập nội dung thông báo..."
            />
            {errors.content && <span className="text-error text-sm">{errors.content}</span>}
          </div>

          <div className="pt-4 flex justify-end">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="bg-primary-container text-on-primary-container font-label-lg rounded-lg py-2 px-6 hover:bg-primary-container/90 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Đang gửi...' : 'Gửi Thông Báo'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
