import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { utilityServiceAPI, UtilityService } from '@/services/utilityServiceAPI';
import ServiceFormModal from './ServiceFormModal';
import DeleteConfirmModal from '../rooms/DeleteConfirmModal'; // Reusing from rooms
import { useToast } from '@/components/common/ToastNotification';

const getIconForUnit = (unit: string) => {
  switch (unit.toLowerCase()) {
    case 'kwh':
      return { icon: 'electric_bolt', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    case 'm3':
      return { icon: 'water_drop', color: 'text-blue-600', bg: 'bg-blue-100' };
    case 'phong':
      return { icon: 'wifi', color: 'text-purple-600', bg: 'bg-purple-100' };
    case 'chiec':
      return { icon: 'directions_car', color: 'text-emerald-600', bg: 'bg-emerald-100' };
    case 'nguoi':
      return { icon: 'delete_sweep', color: 'text-rose-600', bg: 'bg-rose-100' };
    default:
      return { icon: 'category', color: 'text-slate-600', bg: 'bg-slate-100' };
  }
};

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
};

const formatDate = (dateString?: string) => {
  if (!dateString) return 'Chưa có';
  const date = new Date(dateString);
  return date.toLocaleDateString('vi-VN');
};

const ServicesPage = () => {
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<UtilityService | null>(null);

  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const { data, isLoading } = useQuery({
    queryKey: ['services', keyword, page, size],
    queryFn: () => utilityServiceAPI.getServices({ keyword, page, size }),
  });

  const createMutation = useMutation({
    mutationFn: utilityServiceAPI.createService,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
      setIsFormModalOpen(false);
      showToast('Thêm dịch vụ thành công', 'success');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Có lỗi xảy ra khi thêm dịch vụ';
      showToast(message, 'error');
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<UtilityService> }) => utilityServiceAPI.updateService(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
      setIsFormModalOpen(false);
      showToast('Cập nhật dịch vụ thành công', 'success');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Có lỗi xảy ra khi cập nhật dịch vụ';
      showToast(message, 'error');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: utilityServiceAPI.deleteService,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
      setIsDeleteModalOpen(false);
      showToast('Xóa dịch vụ thành công', 'success');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Có lỗi xảy ra khi xóa dịch vụ';
      showToast(message, 'error');
    }
  });

  const handleOpenForm = (service?: UtilityService) => {
    setSelectedService(service || null);
    setIsFormModalOpen(true);
  };

  const handleOpenDelete = (service: UtilityService) => {
    setSelectedService(service);
    setIsDeleteModalOpen(true);
  };

  const handleFormSubmit = (formData: Partial<UtilityService>) => {
    if (selectedService) {
      updateMutation.mutate({ id: selectedService.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const services: UtilityService[] = data?.content || [];
  const totalElements = data?.totalElements || 0;
  const totalPages = data?.totalPages || 0;

  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm h-16 flex items-center px-6 shrink-0">
        <div className="flex justify-between items-center w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-semibold text-slate-800">Quản lý Dịch vụ</h2>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative hidden sm:block">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-[20px]">search</span>
              <input 
                className="pl-10 pr-4 py-2 bg-slate-100 border border-slate-200 rounded-full text-sm text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none w-64 transition-all" 
                placeholder="Tìm kiếm dịch vụ..." 
                type="text"
                value={keyword}
                onChange={(e) => {
                  setKeyword(e.target.value);
                  setPage(0);
                }}
              />
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 p-6 max-w-7xl mx-auto w-full space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Thiết lập và điều chỉnh các danh mục phí thu hàng tháng.</p>
          </div>
          <button 
            onClick={() => handleOpenForm()}
            className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-sm hover:bg-indigo-700 hover:shadow transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">add_circle</span>
            Thêm dịch vụ mới
          </button>
        </div>

        {/* Bento Grid Stats - Show top 4 services as highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.slice(0, 4).map((service) => {
            const iconConfig = getIconForUnit(service.unit);
            return (
              <div key={service.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-lg ${iconConfig.bg} flex items-center justify-center ${iconConfig.color}`}>
                  <span className="material-symbols-outlined text-[28px]">{iconConfig.icon}</span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{service.name}</p>
                  <p className="text-xl font-bold text-slate-900">
                    {formatCurrency(service.unitPrice)} <span className="text-sm font-normal text-slate-500">/{service.unit}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Data Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white">
            <h3 className="font-semibold text-slate-800">Danh sách các loại dịch vụ</h3>
          </div>
          
          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="p-8 text-center text-outline flex items-center justify-center gap-2">
                 <span className="material-symbols-outlined animate-spin">progress_activity</span> Đang tải dữ liệu...
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                    <th className="px-6 py-4 font-semibold text-left">Tên dịch vụ</th>
                    <th className="px-6 py-4 font-semibold text-left">Đơn vị tính</th>
                    <th className="px-6 py-4 font-semibold text-left">Đơn giá hiện tại</th>
                    <th className="px-6 py-4 font-semibold text-left">Ngày cập nhật</th>
                    <th className="px-6 py-4 font-semibold text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {services.map((service) => {
                    const iconConfig = getIconForUnit(service.unit);
                    return (
                      <tr key={service.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full ${iconConfig.bg} flex items-center justify-center ${iconConfig.color}`}>
                              <span className="material-symbols-outlined text-[20px]">{iconConfig.icon}</span>
                            </div>
                            <span className="font-medium text-slate-900">{service.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
                            Theo {service.unit}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-semibold text-indigo-600">{formatCurrency(service.unitPrice)}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-slate-500">{formatDate(service.updatedAt)}</p>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              onClick={() => handleOpenForm(service)}
                              className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:border-indigo-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all" title="Sửa"
                            >
                              <span className="material-symbols-outlined text-[18px]">edit</span>
                            </button>
                            <button 
                              onClick={() => handleOpenDelete(service)}
                              className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:border-rose-600 hover:text-rose-600 hover:bg-rose-50 transition-all" title="Xóa"
                            >
                              <span className="material-symbols-outlined text-[18px]">delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {services.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-outline-variant font-body-md">
                        Không tìm thấy dịch vụ nào.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
          
          {totalPages > 1 && (
            <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between">
              <p className="text-sm text-slate-500">Hiển thị {services.length} trên tổng {totalElements} dịch vụ</p>
              <div className="flex gap-2">
                <button 
                  onClick={() => setPage(p => Math.max(0, p - 1))}
                  disabled={page === 0}
                  className="p-2 rounded border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button className="px-3 py-1 bg-indigo-600 text-white rounded text-sm font-medium">{page + 1}</button>
                <button 
                  onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                  disabled={page >= totalPages - 1}
                  className="p-2 rounded border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer / Help Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="bg-indigo-50 border border-indigo-100 text-indigo-900 p-8 rounded-xl relative overflow-hidden flex flex-col justify-center">
            <div className="relative z-10 space-y-3">
              <h4 className="text-lg font-bold text-indigo-900">Bạn cần hỗ trợ cấu hình?</h4>
              <p className="text-sm text-indigo-700 max-w-sm leading-relaxed">Mọi thay đổi về đơn giá sẽ chỉ áp dụng cho các hóa đơn tạo mới. Các hóa đơn cũ sẽ được giữ nguyên giá tại thời điểm tạo.</p>
            </div>
            <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-[160px] text-indigo-200 opacity-50 pointer-events-none" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
          </div>
          <div className="border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center p-8 text-center space-y-4 group hover:border-indigo-400 hover:bg-slate-50 transition-colors cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:text-indigo-500 group-hover:bg-indigo-100 transition-colors">
              <span className="material-symbols-outlined text-[32px]">history</span>
            </div>
            <div>
              <h4 className="font-semibold text-slate-800">Xem lịch sử thay đổi giá</h4>
              <p className="text-sm text-slate-500 mt-1">Tính năng đang được phát triển.</p>
            </div>
          </div>
        </div>
      </div>

      <ServiceFormModal 
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={selectedService}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={() => selectedService && deleteMutation.mutate(selectedService.id)}
        message={`Bạn có chắc chắn muốn xoá dịch vụ ${selectedService?.name}? Hành động này sẽ ảnh hưởng đến việc tạo hóa đơn trong tương lai.`}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
};

export default ServicesPage;
