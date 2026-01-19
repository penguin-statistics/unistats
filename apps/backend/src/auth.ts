import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { anonymous } from "better-auth/plugins/anonymous";
import { passkey } from "@better-auth/passkey";
import { config } from "./config";
import { db } from "./db";
import * as schema from "./db/schema";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    ...(config.auth.google.enabled && {
      google: {
        clientId: config.auth.google.clientId!,
        clientSecret: config.auth.google.clientSecret!,
      },
    }),
    ...(config.auth.github.enabled && {
      github: {
        clientId: config.auth.github.clientId!,
        clientSecret: config.auth.github.clientSecret!,
      },
    }),
  },
  rateLimit: {
    enabled: true,
    window: 60,
    max: 100,
  },
  plugins: [
    passkey({
      rpID: config.auth.passkey.rpID,
      rpName: config.auth.passkey.rpName,
      origin: config.auth.passkey.origin,
    }),
    anonymous(),
  ],
});
