import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '@/features/auth/authSlice';
import type { AppDispatch, RootState } from '@/app/store';
import * as yup from 'yup';
import { useFormik } from 'formik';
import { LoginPayload } from '@/index';
import { CircularProgress } from '@mui/material';

const validationSchema = yup.object({
  username: yup.string().required('Tên đăng nhập là bắt buộc!'),
  password: yup.string().required('Mật khẩu là bắt buộc!'),
});

const AdminLogin = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: { username: '', password: '' },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      const data: LoginPayload = { username: values.username, password: values.password };
      await dispatch(login(data));
    },
  });

  return (
    <div className="bg-surface-container-low min-h-screen flex flex-col justify-center p-margin-mobile md:p-gutter font-sans antialiased text-on-surface pt-10 pb-10">
      <div className="w-full max-w-[440px] mx-auto">
        <main className="bg-surface-container-lowest rounded-xl shadow-soft-focus border border-outline-variant/40 p-lg md:p-xl flex flex-col items-center">
          {/* Brand / Header */}
        <div className="mb-lg text-center w-full">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary-container text-on-primary mb-md">
            <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>domain</span>
          </div>
          <h1 className="font-headline-md text-headline-md text-primary-container mb-xs">BHMS</h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant">Hệ thống quản lý nhà trọ</p>
        </div>

        {/* Form */}
        <form className="w-full space-y-md" onSubmit={formik.handleSubmit}>
          {/* Username */}
          <div>
            <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="username">
              Nhập tên đăng nhập
            </label>
            <input
              id="username"
              name="username"
              type="text"
              placeholder="Tên đăng nhập"
              className={`w-full bg-surface-container-lowest border ${
                formik.touched.username && formik.errors.username ? 'border-error' : 'border-outline-variant'
              } rounded-md px-4 py-3 text-on-surface font-body-md text-body-md placeholder:text-outline-variant focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all duration-200`}
              value={formik.values.username}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              disabled={loading}
            />
            {formik.touched.username && formik.errors.username && (
              <p className="text-error text-sm mt-1">{formik.errors.username}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-xs">
              <label className="block font-label-md text-label-md text-on-surface" htmlFor="password">
                Nhập mật khẩu
              </label>
              <a className="font-label-sm text-label-sm text-primary-container hover:opacity-80 transition-opacity" href="/forgot-password">
                Quên mật khẩu?
              </a>
            </div>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                className={`w-full bg-surface-container-lowest border ${
                  formik.touched.password && formik.errors.password ? 'border-error' : 'border-outline-variant'
                } rounded-md px-4 py-3 text-on-surface font-body-md text-body-md placeholder:text-outline-variant focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all duration-200 pr-12`}
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                disabled={loading}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors p-1 flex items-center justify-center rounded focus:outline-none focus:ring-2 focus:ring-primary-container/20"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                <span className="material-symbols-outlined">
                  {showPassword ? 'visibility' : 'visibility_off'}
                </span>
              </button>
            </div>
            {formik.touched.password && formik.errors.password && (
              <p className="text-error text-sm mt-1">{formik.errors.password}</p>
            )}
            {error && (
              <p className="text-error text-sm mt-2">{error}</p>
            )}
          </div>

          {/* Submit Action */}
          <div className="pt-sm">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-container text-on-primary rounded-xl py-[12px] px-6 font-label-md text-label-md hover:opacity-90 active:scale-[0.98] transition-all duration-150 flex justify-center items-center gap-2 shadow-sm focus:outline-none focus:ring-4 focus:ring-primary-container/20 disabled:opacity-70"
            >
              {loading ? <CircularProgress size={20} color="inherit" /> : <span>Đăng nhập</span>}
            </button>
          </div>
        </form>
      </main>

      {/* Footer Links */}
      <div className="mt-lg text-center w-full">
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Chưa có tài khoản?{' '}
          <a
            className="font-label-md text-label-md text-primary-container hover:opacity-80 transition-opacity underline-offset-4 hover:underline"
            href="/register"
          >
            Đăng ký ngay
          </a>
        </p>
      </div>
      </div>
    </div>
  );
};

export default AdminLogin;
