<script>
  import { onMount, createEventDispatcher } from 'svelte';
  import { typeInto, delay } from '$lib/utils/typewriter.js';

  const dispatch = createEventDispatcher();

  let scanning = $state(true);
  let line1 = $state('');   // $ ./lux --init
  let line2 = $state('');   // name
  let line3 = $state('');   // tagline
  let showLines = $state(false);
  let done = $state(false);

  onMount(async () => {
    // Phase 1: scan line animation (800ms)
    await delay(800);
    scanning = false;
    showLines = true;

    // Phase 2: typewrite init command
    await typeInto(v => line1 = v, '$ ./lux --init', 45);
    await delay(200);

    // Phase 3: name + tagline sequentially
    await typeInto(v => line2 = v, '> loading lux... OK', 35);
    await delay(150);
    await typeInto(v => line3 = v, '> creative developer & data storyteller', 30);
    await delay(400);

    // Phase 4: complete
    done = true;
    dispatch('complete');
  });
</script>

<div class="boot-container">
  {#if scanning}
    <div class="scan-line"></div>
  {/if}

  {#if showLines}
    <div class="boot-lines" class:done>
      <div class="boot-line cmd-color">{line1}<span class="blink">▋</span></div>
      {#if line2}
        <div class="boot-line ok-color">{line2}</div>
      {/if}
      {#if line3}
        <div class="boot-line tag-color">{line3}</div>
      {/if}
    </div>
  {/if}
</div>

<style>
  .boot-container {
    position: relative;
    min-height: 80px;
    margin-bottom: 1rem;
  }

  .boot-lines {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    transition: opacity 300ms ease;
  }

  .boot-lines.done {
    opacity: 0.6;
  }

  .boot-line {
    font-family: var(--font);
    font-size: 14px;
    white-space: pre;
  }

  .cmd-color { color: var(--teal); }
  .ok-color  { color: var(--green); }
  .tag-color { color: var(--white); }
</style>
