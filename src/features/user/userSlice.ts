import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import type {MembershipTier, Locale} from '@types/domain';

interface UserState {
  id: string | null;
  accessToken: string | null;
  membership: MembershipTier;
  locale: Locale;
  isAuthenticated: boolean;
}

const initialState: UserState = {
  id: null,
  accessToken: null,
  membership: 'free',
  locale: 'en',
  isAuthenticated: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    sessionEstablished(
      state,
      action: PayloadAction<{
        id: string;
        accessToken: string;
        membership: MembershipTier;
        locale: Locale;
      }>,
    ) {
      state.id = action.payload.id;
      state.accessToken = action.payload.accessToken;
      state.membership = action.payload.membership;
      state.locale = action.payload.locale;
      state.isAuthenticated = true;
    },
    tokenRefreshed(state, action: PayloadAction<string>) {
      state.accessToken = action.payload;
    },
    membershipChanged(state, action: PayloadAction<MembershipTier>) {
      state.membership = action.payload;
    },
    localeChanged(state, action: PayloadAction<Locale>) {
      state.locale = action.payload;
    },
    signedOut() {
      return initialState;
    },
  },
});

export const {
  sessionEstablished,
  tokenRefreshed,
  membershipChanged,
  localeChanged,
  signedOut,
} = userSlice.actions;

export default userSlice.reducer;
