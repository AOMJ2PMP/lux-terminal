<script>
  import content from '$lib/data/content.json';
  const { contact } = content;
</script>

<div class="cmd-output">
  <div class="prompt">
    <span class="user-host">[lux@terminal ~]$</span>
    <span class="cmd">cat contact.txt</span>
  </div>
  <ul class="contact-list">
    {#each contact as item}
      <li>
        <span class="key">{item.key}</span>
        <span class="val">
          {#if item.url && item.url !== '#'}
            <a href={item.url} target="_blank" rel="noopener">{item.val}</a>
          {:else}
            {item.val}
          {/if}
        </span>
      </li>
    {/each}
  </ul>
</div>
