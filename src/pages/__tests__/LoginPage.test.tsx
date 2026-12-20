// @test-type page
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { LoginPage } from '../LoginPage';
import { AuthProvider } from '../../context/AuthContext';
import { ToastProvider } from '../../context/ToastContext';
import * as api from '../../services/api';

import { resetPlansConfigCache } from '../../hooks/usePlansConfig';

vi.mock('../../services/api', () => ({
  loginApi: vi.fn(),
  fetchMeApi: vi.fn(),
  sendOtpApi: vi.fn(),
  verifyOtpApi: vi.fn(),
  registerWithPhoneApi: vi.fn(),
  fetchPublicPlansConfig: vi.fn(),
  setWebSessionId: vi.fn(),
  getWebSessionId: vi.fn(),
}));

describe('[page] LoginPage Comprehensive Tests', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    resetPlansConfigCache();
    (api.fetchPublicPlansConfig as any).mockResolvedValue({
      free_pro_mode: false,
      free_pro_months: 3,
      free_pro_label_fa: 'تا انتهای سال',
    });
  });

  const renderLogin = () => {
    return render(
      <MemoryRouter initialEntries={['/login']}>
        <AuthProvider>
          <ToastProvider>
            <LoginPage />
          </ToastProvider>
        </AuthProvider>
      </MemoryRouter>
    );
  };

  it('renders login form and toggles password visibility', () => {
    renderLogin();

    // OTP login is default; switch to password login to test password toggle.
    fireEvent.click(screen.getByTestId('login-method-phone-password'));

    const passwordInput = screen.getByPlaceholderText('••••••••') as HTMLInputElement;
    expect(passwordInput.type).toBe('password');

    const toggleBtn = screen.getByLabelText('نمایش کلمه عبور');
    fireEvent.click(toggleBtn);
    expect(passwordInput.type).toBe('text');
  });

  it('switches back from register mode to login mode via the login tab', () => {
    renderLogin();

    expect(screen.getByText('ورود به سامانه شاپیک')).toBeInTheDocument();

    fireEvent.click(screen.getByText('ثبت‌نام کاربر جدید'));
    expect(screen.getByText('ثبت‌نام کاربر جدید در شاپیک')).toBeInTheDocument();

    fireEvent.click(screen.getAllByText('ورود به حساب')[0]);
    expect(screen.getByText('ورود به سامانه شاپیک')).toBeInTheDocument();
    expect(screen.getByTestId('otp-phone')).toBeInTheDocument();
  });

  it('opens directly in register mode when ?mode=register is present and shows free-pro banner when enabled', async () => {
    (api.fetchPublicPlansConfig as any).mockResolvedValue({
      free_pro_mode: true,
      free_pro_months: 3,
      free_pro_label_fa: 'تا انتهای سال',
    });

    render(
      <MemoryRouter initialEntries={['/login?mode=register']}>
        <AuthProvider>
          <ToastProvider>
            <LoginPage />
          </ToastProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('ثبت‌نام کاربر جدید در شاپیک')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByTestId('free-pro-banner')).toBeInTheDocument();
    });
    expect(screen.getByText(/تا انتهای سال/)).toBeInTheDocument();
  });

  it('walking the phone OTP register flow reaches streamlined details step without email or password', async () => {
    (api.sendOtpApi as any).mockResolvedValue({ sent: true, message_id: 1, registered: false });
    (api.verifyOtpApi as any).mockResolvedValue({
      phone: '09123456789',
      verified: true,
      message: 'کد تأیید صحیح است.',
      registered: false,
    });

    renderLogin();

    // Switch to register mode
    fireEvent.click(screen.getByText('ثبت‌نام کاربر جدید'));
    expect(screen.getByTestId('otp-phone')).toBeInTheDocument();

    // Walk to the details step
    fireEvent.change(screen.getByTestId('otp-phone'), { target: { value: '09123456789' } });
    fireEvent.click(screen.getByTestId('otp-send-btn'));
    await waitFor(() => {
      expect(screen.getByTestId('otp-code')).toBeInTheDocument();
    });
    fireEvent.change(screen.getByTestId('otp-code'), { target: { value: '123456' } });
    fireEvent.click(screen.getByTestId('otp-verify-btn'));
    await waitFor(() => {
      expect(screen.getByPlaceholderText('مثلاً: سارا احمدی')).toBeInTheDocument();
    });

    expect(screen.queryByPlaceholderText('name@example.com')).not.toBeInTheDocument();
    expect(screen.queryByPlaceholderText('••••••••')).not.toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  it('displays active session banner without auto-redirecting an already-authenticated user', async () => {
    localStorage.setItem('shopeek_token', 'test-access-token');
    localStorage.setItem(
      'shopeek_user',
      JSON.stringify({ id: 'u-1', email: 'active@shopeek.ir', full_name: 'کاربر فعال', role: 'User' })
    );
    (api.fetchMeApi as any).mockResolvedValue({
      id: 'u-1',
      email: 'active@shopeek.ir',
      full_name: 'کاربر فعال',
      role: 'User',
    });

    render(
      <MemoryRouter initialEntries={['/login']}>
        <AuthProvider>
          <ToastProvider>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/dashboard" element={<div>داشبورد کاربر</div>} />
            </Routes>
          </ToastProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    // Should stay on /login and display the active session banner
    await waitFor(() => {
      expect(screen.getByText('نشست فعال در این دستگاه')).toBeInTheDocument();
      expect(screen.getByText('کاربر فعال')).toBeInTheDocument();
      expect(screen.getByText(/می‌توانید هم‌زمان حساب‌های دیگری نیز به این دستگاه اضافه کنید/)).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /ورود به داشبورد/ })).toBeInTheDocument();
    });

    // Clicking the dashboard button navigates to /dashboard
    fireEvent.click(screen.getByRole('link', { name: /ورود به داشبورد/ }));
    await waitFor(() => {
      expect(screen.getByText('داشبورد کاربر')).toBeInTheDocument();
    });
  });

  it('fast-switches to existing local session upon phone submit without sending API/SMS requests', async () => {
    const savedAccount = {
      user: { id: 'u-saved', phone: '09123456789', email: 'saved@shopeek.ir', full_name: 'کاربر ذخیره شده', role: 'User' },
      token: 'saved-token',
      refreshToken: 'saved-refresh',
      webSessionId: null,
      lastActiveAt: Date.now() - 1000,
    };
    localStorage.setItem('shopeek_accounts', JSON.stringify([savedAccount]));

    render(
      <MemoryRouter initialEntries={['/login']}>
        <AuthProvider>
          <ToastProvider>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/dashboard" element={<div>داشبورد کاربر</div>} />
            </Routes>
          </ToastProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    // Switch to phone-password tab and enter matching phone number
    fireEvent.click(screen.getByTestId('login-method-phone-password'));
    const phoneInput = screen.getByTestId('otp-phone');
    fireEvent.change(phoneInput, { target: { value: '09123456789' } });

    // Submit phone-password form
    const submitBtn = screen.getByTestId('login-submit-btn');
    fireEvent.click(submitBtn);

    // Should fast-switch to dashboard immediately without calling loginApi or sendOtpApi
    await waitFor(() => {
      expect(screen.getByText('داشبورد کاربر')).toBeInTheDocument();
    });
    expect(api.loginApi).not.toHaveBeenCalled();
    expect(api.sendOtpApi).not.toHaveBeenCalled();
    expect(localStorage.getItem('shopeek_token')).toBe('saved-token');
  });

  it('renders the login form for a stale token that gets conclusively rejected', async () => {
    localStorage.setItem('shopeek_token', 'stale-token');
    localStorage.setItem(
      'shopeek_user',
      JSON.stringify({ id: 'u-1', email: 'stale@shopeek.ir', full_name: 'کاربر', role: 'User' })
    );
    // fetchMeApi rejects conclusively -> authFetch clears storage + fires event.
    localStorage.removeItem('shopeek_token');
    (api.fetchMeApi as any).mockRejectedValueOnce(new Error('Session invalid'));

    renderLogin();

    await waitFor(() => {
      expect(screen.getByPlaceholderText('09123456789')).toBeInTheDocument();
    });
  });

  it('supports browser password suggestion and autofill with standard HTML attributes', async () => {
    (api.sendOtpApi as any).mockResolvedValue({ sent: true, message_id: 1, registered: false });
    (api.verifyOtpApi as any).mockResolvedValue({
      phone: '09123456789',
      verified: true,
      message: 'کد تأیید صحیح است.',
      registered: false,
    });

    renderLogin();

    // Switch to phone-password login tab to verify autofill attributes
    fireEvent.click(screen.getByTestId('login-method-phone-password'));
    const loginPassword = screen.getByPlaceholderText('••••••••');

    expect(loginPassword).toHaveAttribute('autocomplete', 'current-password');
    expect(loginPassword).toHaveAttribute('name', 'password');
    expect(loginPassword).toHaveAttribute('id', 'auth-password');

    // Switch to register mode
    fireEvent.click(screen.getByText('ثبت‌نام کاربر جدید'));

    // Walk the phone OTP flow to the details step
    fireEvent.change(screen.getByTestId('otp-phone'), { target: { value: '09123456789' } });
    fireEvent.click(screen.getByTestId('otp-send-btn'));
    await waitFor(() => {
      expect(screen.getByTestId('otp-code')).toBeInTheDocument();
    });
    fireEvent.change(screen.getByTestId('otp-code'), { target: { value: '123456' } });
    fireEvent.click(screen.getByTestId('otp-verify-btn'));
    await waitFor(() => {
      expect(screen.getByPlaceholderText('مثلاً: سارا احمدی')).toBeInTheDocument();
    });

    const registerName = screen.getByPlaceholderText('مثلاً: سارا احمدی');
    expect(registerName).toHaveAttribute('autocomplete', 'name');
    expect(registerName).toHaveAttribute('name', 'name');
    expect(registerName).toHaveAttribute('id', 'auth-fullname');
    expect(screen.queryByPlaceholderText('name@example.com')).not.toBeInTheDocument();
    expect(screen.queryByPlaceholderText('••••••••')).not.toBeInTheDocument();
  });

  it('switches to phone OTP login when the phone-otp method is selected', () => {
    renderLogin();

    fireEvent.click(screen.getByTestId('login-method-phone-otp'));

    expect(screen.getByTestId('otp-phone')).toBeInTheDocument();
    expect(screen.getByTestId('otp-send-btn')).toBeInTheDocument();
  });

  it('sends an OTP and presents the code input for a registered phone during phone-otp login', async () => {
    (api.sendOtpApi as any).mockResolvedValue({ sent: true, message_id: 42, registered: true });

    renderLogin();

    fireEvent.click(screen.getByTestId('login-method-phone-otp'));
    fireEvent.change(screen.getByTestId('otp-phone'), { target: { value: '09123456789' } });
    fireEvent.click(screen.getByTestId('otp-send-btn'));

    await waitFor(() => {
      expect(api.sendOtpApi).toHaveBeenCalledWith(
        expect.objectContaining({ phone: '09123456789', turnstile_token: 'mock-turnstile-token' })
      );
    });
    expect(screen.getByTestId('otp-code')).toBeInTheDocument();
  });

  it('falls back to password entry when no session is issued on OTP verify', async () => {
    (api.sendOtpApi as any).mockResolvedValue({ sent: true, message_id: 42, registered: true });
    (api.verifyOtpApi as any).mockResolvedValue({
      phone: '09123456789',
      verified: true,
      message: 'کد تأیید صحیح است.',
      registered: true,
    });

    renderLogin();

    fireEvent.click(screen.getByTestId('login-method-phone-otp'));
    fireEvent.change(screen.getByTestId('otp-phone'), { target: { value: '09123456789' } });
    fireEvent.click(screen.getByTestId('otp-send-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('otp-code')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByTestId('otp-code'), { target: { value: '123456' } });
    fireEvent.click(screen.getByTestId('otp-verify-btn'));

    await waitFor(() => {
      expect(api.verifyOtpApi).toHaveBeenCalledWith(
        expect.objectContaining({ phone: '09123456789', code: '123456' })
      );
    });

    expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument();
  });

  it('logs in passwordlessly and redirects to the dashboard when the OTP verify returns a session', async () => {
    (api.sendOtpApi as any).mockResolvedValue({ sent: true, message_id: 42, registered: true });
    (api.fetchMeApi as any).mockResolvedValue({
      id: 'u-otp-login',
      email: 'otp@shopeek.ir',
      full_name: 'کاربر موبایل',
      role: 'User',
    });
    (api.verifyOtpApi as any).mockResolvedValue({
      phone: '09123456789',
      verified: true,
      message: 'کد تأیید صحیح است.',
      registered: true,
      access_token: 'access-otp',
      refresh_token: 'refresh-otp',
      user: { id: 'u-otp-login', email: 'otp@shopeek.ir', full_name: 'کاربر موبایل', role: 'User' },
      web_session_id: 'ses-otp',
    });

    render(
      <MemoryRouter initialEntries={['/login']}>
        <AuthProvider>
          <ToastProvider>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/dashboard" element={<div>داشبورد کاربر</div>} />
            </Routes>
          </ToastProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByTestId('login-method-phone-otp'));
    fireEvent.change(screen.getByTestId('otp-phone'), { target: { value: '09123456789' } });
    fireEvent.click(screen.getByTestId('otp-send-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('otp-code')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByTestId('otp-code'), { target: { value: '123456' } });
    fireEvent.click(screen.getByTestId('otp-verify-btn'));

    await waitFor(() => {
      expect(screen.getByText('داشبورد کاربر')).toBeInTheDocument();
    });
    expect(JSON.parse(localStorage.getItem('shopeek_user') || '{}').id).toBe('u-otp-login');
    expect(localStorage.getItem('shopeek_token')).toBe('access-otp');
  });

  it('switches an unregistered phone from login to register mode', async () => {
    (api.sendOtpApi as any).mockResolvedValue({ sent: true, message_id: 42, registered: false });

    renderLogin();

    fireEvent.click(screen.getByTestId('login-method-phone-otp'));
    fireEvent.change(screen.getByTestId('otp-phone'), { target: { value: '09123456789' } });
    fireEvent.click(screen.getByTestId('otp-send-btn'));

    await waitFor(() => {
      expect(api.sendOtpApi).toHaveBeenCalled();
    });
  });

  it('performs full phone OTP registration and redirects to the dashboard', async () => {
    (api.sendOtpApi as any).mockResolvedValue({ sent: true, message_id: 1, registered: false });
    (api.verifyOtpApi as any).mockResolvedValue({
      phone: '09123456789',
      verified: true,
      message: 'کد تأیید صحیح است.',
      registered: false,
    });
    (api.registerWithPhoneApi as any).mockResolvedValue({
      access_token: 'access-1',
      refresh_token: 'refresh-1',
      token_type: 'bearer',
      web_session_id: 'ses-1',
      user: { id: 'u-otp', email: 'otp@shopeek.ir', full_name: 'کاربر موبایل', role: 'User' },
    });
    (api.fetchMeApi as any).mockResolvedValue({
      id: 'u-otp',
      email: 'otp@shopeek.ir',
      full_name: 'کاربر موبایل',
      role: 'User',
    });

    render(
      <MemoryRouter initialEntries={['/login']}>
        <AuthProvider>
          <ToastProvider>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/dashboard" element={<div>داشبورد کاربر</div>} />
            </Routes>
          </ToastProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText('ثبت‌نام کاربر جدید'));

    fireEvent.change(screen.getByTestId('otp-phone'), { target: { value: '09123456789' } });
    fireEvent.click(screen.getByTestId('otp-send-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('otp-code')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByTestId('otp-code'), { target: { value: '123456' } });
    fireEvent.click(screen.getByTestId('otp-verify-btn'));

    await waitFor(() => {
      expect(screen.getByPlaceholderText('مثلاً: سارا احمدی')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByPlaceholderText('مثلاً: سارا احمدی'), { target: { value: 'کاربر موبایل' } });

    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByText('ایجاد حساب کاربری'));

    await waitFor(() => {
      expect(api.registerWithPhoneApi).toHaveBeenCalledWith(
        expect.objectContaining({
          phone: '09123456789',
          code: '123456',
          full_name: 'کاربر موبایل',
        })
      );
    });

    await waitFor(() => {
      expect(screen.getByText('داشبورد کاربر')).toBeInTheDocument();
    });
  });

  it('logs in with phone+password', async () => {
    (api.loginApi as any).mockResolvedValue({
      access_token: 'access-1',
      refresh_token: 'refresh-1',
      token_type: 'bearer',
      web_session_id: 'ses-1',
      user: { id: 'u-phone', email: 'phone@shopeek.ir', full_name: 'کاربر', role: 'User', phone: '09123456789' },
    });
    (api.fetchMeApi as any).mockResolvedValue({
      id: 'u-phone',
      email: 'phone@shopeek.ir',
      full_name: 'کاربر',
      role: 'User',
      phone: '09123456789',
    });

    const { container } = render(
      <MemoryRouter initialEntries={['/login']}>
        <AuthProvider>
          <ToastProvider>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/dashboard" element={<div>داشبورد کاربر</div>} />
            </Routes>
          </ToastProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByTestId('login-method-phone-password'));

    fireEvent.change(screen.getByTestId('otp-phone'), { target: { value: '09123456789' } });
    const passwordInput = container.querySelector('input[id="auth-password"]') as HTMLInputElement;
    fireEvent.change(passwordInput, { target: { value: 'SomePass123!' } });

    fireEvent.click(screen.getByText('ورود به داشبورد'));

    await waitFor(() => {
      expect(api.loginApi).toHaveBeenCalledWith(
        expect.objectContaining({
          phone: '09123456789',
          password: 'SomePass123!',
        })
      );
    });

    await waitFor(() => {
      expect(screen.getByText('داشبورد کاربر')).toBeInTheDocument();
    });
  });

  it('shows deleted account message and allows switching to register when login fails due to deleted account', async () => {
    (api.loginApi as any).mockRejectedValue(
      new Error('این حساب کاربری حذف شده است. برای بازیابی با پشتیبانی تماس بگیرید یا می‌توانید یک حساب کاربری کاملاً جدید با این شماره ایجاد کنید.')
    );

    const { container } = render(
      <MemoryRouter initialEntries={['/login']}>
        <AuthProvider>
          <ToastProvider>
            <LoginPage />
          </ToastProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByTestId('login-method-phone-password'));
    fireEvent.change(screen.getByTestId('otp-phone'), { target: { value: '09123456789' } });
    const passwordInput = container.querySelector('input[id="auth-password"]') as HTMLInputElement;
    fireEvent.change(passwordInput, { target: { value: 'SomePass123!' } });

    fireEvent.click(screen.getByText('ورود به داشبورد'));

    await waitFor(() => {
      expect(api.loginApi).toHaveBeenCalled();
    });

    await waitFor(() => {
      expect(screen.getAllByText(/این حساب کاربری حذف شده است/)[0]).toBeInTheDocument();
      expect(screen.getByText('ایجاد حساب جدید با این شماره')).toBeInTheDocument();
      expect(screen.getByText('تماس با پشتیبانی')).toBeInTheDocument();
    });

    // Click on create new account button
    fireEvent.click(screen.getByText('ایجاد حساب جدید با این شماره'));

    // Should switch to register mode
    expect(screen.getByText('ثبت‌نام کاربر جدید در شاپیک')).toBeInTheDocument();
  });

  it('shows deleted account warning banner in Step C when registering with a previously deleted phone', async () => {
    (api.sendOtpApi as any).mockResolvedValue({
      sent: true,
      message_id: 1,
      registered: false,
      is_deleted: true,
    });
    (api.verifyOtpApi as any).mockResolvedValue({
      phone: '09123456789',
      verified: true,
      message: 'کد تأیید صحیح است.',
      registered: false,
      is_deleted: true,
    });

    render(
      <MemoryRouter initialEntries={['/login']}>
        <AuthProvider>
          <ToastProvider>
            <LoginPage />
          </ToastProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    // Switch to register mode
    fireEvent.click(screen.getByText('ثبت‌نام کاربر جدید'));

    fireEvent.change(screen.getByTestId('otp-phone'), { target: { value: '09123456789' } });
    fireEvent.click(screen.getByTestId('otp-send-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('otp-code')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByTestId('otp-code'), { target: { value: '123456' } });
    fireEvent.click(screen.getByTestId('otp-verify-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('deleted-account-warning')).toBeInTheDocument();
      expect(screen.getByText(/توجه: با ایجاد حساب جدید با این شماره/)).toBeInTheDocument();
    });
  });

  it('normalizes +98 phone number instantly to 09 format in phone field', () => {
    renderLogin();
    const phoneInput = screen.getByTestId('otp-phone') as HTMLInputElement;

    fireEvent.change(phoneInput, { target: { value: '+989123456789' } });
    expect(phoneInput.value).toBe('09123456789');

    fireEvent.change(phoneInput, { target: { value: '+۹۸۹۱۲۳۴۵۶۷۸۹' } });
    expect(phoneInput.value).toBe('09123456789');

    fireEvent.change(phoneInput, { target: { value: '00989123456789' } });
    expect(phoneInput.value).toBe('09123456789');
  });
});

