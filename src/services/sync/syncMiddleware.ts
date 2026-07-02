import type {Middleware} from '@reduxjs/toolkit';

import {getSyncEngine} from './syncEngine';
import type {AppDispatch} from '@app/store';

/**
 * Bridges Redux actions to the offline sync engine.
 *
 * - `sync/bootstrap`: subscribes to connectivity and replays the pending queue.
 * - `training/recordSet`: schedules a flush so set logs reach the backend as
 *   soon as connectivity allows.
 */
export const syncMiddleware: Middleware =
  store => next => (action: unknown) => {
    const result = next(action);
    const typed = action as {type: string};

    if (typed.type === 'sync/bootstrap') {
      const engine = getSyncEngine(store.dispatch as AppDispatch);
      engine.bootstrap();
    }

    if (typed.type === 'training/recordSet') {
      const engine = getSyncEngine(store.dispatch as AppDispatch);
      void engine.flush();
    }

    return result;
  };
