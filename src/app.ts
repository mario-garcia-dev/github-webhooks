import { envs } from './config/index.js';
import { AppRoutes } from './presentation/routes.js';
import { Server } from './presentation/server.js';

(async () => {
  main();
})();

async function main() {
  const server = new Server(envs.PORT, AppRoutes.routes);

  server.start();
}
