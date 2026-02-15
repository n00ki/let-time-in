<script lang="ts">
  import CodeBlock from '$components/code-block.svelte';
</script>

<section class="fade-in-section px-6 py-20 md:py-24">
  <div class="mx-auto max-w-5xl">
    <div class="mb-12 text-center">
      <span class="stagger-1 text-primary mb-3 block font-mono text-xs tracking-[0.2em] uppercase">
        Cascading
      </span>
      <h2 class="stagger-1 text-foreground font-serif text-3xl md:text-4xl">
        Set it once. Override when you want.
      </h2>
    </div>

    <div class="stagger-3 border-border bg-card mx-auto max-w-3xl rounded-2xl border p-6">
      <CodeBlock>
        <!-- prettier-ignore -->
        <pre><code
><span class="text-muted-foreground/50">&lt;!-- Set once on the parent --&gt;</span>
<span class="text-muted-foreground">&lt;</span><span class="text-primary">main</span> <span class="text-blue-400">data-ages-as</span>=<span class="text-emerald-400">"paper"</span> <span class="text-blue-400">data-born</span>=<span class="text-emerald-400">"2020-03-15"</span><span class="text-muted-foreground">&gt;</span>

  <span class="text-muted-foreground">&lt;</span><span class="text-primary">article</span><span class="text-muted-foreground">&gt;</span>Inherits both<span class="text-muted-foreground">&lt;/</span><span class="text-primary">article</span><span class="text-muted-foreground">&gt;</span>

  <span class="text-muted-foreground/50">&lt;!-- Override either one --&gt;</span>
  <span class="text-muted-foreground">&lt;</span><span class="text-primary">button</span> <span class="text-blue-400">data-ages-as</span>=<span class="text-emerald-400">"metal"</span> <span class="text-blue-400">data-born</span>=<span class="text-emerald-400">"2024-01-01"</span><span class="text-muted-foreground">&gt;</span>Different material, different age<span class="text-muted-foreground">&lt;/</span><span class="text-primary">button</span><span class="text-muted-foreground">&gt;</span>
<span class="text-muted-foreground">&lt;/</span><span class="text-primary">main</span><span class="text-muted-foreground">&gt;</span></code></pre>
      </CodeBlock>
    </div>

    <p class="stagger-4 text-muted-foreground mt-4 text-center text-sm">
      Both material and age cascade. Override either on any child.
    </p>
  </div>
</section>
