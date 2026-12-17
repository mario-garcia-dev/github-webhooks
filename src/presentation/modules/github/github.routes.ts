import { Router } from "express";
import { GitHubController } from './controller.js';
import { GitHubService, DiscordService } from "./services/index.js";
import { GitHubSHA256Middleware } from "./middlewares/github-sha256.middleware.js";

export class GitHubRoutes {

  static get routes(): Router {

    const router = Router();
    const gitHubService = new GitHubService();
    const discordService = new DiscordService();
    const controller = new GitHubController(gitHubService, discordService);

    router.use(GitHubSHA256Middleware.verifyGithubSignature);

    router.post('/', controller.webhookHandler);

    return router;
  }
}