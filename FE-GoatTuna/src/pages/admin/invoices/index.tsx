import React, { useEffect, useState, useRef } from 'react';
import { invoiceAPI, Invoice } from '@/services/invoiceAPI';
import { paymentAPI } from '@/services/paymentAPI';
import CreateInvoiceModal from './CreateInvoiceModal';
import EditInvoiceModal from './EditInvoiceModal';
import { useSnackbar } from 'notistack';
import { useNavigate } from 'react-router-dom';

const InvoicesPage = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { enqueueSnackbar } = useSnackbar();
  const navigate = useNavigate();

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      const res = await invoiceAPI.getInvoices(keyword);
      setInvoices(res.content);
    } catch (error) {
      console.error('Failed to fetch invoices', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, [keyword]);

  const handleImportExcel = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setLoading(true);
      await invoiceAPI.importExcel(file);
      enqueueSnackbar('Import hóa đơn thành công', { variant: 'success' });
      fetchInvoices();
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Lỗi khi import', { variant: 'error' });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
      setLoading(false);
    }
  };

  const handlePayVNPay = async (id: number) => {
    try {
      setLoading(true);
      const res = await paymentAPI.createVNPayPayment(id);
      if (res.paymentUrl) {
        window.location.href = res.paymentUrl;
      }
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Lỗi tạo thanh toán VNPay', { variant: 'error' });
      setLoading(false);
    }
  };

  const handleDeleteInvoice = async (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa hóa đơn này? Thao tác này sẽ hoàn tác chỉ số điện/nước về ban đầu.')) {
      try {
        setLoading(true);
        await invoiceAPI.deleteInvoice(id);
        enqueueSnackbar('Xóa hóa đơn thành công', { variant: 'success' });
        fetchInvoices();
      } catch (error: any) {
        enqueueSnackbar(error.response?.data?.message || 'Lỗi khi xóa hóa đơn', { variant: 'error' });
        setLoading(false);
      }
    }
  };

  const handleEditClick = async (id: number) => {
    try {
      setLoading(true);
      const invoiceData = await invoiceAPI.getInvoiceById(id);
      setEditingInvoice(invoiceData);
      setIsEditModalOpen(true);
    } catch (error) {
      enqueueSnackbar('Lỗi tải dữ liệu hóa đơn', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý Hóa đơn</h1>
          <p className="text-gray-500 text-sm mt-1">Lập hóa đơn và theo dõi trạng thái thanh toán</p>
        </div>
        <div className="flex gap-3">
          <input 
            type="file" 
            accept=".xlsx, .xls" 
            className="hidden" 
            ref={fileInputRef} 
            onChange={handleImportExcel} 
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors shadow-sm text-sm"
          >
            <span className="material-symbols-outlined text-[18px]">upload_file</span>
            Import Excel
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-[#3525cd] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#2d1eb3] transition-colors shadow-sm text-sm"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Tạo Hóa đơn
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
          <div className="relative w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">search</span>
            <input
              type="text"
              placeholder="Tìm số phòng, người thuê..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#3525cd] focus:border-[#3525cd] outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500">
                <th className="px-6 py-4 font-medium">Mã HĐ</th>
                <th className="px-6 py-4 font-medium">Phòng</th>
                <th className="px-6 py-4 font-medium">Người thuê</th>
                <th className="px-6 py-4 font-medium">Tháng thu</th>
                <th className="px-6 py-4 font-medium">Tổng tiền</th>
                <th className="px-6 py-4 font-medium">Trạng thái</th>
                <th className="px-6 py-4 font-medium text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                    <span className="material-symbols-outlined animate-spin text-[24px]">autorenew</span>
                    <p className="mt-2 text-sm">Đang tải dữ liệu...</p>
                  </td>
                </tr>
              ) : invoices.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                    Chưa có hóa đơn nào
                  </td>
                </tr>
              ) : (
                invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">#INV{inv.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{inv.roomNumber}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{inv.tenantName}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{new Date(inv.invoiceDate).toLocaleDateString('vi-VN', { month: '2-digit', year: 'numeric' })}</td>
                    <td className="px-6 py-4 text-sm font-bold text-red-600">{inv.totalAmount.toLocaleString()}đ</td>
                    <td className="px-6 py-4">
                      {inv.status === 'PAID' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Đã thu
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                          Chưa thu
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                      {inv.status === 'UNPAID' && (
                        <>
                          <button 
                            onClick={() => handlePayVNPay(inv.id)}
                            className="flex items-center gap-1 bg-[#005BAA] text-white px-2 py-1 rounded text-xs font-medium hover:bg-[#004A8B]"
                          >
                            VNPAY
                          </button>
                          <button 
                            onClick={() => handleEditClick(inv.id)}
                            className="text-gray-500 hover:text-[#3525cd] transition-colors"
                            title="Sửa"
                          >
                            <span className="material-symbols-outlined text-[20px]">edit</span>
                          </button>
                          <button 
                            onClick={() => handleDeleteInvoice(inv.id)}
                            className="text-gray-500 hover:text-red-600 transition-colors"
                            title="Xóa"
                          >
                            <span className="material-symbols-outlined text-[20px]">delete</span>
                          </button>
                        </>
                      )}
                      <button 
                        onClick={() => navigate(`/admin/invoices/${inv.id}`)}
                        className="text-[#3525cd] hover:text-[#2d1eb3] text-sm font-medium ml-2"
                      >
                        Chi tiết
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <CreateInvoiceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchInvoices}
      />

      <EditInvoiceModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingInvoice(null);
        }}
        onSuccess={fetchInvoices}
        invoice={editingInvoice}
      />
    </div>
  );
};

export default InvoicesPage;
