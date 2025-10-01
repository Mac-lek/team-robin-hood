// -------------------- Mocks --------------------
jest.mock('@supabase/supabase-js', () => {
  const authMock = {
    signUp: jest.fn(),
    signInWithPassword: jest.fn(),
    signOut: jest.fn(),
    getUser: jest.fn(),
    resetPasswordForEmail: jest.fn(),
    updateUser: jest.fn(),
  };
  return {
    createClient: jest.fn(() => ({ auth: authMock })),
  };
});

jest.mock('../../../models', () => ({
  User: {
    create: jest.fn(),
    findOne: jest.fn(),
  },
}));

// -------------------- Imports --------------------
const express = require('express');
const request = require('supertest');
const authRouter = require('../auth.route');
const { createClient } = require('@supabase/supabase-js');
const { User } = require('../../../models');
const createAuthMiddleware = require('../../../middleware/auth');

// -------------------- Fake Supabase for middleware (optional) --------------------
const fakeSupabase = {
  auth: {
    getUser: jest.fn().mockResolvedValue({
      data: { user: { id: '123', email: 'test@example.com' } },
      error: null,
    }),
  },
};

// -------------------- App Setup --------------------
const app = express();
app.use(express.json());

// Only needed for routes that require auth (none currently, but keeping pattern)
const authMiddleware = createAuthMiddleware(fakeSupabase);
app.use('/auth', authRouter);

// -------------------- Tests --------------------
describe('Auth Routes', () => {
  let supabaseMock;

  beforeEach(() => {
    jest.clearAllMocks();
    supabaseMock = createClient().auth;
  });

  // -------------------- Signup --------------------
  it('POST /auth/signup -> creates a new user', async () => {
    const mockUser = { id: '123', email: 'test@example.com' };
    supabaseMock.signUp.mockResolvedValue({ data: { user: mockUser }, error: null });
    User.create.mockResolvedValue({ supabaseId: '123', firstName: 'John', lastName: 'Doe', email: 'test@example.com' });

    const res = await request(app).post('/auth/signup').send({
      firstName: 'John',
      lastName: 'Doe',
      email: 'test@example.com',
      password: 'password123',
      phoneNumber: '1234567890',
      dateOfBirth: '1990-01-01',
    });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('supabaseUser', mockUser);
    expect(User.create).toHaveBeenCalled();
  });

  // -------------------- Login --------------------
  it('POST /auth/login -> logs in user and sets cookie', async () => {
    const mockSession = { access_token: 'mock-token', expires_in: 3600 };
    const mockUser = { id: '123', email: 'test@example.com' };
    supabaseMock.signInWithPassword.mockResolvedValue({ data: { session: mockSession, user: mockUser }, error: null });
    User.findOne.mockResolvedValue({ supabaseId: '123', email: 'test@example.com' });

    const res = await request(app).post('/auth/login').send({ email: 'test@example.com', password: 'password123' });

    expect(res.status).toBe(200);
    expect(res.headers['set-cookie'][0]).toMatch(/supabase_access_token=mock-token/);
    expect(supabaseMock.signInWithPassword).toHaveBeenCalled();
  });

  // -------------------- Logout --------------------
  it('POST /auth/logout -> logs out user', async () => {
    supabaseMock.signOut.mockResolvedValue({ error: null });

    const res = await request(app).post('/auth/logout');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: 'Logged out successfully!' });
  });

  // -------------------- Forgot Password --------------------
  it('POST /auth/forgot-password -> sends reset email', async () => {
    supabaseMock.resetPasswordForEmail.mockResolvedValue({ error: null });

    const res = await request(app).post('/auth/forgot-password').send({ email: 'test@example.com' });

    expect(res.status).toBe(200);
    expect(supabaseMock.resetPasswordForEmail).toHaveBeenCalled();
  });

  // -------------------- Reset Password --------------------
  it('POST /auth/reset-password -> resets password', async () => {
    const mockUser = { id: '123', email: 'test@example.com' };
    const mockSupabaseWithAuth = {
      auth: { updateUser: jest.fn().mockResolvedValue({ data: { user: mockUser }, error: null }) },
    };
    createClient.mockReturnValueOnce(mockSupabaseWithAuth);

    const res = await request(app)
      .post('/auth/reset-password')
      .send({ password: 'newpassword123', access_token: 'mock-token' });

    expect(res.status).toBe(200);
    expect(mockSupabaseWithAuth.auth.updateUser).toHaveBeenCalledWith({ password: 'newpassword123' });
  });
});