import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
  status: "idle",
  error: null,
  requestId: null,
};

// Tài khoản test
const testAccounts = [
  {
    id: 1,
    name: "Nguyễn Văn An",
    email: "student@test.com",
    password: "123456",
    role: "student",
  },
  {
    id: 2,
    name: "Trần Thị Bình",
    email: "teacher@test.com",
    password: "123456",
    role: "teacher",
  },
];

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const normalizedEmail = email.trim().toLowerCase();

    const account = testAccounts.find(
      (item) =>
        item.email === normalizedEmail &&
        item.password === password
    );

    if (!account) {
      return rejectWithValue("Email hoặc mật khẩu không đúng.");
    }

    return {
      user: {
        id: account.id,
        name: account.name,
        email: account.email,
        role: account.role,
      },
      token: `demo-token-${account.id}`,
    };
  },
  {
    condition: (_, { getState }) => {
      const { status, token } = getState().auth;

      return status !== "loading" && !token;
    },
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: () => ({ ...initialState }),

    clearAuthError: (state) => {
      state.error = null;

      if (state.status === "failed") {
        state.status = "idle";
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state, action) => {
        state.status = "loading";
        state.error = null;
        state.requestId = action.meta.requestId;
      })
      .addCase(login.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;

        state.user = action.payload.user;
        state.token = action.payload.token;
        state.status = "authenticated";
        state.error = null;
        state.requestId = null;
      })
      .addCase(login.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;

        state.user = null;
        state.token = null;
        state.status = "failed";
        state.error =
          action.payload ||
          action.error.message ||
          "Đăng nhập thất bại.";
        state.requestId = null;
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;

export default authSlice.reducer;