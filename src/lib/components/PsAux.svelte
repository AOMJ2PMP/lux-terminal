<script>
  import content from '$lib/data/content.json';
  const { projects } = content;

  function statClass(stat) {
    if (stat === 'R+') return 'stat-running';
    if (stat === 'T')  return 'stat-stopped';
    return 'stat-sleeping';
  }
</script>

<div class="cmd-output">
  <div class="prompt">
    <span class="user-host">[lux@terminal ~]$</span>
    <span class="cmd">ps aux</span>
  </div>
  <div class="ps-output">
    <table class="ps-table">
      <thead>
        <tr>
          <th>USER</th>
          <th>PID</th>
          <th>%CPU</th>
          <th>%MEM</th>
          <th>VSZ</th>
          <th>RSS</th>
          <th>STAT</th>
          <th>STARTED</th>
          <th>COMMAND</th>
        </tr>
      </thead>
      <tbody>
        {#each projects as p}
          <tr class="project-row">
            <td>{p.user}</td>
            <td>{p.pid}</td>
            <td>{p.cpu}</td>
            <td>{p.mem}</td>
            <td>{p.vsz}</td>
            <td>{p.rss}</td>
            <td class={statClass(p.stat)}>{p.stat}</td>
            <td>{p.started}</td>
            <td>
              {#if p.url && p.url !== '#'}
                <a href={p.url} target="_blank" rel="noopener">{p.name}</a>
              {:else}
                <span class="hi">{p.name}</span>
              {/if}
            </td>
          </tr>
          <tr class="desc-row">
            <td colspan="8"></td>
            <td class="comment"># {p.description}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>

<style>
  .ps-output {
    overflow-x: auto;
  }
  .hi { color: var(--teal); }
  .comment { color: var(--muted); }
</style>
