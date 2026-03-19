<script>
  import { onMount, onDestroy } from 'svelte';

  let { command = '' } = $props();

  let time = $state('');

  function tick() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    time = `${h}:${m}:${s}`;
  }

  let interval;
  onMount(() => { tick(); interval = setInterval(tick, 1000); });
  onDestroy(() => clearInterval(interval));
</script>

<div class="status-bar">
  <span class="cmd-label">
    {#if command}
      <span class="muted">cmd: </span><span class="hi">{command}</span>
    {:else}
      <span class="muted">ready</span>
    {/if}
  </span>
  <span class="clock">{time}</span>
</div>

<style>
  .status-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.4rem 1.5rem;
    background: #222226;
    border-top: 1px solid rgba(107, 107, 122, 0.25);
    font-size: 12px;
    color: var(--muted);
    flex-shrink: 0;
  }

  .hi  { color: var(--teal); }
  .clock { color: var(--teal); font-variant-numeric: tabular-nums; }
</style>
