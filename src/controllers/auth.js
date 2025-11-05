import {
  registerUser,
  loginUser,
  refreshUserSession,
  logoutUser,
} from '../services/auth.js';
import { SessionCookies } from '../utils/cookies.js';

export const registerUserController = async (req, res, next) => {
  const newUser = await registerUser(req.body);

  res.status(201).json({
    status: 201,
    message: 'Successfully registered user!',
    data: newUser,
  });
};

export const loginUserController = async (req, res, next) => {
  const session = await loginUser(req.body);
  SessionCookies(res, session);

  res.status(200).json({
    status: 200,
    message: 'Successfully logged in!',
    data: {
      accessToken: session.accessToken,
    },
  });
};

export const refreshUserSessionController = async (req, res, next) => {
  const { sessionId, refreshToken } = req.cookies;
  const session = await refreshUserSession({ sessionId, refreshToken });

  SessionCookies(res, session);

  res.status(200).json({
    status: 200,
    message: 'Session refreshed!',
    data: {
      accessToken: session.accessToken,
    },
  });
  {
    next(error);
  }
};

export const logoutUserController = async (req, res, next) => {
  const { sessionId } = req.cookies;
  if (sessionId) await logoutUser(sessionId);

  res.clearCookie('refreshToken');
  res.clearCookie('sessionId');

  res.status(204).send();
  {
    next(error);
  }
};
