<script lang="ts">
  import CodeBlock from '$components/code-block.svelte';
</script>

<section class="fade-in-section px-6 py-24 md:py-32">
  <div class="mx-auto max-w-5xl">
    <div class="mb-12 text-center">
      <span
        class="stagger-1 text-primary mb-4 block font-mono text-[11px] tracking-[0.25em] uppercase"
      >
        Manual Control
      </span>
      <h2 class="stagger-1 text-foreground font-serif text-4xl md:text-5xl">Skip the clock.</h2>
      <p class="stagger-2 text-muted-foreground mx-auto mt-4 max-w-md text-lg">
        Leave <code class="text-primary">data-born</code> empty, set
        <code class="text-primary">--age</code> yourself.
      </p>
    </div>

    <div class="stagger-3 border-border bg-card mx-auto max-w-2xl rounded-2xl border p-6">
      <CodeBlock label="Inline style" lang="HTML">
        <!-- prettier-ignore -->
        <pre><code
><span class="text-muted-foreground">&lt;</span><span class="text-primary">div</span> <span class="text-blue-400">data-ages-as</span>=<span class="text-emerald-400">"paper"</span> <span class="text-blue-400">data-born</span> <span class="text-blue-400">style</span>=<span class="text-emerald-400">"--age: 0.85"</span><span class="text-muted-foreground">&gt;</span>
  20 years in zero seconds.
<span class="text-muted-foreground">&lt;/</span><span class="text-primary">div</span><span class="text-muted-foreground">&gt;</span></code></pre>
      </CodeBlock>

      <div class="mt-6">
        <CodeBlock label="Programmatic" lang="JS">
          <!-- prettier-ignore -->
          <pre><code
><span class="text-primary">import</span> {'{'} <span class="text-blue-400">calculateAge</span> } <span class="text-primary">from</span> <span class="text-emerald-400">'let-time-in'</span>

<span class="text-muted-foreground/60">// 0..1 based on elapsed time</span>
<span class="text-primary">const</span> <span class="text-blue-400">age</span> = <span class="text-blue-400">calculateAge</span>(<span class="text-primary">new</span> <span class="text-blue-400">Date</span>(<span class="text-emerald-400">'2007-06-29'</span>))</code></pre>
        </CodeBlock>
      </div>

      <div class="mt-6 grid grid-cols-3 gap-4">
        <div class="text-center" data-ages-as="paper" style="--age: 0;">
          <div class="rounded-lg bg-stone-50 p-3 shadow-sm ring-1 ring-stone-200/60">
            <div class="text-xs font-medium text-stone-700">Fresh</div>
          </div>
          <code class="text-muted-foreground mt-2 block text-xs">--age: 0</code>
        </div>
        <div class="text-center" data-ages-as="paper" style="--age: 0.5;">
          <div class="rounded-lg bg-stone-50 p-3 shadow-sm ring-1 ring-stone-200/60">
            <div class="text-xs font-medium text-stone-700">Weathered</div>
          </div>
          <code class="text-muted-foreground mt-2 block text-xs">--age: 0.5</code>
        </div>
        <div class="text-center" data-ages-as="paper" style="--age: 1;">
          <div class="rounded-lg bg-stone-50 p-3 shadow-sm ring-1 ring-stone-200/60">
            <div class="text-xs font-medium text-stone-700">Ancient</div>
          </div>
          <code class="text-muted-foreground mt-2 block text-xs">--age: 1</code>
        </div>
      </div>
    </div>
  </div>
</section>
