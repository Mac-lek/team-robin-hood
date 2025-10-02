jest.mock('../../../models', () => ({
  User: {
    findOne: jest.fn(),
    create: jest.fn(),
  },
}));

// -------------------- Mock Auth Middleware --------------------
jest.mock('../../../middleware/auth', () => {
  return jest.fn(() => (req, res, next) => {
    req.user = { id: '123', email: 'test@example.com' }; // fake user
    next();
  });
});

const express = require('express');
const request = require('supertest');
const userRouter = require('../user.route'); // keep original router
const { User } = require('../../../models');

const app = express();
app.use(express.json());
app.use('/user', userRouter); // middleware is mocked

describe('User Routes', () => {
  beforeEach(() => jest.clearAllMocks());

  it('GET /user/profile -> returns user profile', async () => {
    User.findOne.mockResolvedValue({
      supabaseId: '123',
      email: 'test@example.com',
      firstName: 'John',
      lastName: 'Doe',
    });

    const res = await request(app).get('/user/profile');
    expect(res.status).toBe(200);
    expect(res.body.user.email).toBe('test@example.com');
  });

  it('PUT /user/profile -> updates profile', async () => {
    const localUser = {
      supabaseId: '123',
      update: jest.fn().mockResolvedValue({ firstName: 'Jane', lastName: 'Doe' }),
    };
    User.findOne.mockResolvedValue(localUser);

    const res = await request(app).put('/user/profile').send({ firstName: 'Jane' });

    expect(res.status).toBe(200);
    expect(localUser.update).toHaveBeenCalledWith({
      firstName: 'Jane',
      lastName: undefined,
      phoneNumber: undefined,
      dateOfBirth: undefined,
    });
    expect(res.body.user.firstName).toBe('Jane');
  });

  it('GET /user/profile -> creates user if not found', async () => {
    User.findOne.mockResolvedValue(null);
    User.create.mockResolvedValue({ supabaseId: '123', email: 'test@example.com' });

    const res = await request(app).get('/user/profile');

    expect(res.status).toBe(200);
    expect(User.create).toHaveBeenCalledWith({
      supabaseId: '123',
      email: 'test@example.com',
      firstName: 'Pending',
      lastName: 'Pending',
      phoneNumber: 'Pending',
      dateOfBirth: null,
    });
  });
});
