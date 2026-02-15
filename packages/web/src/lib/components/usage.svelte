<script lang="ts">
  import CodeBlock from '$components/code-block.svelte';
</script>

<section class="fade-in-section px-6 py-24 md:py-32">
  <div class="mx-auto max-w-3xl">
    <div class="mb-16 text-center">
      <span
        class="stagger-1 text-primary mb-4 block font-mono text-[11px] tracking-[0.25em] uppercase"
      >
        Usage
      </span>
      <h2 class="stagger-1 text-foreground font-serif text-4xl md:text-5xl">
        Two lines. You're done.
      </h2>
    </div>

    <div class="space-y-8">
      <div class="stagger-2 border-border bg-card rounded-2xl border p-6">
        <CodeBlock label="Include">
          <!-- prettier-ignore -->
          <pre><code
><span class="text-muted-foreground">&lt;</span><span class="text-primary">link</span> <span class="text-blue-400">rel</span>=<span class="text-emerald-400">"stylesheet"</span> <span class="text-blue-400">href</span>=<span class="text-emerald-400">"https://unpkg.com/let-time-in@1/let-time-in.css"</span> <span class="text-muted-foreground">/&gt;</span>
<span class="text-muted-foreground">&lt;</span><span class="text-primary">script</span> <span class="text-blue-400">src</span>=<span class="text-emerald-400">"https://unpkg.com/let-time-in@1/let-time-in.js"</span> <span class="text-blue-400">defer</span><span class="text-muted-foreground">&gt;&lt;/</span><span class="text-primary">script</span><span class="text-muted-foreground">&gt;</span></code></pre>
        </CodeBlock>
      </div>

      <div class="stagger-3 border-border bg-card rounded-2xl border p-6">
        <CodeBlock label="Use">
          <!-- prettier-ignore -->
          <pre><code
><span class="text-muted-foreground">&lt;</span><span class="text-primary">article</span> <span class="text-blue-400">class</span>=<span class="text-emerald-400">"card"</span> <span class="text-blue-400">data-ages-as</span>=<span class="text-emerald-400">"paper"</span> <span class="text-blue-400">data-born</span>=<span class="text-emerald-400">"2024-01-15"</span><span class="text-muted-foreground">&gt;</span>
  <span class="text-muted-foreground">&lt;</span><span class="text-primary">h2</span><span class="text-muted-foreground">&gt;</span>My First Post<span class="text-muted-foreground">&lt;/</span><span class="text-primary">h2</span><span class="text-muted-foreground">&gt;</span>
  <span class="text-muted-foreground">&lt;</span><span class="text-primary">p</span><span class="text-muted-foreground">&gt;</span>This will yellow over time.<span class="text-muted-foreground">&lt;/</span><span class="text-primary">p</span><span class="text-muted-foreground">&gt;</span>
<span class="text-muted-foreground">&lt;/</span><span class="text-primary">article</span><span class="text-muted-foreground">&gt;</span>

<span class="text-muted-foreground">&lt;</span><span class="text-primary">button</span> <span class="text-blue-400">data-ages-as</span>=<span class="text-emerald-400">"metal"</span> <span class="text-blue-400">data-born</span>=<span class="text-emerald-400">"2019-03-20"</span><span class="text-muted-foreground">&gt;</span>
  Ship It
<span class="text-muted-foreground">&lt;/</span><span class="text-primary">button</span><span class="text-muted-foreground">&gt;</span></code></pre>
        </CodeBlock>
      </div>
    </div>

    <p class="stagger-4 text-muted-foreground mt-10 text-center leading-relaxed">
      It reads the birthday, calculates age, sets <code
        class="bg-muted rounded-md px-2 py-1 text-sm">--age</code
      >
      from 0 to 1.
      <br class="hidden md:block" />
      Your UI gets older every day.
    </p>
  </div>
</section>
