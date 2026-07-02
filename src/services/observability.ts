import * as Sentry from '@sentry/react-native';

import {env, activeEnvironment} from '../config/env';

/**
 * Initialises crash reporting (Sentry) and performance monitoring.
 * Called once at app startup.
 */
export function initObservability(): void {
  Sentry.init({
    dsn: env.sentryDsn,
    environment: activeEnvironment,
    tracesSampleRate: activeEnvironment === 'prod' ? 0.2 : 1.0,
    enableAutoPerformanceTracing: true,
  });
}

export function captureError(error: unknown, context?: Record<string, unknown>): void {
  Sentry.captureException(error, context ? {extra: context} : undefined);
}

export function trackEvent(name: string, data?: Record<string, unknown>): void {
  Sentry.addBreadcrumb({
    category: 'event',
    message: name,
    level: 'info',
    data,
  });
}

/** Lightweight performance trace helper for measuring screen/feature timings. */
export async function measure<T>(
  name: string,
  fn: () => Promise<T>,
): Promise<T> {
  const start = Date.now();
  try {
    return await fn();
  } finally {
    trackEvent(`perf.${name}`, {durationMs: Date.now() - start});
  }
}
