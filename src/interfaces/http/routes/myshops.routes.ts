import type { RequestHandler, Request, Response } from 'express';
import { Router } from 'express';
import type { MyShopsController } from '../controllers/myshops.controller';

export function createMyShopsRoutes(
  controller: MyShopsController,
  requireAuth: RequestHandler,
  requireStudentOrTrainer: RequestHandler,
  requireTrainer: RequestHandler,
  myShopImageUpload: RequestHandler,
): Router {
  const router = Router();
  const readChain: RequestHandler[] = [requireAuth, requireStudentOrTrainer];

  router.get('/', ...readChain, (req: Request, res: Response) => controller.list(req, res));
  router.get('/:myShopId', ...readChain, (req: Request, res: Response) =>
    controller.getById(req, res),
  );

  router.post('/', [requireAuth, requireTrainer, myShopImageUpload], (req: Request, res: Response) =>
    controller.create(req, res),
  );
  router.patch('/:myShopId', [requireAuth, requireTrainer, myShopImageUpload], (req: Request, res: Response) =>
    controller.patch(req, res),
  );
  router.delete('/:myShopId', [requireAuth, requireTrainer], (req: Request, res: Response) =>
    controller.delete(req, res),
  );

  return router;
}