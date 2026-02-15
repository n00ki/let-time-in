<script lang="ts">
  import { onMount } from 'svelte';
  import { SvelteDate } from 'svelte/reactivity';
  import { ModeWatcher } from 'mode-watcher';
  import ThemeToggle from '$components/theme-toggle.svelte';
  import Hero from '$components/hero.svelte';
  import Playground from '$components/playground.svelte';
  import Materials from '$components/materials.svelte';
  import Usage from '$components/usage.svelte';
  import ManualControl from '$components/manual-control.svelte';
  import Cascading from '$components/cascading.svelte';
  import Footer from '$components/footer.svelte';

  type Material = 'paper' | 'metal' | 'plastic';

  let ageYears = $state(0);
  let material = $state<Material>('paper');
  let cdnCopied = $state(false);
  let htmlCopied = $state(false);

  async function copyCdn() {
    const cdnLink =
      `<link rel="stylesheet" href="https://unpkg.com/let-time-in@1/let-time-in.css" />\n<script src="https://unpkg.com/let-time-in@1/let-time-in.js" defer><` +
      `/script>`;
    await navigator.clipboard.writeText(cdnLink);
    cdnCopied = true;
    setTimeout(() => (cdnCopied = false), 2000);
  }

  async function copyHtml() {
    const born = new SvelteDate();
    born.setFullYear(born.getFullYear() - Math.round(ageYears));
    const bornStr = born.toISOString().split('T')[0];
    const html = `<div data-ages-as="${material}" data-born="${bornStr}">\n  <!-- your content -->\n</div>`;
    await navigator.clipboard.writeText(html);
    htmlCopied = true;
    setTimeout(() => (htmlCopied = false), 2000);
  }

  onMount(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.fade-in-section').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  });
</script>

<ModeWatcher defaultMode="system" disableTransitions={false} />

<div class="fixed top-6 right-6 z-50">
  <ThemeToggle />
</div>

<main class="min-h-screen">
  <Hero onCopyCdn={copyCdn} {cdnCopied} />

  <Playground
    {ageYears}
    {material}
    onAgeChange={(age: number) => (ageYears = age)}
    onMaterialChange={(mat: Material) => (material = mat)}
    onCopyHtml={copyHtml}
    {htmlCopied}
  />

  <Materials />

  <Usage />

  <Cascading />

  <ManualControl />

  <Footer />
</main>
