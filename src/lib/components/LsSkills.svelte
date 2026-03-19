<script>
  import content from '$lib/data/content.json';
  const { skills } = content;
</script>

<div class="cmd-output">
  <div class="prompt">
    <span class="user-host">[lux@terminal ~]$</span>
    <span class="cmd">ls -la skills/</span>
  </div>
  <div class="ls-header comment">total {skills.length}</div>
  <div class="ls-grid">
    {#each skills as skill}
      <div class="ls-item">
        <span class="perms">{skill.type === 'dir' ? 'd' : '-'}{skill.perms}</span>
        <span class="name">{skill.type === 'dir' ? skill.name + '/' : skill.name}</span>
      </div>
    {/each}
  </div>
</div>

<style>
  .ls-header {
    margin-bottom: 0.5rem;
    font-size: 0.875em;
  }
  .comment { color: var(--muted); }
</style>
