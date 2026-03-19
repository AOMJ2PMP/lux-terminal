<script>
  let { title = 'lux@terminal: ~' } = $props();
</script>

<div class="window-bar">
  <div class="dots">
    <span class="dot dot-red"></span>
    <span class="dot dot-yellow"></span>
    <span class="dot dot-green"></span>
  </div>
  <span class="title">{title}</span>
</div>

<style>
  .window-bar {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.6rem 1rem;
    background: #222226;
    border-bottom: 1px solid rgba(107, 107, 122, 0.25);
    flex-shrink: 0;
  }

  .dots {
    display: flex;
    gap: 6px;
  }

  .dot {
    width: 12px;
    height: 12px;
    border-radius: 50% !important;
    display: inline-block;
  }

  .dot-red    { background: var(--red); }
  .dot-yellow { background: var(--yellow); }
  .dot-green  { background: var(--green); }

  .title {
    color: var(--muted);
    font-size: 12px;
    font-family: var(--font);
    flex: 1;
    text-align: center;
    margin-right: 54px; /* balance the dots width */
  }
</style>
