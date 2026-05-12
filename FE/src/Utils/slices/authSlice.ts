import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axiosClient from '../../api/axiosClient';

interface AuthState {
  email: string | null;
  resetToken: string | null;
  isLoading: boolean;
  error: string | null;
  successMessage: string | null;
}

const initialState: AuthState = {
  email: null,
  resetToken: null,
  isLoading: false,
  error: null,
  successMessage: null,
};

export const forgotPassword = createAsyncThunk(
  'auth/forgotPassword',
  async (email: string, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/auth/forgot-password', { email });
      return { email, message: response.data.message || 'OTP sent successfully' };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to send reset instructions');
    }
  }
);

export const verifyOTP = createAsyncThunk(
  'auth/verifyOTP',
  async ({ email, otp }: { email: string; otp: string }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/auth/verify-otp', { email, otp });
      return { 
        message: response.data.message || 'OTP verified successfully',
        resetToken: response.data.resetToken
      };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Invalid or expired OTP');
    }
  }
);

export const resetPassword = createAsyncThunk(
  'auth/resetPassword',
  async ({ resetToken, newPassword }: { resetToken: string; newPassword: string }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/auth/reset-password', { resetToken, newPassword });
      return response.data.message || 'Password reset successfully';
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to reset password');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearErrors: (state) => {
      state.error = null;
    },
    clearMessages: (state) => {
      state.successMessage = null;
    },
    setEmail: (state, action: PayloadAction<string>) => {
      state.email = action.payload;
    },
    resetAuthState: () => initialState,
  },
  extraReducers: (builder) => {
    // forgotPassword
    builder.addCase(forgotPassword.pending, (state) => {
      state.isLoading = true;
      state.error = null;
      state.successMessage = null;
    });
    builder.addCase(forgotPassword.fulfilled, (state, action) => {
      state.isLoading = false;
      state.email = action.payload.email;
      state.successMessage = action.payload.message;
    });
    builder.addCase(forgotPassword.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // verifyOTP
    builder.addCase(verifyOTP.pending, (state) => {
      state.isLoading = true;
      state.error = null;
      state.successMessage = null;
    });
    builder.addCase(verifyOTP.fulfilled, (state, action) => {
      state.isLoading = false;
      state.successMessage = action.payload.message;
      state.resetToken = action.payload.resetToken;
    });
    builder.addCase(verifyOTP.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // resetPassword
    builder.addCase(resetPassword.pending, (state) => {
      state.isLoading = true;
      state.error = null;
      state.successMessage = null;
    });
    builder.addCase(resetPassword.fulfilled, (state, action) => {
      state.isLoading = false;
      state.successMessage = action.payload as string;
      // You can keep email or clear it depending on your flow
    });
    builder.addCase(resetPassword.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });
  },
});

export const { clearErrors, clearMessages, setEmail, resetAuthState } = authSlice.actions;

export default authSlice.reducer;
