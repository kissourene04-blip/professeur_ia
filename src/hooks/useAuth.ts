import { useDispatch, useSelector } from 'react-redux';
import { login, logout } from '../store/slices/authSlice';

export function useAuth() {
  const auth = useSelector((state: any) => state.auth);
  const dispatch = useDispatch();

  return {
    auth,
    login: (payload: { token: string; user: { email: string } }) => dispatch(login(payload)),
    logout: () => dispatch(logout()),
  };
}
