import type { Request, Response, NextFunction } from "express";
import { Router } from "express";
import githubRouter from "./github";

const router: Router = Router();

router.get("/", (req: Request, res: Response) => {
  res.json({ message: "Welcome to Git Forge API" });
});

router.get("/health", (req: Request, res: Response) => {
  res.json({ status: "ok" });
});

router.use("/api/github", githubRouter);

export default router;
