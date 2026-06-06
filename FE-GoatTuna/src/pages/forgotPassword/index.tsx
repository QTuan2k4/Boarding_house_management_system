import { useState } from 'react';
import * as yup from 'yup';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import { CircularProgress } from '@mui/material';

import AuthVerification from '@/components/common/VerificationCodeComponent';
import { authAPI } from '@/services/authAPI';
import { useToast } from '@/components/common/ToastNotification';

const ForgotPasswordFlow = () => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  // ────── Step 1 Form ──────
  const step1Formik = useFormik({
    initialValues: { email: '' },
    validationSchema: yup.object({
      email: yup.string().email('Định dạng email không hợp lệ').required('Email là bắt buộc!'),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        await authAPI.forgotPassword({ email: values.email });
        setEmail(values.email);
        setStep(2);
      } catch (err: any) {
        showToast(err?.response?.data?.message || 'Có lỗi xảy ra', 'error');
      } finally {
        setLoading(false);
      }
    },
  });

  // ────── Step 3 Form ──────
  const step3Formik = useFormik({
    initialValues: { password: '', confirmPassword: '' },
    validationSchema: yup.object({
      password: yup.string().min(8, 'Ít nhất 8 ký tự').required('Mật khẩu là bắt buộc'),
      confirmPassword: yup
        .string()
        .oneOf([yup.ref('password')], 'Mật khẩu xác nhận không khớp')
        .required('Xác nhận mật khẩu là bắt buộc'),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        await authAPI.resetPassword({ email, newPassword: values.password });
        navigate('/login');
        showToast('Đổi mật khẩu thành công.', 'success');
      } catch (err: any) {
        showToast(err?.response?.data?.message || 'Có lỗi xảy ra', 'error');
      } finally {
        setLoading(false);
      }
    },
  });

  const getStepClass = (currentStep: number, targetStep: number) => {
    if (currentStep === targetStep) {
      return 'w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary font-label-md text-label-md shadow-sm';
    }
    if (currentStep > targetStep) {
      return 'w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary font-label-md text-label-md shadow-sm opacity-50';
    }
    return 'w-8 h-8 rounded-full bg-surface-container-high border-2 border-outline-variant flex items-center justify-center text-outline font-label-md text-label-md bg-surface-container-lowest';
  };

  const getStepTextClass = (currentStep: number, targetStep: number) => {
    if (currentStep >= targetStep) {
      return 'mt-2 font-label-sm text-label-sm text-primary-container';
    }
    return 'mt-2 font-label-sm text-label-sm text-outline';
  };

  return (
    <div className="bg-surface-container-low text-on-surface min-h-screen flex items-center justify-center p-margin-mobile md:p-gutter relative z-0">
      {/* Background Decoration */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-container opacity-20 blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary-container opacity-20 blur-[100px]"></div>
      </div>

      <div className="w-full max-w-md bg-surface-container-lowest rounded-xl shadow-soft-focus p-gutter relative z-10 border border-outline-variant/30">
        
        {/* Header */}
        <div className="text-center mb-lg">
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary-container mb-sm">BHMS</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Khôi phục mật khẩu của bạn</p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-between mb-xl relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-surface-container-high -z-10"></div>
          {/* Step 1 */}
          <div className="flex flex-col items-center">
            <div className={getStepClass(step, 1)}>1</div>
            <span className={getStepTextClass(step, 1)}>Yêu cầu</span>
          </div>
          {/* Step 2 */}
          <div className="flex flex-col items-center">
            <div className={getStepClass(step, 2)}>2</div>
            <span className={getStepTextClass(step, 2)}>Xác nhận</span>
          </div>
          {/* Step 3 */}
          <div className="flex flex-col items-center">
            <div className={getStepClass(step, 3)}>3</div>
            <span className={getStepTextClass(step, 3)}>Đặt lại</span>
          </div>
        </div>

        {/* Dynamic Content */}
        {step === 1 && (
          <form onSubmit={step1Formik.handleSubmit} className="space-y-md">
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="email">Email đã đăng ký</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-outline">mail</span>
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Nhập email của bạn"
                  className={`block w-full pl-10 pr-3 py-2 border ${step1Formik.touched.email && step1Formik.errors.email ? 'border-error' : 'border-outline-variant'} rounded-lg font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary-container focus:border-primary-container focus:outline-none transition-shadow bg-surface-container-lowest`}
                  value={step1Formik.values.email}
                  onChange={step1Formik.handleChange}
                  onBlur={step1Formik.handleBlur}
                  disabled={loading}
                />
              </div>
              {step1Formik.touched.email && step1Formik.errors.email && (
                <p className="text-error text-sm mt-1">{step1Formik.errors.email}</p>
              )}
            </div>
            <div className="pt-sm">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm font-label-md text-label-md text-on-primary bg-primary-container hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-container transition-all disabled:opacity-70"
              >
                {loading ? <CircularProgress size={20} color="inherit" /> : 'Nhận mã xác nhận'}
                {!loading && <span className="material-symbols-outlined ml-2 text-[18px]">arrow_forward</span>}
              </button>
            </div>
          </form>
        )}

        {step === 2 && (
          <div className="-mt-4">
            <AuthVerification
              type="forgot-password"
              email={email}
              onVerified={() => setStep(3)}
              onBack={() => setStep(1)}
            />
          </div>
        )}

        {step === 3 && (
          <form onSubmit={step3Formik.handleSubmit} className="space-y-md">
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="password">Mật khẩu mới</label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Nhập mật khẩu mới"
                  className={`block w-full pr-10 pl-3 py-2 border ${step3Formik.touched.password && step3Formik.errors.password ? 'border-error' : 'border-outline-variant'} rounded-lg font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary-container focus:border-primary-container focus:outline-none transition-shadow bg-surface-container-lowest`}
                  value={step3Formik.values.password}
                  onChange={step3Formik.handleChange}
                  onBlur={step3Formik.handleBlur}
                  disabled={loading}
                />
                <button
                  type="button"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="material-symbols-outlined text-[20px]">{showPassword ? 'visibility' : 'visibility_off'}</span>
                </button>
              </div>
              {step3Formik.touched.password && step3Formik.errors.password && (
                <p className="text-error text-sm mt-1">{step3Formik.errors.password}</p>
              )}
            </div>

            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="confirmPassword">Xác nhận mật khẩu</label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="Xác nhận mật khẩu mới"
                  className={`block w-full pr-10 pl-3 py-2 border ${step3Formik.touched.confirmPassword && step3Formik.errors.confirmPassword ? 'border-error' : 'border-outline-variant'} rounded-lg font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary-container focus:border-primary-container focus:outline-none transition-shadow bg-surface-container-lowest`}
                  value={step3Formik.values.confirmPassword}
                  onChange={step3Formik.handleChange}
                  onBlur={step3Formik.handleBlur}
                  disabled={loading}
                />
                <button
                  type="button"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  <span className="material-symbols-outlined text-[20px]">{showConfirm ? 'visibility' : 'visibility_off'}</span>
                </button>
              </div>
              {step3Formik.touched.confirmPassword && step3Formik.errors.confirmPassword && (
                <p className="text-error text-sm mt-1">{step3Formik.errors.confirmPassword}</p>
              )}
            </div>

            <div className="pt-sm">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm font-label-md text-label-md text-on-primary bg-primary-container hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-container transition-all disabled:opacity-70"
              >
                {loading ? <CircularProgress size={20} color="inherit" /> : 'Đặt lại mật khẩu'}
                {!loading && <span className="material-symbols-outlined ml-2 text-[18px]">check_circle</span>}
              </button>
            </div>
          </form>
        )}

        {/* Footer */}
        {step !== 2 && (
          <div className="mt-lg text-center">
            <a href="/login" className="font-label-md text-label-md text-primary-container hover:opacity-80 transition-opacity flex items-center justify-center gap-1">
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              Trở lại đăng nhập
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordFlow;
