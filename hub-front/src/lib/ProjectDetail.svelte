<script>
  export let project;
  export let content;
</script>

<svelte:head>
  <title>{project.title} | {content.title}</title>
</svelte:head>

<article class="bg-white">
  <section>
    <div class="mx-auto w-full max-w-4xl px-6 pb-12 pt-20 md:pb-14 md:pt-24 lg:px-8">
      <h1 class="project-title max-w-4xl text-4xl font-light text-primary-black md:text-5xl">
        {project.title}
      </h1>
      <p class="project-copy mt-6 max-w-2xl text-base font-normal leading-8 text-primary-gray md:text-lg">
        {project.summary}
      </p>
      <p class="project-copy mt-6 max-w-2xl border-l border-accent-blue/70 pl-4 text-sm font-normal leading-7 text-primary-gray">
        {project.role}
      </p>
    </div>
  </section>

  <section class="mx-auto max-w-4xl px-6 pb-20 lg:px-8">
    <div class="detail-row">
      <h2>{content.labels.problem}</h2>
      <p class="project-copy">{project.problem}</p>
    </div>

    <div class="detail-row">
      <h2>{content.labels.architecture}</h2>
      <div class="project-flow">
        {#each project.flow as node, index}
          <span class:flow-accent={index === project.flow.length - 1}>{node}</span>
          {#if index < project.flow.length - 1}
            <span class="flow-arrow" aria-hidden="true">→</span>
          {/if}
        {/each}
      </div>
    </div>

    <div class="detail-row">
      <h2>{content.labels.scope}</h2>
      <ul class="divide-y divide-black/[0.07]">
        {#each project.scope as item}
          <li class="project-copy flex gap-4 py-4 first:pt-0">
            <span class="mt-[0.8rem] h-px w-5 shrink-0 bg-black/25"></span>
            <span>{item}</span>
          </li>
        {/each}
      </ul>
    </div>

    <div class="detail-row">
      <h2>{content.labels.outcome}</h2>
      <p class="project-copy">{project.outcome}</p>
    </div>

    <a href="/#projects" class="group mt-12 inline-flex items-center gap-3 text-sm font-normal text-primary-gray transition-colors hover:text-accent-blue">
      <span class="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true">←</span>
      <span>{content.back}</span>
    </a>
  </section>
</article>

<style>
  .project-title {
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

  .detail-row {
    display: grid;
    grid-template-columns: minmax(0, 0.55fr) minmax(0, 1.45fr);
    gap: 3rem;
    border-top: 1px solid rgba(0, 0, 0, 0.1);
    padding: 2.5rem 0;
  }

  .detail-row h2 {
    font-size: 1.1rem;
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
    .detail-row {
      grid-template-columns: 1fr;
      gap: 1.75rem;
      padding: 2.25rem 0;
    }

    .project-flow {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.75rem;
    }

    .flow-arrow {
      transform: rotate(90deg);
      margin-left: 0.35rem;
    }
  }
</style>
