import createHttpError from 'http-errors';
import bcrypt from 'bcrypt';
import { User } from '../db/models/user.js';
import { Session } from '../db/models/session.js';
import generateTokens from '../utils/tokens.js';

export const registerUser = async (payload) => {
  const checkingUser = await User.findOne({ where: { email: payload.email } });
  if (checkingUser) {
    throw createHttpError(409, 'Email already in use');
  }

  const hashedPassword = await bcrypt.hash(payload.password, 10);

  const newUser = await User.create({
    name: payload.name,
    email: payload.email,
    password: hashedPassword,
  });

  return newUser;
};

export const loginUser = async ({ email, password }) => {
  const user = await User.scope(null).findOne({ where: { email } });

  if (!user) {
    throw createHttpError(404, 'User not found');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw createHttpError(401, 'Invalid credentials');
  }

  await Session.destroy({ where: { userId: user.id } });

  const newSession = generateTokens();

  const setupSession = await Session.create({
    userId: user.id,
    ...newSession,
  });

  return setupSession;
};

export const refreshUserSession = async ({ refreshToken, sessionId }) => {
  const session = await Session.findOne({
    where: { id: sessionId, refreshToken },
  });

  if (!session) {
    throw createHttpError(401, 'Session not found');
  }

  const isExpired = new Date() > new Date(session.refreshTokenValidUntil);
  if (isExpired) {
    throw createHttpError(401, 'Refresh token expired');
  }

  const newSession = generateTokens();

  await Session.destroy({ where: { id: sessionId, refreshToken } });

  return await Session.create({
    userId: session.userId,
    ...newSession,
  });
};

export const logoutUser = async (sessionId) => {
  await Session.destroy({ where: { id: sessionId } });
};
