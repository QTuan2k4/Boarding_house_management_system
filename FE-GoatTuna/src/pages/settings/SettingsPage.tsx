import React, { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/app/store';
import { useToast } from '@/components/common/ToastNotification';
import { userAPI } from '@/services/userAPI';
import { authAPI } from '@/services/authAPI';
import { updateUserInState } from '@/features/auth/authSlice';

type TabType = 'profile' | 'email' | 'password';

const SettingsPage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [profileLoading, setProfileLoading] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [avatarLoading, setAvatarLoading] = useState(false);

  // Profile Form States
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [identityCard, setIdentityCard] = useState(user?.identityCard || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');

  // Email Form States
  const [newEmail, setNewEmail] = useState('');

  // Password Reset Flow States
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<any>(null);

  // Sync profile details if user changes in Redux
  useEffect(() => {
    if (user) {
      setFullName(user.fullName || '');
      setPhone(user.phone || '');
      setIdentityCard(user.identityCard || '');
      setAvatar(user.avatar || '');
    }
  }, [user]);

  // Countdown timer for resending OTP
  useEffect(() => {
    if (countdown > 0) {
      timerRef.current = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [countdown]);

  // Handle avatar upload
  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      showToast('Kích thước ảnh không được vượt quá 5MB', 'error');
      return;
    }

    // Validate file type
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
      showToast('Chỉ chấp nhận định dạng ảnh PNG, JPG hoặc JPEG', 'error');
      return;
    }

    try {
      setAvatarLoading(true);
      const response = await userAPI.uploadAvatar(file);
      if (response) {
        const uploadedUrl = response;
        setAvatar(uploadedUrl);
        
        // Save avatar immediately to user profile
        const updated = await userAPI.updateProfile({
          fullName,
          phone,
          identityCard,
          avatar: uploadedUrl,
        });
        
        dispatch(updateUserInState(updated));
        showToast('Tải ảnh đại diện lên thành công', 'success');
      } else {
        showToast('Không lấy được URL ảnh tải lên', 'error');
      }
    } catch (err: any) {
      showToast(err?.response?.data?.message || 'Tải ảnh đại diện thất bại', 'error');
    } finally {
      setAvatarLoading(false);
    }
  };

  // Handle Profile Update
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      showToast('Họ tên không được để trống', 'error');
      return;
    }
    if (!phone.trim()) {
      showToast('Số điện thoại không được để trống', 'error');
      return;
    }

    try {
      setProfileLoading(true);
      const response = await userAPI.updateProfile({
        fullName,
        phone,
        identityCard,
        avatar,
      });
      dispatch(updateUserInState(response));
      showToast('Cập nhật thông tin cá nhân thành công', 'success');
    } catch (err: any) {
      showToast(err?.response?.data?.message || 'Cập nhật thông tin thất bại', 'error');
    } finally {
      setProfileLoading(false);
    }
  };

  // Handle Email Update
  const handleUpdateEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail.trim()) {
      showToast('Vui lòng nhập email mới', 'error');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newEmail)) {
      showToast('Email không đúng định dạng', 'error');
      return;
    }

    try {
      setEmailLoading(true);
      const response = await userAPI.updateEmail(newEmail);
      dispatch(updateUserInState(response));
      showToast('Cập nhật email thành công', 'success');
      setNewEmail('');
    } catch (err: any) {
      showToast(err?.response?.data?.message || 'Cập nhật email thất bại', 'error');
    } finally {
      setEmailLoading(false);
    }
  };

  // Send OTP (Forgot Password Flow Start)
  const handleSendOtp = async () => {
    if (!user?.email) {
      showToast('Tài khoản của bạn chưa cấu hình email. Vui lòng thêm email trước.', 'error');
      return;
    }

    try {
      setPasswordLoading(true);
      await authAPI.forgotPassword({ email: user.email });
      setOtpSent(true);
      setCountdown(60);
      showToast('Mã OTP đã được gửi đến email của bạn', 'success');
    } catch (err: any) {
      showToast(err?.response?.data?.message || 'Gửi mã OTP thất bại', 'error');
    } finally {
      setPasswordLoading(false);
    }
  };

  // Reset Password using OTP
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp.trim()) {
      showToast('Vui lòng nhập mã OTP', 'error');
      return;
    }
    if (newPassword.length < 6) {
      showToast('Mật khẩu phải chứa ít nhất 6 ký tự', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast('Xác nhận mật khẩu không trùng khớp', 'error');
      return;
    }

    try {
      setPasswordLoading(true);
      // Step 1: Verify OTP
      await authAPI.verifyCode({ email: user!.email, otp });
      // Step 2: Reset Password
      await authAPI.resetPassword({ email: user!.email, newPassword });
      
      showToast('Thay đổi mật khẩu thành công', 'success');
      // Reset flow states
      setOtp('');
      setNewPassword('');
      setConfirmPassword('');
      setOtpSent(false);
    } catch (err: any) {
      showToast(err?.response?.data?.message || 'Đổi mật khẩu thất bại. Vui lòng kiểm tra lại mã OTP.', 'error');
    } finally {
      setPasswordLoading(false);
    }
  };

  const displayName = user?.fullName || user?.username || 'Người dùng';

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 font-sans antialiased text-[#1F2937]">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Cài đặt tài khoản</h1>
        <p className="text-gray-500 mt-1">Quản lý và cập nhật thông tin cá nhân, email và mật khẩu của bạn.</p>
      </div>

      {/* Main Settings Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col md:flex-row min-h-[500px]">
        
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 bg-gray-50 border-r border-gray-200 p-6 flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-x-visible sticky top-0 z-0">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-semibold w-full whitespace-nowrap md:whitespace-normal ${
              activeTab === 'profile'
                ? 'bg-primary text-white shadow-sm'
                : 'text-gray-600 hover:bg-gray-200/50 hover:text-gray-900'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">person</span>
            <span>Thông tin cá nhân</span>
          </button>

          <button
            onClick={() => setActiveTab('email')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-semibold w-full whitespace-nowrap md:whitespace-normal ${
              activeTab === 'email'
                ? 'bg-primary text-white shadow-sm'
                : 'text-gray-600 hover:bg-gray-200/50 hover:text-gray-900'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">mail</span>
            <span>Thay đổi Email</span>
          </button>

          <button
            onClick={() => setActiveTab('password')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-semibold w-full whitespace-nowrap md:whitespace-normal ${
              activeTab === 'password'
                ? 'bg-primary text-white shadow-sm'
                : 'text-gray-600 hover:bg-gray-200/50 hover:text-gray-900'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">lock</span>
            <span>Thay đổi mật khẩu</span>
          </button>
        </aside>

        {/* Tab Content Panel */}
        <main className="flex-1 p-6 md:p-8">
          
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Thông tin cá nhân</h2>
                <p className="text-sm text-gray-500">Cập nhật ảnh đại diện và các thông tin định danh cá nhân của bạn.</p>
              </div>

              <form onSubmit={handleUpdateProfile} className="space-y-6">
                {/* Avatar upload */}
                <div className="flex flex-col items-center sm:flex-row gap-6 pb-4 border-b border-gray-100">
                  <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-gray-200 shadow-inner group">
                    <img
                      src={avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=4F46E5&color=ffffff&size=128`}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Hover overlay */}
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer duration-200"
                    >
                      <span className="material-symbols-outlined text-[24px]">photo_camera</span>
                      <span className="text-[10px] font-semibold mt-1">Thay đổi</span>
                    </div>

                    {/* Loading Overlay */}
                    {avatarLoading && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white">
                        <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                      </div>
                    )}
                  </div>

                  <div className="text-center sm:text-left space-y-1">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-semibold rounded-lg transition-colors shadow-sm"
                    >
                      Chọn ảnh mới
                    </button>
                    <p className="text-xs text-gray-500 mt-1">Hỗ trợ định dạng JPG, JPEG hoặc PNG. Dung lượng tối đa 5MB.</p>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleAvatarChange}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Form fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="fullName">
                      Họ và tên
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">person</span>
                      <input
                        type="text"
                        id="fullName"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Nguyễn Văn A"
                        className="pl-10 pr-4 py-2.5 w-full border border-gray-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all bg-gray-50/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="phone">
                      Số điện thoại
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">phone</span>
                      <input
                        type="text"
                        id="phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0912345678"
                        className="pl-10 pr-4 py-2.5 w-full border border-gray-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all bg-gray-50/30"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="identityCard">
                      Số CCCD (Căn cước công dân)
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">badge</span>
                      <input
                        type="text"
                        id="identityCard"
                        value={identityCard}
                        onChange={(e) => setIdentityCard(e.target.value)}
                        placeholder="012345678901"
                        className="pl-10 pr-4 py-2.5 w-full border border-gray-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all bg-gray-50/30"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={profileLoading}
                    className="bg-primary text-white font-semibold text-sm rounded-xl py-3 px-6 hover:bg-primary/95 transition-all shadow-sm flex items-center justify-center gap-2 min-w-[120px] disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {profileLoading ? (
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                    ) : (
                      'Lưu thay đổi'
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* EMAIL TAB */}
          {activeTab === 'email' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Thay đổi địa chỉ Email</h2>
                <p className="text-sm text-gray-500">Cập nhật địa chỉ email chính thức dùng để nhận thông báo từ hệ thống.</p>
              </div>

              <form onSubmit={handleUpdateEmail} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">
                    Email hiện tại của bạn
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">lock</span>
                    <input
                      type="text"
                      disabled
                      value={user?.email || 'Chưa liên kết email'}
                      className="pl-10 pr-4 py-2.5 w-full border border-gray-200 rounded-xl outline-none text-sm bg-gray-100 text-gray-500 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="newEmail">
                    Địa chỉ Email mới
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">mail</span>
                    <input
                      type="email"
                      id="newEmail"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="email-moi@example.com"
                      className="pl-10 pr-4 py-2.5 w-full border border-gray-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all bg-gray-50/30"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={emailLoading}
                    className="bg-primary text-white font-semibold text-sm rounded-xl py-3 px-6 hover:bg-primary/95 transition-all shadow-sm flex items-center justify-center gap-2 min-w-[120px] disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {emailLoading ? (
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                    ) : (
                      'Cập nhật Email'
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* PASSWORD TAB (OTP flow using forgot password API) */}
          {activeTab === 'password' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Thay đổi mật khẩu</h2>
                <p className="text-sm text-gray-500">Đặt lại mật khẩu bảo mật cho tài khoản của bạn thông qua xác thực Email OTP.</p>
              </div>

              {!otpSent ? (
                /* Step 1: Send OTP request */
                <div className="space-y-6">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl flex items-start gap-3">
                    <span className="material-symbols-outlined text-blue-600 mt-0.5">info</span>
                    <div className="text-sm text-blue-800 leading-relaxed">
                      Để thay đổi mật khẩu, chúng tôi cần gửi một mã OTP bảo mật đến địa chỉ email hiện tại của bạn: 
                      <strong className="block mt-1 font-semibold text-blue-900">{user?.email || '(Không tìm thấy Email)'}</strong>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-start">
                    <button
                      onClick={handleSendOtp}
                      disabled={passwordLoading || !user?.email}
                      className="bg-primary text-white font-semibold text-sm rounded-xl py-3 px-6 hover:bg-primary/95 transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {passwordLoading ? (
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                      ) : (
                        'Gửi mã xác nhận OTP'
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                /* Step 2: Input OTP & New Password */
                <form onSubmit={handleResetPassword} className="space-y-5">
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-3">
                    <span className="material-symbols-outlined text-emerald-600 mt-0.5">check_circle</span>
                    <div className="text-sm text-emerald-800 leading-relaxed">
                      Mã OTP đã được gửi thành công đến <strong className="font-semibold">{user?.email}</strong>. Vui lòng điền thông tin bên dưới để hoàn tất đổi mật khẩu.
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-sm font-semibold text-gray-700" htmlFor="otp">
                        Mã OTP xác thực
                      </label>
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        disabled={countdown > 0}
                        className="text-xs font-semibold text-primary hover:opacity-80 transition-opacity disabled:text-gray-400 disabled:cursor-not-allowed"
                      >
                        {countdown > 0 ? `Gửi lại mã sau (${countdown}s)` : 'Gửi lại mã OTP'}
                      </button>
                    </div>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">key</span>
                      <input
                        type="text"
                        id="otp"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        placeholder="Nhập mã OTP gồm 6 chữ số"
                        maxLength={6}
                        className="pl-10 pr-4 py-2.5 w-full border border-gray-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all bg-gray-50/30 font-semibold tracking-wider"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="newPassword">
                      Mật khẩu mới
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">lock</span>
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        id="newPassword"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="••••••••"
                        className="pl-10 pr-12 py-2.5 w-full border border-gray-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all bg-gray-50/30"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          {showNewPassword ? 'visibility' : 'visibility_off'}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="confirmPassword">
                      Xác nhận mật khẩu mới
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">lock</span>
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        id="confirmPassword"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="pl-10 pr-12 py-2.5 w-full border border-gray-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all bg-gray-50/30"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          {showConfirmPassword ? 'visibility' : 'visibility_off'}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setOtpSent(false)}
                      className="px-5 py-3 border border-gray-300 text-gray-700 font-semibold text-sm rounded-xl hover:bg-gray-50 transition-colors shadow-sm"
                    >
                      Quay lại
                    </button>

                    <button
                      type="submit"
                      disabled={passwordLoading}
                      className="bg-primary text-white font-semibold text-sm rounded-xl py-3 px-6 hover:bg-primary/95 transition-all shadow-sm flex items-center justify-center gap-2 min-w-[120px] disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {passwordLoading ? (
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                      ) : (
                        'Đổi mật khẩu'
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default SettingsPage;
