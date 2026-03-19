<script>
  let { visible = false, children } = $props();
</script>

<div class="section" class:visible>
  {@render children()}
</div>

<style>
  .section {
    opacity: 0;
    transform: translateY(8px);
    transition: opacity 400ms ease, transform 400ms ease;
  }
  .section.visible {
    opacity: 1;
    transform: translateY(0);
  }
</style>
