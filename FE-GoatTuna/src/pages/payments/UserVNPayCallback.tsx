import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { paymentAPI } from '@/services/paymentAPI';

const UserVNPayCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const queryString = window.location.search;
        const response = await paymentAPI.handleVNPayCallback(queryString);
        
        if (response === 1) {
          setStatus('success');
        } else {
          setStatus('error');
        }
      } catch (error) {
        console.error('VNPay callback verification failed', error);
        setStatus('error');
      }
    };

    verifyPayment();
  }, [searchParams]);

  return (
    <div className="p-8 max-w-4xl mx-auto mt-10">
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-12 text-center animate-fade-in">
        {status === 'loading' && (
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#3525cd] mb-6"></div>
            <h2 className="text-2xl font-bold text-gray-800">Đang xử lý thanh toán...</h2>
            <p className="text-gray-500 mt-2">Vui lòng không đóng trình duyệt.</p>
          </div>
        )}

        {status === 'success' && (
          <div className="flex flex-col items-center">
            <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-6">
              <span className="material-symbols-outlined text-[40px]">check_circle</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Thanh toán thành công!</h2>
            <p className="text-gray-500 mb-8">Hóa đơn của bạn đã được thanh toán qua VNPay. Cảm ơn bạn!</p>
            <button
              onClick={() => navigate('/invoices')}
              className="bg-[#3525cd] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#2d1eb3] transition-colors"
            >
              Quay lại danh sách hóa đơn
            </button>
          </div>
        )}

        {status === 'error' && (
          <div className="flex flex-col items-center">
            <div className="h-20 w-20 bg-red-100 rounded-full flex items-center justify-center text-red-500 mb-6">
              <span className="material-symbols-outlined text-[40px]">error</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Giao dịch thất bại!</h2>
            <p className="text-gray-500 mb-8">Thanh toán không thành công hoặc đã bị hủy. Vui lòng thử lại sau.</p>
            <button
              onClick={() => navigate('/invoices')}
              className="bg-gray-200 text-gray-800 px-8 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
            >
              Quay lại danh sách hóa đơn
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserVNPayCallback;
