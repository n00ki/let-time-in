<script lang="ts">
  import { mode } from 'mode-watcher';
  import { toggleMode, setupThemeKeyListener } from '$hooks/use-theme';

  const isLight = $derived(mode.current === 'light');

  $effect(() => setupThemeKeyListener());
</script>

{#if mode.current}
  <button
    onclick={toggleMode}
    class="group border-border bg-background/80 text-muted-foreground hover:border-muted-foreground/40 relative flex h-11 w-11
      items-center justify-center rounded-full border
      backdrop-blur-sm transition-all duration-300"
    aria-label="Turn light {isLight ? 'off' : 'on'}"
  >
    <span
      class="bg-foreground text-background pointer-events-none absolute top-1/2 right-full mr-3
        flex -translate-y-1/2 items-center gap-1.5 rounded-md px-2.5 py-1.5
        text-xs whitespace-nowrap opacity-0 transition-opacity duration-150
        group-hover:opacity-100 group-focus-visible:opacity-100"
      role="tooltip"
    >
      <span>turn light {isLight ? 'off' : 'on'}</span>
      <kbd
        class="bg-background/15 inline-flex h-5 min-w-5 items-center justify-center
          rounded-sm px-1 font-mono text-[10px] uppercase"
      >
        T
      </kbd>
    </span>

    <div
      class="absolute -inset-1 rounded-full opacity-0 blur-md transition-opacity duration-500
        {isLight && 'opacity-70'}"
      style="background: radial-gradient(circle, oklch(0.85 0.12 75) 0%, transparent 70%);"
    ></div>

    <svg
      class="relative h-5 w-5 transition-all duration-300
        {isLight ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'}"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
      />
    </svg>
  </button>
{/if}
