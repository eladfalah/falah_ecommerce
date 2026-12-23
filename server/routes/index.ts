import { Router } from "express";
import { authRouter } from "./auth";
import { adminRouter } from "./admin";
import { cardRouter } from "./credit_card.ts";

import { requireAuth, requireRole } from "../middleware/requireAuth.ts";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/card", cardRouter);

// apiRouter.use("/users", requireAuth, requireRole("admin"), userRouter);
apiRouter.use("/admin", requireAuth, requireRole("admin"), adminRouter);