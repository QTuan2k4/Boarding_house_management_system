import React, { useState, useEffect } from 'react';
import { invoiceAPI } from '@/services/invoiceAPI';
import { contractAPI, Contract } from '@/services/contractAPI';
import { utilityServiceAPI, UtilityService } from '@/services/utilityServiceAPI';
import { useSnackbar } from 'notistack';

interface CreateInvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const CreateInvoiceModal: React.FC<CreateInvoiceModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [services, setServices] = useState<UtilityService[]>([]);
  const [selectedContractId, setSelectedContractId] = useState<number | ''>('');
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().slice(0, 7) + '-01'); // YYYY-MM-01
  const [readings, setReadings] = useState<{ [serviceId: number]: number }>({});
  const [excludedServiceIds, setExcludedServiceIds] = useState<Set<number>>(new Set());
  const [submitting, setSubmitting] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    if (isOpen) {
      fetchData();
    }
  }, [isOpen]);

  // Reset when contract changes
  useEffect(() => {
    setReadings({});
    setExcludedServiceIds(new Set());
  }, [selectedContractId]);

  const fetchData = async () => {
    try {
      const [contractsData, servicesData] = await Promise.all([
        contractAPI.getContracts({ size: 100 }),
        utilityServiceAPI.getServices({ size: 100 })
      ]);
      setContracts(contractsData.content.filter(c => c.status === 'ACTIVE'));
      setServices(servicesData.content);
    } catch (error) {
      enqueueSnackbar('Lỗi khi tải dữ liệu', { variant: 'error' });
    }
  };

  const handleReadingChange = (serviceId: number, value: string) => {
    setReadings(prev => ({
      ...prev,
      [serviceId]: parseInt(value) || 0
    }));
  };

  const toggleServiceExclusion = (serviceId: number) => {
    setExcludedServiceIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(serviceId)) {
        newSet.delete(serviceId);
      } else {
        newSet.add(serviceId);
      }
      return newSet;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedContractId) {
      enqueueSnackbar('Vui lòng chọn phòng', { variant: 'warning' });
      return;
    }

    const serviceReadings = Object.entries(readings).map(([serviceId, newIndicator]) => ({
      serviceId: parseInt(serviceId),
      newIndicator
    }));

    try {
      setSubmitting(true);
      await invoiceAPI.createInvoice({
        contractId: Number(selectedContractId),
        invoiceDate,
        serviceReadings,
        excludedServiceIds: Array.from(excludedServiceIds)
      });
      enqueueSnackbar('Tạo hóa đơn thành công', { variant: 'success' });
      onSuccess();
      onClose();
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Lỗi khi tạo hóa đơn', { variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const selectedContract = contracts.find(c => c.id === Number(selectedContractId));
  
  // Find which services belong to the contract
  const contractServices = selectedContract?.serviceIds?.map(id => services.find(s => s.id === id)).filter(Boolean) as UtilityService[] || [];
  
  const variableServices = contractServices.filter(s => s.name.toLowerCase() === 'điện' || s.name.toLowerCase() === 'nước');
  const fixedServices = contractServices.filter(s => s.name.toLowerCase() !== 'điện' && s.name.toLowerCase() !== 'nước');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Tạo Hóa đơn mới</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto custom-scrollbar pr-2 flex-1">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tháng Thu Tiền</label>
            <input
              type="date"
              value={invoiceDate}
              onChange={(e) => setInvoiceDate(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Chọn Hợp đồng (Phòng)</label>
            <select
              value={selectedContractId}
              onChange={(e) => setSelectedContractId(e.target.value ? Number(e.target.value) : '')}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none bg-white"
              required
            >
              <option value="">-- Chọn Hợp đồng / Phòng --</option>
              {contracts.map(c => (
                <option key={c.id} value={c.id}>
                  P.{c.roomNumber} - {c.tenantName}
                </option>
              ))}
            </select>
          </div>

          {selectedContract && (
            <div className="space-y-4 mt-4">
              {variableServices.length > 0 && (
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 space-y-3">
                  <h3 className="text-sm font-semibold text-blue-900">Chỉ số Dịch vụ (Điện, Nước)</h3>
                  <p className="text-xs text-blue-600 mb-2">Chỉ số mới phải lớn hơn hoặc bằng chỉ số cũ.</p>
                  
                  {variableServices.map(service => {
                    const oldIndicator = selectedContract.meterReadings?.find(mr => mr.serviceId === service.id)?.indicator || 0;
                    return (
                      <div key={service.id} className="flex items-center gap-4">
                        <div className="flex-1 text-sm text-gray-700 font-medium">
                          {service.name}
                          <div className="text-xs text-gray-500 font-normal">Chỉ số cũ: {oldIndicator}</div>
                        </div>
                        <div className="flex-1">
                          <input
                            type="number"
                            placeholder="Chỉ số mới"
                            required
                            min={oldIndicator}
                            onChange={(e) => handleReadingChange(service.id, e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {fixedServices.length > 0 && (
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
                  <h3 className="text-sm font-semibold text-gray-800">Dịch vụ cố định</h3>
                  <p className="text-xs text-gray-500 mb-2">Bỏ tích nếu khách không sử dụng trong tháng này.</p>
                  
                  <div className="space-y-2">
                    {fixedServices.map(service => (
                      <label key={service.id} className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-gray-200">
                        <input 
                          type="checkbox" 
                          checked={!excludedServiceIds.has(service.id)}
                          onChange={() => toggleServiceExclusion(service.id)}
                          className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                        />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-700">{service.name}</div>
                          <div className="text-xs text-gray-500">{service.unitPrice.toLocaleString('vi-VN')} đ / {service.unit}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}
              
              {contractServices.length === 0 && (
                <div className="text-sm text-gray-500 italic p-4 bg-gray-50 rounded-xl border border-gray-200">
                  Hợp đồng không đăng ký dịch vụ nào. Hệ thống sẽ chỉ tính tiền phòng.
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={submitting}
              className={`px-5 py-2.5 text-sm font-medium text-white rounded-lg transition-colors flex items-center gap-2 ${
                submitting ? 'bg-indigo-400 cursor-not-allowed' : 'bg-[#3525cd] hover:bg-[#2d1eb3]'
              }`}
            >
              {submitting && <span className="material-symbols-outlined animate-spin text-[18px]">autorenew</span>}
              Lưu & Tính tiền
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateInvoiceModal;
