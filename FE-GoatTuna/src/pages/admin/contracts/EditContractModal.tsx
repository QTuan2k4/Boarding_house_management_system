import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Contract, ContractCreate } from '@/services/contractAPI';
import { UtilityService } from '@/services/utilityServiceAPI';

interface EditContractModalProps {
  isOpen: boolean;
  onClose: () => void;
  contract: Contract;
  allServices: UtilityService[];
  onSubmit: (id: number, data: ContractCreate) => Promise<void>;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

const EditContractModal: React.FC<EditContractModalProps> = ({ isOpen, onClose, contract, allServices, onSubmit }) => {
  const formik = useFormik({
    initialValues: {
      startDate: contract.startDate,
      endDate: contract.endDate,
      deposit: contract.deposit,
      serviceIds: contract.serviceIds || [],
      meterReadings: contract.meterReadings || [],
    },
    validationSchema: Yup.object({
      startDate: Yup.string().required('Vui lòng chọn ngày bắt đầu'),
      endDate: Yup.string().required('Vui lòng chọn ngày kết thúc'),
      deposit: Yup.number().required('Vui lòng nhập tiền cọc').min(0, 'Tiền cọc không được âm'),
    }),
    onSubmit: async (values) => {
      // Validate readings logic if needed
      await onSubmit(contract.id, {
        tenantId: contract.tenantId,
        roomId: contract.roomId,
        startDate: values.startDate,
        endDate: values.endDate,
        deposit: values.deposit,
        serviceIds: values.serviceIds,
        meterReadings: values.meterReadings,
      });
    },
  });

  if (!isOpen) return null;

  const handleServiceToggle = (serviceId: number) => {
    const currentServiceIds = formik.values.serviceIds;
    if (currentServiceIds.includes(serviceId)) {
      formik.setFieldValue('serviceIds', currentServiceIds.filter(id => id !== serviceId));
      formik.setFieldValue('meterReadings', formik.values.meterReadings.filter(r => r.serviceId !== serviceId));
    } else {
      formik.setFieldValue('serviceIds', [...currentServiceIds, serviceId]);
      
      const serviceInfo = allServices.find(s => s.id === serviceId);
      if (serviceInfo && (serviceInfo.name.toLowerCase().includes('điện') || serviceInfo.name.toLowerCase().includes('nước'))) {
        formik.setFieldValue('meterReadings', [
          ...formik.values.meterReadings,
          { serviceId, indicator: 0 }
        ]);
      }
    }
  };

  const handleReadingChange = (serviceId: number, indicatorStr: string) => {
    const indicator = parseInt(indicatorStr) || 0;
    const currentReadings = formik.values.meterReadings;
    const existingIndex = currentReadings.findIndex(r => r.serviceId === serviceId);
    
    if (existingIndex >= 0) {
      const newReadings = [...currentReadings];
      newReadings[existingIndex] = { serviceId, indicator };
      formik.setFieldValue('meterReadings', newReadings);
    } else {
      formik.setFieldValue('meterReadings', [...currentReadings, { serviceId, indicator }]);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center p-6 border-b border-slate-100">
          <h3 className="font-bold text-xl text-slate-800">Cập nhật hợp đồng #{contract.id}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-rose-500 transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <form onSubmit={formik.handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Ngày bắt đầu *</label>
              <input
                type="date"
                name="startDate"
                value={formik.values.startDate}
                onChange={formik.handleChange}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
              {formik.touched.startDate && formik.errors.startDate && (
                <div className="text-rose-500 text-xs mt-1">{formik.errors.startDate as string}</div>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Ngày kết thúc *</label>
              <input
                type="date"
                name="endDate"
                value={formik.values.endDate}
                onChange={formik.handleChange}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
              {formik.touched.endDate && formik.errors.endDate && (
                <div className="text-rose-500 text-xs mt-1">{formik.errors.endDate as string}</div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Tiền cọc (VND) *</label>
            <input
              type="number"
              name="deposit"
              value={formik.values.deposit}
              onChange={formik.handleChange}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
            {formik.touched.deposit && formik.errors.deposit && (
              <div className="text-rose-500 text-xs mt-1">{formik.errors.deposit as string}</div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Dịch vụ đăng ký</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {allServices.map(service => {
                const isSelected = formik.values.serviceIds.includes(service.id);
                return (
                  <div 
                    key={service.id} 
                    className={`border rounded-xl p-3 cursor-pointer transition-all ${isSelected ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 bg-white hover:border-indigo-200'}`}
                    onClick={() => handleServiceToggle(service.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded border flex items-center justify-center ${isSelected ? 'bg-indigo-500 border-indigo-500' : 'border-slate-300'}`}>
                        {isSelected && <span className="material-symbols-outlined text-white text-[14px]">check</span>}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-slate-800 text-sm">{service.name}</p>
                        <p className="text-xs text-slate-500">{formatCurrency(service.unitPrice)}/{service.unit}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {formik.values.serviceIds.some(id => {
            const service = allServices.find(s => s.id === id);
            return service && (service.name.toLowerCase().includes('điện') || service.name.toLowerCase().includes('nước'));
          }) && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Chỉ số đồng hồ ban đầu</label>
              <div className="space-y-3">
                {formik.values.serviceIds.map(id => {
                  const service = allServices.find(s => s.id === id);
                  if (service && (service.name.toLowerCase().includes('điện') || service.name.toLowerCase().includes('nước'))) {
                    const reading = formik.values.meterReadings.find(r => r.serviceId === id)?.indicator || 0;
                    return (
                      <div key={id} className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-200">
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-slate-600 shadow-sm">
                          <span className="material-symbols-outlined text-[16px]">
                            {service.name.toLowerCase().includes('điện') ? 'electric_bolt' : 'water_drop'}
                          </span>
                        </div>
                        <span className="flex-1 font-medium text-sm text-slate-700">Chỉ số {service.name.toLowerCase()}</span>
                        <input
                          type="number"
                          value={reading}
                          onChange={(e) => handleReadingChange(id, e.target.value)}
                          className="w-24 px-3 py-1 border border-slate-300 rounded-lg text-center"
                        />
                      </div>
                    );
                  }
                  return null;
                })}
              </div>
            </div>
          )}
        </form>

        <div className="flex justify-end gap-3 p-6 border-t border-slate-100 bg-slate-50">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-xl text-slate-600 font-medium hover:bg-slate-200 transition-colors"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={() => formik.handleSubmit()}
            disabled={formik.isSubmitting}
            className="px-6 py-2 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            {formik.isSubmitting ? 'Đang lưu...' : 'Lưu thay đổi'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditContractModal;
