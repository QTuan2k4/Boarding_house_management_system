import { useNavigate } from 'react-router-dom';
import { logoutAsync } from '@/features/auth/authSlice';
import { AppDispatch } from '@/app/store';
import { useDispatch } from 'react-redux';
function useLogout() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const logout = () => {
    dispatch(logoutAsync());
    navigate('/', { replace: true });
  };
  return logout;
}
export default useLogout;
