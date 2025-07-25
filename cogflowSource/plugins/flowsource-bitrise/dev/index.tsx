import { createDevApp } from '@backstage/dev-utils';
import { flowsourceBitriseFrontendPlugin, FlowsourceBitriseFrontendPage } from '../src/plugin';

createDevApp()
  .registerPlugin(flowsourceBitriseFrontendPlugin)
  .addPage({
    element: <FlowsourceBitriseFrontendPage />,
    title: 'Root Page',
    path: '/flowsource-bitrise-frontend',
  })
  .render();
