<script>
  let { children } = $props();
</script>

<div class="crt-wrapper terminal-shell">
  {@render children()}
</div>

<style>
  .terminal-shell {
    width: 100%;
    max-width: 900px;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: var(--bg);
  }
</style>
