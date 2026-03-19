<script>
  import '$styles/global.css';
  import '$styles/terminal.css';

  import TerminalWindow from '$components/TerminalWindow.svelte';
  import WindowBar from '$components/WindowBar.svelte';
  import StatusBar from '$components/StatusBar.svelte';
  import BootSequence from '$components/BootSequence.svelte';
  import Section from '$components/Section.svelte';
  import WhoAmI from '$components/WhoAmI.svelte';
  import PsAux from '$components/PsAux.svelte';
  import LsSkills from '$components/LsSkills.svelte';
  import CatContact from '$components/CatContact.svelte';

  let bootDone = $state(false);
  let visibleSections = $state(new Set());
  let currentCmd = $state('./lux --init');

  const sectionOrder = [
    { id: 'whoami',      cmd: 'whoami' },
    { id: 'ps-aux',      cmd: 'ps aux' },
    { id: 'ls-skills',   cmd: 'ls -la skills/' },
    { id: 'cat-contact', cmd: 'cat contact.txt' },
  ];

  function onBootComplete() {
    bootDone = true;
    currentCmd = 'whoami';

    sectionOrder.forEach(({ id, cmd }, i) => {
      setTimeout(() => {
        visibleSections = new Set([...visibleSections, id]);
        currentCmd = cmd;
      }, i * 350);
    });

    // After last section, settle on empty command
    setTimeout(() => { currentCmd = ''; }, sectionOrder.length * 350 + 800);
  }
</script>

<TerminalWindow>
  <WindowBar />

  <div class="terminal-body">
    <BootSequence on:complete={onBootComplete} />

    {#if bootDone}
      <Section visible={visibleSections.has('whoami')}>
        <WhoAmI />
      </Section>

      <hr class="section-divider" />

      <Section visible={visibleSections.has('ps-aux')}>
        <PsAux />
      </Section>

      <hr class="section-divider" />

      <Section visible={visibleSections.has('ls-skills')}>
        <LsSkills />
      </Section>

      <hr class="section-divider" />

      <Section visible={visibleSections.has('cat-contact')}>
        <CatContact />
      </Section>

      <div class="input-bar">
        <span class="prompt-label">[lux@terminal ~]$</span>
        <input type="text" readonly value="" aria-label="terminal input" />
        <span class="cursor-block blink"></span>
      </div>
    {/if}
  </div>

  <StatusBar command={currentCmd} />
</TerminalWindow>
