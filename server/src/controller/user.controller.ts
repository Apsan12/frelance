import { Request, Response } from "express";

export const testUser = (req: Request, res: Response) => {
  res.json({ message: "User route working!" });
};
