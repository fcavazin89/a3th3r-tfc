import { Router, type IRouter } from "express";
import healthRouter from "./health";
import designSystemRouter from "./design-system";
import swarmRouter from "./swarm";

const router: IRouter = Router();

router.use(healthRouter);
router.use(designSystemRouter);
router.use(swarmRouter);

export default router;
