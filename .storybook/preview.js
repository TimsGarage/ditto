// 1. Import library CSS in strict cascade order
import '../src/lib/styles/layers.css';
import '../src/lib/styles/tokens.css';
import '../src/lib/styles/themes.css';
import './preview.css';

import StorybookDecorator from './StorybookDecorator.svelte';

/** @type { import('@storybook/svelte').Preview } */
const preview = {
  globalTypes: {
    theme: {
      description: 'Global UI Theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        dynamicTitle: true,
        items: [
          { value: 'system', title: 'System Default', icon: 'mirror' },
          { value: 'light', title: 'Light Mode', icon: 'sun' },
          { value: 'dark', title: 'Dark Mode', icon: 'moon' },
          { value: 'side-by-side', title: 'Side-by-Side (Light + Dark)', icon: 'sidebyside' }
        ]
      }
    }
  },

  initialGlobals: {
    theme: 'system'
  },

  decorators: [
    (Story, context) => ({
      Component: StorybookDecorator,
      props: {
        theme: context.globals.theme || 'system'
      }
    })
  ],

  parameters: {
    backgrounds: { disable: true },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    }
  }
};

export default preview;