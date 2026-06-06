import { useEffect, useState } from 'react';
import { contractAPI, Contract } from '@/services/contractAPI';
import { invoiceAPI, Invoice } from '@/services/invoiceAPI';
import { paymentAPI } from '@/services/paymentAPI';
import { roomAPI, Room } from '@/services/roomAPI';
import { notificationAPI, Notification } from '@/services/notificationAPI';
import { useSnackbar } from 'notistack';

// --- Helper functions ---

/** Calculate remaining time from now until endDate, returns human-readable Vietnamese string */
const getRemainingTime = (endDateStr: string): string => {
  const now = new Date();
  const end = new Date(endDateStr);
  const diffMs = end.getTime() - now.getTime();

  if (diffMs <= 0) return 'Đã hết hạn';

  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const months = Math.floor(totalDays / 30);
  const days = totalDays % 30;

  if (months > 0 && days > 0) return `Còn ${months} tháng ${days} ngày`;
  if (months > 0) return `Còn ${months} tháng`;
  return `Còn ${days} ngày`;
};

/** Calculate progress percentage of the contract duration elapsed */
const getContractProgress = (startDateStr: string, endDateStr: string): number => {
  const now = new Date().getTime();
  const start = new Date(startDateStr).getTime();
  const end = new Date(endDateStr).getTime();

  if (now >= end) return 100;
  if (now <= start) return 0;

  const totalDuration = end - start;
  const elapsed = now - start;
  return Math.round((elapsed / totalDuration) * 100);
};

/** Get color for progress bar based on remaining percentage */
const getProgressColor = (progress: number): string => {
  if (progress >= 90) return 'bg-red-500';
  if (progress >= 70) return 'bg-yellow-500';
  return 'bg-[#3525cd]';
};

/** Format notification timestamp to relative time string in Vietnamese */
const formatRelativeTime = (dateStr: string): string => {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMinutes < 1) return 'Vừa xong';
  if (diffMinutes < 60) return `${diffMinutes} phút trước`;
  if (diffHours < 24) return `${diffHours} giờ trước`;
  if (diffDays === 1) return 'Hôm qua';
  if (diffDays < 7) return `${diffDays} ngày trước`;
  return date.toLocaleDateString('vi-VN');
};

/** Get icon and color for notification type */
const getNotificationStyle = (type: string) => {
  switch (type?.toUpperCase()) {
    case 'PAYMENT':
      return { icon: 'payments', bgOuter: 'bg-red-50', bgIcon: 'bg-red-100', textIcon: 'text-red-500' };
    case 'CONTRACT':
      return { icon: 'assignment', bgOuter: 'bg-blue-50', bgIcon: 'bg-blue-100', textIcon: 'text-blue-600' };
    case 'MAINTENANCE':
      return { icon: 'build', bgOuter: 'bg-amber-50', bgIcon: 'bg-amber-100', textIcon: 'text-amber-600' };
    case 'INVOICE':
      return { icon: 'receipt_long', bgOuter: 'bg-green-50', bgIcon: 'bg-green-100', textIcon: 'text-green-600' };
    default:
      return { icon: 'notifications', bgOuter: 'bg-gray-50', bgIcon: 'bg-gray-100', textIcon: 'text-gray-600' };
  }
};

const UserDashboard = () => {
  const [contract, setContract] = useState<Contract | null>(null);
  const [latestInvoice, setLatestInvoice] = useState<Invoice | null>(null);
  const [room, setRoom] = useState<Room | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [contractsRes, invoicesRes] = await Promise.all([
          contractAPI.getMyContracts(),
          invoiceAPI.getMyInvoices()
        ]);
        if (contractsRes && contractsRes.length > 0) {
          // Ưu tiên lấy hợp đồng đang ACTIVE, nếu không có thì không hiển thị
          const activeContract = contractsRes.find((c: Contract) => c.status === 'ACTIVE') || null;
          setContract(activeContract);

          // Fetch room details for this contract
          if (activeContract?.roomId) {
            try {
              const roomRes = await roomAPI.getRoomById(activeContract.roomId);
              setRoom(roomRes);
            } catch (err) {
              console.error('Failed to fetch room details', err);
            }
          }
        }
        if (invoicesRes && invoicesRes.length > 0) {
          // Find the most recent UNPAID invoice, otherwise just take the first one
          const unpaid = invoicesRes.find((inv: Invoice) => inv.status === 'UNPAID');
          setLatestInvoice(unpaid || invoicesRes[0]);
        }

        // Fetch real notifications
        try {
          const notifRes = await notificationAPI.getMyNotifications(0, 5);
          if (notifRes && notifRes.content) {
            setNotifications(notifRes.content);
          }
        } catch (err) {
          console.error('Failed to fetch notifications', err);
        }
      } catch (error) {
        console.error('Failed to fetch user data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handlePayVNPay = async () => {
    if (!latestInvoice) return;
    try {
      setLoading(true);
      const res = await paymentAPI.createVNPayPayment(latestInvoice.id);
      if (res.paymentUrl) {
        window.location.href = res.paymentUrl;
      }
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Lỗi tạo thanh toán VNPay', { variant: 'error' });
      setLoading(false);
    }
  };

  // Calculate contract progress and remaining time from real data
  const contractProgress = contract ? getContractProgress(contract.startDate, contract.endDate) : 0;
  const remainingTime = contract ? getRemainingTime(contract.endDate) : 'Không có';
  const progressColor = getProgressColor(contractProgress);

  return (
    <div className="p-8 max-w-6xl animate-fade-in font-sans">
      
      {/* Header Info */}
      <div className="mb-8">
        <h2 className="text-gray-800 text-lg mb-2">Tổng quan</h2>
        <p className="text-gray-500 text-sm">Dưới đây là tóm tắt nhanh về hợp đồng thuê hiện tại và các hành động đang chờ xử lý.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Invoice Card & Contract Card */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Invoice Summary Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-8">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-red-50 rounded-full flex items-center justify-center text-red-500">
                  <span className="material-symbols-outlined text-[24px]">receipt_long</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">Hóa đơn mới nhất</h3>
                  <p className="text-gray-500 text-sm mt-0.5">
                    {latestInvoice ? new Date(latestInvoice.invoiceDate).toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' }) : 'Chưa có'}
                  </p>
                </div>
              </div>
              {latestInvoice?.status === 'UNPAID' ? (
                <span className="px-3 py-1 bg-red-50 text-red-600 text-xs font-semibold rounded-full tracking-wide">
                  CHƯA THANH TOÁN
                </span>
              ) : latestInvoice?.status === 'PAID' ? (
                <span className="px-3 py-1 bg-green-50 text-green-600 text-xs font-semibold rounded-full tracking-wide">
                  ĐÃ THANH TOÁN
                </span>
              ) : null}
            </div>
            
            <div className="mb-8">
              <p className="text-gray-500 text-sm mb-1">Tổng số tiền</p>
              <h2 className="text-3xl font-bold text-gray-900">
                {latestInvoice ? `${latestInvoice.totalAmount.toLocaleString()}đ` : '0đ'}
              </h2>
              <div className="flex items-center gap-2 mt-2 text-gray-500 text-sm">
                <span className="material-symbols-outlined text-[16px]">info</span>
                <span>Bao gồm tiền phòng và các phí dịch vụ.</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {latestInvoice?.status === 'UNPAID' && (
                <button 
                  onClick={handlePayVNPay}
                  disabled={loading}
                  className="flex items-center gap-2 bg-[#3525cd] text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-[#2d1eb3] transition-colors disabled:opacity-50"
                >
                  Thanh toán VNPay <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              )}
              <a href="/invoices" className="px-6 py-2.5 rounded-lg font-medium text-sm text-gray-700 border border-gray-300 hover:bg-gray-50 transition-colors">
                Xem chi tiết
              </a>
            </div>
          </div>

          {/* Contract Details Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-12 w-12 bg-blue-50 rounded-full flex items-center justify-center text-[#3525cd]">
                <span className="material-symbols-outlined text-[24px]">assignment</span>
              </div>
              <h3 className="font-semibold text-gray-900 text-lg">Hợp đồng thuê</h3>
            </div>
            
            <div className="mb-6 flex justify-between items-end">
              <div>
                <p className="text-gray-500 text-xs font-semibold tracking-wide mb-1 uppercase">Ngày kết thúc</p>
                {loading ? (
                  <div className="h-7 w-32 bg-gray-200 animate-pulse rounded"></div>
                ) : (
                  <p className="text-xl font-bold text-gray-900">{contract ? new Date(contract.endDate).toLocaleDateString('vi-VN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Không có'}</p>
                )}
              </div>
              {loading ? (
                <div className="h-5 w-24 bg-gray-200 animate-pulse rounded"></div>
              ) : (
                <span className={`text-sm font-semibold ${contractProgress >= 90 ? 'text-red-500' : contractProgress >= 70 ? 'text-yellow-600' : 'text-[#3525cd]'}`}>
                  {remainingTime}
                </span>
              )}
            </div>

            <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
              <div className={`${progressColor} h-2 rounded-full transition-all duration-500`} style={{ width: `${contractProgress}%` }}></div>
            </div>
            <div className="flex justify-between text-xs text-gray-400 mb-6">
              <span>{contract ? new Date(contract.startDate).toLocaleDateString('vi-VN') : ''}</span>
              <span>{contract ? new Date(contract.endDate).toLocaleDateString('vi-VN') : ''}</span>
            </div>

            <a href="/contracts" className="inline-flex items-center gap-2 text-[#3525cd] text-sm font-medium hover:underline">
              Xem hợp đồng PDF <span className="material-symbols-outlined text-[16px]">open_in_new</span>
            </a>
          </div>

        </div>

        {/* Right Column: Room Card & Notifications Card */}
        <div className="space-y-6">
          
          {/* Current Room Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-12 w-12 bg-blue-400 rounded-full flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-[24px]">bed</span>
              </div>
              <h3 className="font-semibold text-gray-900 text-lg">Phòng hiện tại</h3>
            </div>

            <div className="mb-6">
              <p className="text-gray-500 text-xs font-semibold tracking-wide mb-1 uppercase">Số phòng</p>
              {loading ? (
                <div className="h-8 w-24 bg-gray-200 animate-pulse rounded mb-2"></div>
              ) : (
                <p className="text-3xl font-bold text-gray-900 mb-1">{contract ? contract.roomNumber : '---'}</p>
              )}
              {loading ? (
                <div className="h-4 w-28 bg-gray-200 animate-pulse rounded"></div>
              ) : room ? (
                <p className="text-gray-500 text-sm">
                  {room.area ? `Diện tích: ${room.area} m²` : ''}
                </p>
              ) : null}
            </div>

            <hr className="border-gray-100 my-4" />

            <div>
              <p className="text-gray-500 text-xs font-semibold tracking-wide mb-1 uppercase">Giá thuê phòng</p>
              {loading ? (
                <div className="h-6 w-32 bg-gray-200 animate-pulse rounded"></div>
              ) : (
                <p className="text-gray-900 font-medium">
                  <span className="font-bold">{room ? room.price.toLocaleString() : (contract ? contract.deposit.toLocaleString() : '0')}đ</span> / tháng
                </p>
              )}
            </div>
          </div>

          {/* Notifications Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold text-gray-900 text-lg">Thông báo gần đây</h3>
            </div>
            
            <div className="space-y-4">
              {loading ? (
                // Skeleton loading
                <>
                  {[1, 2].map((i) => (
                    <div key={i} className="bg-gray-50 rounded-xl p-4 flex gap-4 animate-pulse">
                      <div className="h-8 w-8 bg-gray-200 rounded-full flex-shrink-0"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
                        <div className="h-3 w-full bg-gray-200 rounded"></div>
                      </div>
                    </div>
                  ))}
                </>
              ) : notifications.length > 0 ? (
                notifications.slice(0, 4).map((notif) => {
                  const style = getNotificationStyle(notif.type);
                  return (
                    <div key={notif.id} className={`${style.bgOuter} rounded-xl p-4 flex gap-4 ${!notif.isRead ? 'ring-1 ring-blue-200' : ''}`}>
                      <div className={`h-8 w-8 ${style.bgIcon} rounded-full flex-shrink-0 flex items-center justify-center ${style.textIcon} mt-1`}>
                        <span className="material-symbols-outlined text-[18px]">{style.icon}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1 gap-2">
                          <h4 className={`font-semibold text-gray-900 text-sm truncate ${!notif.isRead ? '' : ''}`}>{notif.title}</h4>
                          <span className="text-gray-500 text-xs flex-shrink-0">{formatRelativeTime(notif.createdAt)}</span>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                          {notif.content}
                        </p>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-6 text-gray-400">
                  <span className="material-symbols-outlined text-[40px] mb-2 block">notifications_off</span>
                  <p className="text-sm">Chưa có thông báo nào.</p>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
