import { useState } from 'react';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { authAPI } from '@/services/authAPI';
import { RegisterPayload } from '@/types/auth';
import { useToast } from '@/components/common/ToastNotification';


interface RegisterFormValue extends RegisterPayload {
  confirmPassword: string;
}

const defaultRegisterForm: RegisterFormValue = {
  username: '',
  fullName: '',
  phone: '',
  identityCard: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const validationSchema = yup.object({
  username: yup.string().required('Tên đăng nhập là bắt buộc').matches(/^[a-zA-Z0-9]+$/, 'Tên đăng nhập viết liền không dấu, không chứa ký tự đặc biệt'),
  fullName: yup.string().required('Họ và tên là bắt buộc'),
  phone: yup.string().required('Số điện thoại là bắt buộc').matches(/^[0-9]{10,15}$/, 'Số điện thoại không hợp lệ'),
  identityCard: yup.string().required('Căn cước công dân là bắt buộc'),
  email: yup
    .string()
    .required('Email là bắt buộc')
    .email('Định dạng email không hợp lệ'),
  password: yup
    .string()
    .required('Mật khẩu là bắt buộc')
    .min(8, 'Mật khẩu phải chứa ít nhất 8 ký tự')
    .max(50, 'Mật khẩu tối đa 50 ký tự')
    .matches(/[A-Z]/, 'Phải chứa ký tự viết hoa')
    .matches(/[a-z]/, 'Phải chứa ký tự viết thường')
    .matches(/[0-9]/, 'Phải chứa một số')
    .matches(
      /^[A-Za-z0-9]*$/,
      'Mật khẩu không được chứa ký tự đặc biệt hoặc chữ tiếng Việt'
    ),
  confirmPassword: yup
    .string()
    .required('Xác nhận mật khẩu là bắt buộc')
    .oneOf([yup.ref('password')], 'Mật khẩu không khớp'),
});

const AdminRegister = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const formik = useFormik({
    initialValues: defaultRegisterForm,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const payload: RegisterPayload = {
          username: values.username,
          fullName: values.fullName,
          phone: values.phone,
          identityCard: values.identityCard,
          email: values.email,
          password: values.password,
        };
        await authAPI.register(payload);
        showToast('Đăng ký thành công! Vui lòng đăng nhập.', 'success');
        navigate('/login');
      } catch (error: any) {
        alert(error?.response?.data?.message || 'Đăng ký thất bại.');
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="bg-surface-container-low min-h-screen flex items-center justify-center p-margin-mobile md:p-gutter font-sans antialiased text-on-surface pt-10 pb-10">
      <main className="bg-surface-container-lowest w-full max-w-3xl rounded-xl shadow-soft-focus overflow-hidden flex flex-col relative z-10">
        
        <>
            {/* Header Section */}
            <div className="px-gutter pt-xl pb-md text-center">
              <div className="inline-flex items-center justify-center mb-sm">
                <span className="material-symbols-outlined text-primary-container text-[40px]">domain</span>
              </div>
              <h1 className="font-headline-md text-headline-md text-on-surface mb-xs">BHMS</h1>
              <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-xs">Tạo tài khoản mới</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">Quản lý nhà trọ và tài chính thông minh</p>
            </div>

            {/* Form Section */}
            <form onSubmit={formik.handleSubmit} className="px-gutter pb-xl w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mb-lg">
                {/* Username */}
                <div className="col-span-1">
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="username">Tên đăng nhập</label>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    className={`w-full bg-surface-container-lowest border ${formik.touched.username && formik.errors.username ? 'border-error' : 'border-outline'} rounded-lg px-md py-sm font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all`}
                    placeholder="Tên đăng nhập viết liền không dấu"
                    value={formik.values.username}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.username && formik.errors.username && <p className="text-error text-sm mt-1">{formik.errors.username}</p>}
                </div>

                {/* Full Name */}
                <div className="col-span-1">
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="fullName">Họ và tên</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className={`w-full bg-surface-container-lowest border ${formik.touched.fullName && formik.errors.fullName ? 'border-error' : 'border-outline'} rounded-lg px-md py-sm font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all`}
                    placeholder="Nhập họ và tên đầy đủ"
                    value={formik.values.fullName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.fullName && formik.errors.fullName && <p className="text-error text-sm mt-1">{formik.errors.fullName}</p>}
                </div>

                {/* Phone */}
                <div className="col-span-1">
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="phone">Số điện thoại</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className={`w-full bg-surface-container-lowest border ${formik.touched.phone && formik.errors.phone ? 'border-error' : 'border-outline'} rounded-lg px-md py-sm font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all`}
                    placeholder="Ví dụ: 0987654321"
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.phone && formik.errors.phone && <p className="text-error text-sm mt-1">{formik.errors.phone}</p>}
                </div>

                {/* ID Card */}
                <div className="col-span-1">
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="identityCard">Căn cước công dân</label>
                  <input
                    id="identityCard"
                    name="identityCard"
                    type="text"
                    className={`w-full bg-surface-container-lowest border ${formik.touched.identityCard && formik.errors.identityCard ? 'border-error' : 'border-outline'} rounded-lg px-md py-sm font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all`}
                    placeholder="Nhập số CCCD"
                    value={formik.values.identityCard}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.identityCard && formik.errors.identityCard && <p className="text-error text-sm mt-1">{formik.errors.identityCard}</p>}
                </div>

                {/* Email */}
                <div className="col-span-1 md:col-span-2">
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`w-full bg-surface-container-lowest border ${formik.touched.email && formik.errors.email ? 'border-error' : 'border-outline'} rounded-lg px-md py-sm font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all`}
                    placeholder="Nhập địa chỉ email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.email && formik.errors.email && <p className="text-error text-sm mt-1">{formik.errors.email}</p>}
                </div>

                {/* Password */}
                <div className="col-span-1 relative">
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="password">Mật khẩu</label>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      className={`w-full bg-surface-container-lowest border ${formik.touched.password && formik.errors.password ? 'border-error' : 'border-outline'} rounded-lg pl-md pr-[40px] py-sm font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all`}
                      placeholder="8-50 ký tự"
                      value={formik.values.password}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                    <button
                      type="button"
                      className="absolute right-sm top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary-container transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <span className="material-symbols-outlined text-[20px]">{showPassword ? 'visibility' : 'visibility_off'}</span>
                    </button>
                  </div>
                  {formik.touched.password && formik.errors.password && <p className="text-error text-sm mt-1">{formik.errors.password}</p>}
                </div>

                {/* Confirm Password */}
                <div className="col-span-1 relative">
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="confirmPassword">Xác nhận mật khẩu</label>
                  <div className="relative">
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      className={`w-full bg-surface-container-lowest border ${formik.touched.confirmPassword && formik.errors.confirmPassword ? 'border-error' : 'border-outline'} rounded-lg pl-md pr-[40px] py-sm font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all`}
                      placeholder="Nhập lại mật khẩu"
                      value={formik.values.confirmPassword}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                    <button
                      type="button"
                      className="absolute right-sm top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary-container transition-colors"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      <span className="material-symbols-outlined text-[20px]">{showConfirmPassword ? 'visibility' : 'visibility_off'}</span>
                    </button>
                  </div>
                  {formik.touched.confirmPassword && formik.errors.confirmPassword && <p className="text-error text-sm mt-1">{formik.errors.confirmPassword}</p>}
                </div>
              </div>

              {/* Action Area */}
              <div className="flex flex-col items-center mt-md">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full md:w-auto min-w-[240px] bg-primary-container text-on-primary font-label-md text-label-md rounded-xl py-[12px] px-[24px] hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-xs disabled:opacity-70"
                >
                  {loading ? <CircularProgress size={20} color="inherit" /> : 'Đăng ký'}
                  {!loading && <span className="material-symbols-outlined text-[18px]">arrow_forward</span>}
                </button>
                <div className="mt-lg">
                  <a href="/login" className="font-body-md text-body-md text-on-surface-variant hover:text-primary-container transition-colors">
                    Đã có tài khoản? <span className="font-label-md text-primary-container underline underline-offset-4">Đăng nhập tại đây</span>
                  </a>
                </div>
              </div>
            </form>
        </>
      </main>
    </div>
  );
};

export default AdminRegister;
