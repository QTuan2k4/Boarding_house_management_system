import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { invoiceAPI, Invoice } from '@/services/invoiceAPI';
import { paymentAPI } from '@/services/paymentAPI';
import { useSnackbar } from 'notistack';

const UserInvoiceDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [loading, setLoading] = useState(true);
  const { enqueueSnackbar } = useSnackbar();

  const fetchInvoice = async () => {
    try {
      setLoading(true);
      if (id) {
        const res = await invoiceAPI.getInvoiceById(Number(id));
        const data = (res as any).data || res;
        setInvoice(data);
      }
    } catch (error) {
      console.error('Failed to fetch invoice details', error);
      enqueueSnackbar('Lỗi khi tải chi tiết hóa đơn', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoice();
  }, [id]);

  const handlePayVNPay = async () => {
    try {
      setLoading(true);
      if (id) {
        const res = await paymentAPI.createVNPayPayment(Number(id));
        if (res.paymentUrl) {
          window.location.href = res.paymentUrl;
        }
      }
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Lỗi tạo thanh toán VNPay', { variant: 'error' });
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-gray-500 animate-pulse">Đang tải dữ liệu...</div>;
  }

  if (!invoice) {
    return <div className="p-8 text-center text-red-500">Không tìm thấy hóa đơn</div>;
  }

  return (
    <div className="p-4 md:p-8 max-w-[1280px] mx-auto w-full animate-fade-in font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <button 
              onClick={() => navigate(-1)} 
              className="text-gray-500 hover:text-[#3525cd] transition-colors flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-100"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <h2 className="text-2xl font-bold text-gray-900">Chi tiết Hóa đơn #INV-{invoice.id}</h2>
          </div>
          <div className="flex items-center gap-3 ml-11">
            {invoice.status === 'PAID' ? (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-800 border border-green-200">
                Đã thanh toán
              </span>
            ) : (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200">
                Chờ thanh toán
              </span>
            )}
            <span className="text-sm text-gray-500">Phòng {invoice.roomNumber}</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-3 ml-11 md:ml-0">
          <button className="text-sm px-4 py-2.5 rounded-xl border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">print</span>
            In hóa đơn
          </button>
          {invoice.status !== 'PAID' && (
            <button 
              onClick={handlePayVNPay} 
              className="text-sm px-6 py-2.5 rounded-xl bg-[#005BAA] text-white hover:bg-[#004A8B] transition-colors shadow-sm flex items-center gap-2"
            >
              Thanh toán qua VNPAY
              <span className="material-symbols-outlined text-[18px]">payment</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg text-gray-900 mb-6 flex items-center gap-2 font-semibold">
              <span className="material-symbols-outlined text-[#3525cd]">info</span>
              Thông tin chung
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-xs font-medium text-gray-500 mb-1">Mã hóa đơn</p>
                <p className="text-base font-medium text-gray-900">INV-{invoice.id}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 mb-1">Kỳ thanh toán</p>
                <p className="text-base font-medium text-gray-900">
                  Tháng {new Date(invoice.invoiceDate).getMonth() + 1}/{new Date(invoice.invoiceDate).getFullYear()}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 mb-1">Ngày lập</p>
                <p className="text-base font-medium text-gray-900">
                  {new Date(invoice.invoiceDate).toLocaleDateString('vi-VN')}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 mb-1">Hạn thanh toán</p>
                <p className="text-base font-medium text-red-600">
                  {new Date(new Date(invoice.invoiceDate).getTime() + 10 * 24 * 60 * 60 * 1000).toLocaleDateString('vi-VN')}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#3525cd]">list_alt</span>
                Chi tiết dịch vụ
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-xs font-medium text-gray-500 border-b border-gray-200">
                    <th className="p-4">Hạng mục</th>
                    <th className="p-4">Chỉ số cũ</th>
                    <th className="p-4">Chỉ số mới</th>
                    <th className="p-4 text-right">Sử dụng</th>
                    <th className="p-4 text-right">Đơn giá</th>
                    <th className="p-4 text-right">Thành tiền</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-gray-700">
                  {invoice.invoiceDetails?.map((detail) => {
                    let iconName = 'local_offer';
                    let iconColorClass = 'text-gray-600 bg-gray-100';
                    const sName = detail.serviceName.toLowerCase();
                    if (sName.includes('phòng')) {
                      iconName = 'bed';
                      iconColorClass = 'text-[#3525cd] bg-indigo-50';
                    } else if (sName.includes('điện')) {
                      iconName = 'electric_bolt';
                      iconColorClass = 'text-amber-600 bg-amber-50';
                    } else if (sName.includes('nước')) {
                      iconName = 'water_drop';
                      iconColorClass = 'text-blue-600 bg-blue-50';
                    } else if (sName.includes('rác')) {
                      iconName = 'delete';
                      iconColorClass = 'text-emerald-600 bg-emerald-50';
                    } else if (sName.includes('wifi') || sName.includes('mạng')) {
                      iconName = 'wifi';
                      iconColorClass = 'text-purple-600 bg-purple-50';
                    }

                    return (
                      <tr key={detail.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${iconColorClass}`}>
                              <span className="material-symbols-outlined text-[18px]">{iconName}</span>
                            </div>
                            <span className="font-medium text-gray-900">{detail.serviceName}</span>
                          </div>
                        </td>
                        <td className="p-4 text-gray-500">{detail.oldIndicator ?? '-'}</td>
                        <td className="p-4 text-gray-500">{detail.newIndicator ?? '-'}</td>
                        <td className="p-4 text-right text-gray-500">{detail.quantity} {detail.unit}</td>
                        <td className="p-4 text-right text-gray-500">{detail.unitPrice.toLocaleString()}đ</td>
                        <td className="p-4 text-right font-medium text-gray-900">{detail.totalPrice.toLocaleString()}đ</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#4f46e5] text-[#dad7ff] rounded-2xl p-6 shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
            <div className="relative z-10">
              <h3 className="text-lg font-semibold mb-2 opacity-90 text-white">Tổng thanh toán</h3>
              <div className="text-4xl font-bold mb-6 text-white">
                {invoice.totalAmount.toLocaleString()}đ
              </div>
              <div className="space-y-3 pt-4 border-t border-indigo-400/30 text-sm">
                <div className="flex justify-between">
                  <span className="opacity-80">Đã thanh toán</span>
                  <span>{invoice.status === 'PAID' ? invoice.totalAmount.toLocaleString() + 'đ' : '0đ'}</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-white">
                  <span>Còn lại</span>
                  <span>{invoice.status === 'PAID' ? '0đ' : invoice.totalAmount.toLocaleString() + 'đ'}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Thông tin khách thuê</h3>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-[#3525cd] font-bold text-lg">
                {invoice.tenantName?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div>
                <p className="text-lg font-semibold text-gray-900">{invoice.tenantName}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserInvoiceDetailPage;
