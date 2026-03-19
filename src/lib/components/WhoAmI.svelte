<script>
  import content from '$lib/data/content.json';
  const { bio } = content;
</script>

<div class="cmd-output">
  <div class="prompt">
    <span class="user-host">[lux@terminal ~]$</span>
    <span class="cmd">whoami</span>
  </div>
  <div class="whoami-output">
    <div class="name-line">
      <span class="hi">{bio.name}</span>
      <span class="muted"> — </span>
      <span class="role">{bio.role}</span>
    </div>
    <div class="tagline comment"># {bio.tagline}</div>
    <div class="desc">{bio.description}</div>
    <div class="meta">
      <span class="comment">location: </span><span class="hi">{bio.location}</span>
    </div>
  </div>
</div>

<style>
  .whoami-output {
    padding-left: 0;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  .name-line {
    font-size: 1.1em;
    font-weight: 500;
  }
  .role { color: var(--white); }
  .tagline { font-size: 0.9em; }
  .desc { color: var(--white); max-width: 65ch; line-height: 1.7; }
  .meta { font-size: 0.875em; }
  .hi { color: var(--teal); }
  .comment { color: var(--muted); }
  .muted { color: var(--muted); }
</style>
