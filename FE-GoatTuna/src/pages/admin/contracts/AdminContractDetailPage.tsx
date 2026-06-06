import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import { contractAPI } from '@/services/contractAPI';
import { utilityServiceAPI } from '@/services/utilityServiceAPI';
import { useSnackbar } from 'notistack';
import EditContractModal from './EditContractModal';

const getStatusStyle = (status: string) => {
  switch (status) {
    case 'ACTIVE':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'TERMINATED':
      return 'bg-rose-100 text-rose-800 border-rose-200';
    default:
      return 'bg-slate-100 text-slate-800 border-slate-200';
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'ACTIVE': return 'Đang hiệu lực';
    case 'TERMINATED': return 'Đã thanh lý';
    default: return status;
  }
};

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

const formatDate = (dateString?: string) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('vi-VN');
};

const AdminContractDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const queryClient = useQueryClient();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const { data: contractResponse, isLoading: isLoadingContract } = useQuery({
    queryKey: ['adminContract', id],
    queryFn: () => contractAPI.getContractById(Number(id)),
    enabled: !!id,
  });

  const { data: servicesResponse } = useQuery({
    queryKey: ['services'],
    queryFn: () => utilityServiceAPI.getServices({ page: 0, size: 100 }),
  });

  const contract = contractResponse;
  const allServices = servicesResponse?.content || [];

  const handleUpdateContract = async (contractId: number, data: any) => {
    try {
      await contractAPI.updateContract(contractId, data);
      enqueueSnackbar('Cập nhật hợp đồng thành công', { variant: 'success' });
      setIsEditModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ['adminContract', id] });
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Có lỗi xảy ra khi cập nhật', { variant: 'error' });
    }
  };

  if (isLoadingContract) {
    return (
      <div className="flex-1 flex justify-center items-center h-full min-h-[400px] text-slate-500">
        <span className="material-symbols-outlined animate-spin mr-2">progress_activity</span>
        Đang tải dữ liệu hợp đồng...
      </div>
    );
  }

  if (!contract) {
    return (
      <div className="flex-1 flex flex-col justify-center items-center h-full min-h-[400px]">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
          <span className="material-symbols-outlined text-[32px]">error</span>
        </div>
        <h3 className="text-lg font-semibold text-slate-800">Không tìm thấy hợp đồng</h3>
        <button 
          onClick={() => navigate('/admin/contracts')}
          className="mt-4 text-primary hover:text-primary/80 font-medium"
        >
          Quay lại danh sách
        </button>
      </div>
    );
  }

  const includedServices = allServices.filter(s => contract.serviceIds?.includes(s.id));

  return (
    <div className="flex-1 p-4 md:p-8 max-w-4xl mx-auto w-full">
      <div className="mb-6 flex flex-col md:flex-row md:items-center gap-4">
        <button 
          onClick={() => navigate('/admin/contracts')}
          className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Chi tiết Hợp đồng #{contract.id}</h2>
          <p className="text-slate-500 text-sm">Phòng {contract.roomNumber}</p>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getStatusStyle(contract.status)}`}>
            {getStatusLabel(contract.status)}
          </span>
          {contract.status === 'ACTIVE' && (
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="px-4 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-xl font-medium text-sm transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">edit</span>
              Sửa hợp đồng
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Header Section */}
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row justify-between gap-6">
          <div className="flex gap-4">
            <div className="w-14 h-14 bg-primary-container text-on-primary-container rounded-xl flex items-center justify-center font-bold text-2xl">
              {contract.roomNumber}
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">Người thuê đại diện</p>
              <p className="text-lg font-semibold text-slate-900">{contract.tenantName}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-2">
            <div>
              <p className="text-sm text-slate-500">Ngày bắt đầu</p>
              <p className="font-medium text-slate-900">{formatDate(contract.startDate)}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Ngày kết thúc</p>
              <p className="font-medium text-slate-900">{formatDate(contract.endDate)}</p>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-8">
          
          <section>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">payments</span>
              Thông tin tài chính
            </h3>
            <div className="bg-slate-50 rounded-xl p-4 flex flex-col md:flex-row gap-6 md:gap-12">
              <div>
                <p className="text-sm text-slate-500 mb-1">Tiền cọc đã đóng</p>
                <p className="text-xl font-bold text-emerald-600">{formatCurrency(contract.deposit)}</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">home_repair_service</span>
              Dịch vụ đăng ký
            </h3>
            
            {includedServices.length > 0 ? (
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="py-3 px-4 font-semibold">Tên dịch vụ</th>
                      <th className="py-3 px-4 font-semibold text-right">Đơn giá</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {includedServices.map(service => (
                      <tr key={service.id} className="hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-medium text-slate-900">
                          {service.name}
                        </td>
                        <td className="py-3 px-4 text-right text-slate-600">
                          {formatCurrency(service.unitPrice)} / {service.unit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-slate-500 italic">Không có đăng ký dịch vụ phát sinh nào.</p>
            )}
          </section>

          {contract.meterReadings && contract.meterReadings.length > 0 && (
            <section>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">speed</span>
                Chỉ số đồng hồ chốt cuối
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contract.meterReadings.map(reading => {
                  const serviceInfo = allServices.find(s => s.id === reading.serviceId);
                  return (
                    <div key={reading.serviceId} className="border border-slate-200 rounded-xl p-4 flex items-center justify-between bg-white">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                          <span className="material-symbols-outlined text-[20px]">
                            {serviceInfo?.name.toLowerCase().includes('điện') ? 'electric_bolt' : 'water_drop'}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{serviceInfo?.name || `Dịch vụ #${reading.serviceId}`}</p>
                          <p className="text-xs text-slate-500">Chỉ số hiện tại</p>
                        </div>
                      </div>
                      <div className="text-xl font-bold text-primary font-mono">
                        {reading.indicator}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

        </div>
      </div>

      <EditContractModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        contract={contract}
        allServices={allServices}
        onSubmit={handleUpdateContract}
      />
    </div>
  );
};

export default AdminContractDetailPage;
