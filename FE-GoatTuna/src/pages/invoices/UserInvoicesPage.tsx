import React, { useEffect, useState } from 'react';
import { invoiceAPI, Invoice } from '@/services/invoiceAPI';
import { paymentAPI } from '@/services/paymentAPI';
import { useSnackbar } from 'notistack';
import { useNavigate } from 'react-router-dom';

const UserInvoicesPage = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const { enqueueSnackbar } = useSnackbar();
  const navigate = useNavigate();

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      const res = await invoiceAPI.getMyInvoices();
      if (res && Array.isArray(res)) {
        setInvoices(res);
      }
    } catch (error) {
      console.error('Failed to fetch user invoices', error);
      enqueueSnackbar('Lỗi tải danh sách hóa đơn', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handlePayVNPay = async (invoiceId: number) => {
    try {
      setLoading(true);
      const res = await paymentAPI.createVNPayPayment(invoiceId);
      if (res.paymentUrl) {
        window.location.href = res.paymentUrl;
      }
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Lỗi tạo thanh toán VNPay', { variant: 'error' });
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PAID':
        return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">Đã thanh toán</span>;
      case 'UNPAID':
        return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">Chưa thanh toán</span>;
      default:
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">{status}</span>;
    }
  };

  return (
    <div className="p-8 max-w-6xl animate-fade-in font-sans">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h2 className="text-gray-800 text-2xl font-bold mb-2">Hóa đơn của bạn</h2>
          <p className="text-gray-500 text-sm">Danh sách các hóa đơn thuê phòng và dịch vụ của bạn.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-500">Đang tải dữ liệu...</div>
        ) : invoices.length === 0 ? (
          <div className="p-8 text-center text-gray-500">Bạn chưa có hóa đơn nào.</div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mã HĐ</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tháng</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phòng</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tổng tiền</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Hành động</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{invoice.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(invoice.invoiceDate).toLocaleDateString('vi-VN', { month: '2-digit', year: 'numeric' })}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{invoice.roomNumber}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                    {invoice.totalAmount.toLocaleString()}đ
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {getStatusBadge(invoice.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-3">
                      {invoice.status === 'UNPAID' ? (
                        <button
                          onClick={() => handlePayVNPay(invoice.id)}
                          className="text-[#3525cd] hover:text-[#2d1eb3] bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg transition-colors font-medium flex items-center gap-2"
                        >
                          Thanh toán VNPay <span className="material-symbols-outlined text-[16px]">payment</span>
                        </button>
                      ) : (
                        <button className="text-gray-400 cursor-not-allowed bg-gray-100 px-4 py-2 rounded-lg font-medium">
                          Đã thanh toán
                        </button>
                      )}
                      <button 
                        onClick={() => navigate(`/invoices/${invoice.id}`)}
                        className="text-[#3525cd] hover:text-[#2d1eb3] text-sm font-medium"
                      >
                        Chi tiết
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default UserInvoicesPage;
