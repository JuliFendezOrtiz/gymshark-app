import {configureStore, combineReducers} from '@reduxjs/toolkit';
import {setupListeners} from '@reduxjs/toolkit/query';

import {apiSlice} from '@api/apiSlice';
import onboardingReducer from '@features/onboarding/onboardingSlice';
import trainingReducer from '@features/training/trainingSlice';
import communityReducer from '@features/community/communitySlice';
import challengesReducer from '@features/challenges/challengesSlice';
import contentReducer from '@features/content/contentSlice';
import userReducer from '@features/user/userSlice';
import {syncMiddleware} from '@services/sync/syncMiddleware';

const rootReducer = combineReducers({
  [apiSlice.reducerPath]: apiSlice.reducer,
  onboarding: onboardingReducer,
  training: trainingReducer,
  community: communityReducer,
  challenges: challengesReducer,
  content: contentReducer,
  user: userReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['sync/bootstrap'],
      },
    })
      .concat(apiSlice.middleware)
      .concat(syncMiddleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
