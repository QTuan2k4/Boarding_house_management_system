import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { authAPI } from '@/services/authAPI';
import { LoginPayload, LoginResponse, LogoutResponse, GenericErrorResponse } from '@/index';
import { RootState } from '@/app/store';
const getRedirectPath = (role: string): string => {
  if (role === 'ROLE_ADMIN' || role === 'ADMIN') return '/admin/dashboard';
  if (role === 'ROLE_USER' || role === 'USER') return '/dashboard';
  return '/';
};

export const login = createAsyncThunk<
  LoginResponse,
  LoginPayload,
  { rejectValue: GenericErrorResponse }
>('auth/login', async (payload, thunkAPI) => {
  try {
    const response = await authAPI.login(payload);
    return response.data;
  } catch (error: any) {
    return thunkAPI.rejectWithValue(error.response.data as GenericErrorResponse);
  }
});

export const logoutAsync = createAsyncThunk<
  LogoutResponse,
  void,
  {
    state: RootState;
    rejectValue: GenericErrorResponse;
  }
>('auth/logout', async (_, thunkAPI) => {
  try {
    const refreshToken = thunkAPI.getState().auth.refreshToken!;
    const response = await authAPI.logout(refreshToken);
    return response.data;
  } catch (error: any) {
    return thunkAPI.rejectWithValue(error.response?.data as GenericErrorResponse);
  }
});

interface AuthState {
  user: LoginResponse['user'] | null;
  accessToken: string | null;
  refreshToken: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  accessToken: localStorage.getItem('access_token'),
  refreshToken: localStorage.getItem('refresh_token'),
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clear: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.error = null;
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user');
    },
    updateUserInState: (state, action: PayloadAction<any>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        localStorage.setItem('user', JSON.stringify(state.user));
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Login handlers
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        localStorage.setItem('access_token', action.payload.accessToken);
        localStorage.setItem('refresh_token', action.payload.refreshToken);
        localStorage.setItem('user', JSON.stringify(action.payload.user));
        const redirectPath = getRedirectPath(action.payload.user.role);
        window.location.href = redirectPath;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Login failed';
      })

      // Logout handlers
      .addCase(logoutAsync.fulfilled, (state) => {
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.loading = false;
        state.error = null;

        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
      })
      .addCase(logoutAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Logout failed';
      });
  },
});

export const { clear, updateUserInState } = authSlice.actions;
export default authSlice.reducer;
