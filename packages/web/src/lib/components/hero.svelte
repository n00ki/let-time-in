<script lang="ts">
  interface Props {
    onCopyCdn: () => void;
    cdnCopied: boolean;
  }

  let { onCopyCdn, cdnCopied }: Props = $props();
</script>

<section class="relative flex min-h-screen flex-col items-center justify-center px-6 py-20">
  <div class="flex flex-col items-center text-center">
    <span class="fade-up fd1 text-primary mb-10 font-mono text-[11px] tracking-[0.3em] uppercase">
      let-time-in
    </span>

    <h1
      class="fade-up fd2 text-foreground font-serif text-5xl leading-[1.1] tracking-tight md:text-6xl lg:text-7xl"
    >
      Software doesn't age.<br />
      <em class="text-primary/90">Maybe it should.</em>
    </h1>

    <p
      class="fade-up fd3 text-muted-foreground mt-8 max-w-md text-lg leading-relaxed md:max-w-lg md:text-xl"
    >
      Software ships pristine and stays that way forever. That's weird.
      <em>let-time-in</em> is a tiny utility that makes your interface age over time.
    </p>

    <div class="fade-up fd4 mt-12 flex flex-wrap items-center justify-center gap-4">
      <a
        href="https://github.com/n00ki/let-time-in"
        target="_blank"
        rel="noopener noreferrer"
        class="bg-primary text-primary-foreground hover:bg-accent hover:shadow-primary/20 rounded-full px-8 py-3.5 text-sm font-medium transition-all hover:shadow-lg"
      >
        View on GitHub
      </a>
      <button
        onclick={onCopyCdn}
        class="border-border text-foreground hover:border-muted-foreground/40 rounded-full border bg-transparent px-8 py-3.5 text-sm font-medium transition-all"
        aria-label="Copy CDN link"
      >
        {cdnCopied ? 'Copied!' : 'Copy CDN'}
      </button>
    </div>

    <p class="fade-up fd5 text-muted-foreground/60 mt-16 font-mono text-[11px] tracking-wide">
      zero dependencies · framework agnostic
    </p>
  </div>

  <div class="fade-up fd5 animate-float absolute bottom-10 left-1/2 -translate-x-1/2">
    <div class="text-muted-foreground/30 flex flex-col items-center gap-2">
      <span class="text-[10px] tracking-widest uppercase">Scroll</span>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        aria-hidden="true"
      >
        <path d="M12 5v14M5 12l7 7 7-7" />
      </svg>
    </div>
  </div>
</section>
