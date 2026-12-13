<script>
  export let project;
  export let content;

  const areas = {
    'Gen:iA': 'platform',
    'Gen:iA Chat': 'chat',
    'Gen:iA Code': 'code',
    'Gen:iA RED': 'red'
  };

  let selectedIndex = 0;
  $: selectedProduct = project.products[selectedIndex] ?? project.products[0];
  $: steps = selectedProduct.workflow ?? selectedProduct.flow;
</script>

<svelte:head>
  <title>{project.title} | {content.title}</title>
</svelte:head>

<article class="bg-white">
  <header class="mx-auto w-full max-w-4xl px-6 pb-12 pt-20 md:pt-24 lg:px-8">
    <h1 class="lineup-title text-4xl font-light text-primary-black md:text-5xl">
      {project.title}
    </h1>
    <p class="mt-7 text-lg font-medium tracking-tight text-balance break-keep md:text-xl">{project.slogan}</p>
    <p class="project-copy mt-4 max-w-2xl whitespace-pre-line">{project.summary}</p>
  </header>

  <div class="mx-auto w-full max-w-4xl px-6 pb-20 lg:px-8">
    <div class="lineup-switch" role="tablist" aria-label={project.title}>
      {#each project.products as productItem, index}
        <button
          type="button"
          style:grid-area={areas[productItem.title]}
          class:agent={['chat', 'code'].includes(areas[productItem.title])}
          class:platform={areas[productItem.title] === 'platform'}
          role="tab"
          id={`product-tab-${index}`}
          aria-selected={selectedIndex === index}
          aria-controls={`product-panel-${index}`}
          class:active={selectedIndex === index}
          on:click={() => selectedIndex = index}
        >
          {productItem.title}
          {#if areas[productItem.title] === 'platform'}
            <small aria-hidden="true">{productItem.type}</small>
          {/if}
        </button>
      {/each}
      <span class="infrastructure" role="presentation">Cloud:iA Cloud Platform</span>
    </div>

    <div
      class="product-panel"
      role="tabpanel"
      id={`product-panel-${selectedIndex}`}
      aria-labelledby={`product-tab-${selectedIndex}`}
    >
      <div class="product-intro">
        <p class="product-type text-sm font-normal text-accent-blue">
          {selectedProduct.type}
        </p>

        <div>
          <p class="project-copy">{selectedProduct.summary}</p>
          {#if selectedProduct.role}
            <p class="project-copy mt-5 border-l border-accent-blue/70 pl-4 text-sm">
              {selectedProduct.role}
            </p>
          {/if}
        </div>
      </div>

      <div class="product-details">
        <div class="detail-row">
          <h3>{selectedProduct.example ? content.labels.example : content.labels.problem}</h3>
          <p class="project-copy">{selectedProduct.example ?? selectedProduct.problem}</p>
        </div>

        <div class="detail-row">
          <h3>{selectedProduct.workflow ? content.labels.workflow : content.labels.architecture}</h3>
          <div class="project-flow">
            {#each steps as node, index}
              <span class:flow-accent={index === steps.length - 1}>{node}</span>
              {#if index < steps.length - 1}
                <span class="flow-arrow" aria-hidden="true">→</span>
              {/if}
            {/each}
          </div>
        </div>

        {#if selectedProduct.scope}
          <div class="detail-row">
            <h3>{content.labels.scope}</h3>
            <ul class="divide-y divide-black/[0.07]">
              {#each selectedProduct.scope as item}
                <li class="project-copy flex gap-4 py-3.5 first:pt-0">
                  <span class="mt-[0.8rem] h-px w-5 shrink-0 bg-black/25"></span>
                  <span>{item}</span>
                </li>
              {/each}
            </ul>
          </div>

          <div class="detail-row">
            <h3>{content.labels.outcome}</h3>
            <p class="project-copy">{selectedProduct.outcome}</p>
          </div>
        {/if}
      </div>
    </div>

    <a href="/#projects" class="group mt-12 inline-flex items-center gap-3 text-sm font-normal text-primary-gray transition-colors hover:text-accent-blue">
      <span class="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true">←</span>
      <span>{content.back}</span>
    </a>
  </div>
</article>

<style>
  .lineup-title {
    line-height: 1.08;
    letter-spacing: -0.045em;
    text-wrap: balance;
  }

  .project-copy {
    word-break: keep-all;
    overflow-wrap: anywhere;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.8;
    letter-spacing: -0.01em;
    color: var(--color-primary-gray);
    text-wrap: pretty;
  }

  .lineup-switch {
    --link: 1.5rem;
    display: grid;
    grid-template-columns: 1fr 1fr 2rem 1fr;
    grid-template-areas:
      "chat     code     . red"
      "platform platform . ."
      "infrastructure infrastructure . .";
    gap: var(--link) 1rem;
    padding-bottom: 2.5rem;
    border-bottom: 1px solid #e5e5e5;
  }

  .lineup-switch button {
    position: relative;
    border: 1px solid #dcdcdc;
    border-radius: 5px;
    padding: 0.85rem 1rem;
    background: white;
    box-shadow: 0 2px 4px rgb(0 0 0 / 5%);
    color: #444;
    font-size: 1.08rem;
    font-weight: 400;
    letter-spacing: -0.025em;
  }

  @media (hover: hover) {
    .lineup-switch button:not(.active):hover {
      color: var(--color-accent-blue);
      border-color: #a9c4ee;
      box-shadow: 0 3px 9px rgb(7 94 214 / 9%);
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    .lineup-switch button {
      transition: color 180ms, border-color 180ms, background-color 180ms, box-shadow 180ms;
    }

  }

  .lineup-switch button:not(.active):active {
    background-color: #f5f9ff;
    box-shadow: inset 0 1px 3px rgb(7 94 214 / 12%);
    transition-duration: 0s;
  }

  .lineup-switch button.active {
    color: var(--color-accent-blue);
    border-color: currentColor;
    background-color: #f5f9ff;
    box-shadow: none;
  }

  .lineup-switch button:focus-visible {
    outline: 2px solid var(--color-accent-blue);
    outline-offset: 3px;
  }

  .agent::after,
  .platform::after {
    content: '';
    position: absolute;
    top: calc(100% + 1px);
    left: 50%;
    height: var(--link);
    width: 1px;
    background: #ccc;
  }

  .platform small {
    display: block;
    font-size: 0.875rem;
    letter-spacing: 0;
  }

  .infrastructure {
    grid-area: infrastructure;
    justify-self: center;
    font-size: 0.875rem;
    font-weight: 400;
    letter-spacing: 0.03em;
    color: var(--color-primary-gray);
  }

  @media (max-width: 640px) {
    .lineup-switch {
      --link: 1rem;
      grid-template-columns: 1fr 1fr;
      grid-template-areas:
        "chat code"
        "platform platform"
        "infrastructure infrastructure"
        "red red";
      column-gap: 0.75rem;
      padding-bottom: 1.5rem;
    }

    .lineup-switch button {
      font-size: 1rem;
      padding: 0.65rem;
    }

    .lineup-switch button:not(.agent, .platform) {
      margin-top: 0.75rem;
    }
  }

  .product-panel {
    border-bottom: 1px solid rgba(0, 0, 0, 0.12);
    padding: 3rem 0 3.5rem;
  }

  .product-intro,
  .detail-row {
    display: grid;
    grid-template-columns: minmax(0, 0.55fr) minmax(0, 1.45fr);
    gap: 3rem;
  }

  .product-type {
    line-height: 1.5;
    letter-spacing: -0.015em;
  }

  .product-details {
    margin-top: 2.75rem;
  }

  .detail-row {
    border-top: 1px solid rgba(0, 0, 0, 0.08);
    padding: 1.9rem 0;
  }

  .detail-row:last-child {
    padding-bottom: 0;
  }

  .detail-row h3 {
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    letter-spacing: -0.025em;
    color: var(--color-primary-black);
  }

  .project-flow {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    min-width: 0;
  }

  .project-flow span:not(.flow-arrow) {
    min-width: 0;
    font-size: 0.9rem;
    font-weight: 400;
    line-height: 1.5;
    letter-spacing: -0.015em;
    color: var(--color-primary-black);
  }

  .project-flow .flow-accent {
    color: var(--color-accent-blue);
  }

  .flow-arrow {
    color: rgba(0, 0, 0, 0.25);
  }

  @media (max-width: 767px) {
    .product-panel {
      padding: 2.5rem 0 3rem;
    }

    .product-intro,
    .detail-row {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }

    .product-details {
      margin-top: 2.25rem;
    }

    .detail-row {
      padding: 1.75rem 0;
    }

    .project-flow {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.7rem;
    }

    .flow-arrow {
      margin-left: 0.35rem;
      transform: rotate(90deg);
    }
  }
</style>
