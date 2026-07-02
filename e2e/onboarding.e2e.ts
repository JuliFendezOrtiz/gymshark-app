/**
 * Detox E2E: critical onboarding flow.
 * Goal -> Experience -> Frequency -> Summary -> Train home.
 */
describe('Onboarding flow', () => {
  beforeAll(async () => {
    await device.launchApp({newInstance: true});
  });

  it('completes onboarding and lands on the Train tab', async () => {
    await element(by.id('goal-build_muscle')).tap();
    await element(by.id('goal-continue')).tap();

    await element(by.id('experience-intermediate')).tap();
    await element(by.id('experience-continue')).tap();

    await element(by.id('frequency-4')).tap();
    await element(by.id('frequency-continue')).tap();

    await element(by.id('summary-finish')).tap();

    await expect(element(by.id('start-workout'))).toBeVisible();
  });

  it('lets the user skip onboarding with a default plan', async () => {
    await device.launchApp({newInstance: true});
    await element(by.id('onboarding-skip')).tap();
    await expect(element(by.id('start-workout'))).toBeVisible();
  });
});
