<script>
  export let project;
  export let content;

  let selectedIndex = 0;
  $: selectedProduct = project.products[selectedIndex] ?? project.products[0];
</script>

<svelte:head>
  <title>{project.title} | {content.title}</title>
</svelte:head>

<article class="bg-white">
  <header class="mx-auto w-full max-w-4xl px-6 pb-12 pt-20 md:pt-24 lg:px-8">
    <h1 class="lineup-title text-4xl font-thin text-primary-black md:text-5xl">
      {project.title}
    </h1>
    <p class="project-copy mt-6 max-w-2xl text-base md:text-lg">
      {project.summary}
    </p>
  </header>

  <div class="mx-auto w-full max-w-4xl px-6 pb-20 lg:px-8">
    <div class="lineup-switch" role="tablist" aria-label={project.title}>
      {#each project.products as productItem, index}
        <button
          type="button"
          role="tab"
          id={`product-tab-${index}`}
          aria-selected={selectedIndex === index}
          aria-controls={`product-panel-${index}`}
          class:active={selectedIndex === index}
          on:click={() => selectedIndex = index}
        >
          {productItem.title}
        </button>
      {/each}
    </div>

    <div
      class="product-panel"
      role="tabpanel"
      id={`product-panel-${selectedIndex}`}
      aria-labelledby={`product-tab-${selectedIndex}`}
    >
      <div class="product-intro">
        <p class="product-type text-sm font-light text-accent-blue">
          {selectedProduct.type}
        </p>

        <div>
          <p class="project-copy">{selectedProduct.summary}</p>
          <p class="project-copy mt-5 border-l border-accent-blue/70 pl-4 text-sm">
            {selectedProduct.role}
          </p>
        </div>
      </div>

      <div class="product-details">
        <div class="detail-row">
          <h3>{content.labels.problem}</h3>
          <p class="project-copy">{selectedProduct.problem}</p>
        </div>

        <div class="detail-row">
          <h3>{content.labels.architecture}</h3>
          <div class="project-flow">
            {#each selectedProduct.flow as node, index}
              <span class:flow-accent={index === selectedProduct.flow.length - 1}>{node}</span>
              {#if index < selectedProduct.flow.length - 1}
                <span class="flow-arrow" aria-hidden="true">→</span>
              {/if}
            {/each}
          </div>
        </div>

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
      </div>
    </div>

    <a href="/#projects" class="group mt-12 inline-flex items-center gap-3 text-sm font-light text-primary-gray transition-colors hover:text-accent-blue">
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
    font-size: 0.95rem;
    font-weight: 300;
    line-height: 1.9;
    letter-spacing: -0.018em;
    color: var(--color-primary-gray);
    text-wrap: pretty;
  }

  .lineup-switch {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    border-top: 1px solid rgba(0, 0, 0, 0.12);
    border-bottom: 1px solid rgba(0, 0, 0, 0.12);
  }

  .lineup-switch button {
    padding: 1.35rem 1.5rem;
    border: 0;
    background: transparent;
    color: rgba(0, 0, 0, 0.38);
    font-size: 1.45rem;
    font-weight: 300;
    line-height: 1.3;
    letter-spacing: -0.035em;
    text-align: left;
    cursor: pointer;
    transition: background-color 220ms ease, color 220ms ease;
  }

  .lineup-switch button + button {
    border-left: 1px solid rgba(0, 0, 0, 0.08);
  }

  .lineup-switch button:hover:not(.active) {
    background: rgba(0, 0, 0, 0.025);
    color: var(--color-primary-black);
  }

  .lineup-switch button.active {
    background: var(--color-accent-blue);
    color: white;
  }

  .lineup-switch button:focus-visible {
    outline: 2px solid rgba(0, 72, 200, 0.9);
    outline-offset: -4px;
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
    .lineup-switch button {
      padding: 1.15rem 1rem;
      font-size: 1.2rem;
    }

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
