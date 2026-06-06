import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { roomAPI, Room } from '@/services/roomAPI';
import RoomFormModal from './RoomFormModal';
import DeleteConfirmModal from './DeleteConfirmModal';
import { useToast } from '@/components/common/ToastNotification';

const RoomsPage = () => {
  const [keyword, setKeyword] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(0);
  const size = 10;

  // Debounce logic for keyword could be added here in real app
  
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const { data, isLoading } = useQuery({
    queryKey: ['rooms', keyword, status, page, size],
    queryFn: () => roomAPI.getRooms({ keyword, status, page, size }),
  });

  const createMutation = useMutation({
    mutationFn: roomAPI.createRoom,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
      setIsFormModalOpen(false);
      showToast('Thêm phòng thành công', 'success');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Có lỗi xảy ra khi thêm phòng';
      showToast(message, 'error');
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Room> }) => roomAPI.updateRoom(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
      setIsFormModalOpen(false);
      showToast('Cập nhật phòng thành công', 'success');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Có lỗi xảy ra khi cập nhật phòng';
      showToast(message, 'error');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: roomAPI.deleteRoom,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
      setIsDeleteModalOpen(false);
      showToast('Xóa phòng thành công', 'success');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Có lỗi xảy ra khi xóa phòng';
      showToast(message, 'error');
    }
  });

  const handleOpenForm = (room?: Room) => {
    setSelectedRoom(room || null);
    setIsFormModalOpen(true);
  };

  const handleOpenDelete = (room: Room) => {
    setSelectedRoom(room);
    setIsDeleteModalOpen(true);
  };

  const handleFormSubmit = (formData: Partial<Room>) => {
    if (selectedRoom) {
      updateMutation.mutate({ id: selectedRoom.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const rooms: Room[] = data?.content || [];
  const totalElements = data?.totalElements || 0;
  const totalPages = data?.totalPages || 0;

  const handleStatusFilter = (newStatus: string) => {
    setStatus(newStatus);
    setPage(0);
  };

  const getStatusStyle = (statusStr: string) => {
    switch (statusStr) {
      case 'AVAILABLE':
        return 'bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]';
      case 'OCCUPIED':
        return 'bg-[#DBEAFE] text-[#1E3A8A] border-[#BFDBFE]';
      case 'MAINTENANCE':
        return 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]';
      default:
        return 'bg-surface-container-high text-on-surface-variant border-outline-variant';
    }
  };

  const getStatusLabel = (statusStr: string) => {
    switch (statusStr) {
      case 'AVAILABLE': return 'TRỐNG';
      case 'OCCUPIED': return 'ĐÃ THUÊ';
      case 'MAINTENANCE': return 'BẢO TRÌ';
      default: return statusStr;
    }
  };

  return (
    <div className="flex-1 p-margin-mobile md:p-gutter max-w-container-max mx-auto w-full">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-display-lg-mobile md:font-display-lg text-on-surface mb-1">Quản lý phòng</h2>
          <p className="font-body-md text-on-surface-variant">Quản lý danh sách phòng, giá thuê và tình trạng lấp đầy.</p>
        </div>
        <button 
          onClick={() => handleOpenForm()}
          className="bg-primary-container text-on-primary-container font-label-md text-label-md py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-[0_4px_6px_-1px_rgba(79,70,229,0.2)] hover:bg-primary-container/90 transition-colors w-full md:w-auto"
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
          Thêm phòng mới
        </button>
      </div>

      {/* Controls (Search & Filters) */}
      <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-soft-focus border border-outline-variant/20 mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant">search</span>
          <input 
            className="w-full pl-10 pr-4 py-2.5 bg-surface border border-outline-variant rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-body-sm transition-all placeholder:text-outline-variant" 
            placeholder="Tìm theo số phòng..." 
            type="text"
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value);
              setPage(0);
            }}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
          <button 
            onClick={() => handleStatusFilter('')}
            className={`whitespace-nowrap px-4 py-2 rounded-lg font-label-sm transition-colors border ${status === '' ? 'bg-primary-container text-on-primary-container border-primary-container' : 'bg-surface text-on-surface-variant border-outline-variant hover:bg-surface-container-low'}`}
          >
            Tất cả phòng
          </button>
          <button 
            onClick={() => handleStatusFilter('AVAILABLE')}
            className={`whitespace-nowrap px-4 py-2 rounded-lg font-label-sm transition-colors border ${status === 'AVAILABLE' ? 'bg-primary-container text-on-primary-container border-primary-container' : 'bg-surface text-on-surface-variant border-outline-variant hover:bg-surface-container-low'}`}
          >
            Trống
          </button>
          <button 
            onClick={() => handleStatusFilter('OCCUPIED')}
            className={`whitespace-nowrap px-4 py-2 rounded-lg font-label-sm transition-colors border ${status === 'OCCUPIED' ? 'bg-primary-container text-on-primary-container border-primary-container' : 'bg-surface text-on-surface-variant border-outline-variant hover:bg-surface-container-low'}`}
          >
            Đã thuê
          </button>
          <button 
            onClick={() => handleStatusFilter('MAINTENANCE')}
            className={`whitespace-nowrap px-4 py-2 rounded-lg font-label-sm transition-colors border ${status === 'MAINTENANCE' ? 'bg-primary-container text-on-primary-container border-primary-container' : 'bg-surface text-on-surface-variant border-outline-variant hover:bg-surface-container-low'}`}
          >
            Bảo trì
          </button>
        </div>
      </div>

      {/* Data Table Card */}
      <div className="bg-surface-container-lowest rounded-2xl shadow-soft-focus border border-outline-variant/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/20">
                <th className="font-label-md text-on-surface-variant py-4 px-6 font-semibold whitespace-nowrap">Số phòng</th>
                <th className="font-label-md text-on-surface-variant py-4 px-6 font-semibold whitespace-nowrap">Diện tích</th>
                <th className="font-label-md text-on-surface-variant py-4 px-6 font-semibold whitespace-nowrap">Giá/Tháng</th>
                <th className="font-label-md text-on-surface-variant py-4 px-6 font-semibold whitespace-nowrap">Trạng thái</th>
                <th className="font-label-md text-on-surface-variant py-4 px-6 font-semibold whitespace-nowrap">Mô tả</th>
                <th className="font-label-md text-on-surface-variant py-4 px-6 font-semibold whitespace-nowrap text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/20 bg-surface-container-lowest">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-on-surface-variant">Đang tải dữ liệu...</td>
                </tr>
              ) : rooms.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-on-surface-variant">Không tìm thấy phòng nào.</td>
                </tr>
              ) : (
                rooms.map((room: Room) => (
                  <tr key={room.id} className="hover:bg-surface-container-low/50 transition-colors group">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary font-semibold">
                          {room.roomNumber}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-body-sm text-on-surface-variant">{room.area ? `${room.area}m²` : 'N/A'}</td>
                    <td className="py-4 px-6 font-label-md text-on-surface">
                      {room.price ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(room.price) : 'N/A'}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusStyle(room.status)}`}>
                        {getStatusLabel(room.status)}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-body-sm text-outline-variant truncate max-w-[200px]" title={room.description}>
                      {room.description || 'Không có mô tả'}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity md:opacity-100">
                        <button 
                          onClick={() => handleOpenForm(room)}
                          className="w-8 h-8 rounded-lg text-outline hover:text-primary hover:bg-primary-container/10 flex items-center justify-center transition-colors" title="Sửa"
                        >
                          <span className="material-symbols-outlined text-[20px]">edit</span>
                        </button>
                        <button 
                          onClick={() => handleOpenDelete(room)}
                          className="w-8 h-8 rounded-lg text-outline hover:text-error hover:bg-error-container/20 flex items-center justify-center transition-colors" title="Xóa"
                        >
                          <span className="material-symbols-outlined text-[20px]">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        {!isLoading && rooms.length > 0 && (
          <div className="bg-surface border-t border-outline-variant/20 p-4 flex items-center justify-between">
            <span className="font-body-sm text-on-surface-variant">
              Hiển thị {page * size + 1} đến {Math.min((page + 1) * size, totalElements)} trong {totalElements} phòng
            </span>
            <div className="flex gap-1">
              <button 
                onClick={() => setPage(Math.max(0, page - 1))}
                disabled={page === 0}
                className="w-8 h-8 rounded-lg border border-outline-variant/50 flex items-center justify-center text-outline-variant hover:bg-surface-container hover:text-primary transition-colors disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[20px]">chevron_left</span>
              </button>
              
              <span className="flex items-center px-2 font-label-sm text-on-surface-variant">
                Trang {page + 1} / {totalPages}
              </span>

              <button 
                onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
                disabled={page >= totalPages - 1}
                className="w-8 h-8 rounded-lg border border-outline-variant/50 flex items-center justify-center text-outline-variant hover:bg-surface-container hover:text-primary transition-colors disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[20px]">chevron_right</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <RoomFormModal 
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={selectedRoom}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={() => selectedRoom && deleteMutation.mutate(selectedRoom.id)}
        message={`Bạn có chắc chắn muốn xoá phòng ${selectedRoom?.roomNumber}? Hành động này không thể hoàn tác.`}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
};

export default RoomsPage;
