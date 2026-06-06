import { http, HttpResponse } from 'msw';
import { MOCK_API_DATA } from '@/mock/constant';

export const handlers = [
  http.post('*/api/auth/login', async ({ request }) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const { email, password } = (await request.json()) as {
      email: string;
      password: string;
    };

    if (email === 'ltuantai@tma.com.vn' && password === '123456') {
      return HttpResponse.json({
        code: 200,
        status: 'OK',
        message: 'Login successful',
        data: {
          accessToken: MOCK_API_DATA.VALID_ACCESS_TOKEN,
          refreshToken: MOCK_API_DATA.VALID_REFRESH_TOKEN,
          account: {
            id: 'ACCh98JSNh8',
            email: 'ltuantai@tma.com.vn',
            roles: ['ADMIN', 'USER'],
          },
        },
      });
    }
    if (email === 'user@tma.com.vn' && password === '123456') {
      return HttpResponse.json({
        code: 200,
        status: 'OK',
        message: 'Login successful',
        data: {
          accessToken: MOCK_API_DATA.VALID_ACCESS_TOKEN,
          refreshToken: MOCK_API_DATA.VALID_REFRESH_TOKEN,
          account: {
            id: 'exampleUserId',
            email: 'user@tma.com.vn',
            roles: ['USER'],
          },
        },
      });
    }

    return HttpResponse.json(
      {
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        path: '/api/auth/login',
        code: 401,
        status: 'INVALID_CREDENTIALS',
        message: 'Username or password is incorrect',
      },
      { status: 401 }
    );
  }),

  http.post('*/api/auth/register', async ({ request }) => {
    const { email } = (await request.json()) as { email: string; password: string };

    if (email === 'existing@tma.com.vn') {
      return HttpResponse.json({ message: 'Email already exists' }, { status: 400 });
    }

    return HttpResponse.json({
      message: 'Register success',
      user: { id: Date.now(), email, role: 'user' },
    });
  }),
  // logout
  http.post('*/api/auth/logout', async ({ request }) => {
    const authHeader = request.headers.get('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ message: 'Unauthorized - Missing token' }, { status: 401 });
    }

    const refreshToken = authHeader.split(' ')[1];

    if (refreshToken === 'expired-token') {
      return HttpResponse.json({ message: 'Token expired' }, { status: 401 });
    }

    return HttpResponse.json({ message: 'Logout successful' }, { status: 200 });
  }),
];
