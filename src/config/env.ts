/**
 * Environment configuration.
 * Resolves the active environment (DEV / PRE / PROD) and exposes typed config.
 */

export type Environment = 'dev' | 'pre' | 'prod';

interface EnvConfig {
  apiBaseUrl: string;
  wsBaseUrl: string;
  cdnBaseUrl: string;
  sentryDsn: string;
  shopDeepLinkScheme: string;
}

const CONFIGS: Record<Environment, EnvConfig> = {
  dev: {
    apiBaseUrl: 'https://dev-api.gymshark-app.com',
    wsBaseUrl: 'wss://dev-ws.gymshark-app.com',
    cdnBaseUrl: 'https://dev-cdn.gymshark-app.com',
    sentryDsn: 'https://dev@sentry.io/gymshark-app',
    shopDeepLinkScheme: 'gymshark-dev://',
  },
  pre: {
    apiBaseUrl: 'https://pre-api.gymshark-app.com',
    wsBaseUrl: 'wss://pre-ws.gymshark-app.com',
    cdnBaseUrl: 'https://pre-cdn.gymshark-app.com',
    sentryDsn: 'https://pre@sentry.io/gymshark-app',
    shopDeepLinkScheme: 'gymshark-pre://',
  },
  prod: {
    apiBaseUrl: 'https://api.gymshark-app.com',
    wsBaseUrl: 'wss://ws.gymshark-app.com',
    cdnBaseUrl: 'https://cdn.gymshark-app.com',
    sentryDsn: 'https://prod@sentry.io/gymshark-app',
    shopDeepLinkScheme: 'gymshark://',
  },
};

const ACTIVE_ENV: Environment =
  (process.env.APP_ENV as Environment | undefined) ?? 'dev';

export const env: EnvConfig = CONFIGS[ACTIVE_ENV];
export const activeEnvironment: Environment = ACTIVE_ENV;
