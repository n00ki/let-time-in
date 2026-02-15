<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    label?: string;
    lang?: string;
    children: Snippet;
  }

  let { label, lang, children }: Props = $props();
</script>

{#if label}
  <div class="mb-4 flex items-center justify-between">
    <span class="text-muted-foreground text-xs font-medium tracking-wide uppercase">{label}</span>
    {#if lang}
      <span class="text-muted-foreground/50 text-xs">{lang}</span>
    {/if}
  </div>
{/if}
<div class="code-block">
  {@render children()}
</div>
