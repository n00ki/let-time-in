import { init, refresh } from './runtime';

declare global {
  interface Window {
    letTimeIn?: {
      init: typeof init;
      refresh: typeof refresh;
    };
  }
}

function bootstrap(): void {
  const controller = init({ observe: true });

  window.letTimeIn = {
    init,
    refresh: controller.refresh
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
