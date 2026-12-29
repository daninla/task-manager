import type { NestExpressApplication } from '@nestjs/platform-express';

/** Create the app with this option: `configureApp` registers the JSON body parser itself. */
export const APP_OPTIONS = { bodyParser: false };

/** HTTP setup shared by the server and the integration tests. */
export function configureApp(app: NestExpressApplication): void {
  app.setGlobalPrefix('api');
  app.disable('x-powered-by');
  // JSON only. Browsers send form and plain-text bodies cross-site without a CORS preflight,
  // so accepting them would let any website create data here.
  app.useBodyParser('json');
}
