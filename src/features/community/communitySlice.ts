import {createSlice, type PayloadAction} from '@reduxjs/toolkit';

interface CommunityState {
  composerOpen: boolean;
  draftText: string;
  draftImageUris: string[];
  linkedWorkoutId: string | null;
}

const initialState: CommunityState = {
  composerOpen: false,
  draftText: '',
  draftImageUris: [],
  linkedWorkoutId: null,
};

const communitySlice = createSlice({
  name: 'community',
  initialState,
  reducers: {
    openComposer(state) {
      state.composerOpen = true;
    },
    closeComposer() {
      return initialState;
    },
    setDraftText(state, action: PayloadAction<string>) {
      state.draftText = action.payload;
    },
    addDraftImage(state, action: PayloadAction<string>) {
      state.draftImageUris.push(action.payload);
    },
    removeDraftImage(state, action: PayloadAction<string>) {
      state.draftImageUris = state.draftImageUris.filter(
        uri => uri !== action.payload,
      );
    },
    linkWorkout(state, action: PayloadAction<string | null>) {
      state.linkedWorkoutId = action.payload;
    },
  },
});

export const {
  openComposer,
  closeComposer,
  setDraftText,
  addDraftImage,
  removeDraftImage,
  linkWorkout,
} = communitySlice.actions;

export default communitySlice.reducer;
