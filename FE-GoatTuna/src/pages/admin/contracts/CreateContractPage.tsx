import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { contractAPI, ContractCreate } from '@/services/contractAPI';
import { userAPI, User } from '@/services/userAPI';
import { roomAPI, Room } from '@/services/roomAPI';
import { utilityServiceAPI, UtilityService } from '@/services/utilityServiceAPI';
import { useSnackbar } from 'notistack';

const CreateContractPage = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Data states
  const [users, setUsers] = useState<User[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [services, setServices] = useState<UtilityService[]>([]);

  // Form states
  const [selectedTenantId, setSelectedTenantId] = useState<number | null>(null);
  const [selectedRoomId, setSelectedRoomId] = useState<number | null>(null);
  const [selectedServiceIds, setSelectedServiceIds] = useState<number[]>([]);
  const [meterReadings, setMeterReadings] = useState<{serviceId: number, indicator: number}[]>([]);
  
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [deposit, setDeposit] = useState<number>(0);

  useEffect(() => {
    fetchUsers();
    fetchRooms();
    fetchServices();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await userAPI.getTenants({ size: 100 });
      setUsers(res.content);
    } catch (e) {
      enqueueSnackbar('Failed to load users', { variant: 'error' });
    }
  };

  const fetchRooms = async () => {
    try {
      // Fetch only available rooms. Assuming backend supports status filter or we filter frontend.
      const res = await roomAPI.getRooms({ size: 100, status: 'AVAILABLE' });
      // Depending on API support, filter here just in case
      setRooms(res.content.filter(r => r.status === 'AVAILABLE'));
    } catch (e) {
      enqueueSnackbar('Failed to load rooms', { variant: 'error' });
    }
  };

  const fetchServices = async () => {
    try {
      const res = await utilityServiceAPI.getServices({ size: 100 });
      setServices(res.content);
    } catch (e) {
      enqueueSnackbar('Failed to load services', { variant: 'error' });
    }
  };

  const toggleService = (serviceId: number) => {
    if (selectedServiceIds.includes(serviceId)) {
      setSelectedServiceIds(prev => prev.filter(id => id !== serviceId));
    } else {
      setSelectedServiceIds(prev => [...prev, serviceId]);
    }
  };

  const handleMeterChange = (serviceId: number, value: number) => {
    setMeterReadings(prev => {
      const existing = prev.find(p => p.serviceId === serviceId);
      if (existing) {
        return prev.map(p => p.serviceId === serviceId ? { ...p, indicator: value } : p);
      }
      return [...prev, { serviceId, indicator: value }];
    });
  };

  const getMeterValue = (serviceId: number) => {
    const existing = meterReadings.find(p => p.serviceId === serviceId);
    return existing ? existing.indicator : 0;
  };

  const nextStep = () => {
    if (currentStep === 1 && !selectedTenantId) {
      enqueueSnackbar('Vui lòng chọn người thuê', { variant: 'warning' });
      return;
    }
    if (currentStep === 2 && !selectedRoomId) {
      enqueueSnackbar('Vui lòng chọn phòng', { variant: 'warning' });
      return;
    }
    if (currentStep < 4) setCurrentStep(c => c + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(c => c - 1);
  };

  const handleFinish = async () => {
    if (!startDate || !endDate || !deposit) {
      enqueueSnackbar('Vui lòng điền đầy đủ thông tin thời hạn và tiền cọc', { variant: 'warning' });
      return;
    }

    setLoading(true);
    try {
      const payload: ContractCreate = {
        tenantId: selectedTenantId!,
        roomId: selectedRoomId!,
        startDate,
        endDate,
        deposit: Number(deposit),
        serviceIds: selectedServiceIds,
        meterReadings: meterReadings.filter(m => m.indicator > 0)
      };

      await contractAPI.createContract(payload);
      enqueueSnackbar('Tạo hợp đồng thành công!', { variant: 'success' });
      navigate('/admin/contracts');
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Có lỗi xảy ra khi tạo hợp đồng', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50 text-slate-900">
      <header className="h-16 flex justify-between items-center w-full px-gutter bg-white shadow-sm z-10">
        <h2 className="font-headline-sm text-headline-sm font-bold text-primary">Tạo hợp đồng mới</h2>
      </header>

      {/* Stepper */}
      <div className="bg-white border-b border-outline-variant/30 px-gutter py-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          {[1, 2, 3, 4].map(step => (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-base
                    ${currentStep === step ? 'bg-primary text-white ring-4 ring-primary-container/20' 
                      : currentStep > step ? 'bg-emerald-500 text-white' 
                      : 'bg-slate-200 text-slate-500'}`}
                >
                  {currentStep > step ? <span className="material-symbols-outlined text-sm">check</span> : step}
                </div>
                <span className={`text-label-sm ${currentStep === step ? 'font-semibold text-primary' : 'font-medium text-slate-500'}`}>
                  {step === 1 ? 'Người thuê' : step === 2 ? 'Chọn phòng' : step === 3 ? 'Dịch vụ & Chỉ số' : 'Thời hạn & Cọc'}
                </span>
              </div>
              {step < 4 && <div className="flex-1 h-px bg-outline-variant mx-md -mt-5"></div>}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-gutter bg-slate-50">
        <div className="max-w-4xl mx-auto pb-20">
          
          {/* Step 1: Chọn người thuê */}
          {currentStep === 1 && (
            <section className="space-y-lg">
              <div>
                <h3 className="font-headline-md text-headline-md mb-xs">Thông tin khách thuê</h3>
                <p className="text-body-md text-on-surface-variant">Tìm kiếm người dùng hiện có để thêm vào hợp đồng.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                {users.map(user => (
                  <div 
                    key={user.id} 
                    onClick={() => setSelectedTenantId(user.id)}
                    className={`p-md bg-white rounded-xl shadow-sm border-2 cursor-pointer transition-all flex items-center gap-md
                      ${selectedTenantId === user.id ? 'border-primary' : 'border-transparent hover:border-outline-variant'}`}
                  >
                    <div className="w-14 h-14 rounded-full bg-primary-container text-on-primary-container flex justify-center items-center font-bold text-xl uppercase">
                      {user.fullName ? user.fullName.substring(0, 2) : 'UK'}
                    </div>
                    <div className="flex-1">
                      <p className="font-label-md text-on-surface">{user.fullName}</p>
                      <p className="text-label-sm text-on-surface-variant">{user.phone}</p>
                    </div>
                    {selectedTenantId === user.id && (
                      <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Step 2: Chọn phòng */}
          {currentStep === 2 && (
            <section className="space-y-lg">
              <div>
                <h3 className="font-headline-md text-headline-md mb-xs">Chọn phòng trống</h3>
                <p className="text-body-md text-on-surface-variant mb-lg">Danh sách các phòng hiện đang sẵn sàng để cho thuê.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
                {rooms.map(room => (
                  <div 
                    key={room.id}
                    onClick={() => setSelectedRoomId(room.id)}
                    className={`bg-white rounded-xl overflow-hidden shadow-sm border-2 cursor-pointer relative transition-all
                      ${selectedRoomId === room.id ? 'border-primary' : 'border-transparent hover:border-primary-container'}`}
                  >
                    <div className="p-md flex-1">
                      <div className="flex justify-between items-start mb-base">
                        <h4 className="font-headline-sm text-headline-sm">Phòng {room.roomNumber}</h4>
                        <span className="px-xs py-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase rounded-md">Trống</span>
                      </div>
                      <p className="text-body-sm text-on-surface-variant mb-md">{room.description}</p>
                      <div className="text-primary font-bold text-headline-sm">{room.price.toLocaleString()}đ<span className="text-label-sm font-normal text-on-surface-variant">/tháng</span></div>
                    </div>
                    {selectedRoomId === room.id && (
                      <div className="absolute top-2 right-2 bg-primary text-on-primary rounded-full p-1">
                        <span className="material-symbols-outlined text-sm">check</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Step 3: Dịch vụ & Chỉ số */}
          {currentStep === 3 && (
            <section className="space-y-lg">
              <div>
                <h3 className="font-headline-md text-headline-md mb-xs">Dịch vụ & Chỉ số đầu kỳ</h3>
                <p className="text-body-md text-on-surface-variant mb-lg">Chọn các dịch vụ đi kèm và ghi nhận chỉ số ban đầu.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-xl">
                <div className="space-y-md">
                  <h4 className="font-label-md text-primary uppercase tracking-wider mb-sm">Dịch vụ đi kèm</h4>
                  <div className="space-y-sm">
                    {services.map(service => (
                      <label key={service.id} className="flex items-center justify-between p-md bg-white rounded-xl border border-outline-variant hover:border-primary-container cursor-pointer transition-all">
                        <div className="flex items-center gap-md">
                          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined">{service.name.toLowerCase().includes('điện') ? 'bolt' : service.name.toLowerCase().includes('nước') ? 'water_drop' : 'add'}</span>
                          </div>
                          <div>
                            <p className="font-label-md">{service.name}</p>
                            <p className="text-label-sm text-on-surface-variant">{service.unitPrice.toLocaleString()}đ / {service.unit}</p>
                          </div>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={selectedServiceIds.includes(service.id)}
                          onChange={() => toggleService(service.id)}
                          className="w-5 h-5 rounded border-outline text-primary focus:ring-primary" 
                        />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-md">
                  <h4 className="font-label-md text-primary uppercase tracking-wider mb-sm">Chỉ số ban đầu (nếu có)</h4>
                  <div className="bg-white p-lg rounded-2xl shadow-sm space-y-lg border border-outline-variant/30">
                    {services.filter(s => s.name.toLowerCase().includes('điện') || s.name.toLowerCase().includes('nước')).map(service => (
                      <div key={service.id}>
                        <label className="block text-label-md font-semibold mb-xs">Chỉ số {service.name}</label>
                        <div className="relative">
                          <span className="absolute left-md top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">
                            {service.name.toLowerCase().includes('điện') ? 'bolt' : 'water_drop'}
                          </span>
                          <input 
                            type="number" 
                            value={getMeterValue(service.id)}
                            onChange={(e) => handleMeterChange(service.id, Number(e.target.value))}
                            className="w-full pl-xl pr-md py-sm bg-white border border-outline-variant rounded-xl focus:border-primary focus:ring-2 focus:ring-primary-container/20 transition-all font-bold text-headline-sm" 
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Step 4: Thời hạn & Tiền cọc */}
          {currentStep === 4 && (
            <section className="space-y-lg">
              <div>
                <h3 className="font-headline-md text-headline-md mb-xs">Thiết lập thời hạn & Tiền cọc</h3>
                <p className="text-body-md text-on-surface-variant mb-lg">Xác định thời gian thuê và các khoản phí bảo đảm.</p>
              </div>
              <div className="bg-white p-xl rounded-2xl shadow-sm border border-outline-variant/30 grid grid-cols-1 md:grid-cols-2 gap-xl">
                <div className="space-y-lg">
                  <div>
                    <label className="block text-label-md font-semibold mb-xs">Ngày bắt đầu</label>
                    <input 
                      type="date" 
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full px-md py-sm bg-white border border-outline-variant rounded-xl focus:border-primary focus:ring-2 focus:ring-primary-container/20 transition-all" 
                    />
                  </div>
                  <div>
                    <label className="block text-label-md font-semibold mb-xs">Ngày kết thúc</label>
                    <input 
                      type="date" 
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full px-md py-sm bg-white border border-outline-variant rounded-xl focus:border-primary focus:ring-2 focus:ring-primary-container/20 transition-all" 
                    />
                  </div>
                </div>
                <div className="space-y-lg">
                  <div>
                    <label className="block text-label-md font-semibold mb-xs">Tiền đặt cọc (VNĐ)</label>
                    <div className="relative">
                      <span className="absolute left-md top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">payments</span>
                      <input 
                        type="number" 
                        value={deposit}
                        onChange={(e) => setDeposit(Number(e.target.value))}
                        className="w-full pl-xl pr-md py-sm bg-white border border-outline-variant rounded-xl focus:border-primary focus:ring-2 focus:ring-primary-container/20 transition-all font-bold text-headline-sm text-primary" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

        </div>
      </div>

      <footer className="bg-white border-t border-outline-variant/30 px-gutter py-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button 
            onClick={prevStep}
            className={`px-lg py-sm text-on-surface-variant font-label-md rounded-xl hover:bg-surface-variant transition-all flex items-center gap-xs ${currentStep === 1 ? 'invisible' : ''}`}
          >
            <span className="material-symbols-outlined">arrow_back</span>
            Quay lại
          </button>
          
          <div className="flex items-center gap-md">
            <button 
              onClick={() => navigate('/admin/contracts')}
              className="px-lg py-sm text-on-surface-variant font-label-md hover:bg-surface-variant rounded-xl transition-all"
            >
              Hủy
            </button>
            
            {currentStep < 4 ? (
              <button 
                onClick={nextStep}
                className="px-xl py-sm bg-primary text-on-primary font-label-md rounded-xl flex items-center gap-xs hover:shadow-lg hover:opacity-90 transition-all shadow-md"
              >
                Tiếp theo
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            ) : (
              <button 
                onClick={handleFinish}
                disabled={loading}
                className="px-xl py-sm bg-primary text-on-primary font-label-md rounded-xl flex items-center gap-xs hover:shadow-lg hover:opacity-90 transition-all shadow-md disabled:opacity-50"
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                {loading ? 'Đang tạo...' : 'Hoàn tất & Ký hợp đồng'}
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CreateContractPage;
