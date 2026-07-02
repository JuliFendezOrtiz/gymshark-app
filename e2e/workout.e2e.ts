/**
 * Detox E2E: complete a workout and log a set.
 */
describe('Complete workout flow', () => {
  beforeAll(async () => {
    await device.launchApp({newInstance: true});
    // Assume onboarding already completed in a prior run or via launch args.
    await element(by.id('onboarding-skip')).tap();
  });

  it('logs a set and finishes the workout', async () => {
    await element(by.id('start-workout')).tap();

    await element(by.id('weight-input-1')).typeText('60');
    await element(by.id('reps-input-1')).typeText('10');
    await element(by.id('log-set-1')).tap();

    await element(by.id('finish-workout')).tap();

    // Workout summary appears with cross-sell.
    await expect(element(by.id('summary-done'))).toBeVisible();
  });
});
