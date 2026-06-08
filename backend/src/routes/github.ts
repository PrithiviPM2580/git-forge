import { Router } from "express";
import { requireAuth } from "../middlewares/require-auth";
import { asyncHandler } from "../middlewares/async-handler";
import type { router } from "better-auth/api";

const githubRouter: Router = Router();

// githubRouter.get("/connect", requireAuth, asyncHandler());
// githubRouter.get("/callback", requireAuth, asyncHandler());
// githubRouter.get("/repos", requireAuth, asyncHandler());
// githubRouter.delete("/disconnect", requireAuth, asyncHandler());

export default githubRouter;
