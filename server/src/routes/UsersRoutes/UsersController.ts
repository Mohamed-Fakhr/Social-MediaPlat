import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
import session from "express-session";
import { CreateUser, UserExist } from "../../model/Users/Usermodel.js";

interface JwtPayload {
  email: string;
  userId?: string;
}

declare module "express-session" {
  interface SessionData {
    token: string;
  }
}

declare module "express" {
  interface Request {
    user?: JwtPayload;
  }
}

async function httpRegister(req: Request, res: Response) {
  try {
    const userData = req.body;
    console.log("Registering user:", userData);
    if (!userData.email || !userData.password || !userData.username) {
      return res.status(400).json({
        error: "Missing required fields",
      });
    }

    const exists = await UserExist(userData);
    if (exists) {
      return res.status(400).json({
        error: "User already exists",
      });
    }

    await CreateUser(userData);
    return res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

async function httpLogin(req: Request, res: Response) {
  try {
    const userData = req.body;

    if (!userData.email || !userData.password) {
      return res.status(400).json({
        error: "Email and password are required",
      });
    }

    const user = await UserExist(userData);
    if (!user) {
      return res.status(400).json({
        error: "Invalid email or password",
      });
    }

    // Check password using the method defined in the schema
    const isPasswordValid = await user.passwordCheck(userData.password);
    if (!isPasswordValid) {
      return res.status(400).json({
        error: "Invalid email or password",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined");
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "24h",
    });
    res.cookie("token", token, { httpOnly: true });
    req.session.token = token;
    return res.status(200).json({
      message: "User logged in successfully",
      token,
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

// function authenticated(req: Request, res: Response, next: NextFunction) {
//   const token = req.session.token;
//   if (!token) {
//     return res.status(401).json({ error: "Not authenticated" });
//   }

//   try {
//     const decoded = jwt.verify(
//       token,
//       process.env.JWT_SECRET as string
//     ) as JwtPayload;
//     req.user = decoded;
//     return next();
//   } catch (err) {
//     return res.status(403).json({ error: "Invalid or expired token" });
//   }
// }

// async function httpDashboard(req: Request, res: Response) {
//   try {
//     return res.status(200).json({
//       message: "Dashboard access granted",
//       user: req.user,
//     });
//   } catch (error) {
//     console.error("Dashboard error:", error);
//     return res.status(500).json({
//       error: "Internal server error",
//     });
//   }
// }

async function httpLogout(req: Request, res: Response) {
  try {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Could not log out" });
      }
      res.clearCookie("connect.sid");
      return res.status(200).json({ message: "Logged out successfully" });
    });
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export { httpLogin, httpRegister, httpLogout };
