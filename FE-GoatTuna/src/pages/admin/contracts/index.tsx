import React, { useState, useEffect } from 'react';
import { contractAPI, Contract } from '@/services/contractAPI';
import { useSnackbar } from 'notistack';
import { useNavigate } from 'react-router-dom';
import { userAPI, User } from '@/services/userAPI';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const ContractsPage = () => {
  const [activeTab, setActiveTab] = useState<'contracts' | 'users'>('contracts');
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [showInactiveUsers, setShowInactiveUsers] = useState(false);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const userFormik = useFormik({
    initialValues: {
      username: '',
      fullName: '',
      phone: '',
      email: '',
      identityCard: '',
      status: 'ACTIVE'
    },
    validationSchema: Yup.object({
      username: Yup.string().when('$isEditing', (isEditing: any, schema) => {
        return isEditing ? schema : schema.required('Vui lòng nhập tên đăng nhập');
      }),
      fullName: Yup.string().required('Vui lòng nhập họ tên'),
      phone: Yup.string().required('Vui lòng nhập số điện thoại').matches(/^[0-9]+$/, 'Số điện thoại không hợp lệ'),
      email: Yup.string().email('Email không hợp lệ').nullable(),
      identityCard: Yup.string().nullable(),
    }),
    onSubmit: async (values) => {
      try {
        if (editingUser) {
          await userAPI.updateUser(editingUser.id, values);
          enqueueSnackbar('Cập nhật người dùng thành công', { variant: 'success' });
        } else {
          await userAPI.createUser(values);
          enqueueSnackbar('Thêm người dùng mới thành công', { variant: 'success' });
        }
        setIsUserModalOpen(false);
        fetchUsers();
      } catch (error: any) {
        enqueueSnackbar(error.response?.data?.message || 'Có lỗi xảy ra', { variant: 'error' });
      }
    }
  });

  const openUserModal = (user?: User) => {
    if (user) {
      setEditingUser(user);
      userFormik.setValues({
        username: user.username,
        fullName: user.fullName,
        phone: user.phone,
        email: user.email || '',
        identityCard: user.identityCard || '',
        status: user.status
      });
    } else {
      setEditingUser(null);
      userFormik.resetForm();
    }
    setIsUserModalOpen(true);
  };

  const handleDeleteUser = async (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa người dùng này?')) {
      try {
        await userAPI.deleteUser(id);
        enqueueSnackbar('Xóa người dùng thành công', { variant: 'success' });
        fetchUsers();
      } catch (error: any) {
        enqueueSnackbar(error.response?.data?.message || 'Lỗi khi xóa người dùng', { variant: 'error' });
      }
    }
  };

  const fetchContracts = async () => {
    setLoading(true);
    try {
      const data = await contractAPI.getContracts({ size: 20 });
      setContracts(data.content);
    } catch (error) {
      enqueueSnackbar('Failed to load contracts', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const status = showInactiveUsers ? 'INACTIVE' : 'ACTIVE';
      const data = await userAPI.getTenants({ size: 100, status });
      setUsers(data.content);
    } catch (error) {
      enqueueSnackbar('Failed to load users', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'contracts') {
      fetchContracts();
    } else {
      fetchUsers();
    }
  }, [activeTab, showInactiveUsers]);

  const handleTerminate = async (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn thanh lý hợp đồng này?')) {
      try {
        await contractAPI.terminateContract(id);
        enqueueSnackbar('Thanh lý hợp đồng thành công', { variant: 'success' });
        fetchContracts();
      } catch (error) {
        enqueueSnackbar('Có lỗi xảy ra khi thanh lý', { variant: 'error' });
      }
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-gutter custom-scrollbar space-y-lg bg-slate-50">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-outline-variant/10">
        <h2 className="font-headline-md text-headline-md font-bold text-primary">Quản lý Hợp đồng & Người dùng</h2>
      </div>

      <div className="flex gap-md border-b border-outline-variant/30">
        <button
          className={`px-lg py-sm font-label-md text-label-md transition-all ${
            activeTab === 'contracts'
              ? 'border-b-2 border-primary text-primary'
              : 'border-b-2 border-transparent text-on-surface-variant hover:text-on-surface'
          }`}
          onClick={() => setActiveTab('contracts')}
        >
          Hợp đồng hiện tại
        </button>
        <button
          className={`px-lg py-sm font-label-md text-label-md transition-all ${
            activeTab === 'users'
              ? 'border-b-2 border-primary text-primary'
              : 'border-b-2 border-transparent text-on-surface-variant hover:text-on-surface'
          }`}
          onClick={() => setActiveTab('users')}
        >
          Quản lý Người dùng
        </button>
      </div>

      {activeTab === 'contracts' && (
        <section className="space-y-md">
          <div className="flex justify-between items-center">
            <div className="space-y-base">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Danh sách hợp đồng</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Tổng cộng {contracts.length} hợp đồng đang quản lý
              </p>
            </div>
            <button 
              onClick={() => navigate('/admin/contracts/create')}
              className="bg-primary text-on-primary px-lg py-sm rounded-xl font-label-md text-label-md flex items-center gap-2 hover:opacity-90 transition-opacity shadow-sm"
            >
              <span className="material-symbols-outlined text-sm">add</span> Tạo hợp đồng mới
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-[0_4px_6px_-1px_rgba(79,70,229,0.05)] overflow-hidden border border-outline-variant/10">
            {loading ? (
              <div className="p-4 text-center">Loading...</div>
            ) : (
              <table className="w-full text-left">
                <thead className="bg-slate-100 text-slate-600 font-label-md text-label-md">
                  <tr>
                    <th className="px-lg py-md">Tên người thuê</th>
                    <th className="px-lg py-md">Số phòng</th>
                    <th className="px-lg py-md">Ngày hết hạn</th>
                    <th className="px-lg py-md">Trạng thái</th>
                    <th className="px-lg py-md text-right">Hành động</th>
                  </tr>
                </thead>
                <tbody className="font-body-md text-body-md divide-y divide-outline-variant/10">
                  {contracts.map(contract => (
                    <tr key={contract.id} className="hover:bg-surface-container-low/50 transition-colors">
                      <td className="px-lg py-md">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-secondary-container/20 text-on-secondary-container flex items-center justify-center font-bold text-xs uppercase">
                            {contract.tenantName ? contract.tenantName.substring(0,2) : 'UK'}
                          </div>
                          <span>{contract.tenantName}</span>
                        </div>
                      </td>
                      <td className="px-lg py-md font-medium">{contract.roomNumber}</td>
                      <td className="px-lg py-md">{contract.endDate}</td>
                      <td className="px-lg py-md">
                        {contract.status === 'ACTIVE' && (
                          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[11px] font-bold uppercase tracking-wider">Đang hiệu lực</span>
                        )}
                        {contract.status === 'TERMINATED' && (
                          <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-[11px] font-bold uppercase tracking-wider">Đã thanh lý</span>
                        )}
                      </td>
                      <td className="px-lg py-md text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => navigate(`/admin/contracts/${contract.id}`)}
                            className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                            title="Xem chi tiết"
                          >
                            <span className="material-symbols-outlined">visibility</span>
                          </button>
                          <button 
                            disabled={contract.status !== 'ACTIVE'}
                            onClick={() => handleTerminate(contract.id)}
                            className="p-2 text-error hover:bg-error-container/30 rounded-lg transition-colors disabled:opacity-30" 
                            title="Thanh lý"
                          >
                            <span className="material-symbols-outlined">assignment_return</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {contracts.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-center py-8 text-on-surface-variant">Không có hợp đồng nào</td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </section>
      )}

      {activeTab === 'users' && (
        <section className="space-y-md">
          <div className="flex justify-between items-center">
            <div className="space-y-base">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Danh sách người dùng {showInactiveUsers ? '(Đã khóa)' : ''}</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Phân quyền và quản lý tài khoản hệ thống</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowInactiveUsers(!showInactiveUsers)}
                className={`px-lg py-sm rounded-xl font-label-md text-label-md transition-colors ${showInactiveUsers ? 'bg-error-container text-error hover:bg-error-container/80' : 'bg-surface text-on-surface-variant border border-outline-variant hover:bg-surface-variant'}`}
              >
                {showInactiveUsers ? 'Hiển thị tài khoản hoạt động' : 'Hiển thị tài khoản đã khóa'}
              </button>
              <button 
                onClick={() => openUserModal()}
                className="bg-primary text-white px-lg py-sm rounded-xl font-label-md text-label-md flex items-center gap-2 hover:opacity-90 transition-opacity shadow-sm"
              >
                <span className="material-symbols-outlined text-sm">add</span> Thêm người dùng mới
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {loading ? (
              <div>Loading...</div>
            ) : (
              users.map(user => (
                <div key={user.id} className="bg-white p-lg rounded-xl shadow-[0_4px_6px_-1px_rgba(79,70,229,0.05)] border border-outline-variant/10 group hover:border-primary/30 transition-all">
                  <div className="flex items-start justify-between mb-md gap-2">
                    <div className="flex items-center gap-md flex-1 min-w-0">
                      <div className={`w-12 h-12 flex-shrink-0 rounded-full overflow-hidden ${user.status === 'INACTIVE' ? 'bg-error-container text-on-error-container' : 'bg-primary-container text-on-primary-container'} flex justify-center items-center font-bold text-xl uppercase`}>
                        {user.fullName ? user.fullName.substring(0, 2) : 'UK'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className={`font-label-md text-label-md truncate ${user.status === 'INACTIVE' ? 'text-on-surface-variant line-through' : 'text-on-surface'}`} title={user.fullName}>{user.fullName}</h4>
                        <p className="font-body-sm text-body-sm text-on-surface-variant truncate" title={user.email}>{user.email}</p>
                      </div>
                    </div>
                    <span className={`flex-shrink-0 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter ${user.status === 'INACTIVE' ? 'bg-error-container text-on-error-container' : 'bg-secondary-container text-on-secondary-container'}`}>
                      {user.status === 'INACTIVE' ? 'Đã khóa' : 'Khách thuê'}
                    </span>
                  </div>
                  <div className="pt-md border-t border-outline-variant/10 flex justify-between items-center">
                    <p className="text-[12px] text-on-surface-variant italic">SĐT: {user.phone}</p>
                    <div className="flex gap-2">
                      <button onClick={() => openUserModal(user)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors" title="Sửa"><span className="material-symbols-outlined text-sm">edit</span></button>
                      <button onClick={() => handleDeleteUser(user.id)} className="p-1.5 text-error hover:bg-error-container/30 rounded transition-colors" title="Xóa"><span className="material-symbols-outlined text-sm">delete</span></button>
                    </div>
                  </div>
                </div>
              ))
            )}
            {users.length === 0 && !loading && (
              <div className="col-span-full text-center py-4 text-on-surface-variant">Không có người dùng nào</div>
            )}
          </div>
        </section>
      )}

      {/* Modal Add/Edit User */}
      {isUserModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-full">
            <div className="flex justify-between items-center p-md border-b border-outline-variant/30">
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                {editingUser ? 'Cập nhật người dùng' : 'Thêm người dùng mới'}
              </h3>
              <button onClick={() => setIsUserModalOpen(false)} className="text-on-surface-variant hover:text-error">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={userFormik.handleSubmit} className="flex-1 overflow-y-auto p-lg space-y-md">
              {!editingUser && (
                <div>
                  <label className="block font-label-md text-label-md text-on-surface mb-xs">Tên đăng nhập *</label>
                  <input
                    type="text"
                    name="username"
                    value={userFormik.values.username}
                    onChange={userFormik.handleChange}
                    className="w-full px-md py-sm bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-2 focus:ring-primary-container/20 transition-all"
                  />
                  {userFormik.touched.username && userFormik.errors.username ? (
                    <div className="text-error text-[12px] mt-1">{userFormik.errors.username as string}</div>
                  ) : null}
                </div>
              )}
              
              <div>
                <label className="block font-label-md text-label-md text-on-surface mb-xs">Họ tên *</label>
                <input
                  type="text"
                  name="fullName"
                  value={userFormik.values.fullName}
                  onChange={userFormik.handleChange}
                  className="w-full px-md py-sm bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-2 focus:ring-primary-container/20 transition-all"
                />
                {userFormik.touched.fullName && userFormik.errors.fullName ? (
                  <div className="text-error text-[12px] mt-1">{userFormik.errors.fullName as string}</div>
                ) : null}
              </div>

              <div className="grid grid-cols-2 gap-md">
                <div>
                  <label className="block font-label-md text-label-md text-on-surface mb-xs">Số điện thoại *</label>
                  <input
                    type="text"
                    name="phone"
                    value={userFormik.values.phone}
                    onChange={userFormik.handleChange}
                    className="w-full px-md py-sm bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-2 focus:ring-primary-container/20 transition-all"
                  />
                  {userFormik.touched.phone && userFormik.errors.phone ? (
                    <div className="text-error text-[12px] mt-1">{userFormik.errors.phone as string}</div>
                  ) : null}
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface mb-xs">Số CCCD</label>
                  <input
                    type="text"
                    name="identityCard"
                    value={userFormik.values.identityCard}
                    onChange={userFormik.handleChange}
                    className="w-full px-md py-sm bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-2 focus:ring-primary-container/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface mb-xs">Email</label>
                <input
                  type="email"
                  name="email"
                  value={userFormik.values.email}
                  onChange={userFormik.handleChange}
                  className="w-full px-md py-sm bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-2 focus:ring-primary-container/20 transition-all"
                />
                {userFormik.touched.email && userFormik.errors.email ? (
                  <div className="text-error text-[12px] mt-1">{userFormik.errors.email as string}</div>
                ) : null}
              </div>

              {editingUser && (
                <div>
                  <label className="block font-label-md text-label-md text-on-surface mb-xs">Trạng thái</label>
                  <select
                    name="status"
                    value={userFormik.values.status}
                    onChange={userFormik.handleChange}
                    className="w-full px-md py-sm bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-2 focus:ring-primary-container/20 transition-all"
                  >
                    <option value="ACTIVE">Hoạt động (ACTIVE)</option>
                    <option value="INACTIVE">Khóa (INACTIVE)</option>
                  </select>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-md border-t border-outline-variant/30">
                <button
                  type="button"
                  onClick={() => setIsUserModalOpen(false)}
                  className="px-lg py-sm text-on-surface-variant font-label-md text-label-md hover:bg-surface rounded-xl transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={userFormik.isSubmitting}
                  className="px-lg py-sm bg-primary text-white font-label-md text-label-md rounded-xl hover:opacity-90 transition-opacity"
                >
                  {userFormik.isSubmitting ? 'Đang lưu...' : 'Lưu'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContractsPage;
