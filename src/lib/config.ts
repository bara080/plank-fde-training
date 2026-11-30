// The only module that reads process.env. Everything else imports from here.

export const env = process.env.VERCEL_ENV ?? "development";

export const commit = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local";
