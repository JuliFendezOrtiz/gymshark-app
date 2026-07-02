import {createSlice, type PayloadAction} from '@reduxjs/toolkit';

interface ContentState {
  paywallVisible: boolean;
  paywallContentId: string | null;
}

const initialState: ContentState = {
  paywallVisible: false,
  paywallContentId: null,
};

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {
    showPaywall(state, action: PayloadAction<string>) {
      state.paywallVisible = true;
      state.paywallContentId = action.payload;
    },
    hidePaywall() {
      return initialState;
    },
  },
});

export const {showPaywall, hidePaywall} = contentSlice.actions;
export default contentSlice.reducer;
