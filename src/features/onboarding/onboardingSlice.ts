import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import type {
  FitnessGoal,
  ExperienceLevel,
  OnboardingProfile,
} from '@types/domain';

interface OnboardingState {
  step: number;
  draft: Partial<OnboardingProfile>;
  completed: boolean;
  skipped: boolean;
}

const initialState: OnboardingState = {
  step: 0,
  draft: {},
  completed: false,
  skipped: false,
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    setGoal(state, action: PayloadAction<FitnessGoal>) {
      state.draft.goal = action.payload;
    },
    setExperience(state, action: PayloadAction<ExperienceLevel>) {
      state.draft.experience = action.payload;
    },
    setDaysPerWeek(state, action: PayloadAction<number>) {
      state.draft.daysPerWeek = action.payload;
    },
    nextStep(state) {
      state.step += 1;
    },
    previousStep(state) {
      state.step = Math.max(0, state.step - 1);
    },
    skipOnboarding(state) {
      state.skipped = true;
      state.completed = false;
    },
    finishOnboarding(state) {
      state.completed = true;
      state.skipped = false;
    },
    resetOnboarding() {
      return initialState;
    },
  },
});

export const {
  setGoal,
  setExperience,
  setDaysPerWeek,
  nextStep,
  previousStep,
  skipOnboarding,
  finishOnboarding,
  resetOnboarding,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;
