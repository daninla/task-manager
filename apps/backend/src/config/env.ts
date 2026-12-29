import { config } from 'dotenv';
import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
  // There is no authentication, so by default the API is not reachable from the network.
  API_HOST: z.string().default('127.0.0.1'),
  API_PORT: z.coerce.number().int().min(1).max(65535).default(3000),
});

type Env = z.infer<typeof envSchema>;

/** Reads the repository-level `.env`; variables that are already set take precedence. */
export function loadEnv(): Env {
  config({ path: new URL('../../../../.env', import.meta.url), quiet: true });
  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    throw new Error(`Invalid environment configuration:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}
