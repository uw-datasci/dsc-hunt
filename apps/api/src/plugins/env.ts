/**
 * Environment configuration via `@fastify/env`.
 *
 * Validates environment variables (injected from Infisical by `pnpm dev`, or read
 * from `.env.local` / `.env` when present) against a JSON schema. Exposes the
 * result on `fastify.config` under the key `config`, so
 * routes and other plugins can read `NODE_ENV`, `PORT`, `HOST`, `CORS_ORIGIN`,
 * `DATABASE_URL`, and the Supabase settings with defaults applied for missing
 * values. `@dsc-hunt/db` reads `DATABASE_URL` from `process.env`.
 */
import type { FastifyInstance } from "fastify";
import fastifyEnv from "@fastify/env";

const schema = {
  type: "object",
  // Secrets the API can't run without: startup fails, naming the missing key.
  required: ["SUPABASE_URL", "SUPABASE_PUBLISHABLE_KEY", "DATABASE_URL"],
  properties: {
    NODE_ENV: { type: "string", default: "development" },
    PORT: { type: "string", default: "8000" },
    HOST: { type: "string", default: "localhost" },
    CORS_ORIGIN: { type: "string", default: "" },
    SUPABASE_URL: { type: "string", minLength: 1 },
    SUPABASE_PUBLISHABLE_KEY: { type: "string", minLength: 1 },
    DATABASE_URL: { type: "string", minLength: 1 },
    // Neon Object Storage (S3-compatible) for riddle images. The four AWS_*
    // names are exactly what Neon's generated .env uses (and what the AWS SDK
    // reads); S3_BUCKET is ours. Optional: image routes return 503 until all
    // five are set. See .env.example.
    AWS_ENDPOINT_URL_S3: { type: "string", default: "" },
    AWS_REGION: { type: "string", default: "" },
    AWS_ACCESS_KEY_ID: { type: "string", default: "" },
    AWS_SECRET_ACCESS_KEY: { type: "string", default: "" },
    S3_BUCKET: { type: "string", default: "" },
  },
} as const;

export async function registerEnv(fastify: FastifyInstance) {
  await fastify.register(fastifyEnv, {
    confKey: "config",
    schema,
    // `pnpm dev` injects secrets as real env vars (scripts/with-secrets.mjs), and
    // real env vars win over these files, which are only a manual fallback.
    dotenv: { path: [".env.local", ".env"], quiet: true },
  });
}
