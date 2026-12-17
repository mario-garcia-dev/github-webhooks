import { Webhooks } from "@octokit/webhooks";
import { NextFunction, Request, Response } from "express";
import { envs } from "../../../../config/envs.js";

export class GitHubSHA256Middleware {

  static async verifyGithubSignature(req: Request, res: Response, next: NextFunction) {
    try {
      const webhook = new Webhooks({ secret: envs.GITHUB_SECRET_TOKEN });
      const signature = req.headers["x-hub-signature-256"] as string;
      const payload = JSON.stringify(req.body);

      if (!signature) return res.status(401).send({error: `Invalid signature`});

      if (!await webhook.verify(payload, signature)) {
        return res.status(401).send({error: `Invalid verification`});
      }

      next();
    } catch (error) {
      return res.status(401).send({error: `Invalid verification`});
    }
  };
}