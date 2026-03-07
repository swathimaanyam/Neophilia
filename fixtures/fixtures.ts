import { test as base } from '@playwright/test';
import { blockAds } from '../utilities/adDetector';

export const test = base.extend({
  context: async ({ context }, use) => {
    await blockAds(context);
    await use(context);
  }
});

export { expect } from '@playwright/test';