/**
 * Detox E2E: join a challenge.
 */
describe('Join challenge flow', () => {
  beforeAll(async () => {
    await device.launchApp({newInstance: true});
    await element(by.id('onboarding-skip')).tap();
  });

  it('navigates to challenges and joins one', async () => {
    await element(by.text('Challenges')).tap();
    await element(by.text('30 Day Streak')).tap();
    await element(by.id('join-challenge')).tap();

    await expect(element(by.id('claim-reward'))).toExist();
  });
});
