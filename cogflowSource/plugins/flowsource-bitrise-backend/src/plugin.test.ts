import { startTestBackend } from '@backstage/backend-test-utils';
import { flowsourceBitrisePlugin } from './plugin';

describe('flowsourceBitrisePlugin', () => {
  it('should load without errors', async () => {
    await startTestBackend({
      features: [flowsourceBitrisePlugin],
    });
  });
});