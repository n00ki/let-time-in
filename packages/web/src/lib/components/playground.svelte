<script lang="ts">
  const MATERIALS = ['paper', 'metal', 'plastic'] as const;
  type Material = (typeof MATERIALS)[number];

  interface Props {
    ageYears: number;
    material: Material;
    onAgeChange: (age: number) => void;
    onMaterialChange: (material: Material) => void;
    onCopyHtml: () => void;
    htmlCopied: boolean;
  }

  let { ageYears, material, onAgeChange, onMaterialChange, onCopyHtml, htmlCopied }: Props =
    $props();

  const ageIntensity = $derived(Math.min(ageYears / 20, 1));

  const ageDisplayShort = $derived.by(() => {
    if (ageYears < 1) {
      const months = Math.round(ageYears * 12);
      return `${months}mo`;
    }
    return `${ageYears.toFixed(1)}y`;
  });

  function handleAgeSlider(e: Event) {
    onAgeChange(parseFloat((e.target as HTMLInputElement).value));
  }
</script>

<section id="playground" class="fade-in-section px-6 py-24 md:py-32">
  <div class="mx-auto max-w-6xl">
    <div class="mb-16 text-center">
      <span class="text-primary mb-4 block font-mono text-xs tracking-[0.25em] uppercase">
        Playground
      </span>
      <h2 class="text-foreground mb-4 font-serif text-4xl md:text-5xl">Watch time do its thing.</h2>
      <p class="text-muted-foreground mx-auto max-w-lg text-lg">See decades pass in seconds.</p>
    </div>

    <div
      class="border-border bg-card mb-8 flex flex-wrap items-center justify-between gap-6 rounded-2xl border px-6 py-5 md:px-8"
    >
      <div class="flex min-w-50 flex-1 items-center gap-4">
        <label
          for="age-slider"
          class="text-muted-foreground font-mono text-[11px] tracking-[0.15em] whitespace-nowrap uppercase"
          >Age</label
        >
        <input
          id="age-slider"
          type="range"
          min="0"
          max="20"
          step="0.1"
          value={ageYears}
          oninput={handleAgeSlider}
          class="flex-1"
        />
        <span class="text-primary w-16 font-mono text-sm">{ageDisplayShort}</span>
      </div>

      <div class="flex items-center gap-3">
        <span class="text-muted-foreground font-mono text-[11px] tracking-[0.15em] uppercase"
          >Material</span
        >
        <div class="flex items-center gap-1.5">
          {#each MATERIALS as mat (mat)}
            <button
              onclick={() => onMaterialChange(mat)}
              class="rounded-full border px-4 py-1.5 font-mono text-[11px] tracking-wide capitalize transition-all duration-150
                {material === mat
                ? 'bg-foreground text-background border-transparent'
                : 'border-border text-muted-foreground hover:border-muted-foreground/40 hover:text-foreground'}"
            >
              {mat}
            </button>
          {/each}
        </div>
      </div>
    </div>

    <!-- Demo cards grid -->
    <div class="border-border bg-secondary overflow-hidden rounded-3xl border">
      <div class="p-8 md:p-12">
        <div class="grid gap-8 md:grid-cols-3">
          <!-- The Inspiration card -->
          <div
            data-ages-as={material}
            data-born
            style="--age: {ageIntensity};"
            class="rounded-xl bg-stone-50 p-6 shadow-sm ring-1 ring-stone-200/60"
          >
            <div class="mb-3 flex items-center gap-2">
              <div
                class="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100/80 text-amber-700"
              >
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <span class="text-sm font-semibold text-stone-800">The Inspiration</span>
            </div>
            <div class="text-sm leading-relaxed text-stone-600">
              "I like age on things. Software doesn't age. Software looks the same over time."
            </div>
            <div class="mt-3 text-xs text-stone-400">— Jason Fried</div>
          </div>

          <!-- Dashboard card -->
          <div
            data-ages-as={material}
            data-born
            style="--age: {ageIntensity};"
            class="rounded-xl bg-stone-50 p-6 shadow-sm ring-1 ring-stone-200/60"
          >
            <div class="mb-4 flex items-center justify-between">
              <span class="text-sm font-semibold text-stone-800">Monthly Revenue</span>
              <span
                class="rounded-full bg-emerald-100/80 px-2 py-0.5 text-xs font-medium text-emerald-700"
              >
                +12.5%
              </span>
            </div>
            <div class="mb-4 text-3xl font-bold text-stone-900">$48,352</div>
            <div class="flex h-10 items-end gap-1">
              {#each [35, 48, 38, 62, 44, 68, 58, 72, 82, 68, 85, 92] as h, i (i)}
                <div
                  class="flex-1 rounded-t bg-linear-to-t from-amber-500 to-amber-400"
                  style="height: {h}%"
                ></div>
              {/each}
            </div>
            <div class="mt-2 flex justify-between text-xs text-stone-400">
              <span>Jan</span>
              <span>Dec</span>
            </div>
          </div>

          <!-- Music player card -->
          <div
            data-ages-as={material}
            data-born
            style="--age: {ageIntensity};"
            class="flex flex-col rounded-xl bg-stone-50 p-6 shadow-sm ring-1 ring-stone-200/60"
          >
            <div class="mb-4 flex items-center gap-3">
              <div
                class="h-12 w-12 rounded-lg bg-linear-to-br from-amber-200 via-orange-100 to-rose-200"
              ></div>
              <div>
                <div class="text-sm font-semibold text-stone-800">The Podcast</div>
                <div class="text-xs text-stone-500">David Senra</div>
              </div>
            </div>
            <div class="mb-4">
              <div class="h-1 rounded-full bg-stone-200">
                <div class="h-1 w-3/5 rounded-full bg-amber-400"></div>
              </div>
              <div class="mt-1.5 flex justify-between text-[10px] text-stone-400">
                <span>2:14</span>
                <span>3:42</span>
              </div>
            </div>
            <div
              class="mt-auto flex items-center justify-between border-t border-stone-200/60 pt-4"
            >
              <div class="text-xs text-stone-400">Aged {ageDisplayShort}</div>
              <div
                class="rounded-full bg-stone-200/60 px-2 py-0.5 text-xs text-stone-500 capitalize"
              >
                {material}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        class="border-border bg-card flex items-center justify-between border-t px-6 py-4 md:px-8"
      >
        <p class="text-muted-foreground font-mono text-xs tracking-wide">
          Same markup. <span class="text-primary font-medium">{ageDisplayShort}</span>
          of <span class="text-primary font-medium">{material}</span> aging.
        </p>
        <button
          onclick={onCopyHtml}
          class="text-muted-foreground hover:text-foreground flex items-center gap-2 font-mono text-xs tracking-wide transition-colors"
          aria-label="Copy HTML code"
        >
          {#if htmlCopied}
            <svg
              class="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
            Copied
          {:else}
            <svg
              class="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
            Copy HTML
          {/if}
        </button>
      </div>
    </div>
  </div>
</section>
