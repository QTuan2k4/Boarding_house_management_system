import { useQuery } from '@tanstack/react-query';
import { contractAPI } from '@/services/contractAPI';
import { useNavigate } from 'react-router-dom';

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
    case 'TERMINATED': return 'Đã chấm dứt';
    default: return status;
  }
};

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('vi-VN');
};

const UserContractsPage = () => {
  const navigate = useNavigate();

  const { data: response, isLoading } = useQuery({
    queryKey: ['myContracts'],
    queryFn: () => contractAPI.getMyContracts(),
  });

  const contracts = response || [];

  return (
    <div className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Hợp đồng của tôi</h2>
        <p className="text-slate-500 mt-1">Danh sách các hợp đồng thuê phòng của bạn</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64 text-slate-500">
          <span className="material-symbols-outlined animate-spin mr-2">progress_activity</span>
          Đang tải dữ liệu...
        </div>
      ) : contracts.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
            <span className="material-symbols-outlined text-[32px]">description</span>
          </div>
          <h3 className="text-lg font-semibold text-slate-800">Chưa có hợp đồng nào</h3>
          <p className="text-slate-500 mt-2">Bạn hiện chưa có hợp đồng thuê phòng nào được ghi nhận trên hệ thống.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {contracts.map((contract) => (
            <div 
              key={contract.id} 
              className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all cursor-pointer flex flex-col"
              onClick={() => navigate(`/contracts/${contract.id}`)}
            >
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl flex items-center justify-center font-bold text-lg">
                      {contract.roomNumber}
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 text-lg">Phòng {contract.roomNumber}</h3>
                      <p className="text-sm text-slate-500">Mã HĐ: #{contract.id}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusStyle(contract.status)}`}>
                    {getStatusLabel(contract.status)}
                  </span>
                </div>

                <div className="space-y-3 mt-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Tiền cọc:</span>
                    <span className="font-medium text-slate-900">{formatCurrency(contract.deposit)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Thời hạn:</span>
                    <span className="font-medium text-slate-900">{formatDate(contract.startDate)} - {formatDate(contract.endDate)}</span>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex items-center justify-between text-indigo-600 font-medium text-sm group">
                Xem chi tiết
                <span className="material-symbols-outlined transform group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserContractsPage;
