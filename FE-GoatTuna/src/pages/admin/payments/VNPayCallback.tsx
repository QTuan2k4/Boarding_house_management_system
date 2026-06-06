import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { paymentAPI } from '@/services/paymentAPI';

const VNPayCallback = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Đang xử lý kết quả giao dịch...');

  useEffect(() => {
    const processCallback = async () => {
      try {
        const queryString = location.search;
        if (!queryString) {
          setStatus('error');
          setMessage('Không tìm thấy thông tin giao dịch.');
          return;
        }

        const result = await paymentAPI.handleVNPayCallback(queryString);
        
        if (result === 1) {
          setStatus('success');
          setMessage('Thanh toán thành công! Hóa đơn đã được gạch nợ.');
        } else if (result === 0) {
          setStatus('error');
          setMessage('Giao dịch thất bại hoặc đã bị hủy.');
        } else {
          setStatus('error');
          setMessage('Chữ ký không hợp lệ, giao dịch nghi ngờ bị giả mạo.');
        }
      } catch (error) {
        setStatus('error');
        setMessage('Lỗi kết nối khi xác thực giao dịch với hệ thống.');
      }
    };

    processCallback();
  }, [location.search]);

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-md w-full text-center">
        {status === 'loading' && (
          <>
            <span className="material-symbols-outlined animate-spin text-4xl text-[#3525cd] mb-4">autorenew</span>
            <h2 className="text-xl font-bold text-gray-800">Đang xử lý...</h2>
            <p className="text-gray-500 mt-2">{message}</p>
          </>
        )}
        
        {status === 'success' && (
          <>
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-4xl">check_circle</span>
            </div>
            <h2 className="text-xl font-bold text-gray-800">Thanh toán thành công</h2>
            <p className="text-gray-500 mt-2">{message}</p>
            <button 
              onClick={() => navigate('/admin/invoices')}
              className="mt-6 w-full bg-[#3525cd] text-white py-2.5 rounded-lg font-medium hover:bg-[#2d1eb3] transition-colors"
            >
              Quay lại danh sách Hóa đơn
            </button>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-4xl">error</span>
            </div>
            <h2 className="text-xl font-bold text-gray-800">Thanh toán thất bại</h2>
            <p className="text-gray-500 mt-2">{message}</p>
            <button 
              onClick={() => navigate('/admin/invoices')}
              className="mt-6 w-full bg-gray-100 text-gray-700 py-2.5 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Quay lại danh sách Hóa đơn
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default VNPayCallback;
