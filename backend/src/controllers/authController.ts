import { Request, Response, NextFunction } from "express";
import bcrypt from 'bcrypt';
import crypto, { setEngine } from 'crypto';
import jwt from 'jsonwebtoken';
import Session from "~/models/Session";
import User from "~/models/User";
const ACCESS_TOKEN_TTL = '30m';
const REFRESH_TOKEN_TTL = 14 * 24 * 60 * 60 * 1000
export const signUp = async (req: Request, res: Response) => {
  try {
    const { username, password, firstName, lastName } = req.body;
    if (!username || !password || !firstName || !lastName) {
      return res.status(400).json({ message: "Không được nhập thiếu thông tin!" });
    }
    const duplicate = await User.findOne({ username });
    if (duplicate) {
      return res.status(409).json({ message: "Thông tin đã tồn tại" });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    await User.create({
      username,
      hashPassword,
      displayName: `${firstName} ${lastName}`
    })
    return res.sendStatus(204);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};
export const signIn = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: "Thiếu tên đăng nhập hoặc mật khẩu" });
    }
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Tài khoản hoặc mật khẩu không chính xác" });
    }
    const passwordCorrect = await bcrypt.compare(password, user.hashPassword);
    if (!passwordCorrect) {
      return res.status(401).json({ message: "Tài khoản hoặc mật khẩu không chính xác" });
    }
    const accessToken = jwt.sign({ userId: user._id }, process.env.ACCESS_TOKEN_SECRET as string, { expiresIn: ACCESS_TOKEN_TTL });
    const refreshToken = crypto.randomBytes(64).toString('hex');
    Session.create({
      userId: user._id,
      refreshToken,
      expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL)

    })
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      maxAge: REFRESH_TOKEN_TTL
    })
    return res.status(200).json({ message: `Đăng nhập thành công ${accessToken}`, accessToken });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
}
export const signOut = async (req: Request, res: Response) => {
  try {
    const token = req.cookies.refreshToken;
    if (token) {
      await Session.deleteOne({ refreshToken: token });
      console.log("Đăng xuất thành công");
      res.clearCookie("refreshToken");
    }
    return res.sendStatus(204);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
}
export const refreshToken = async (req: Request, res: Response) => {
  try {
    const token = req.cookies?.refreshToken;
    if (!token) {
      return res.status(401).json({ message: "Token không tồn tại" });
    }
    const session = await Session.findOne({ refreshToken: token })
    if (!session) {
      return res.status(403).json({ message: "Token không hợp lệ" })
    }
    if (session.expiresAt < new Date()) {
      return res.status(403).json({ message: "Token đã hết hạn" });
    }
    
    const accessToken = jwt.sign({ userId: session.userId }, process.env.ACCESS_TOKEN_SECRET as string, { expiresIn: ACCESS_TOKEN_TTL });

    return res.status(200).json({ accessToken : accessToken})
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
}