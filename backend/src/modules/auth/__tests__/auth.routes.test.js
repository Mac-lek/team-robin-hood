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

// -------------------- App Setup --------------------
const app = express();
app.use(express.json());
app.use('/auth', authRouter);

// -------------------- Tests --------------------
describe('Auth Routes', () => {
  let supabaseMock;

  beforeEach(() => {
    jest.clearAllMocks();
    supabaseMock = createClient().auth;
  });

  // -------------------- Signup --------------------
  describe('POST /auth/signup', () => {
    it('should create a new user successfully', async () => {
      const mockUser = { id: '123', email: 'test@example.com' };
      supabaseMock.signUp.mockResolvedValue({ data: { user: mockUser }, error: null });
      User.create.mockResolvedValue({
        supabaseId: '123',
        firstName: 'John',
        lastName: 'Doe',
        email: 'test@example.com',
      });

      const response = await request(app).post('/auth/signup').send({
        firstName: 'John',
        lastName: 'Doe',
        email: 'test@example.com',
        password: 'password123',
        phoneNumber: '1234567890',
        dateOfBirth: '1990-01-01',
        driverLicenseNumber: 'DL123',
        address: '123 Main St',
        emergencyContact: 'Jane Doe',
      });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('supabaseUser', mockUser);
      expect(User.create).toHaveBeenCalled();
    });
  });

  // -------------------- Login --------------------
  describe('POST /auth/login', () => {
    it('should login user successfully and set cookie', async () => {
      const mockSession = { access_token: 'mock-token', expires_in: 3600 };
      const mockUser = { id: '123', email: 'test@example.com' };
      supabaseMock.signInWithPassword.mockResolvedValue({
        data: { session: mockSession, user: mockUser },
        error: null,
      });
      User.findOne.mockResolvedValue({ supabaseId: '123', email: 'test@example.com' });

      const response = await request(app)
        .post('/auth/login')
        .send({ email: 'test@example.com', password: 'password123' });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('supabaseUser', mockUser);
      expect(supabaseMock.signInWithPassword).toHaveBeenCalled();
    });
  });

  // -------------------- Logout --------------------
  describe('POST /auth/logout', () => {
    it('should logout user successfully', async () => {
      supabaseMock.signOut.mockResolvedValue({ error: null });

      const response = await request(app).post('/auth/logout');

      expect(response.status).toBe(200);
      expect(response.body).toEqual({ message: 'Logged out successfully!' });
    });
  });

  // -------------------- Profile --------------------
  describe('GET /auth/profile', () => {
    it('should get user profile successfully', async () => {
      const mockUser = { id: '123', email: 'test@example.com' };
      supabaseMock.getUser.mockResolvedValue({ data: { user: mockUser }, error: null });
      User.findOne.mockResolvedValue({ supabaseId: '123', email: 'test@example.com' });

      const response = await request(app)
        .get('/auth/profile')
        .set('Authorization', 'Bearer mock-token');

      expect(response.status).toBe(200);
      expect(response.body.user).toHaveProperty('email', 'test@example.com');
    });
  });

  // -------------------- Forgot & Reset Password --------------------
  describe('POST /auth/forgot-password', () => {
    it('should send password reset email', async () => {
      supabaseMock.resetPasswordForEmail.mockResolvedValue({ error: null });

      const response = await request(app)
        .post('/auth/forgot-password')
        .send({ email: 'test@example.com' });

      expect(response.status).toBe(200);
      expect(supabaseMock.resetPasswordForEmail).toHaveBeenCalled();
    });
  });

  describe('POST /auth/reset-password', () => {
    it('should reset password successfully', async () => {
      const mockUser = { id: '123', email: 'test@example.com' };
      const mockSupabaseWithAuth = {
        auth: { updateUser: jest.fn().mockResolvedValue({ data: { user: mockUser }, error: null }) },
      };
      createClient.mockReturnValueOnce(mockSupabaseWithAuth);
      User.findOne.mockResolvedValue({ supabaseId: '123' });

      const response = await request(app)
        .post('/auth/reset-password')
        .send({ password: 'newpassword123', access_token: 'mock-token' });

      expect(response.status).toBe(200);
      expect(mockSupabaseWithAuth.auth.updateUser).toHaveBeenCalledWith({
        password: 'newpassword123',
      });
    });
  });
});
