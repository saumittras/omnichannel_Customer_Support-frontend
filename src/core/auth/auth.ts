import { betterAuth } from "better-auth";
import { genericOAuth } from "better-auth/plugins";
import { getServerEnv } from "@/core/config/env";
import { USER_ROLES } from "./rbac";

const env = getServerEnv();

export const auth = betterAuth({
  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.BETTER_AUTH_URL,
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  socialProviders: {
    ...(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
      ? {
          google: {
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
          },
        }
      : {}),
    ...(env.FACEBOOK_CLIENT_ID && env.FACEBOOK_CLIENT_SECRET
      ? {
          facebook: {
            clientId: env.FACEBOOK_CLIENT_ID,
            clientSecret: env.FACEBOOK_CLIENT_SECRET,
          },
        }
      : {}),
  },
  plugins: [
    ...(env.INSTAGRAM_CLIENT_ID && env.INSTAGRAM_CLIENT_SECRET
      ? [
          genericOAuth({
            config: [
              {
                providerId: "instagram",
                clientId: env.INSTAGRAM_CLIENT_ID,
                clientSecret: env.INSTAGRAM_CLIENT_SECRET,
                authorizationUrl: "https://api.instagram.com/oauth/authorize",
                tokenUrl: "https://api.instagram.com/oauth/access_token",
                userInfoUrl: "https://graph.instagram.com/me?fields=id,username",
                scopes: ["instagram_business_basic", "instagram_business_manage_messages"],
              },
            ],
          }),
        ]
      : []),
  ],
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: USER_ROLES.ADMIN,
        input: false,
      },
      tenantId: {
        type: "string",
        required: false,
        input: false,
      },
    },
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5,
    },
  },
});

export type AuthSession = typeof auth.$Infer.Session;
