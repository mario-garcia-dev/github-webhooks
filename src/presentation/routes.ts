import { Router } from "express";
import { GitHubRoutes } from "./modules/github/github.routes.js";

export class AppRoutes {

  static get routes(): Router {

    const router = Router();

    router.use('/api/github', GitHubRoutes.routes);

    return router;
  }
}