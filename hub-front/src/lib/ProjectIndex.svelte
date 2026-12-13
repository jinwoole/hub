<script>
  export let content;
</script>

<section id="projects" class="relative flex scroll-mt-12 items-center py-24" data-testid="projects-section">
  <div class="mx-auto w-full max-w-4xl px-6 lg:px-8">
    <h2 class="mb-10 text-center text-3xl font-light tracking-tight text-primary-black md:mb-12 md:text-4xl">
      {content.title}
    </h2>

    <nav aria-label={content.title}>
      {#each content.items as project, index}
        <a
          href={`/projects/${project.slug}`}
          class="project-link group grid gap-3 border-t border-black/10 py-6 md:grid-cols-[0.9fr_1.25fr_auto] md:items-center md:gap-8 md:py-7 {index === content.items.length - 1 ? 'border-b' : ''}"
          aria-label={`${project.title} — ${content.viewProject}`}
        >
          <h3 class="project-name text-2xl font-light text-primary-black transition-colors duration-300 group-hover:text-accent-blue md:text-3xl">
            {project.title}
          </h3>
          <p class="project-description max-w-xl text-sm font-normal leading-7 text-primary-gray md:text-base">
            {project.teaser}
          </p>
          <span class="project-arrow text-xl font-light text-primary-gray transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent-blue" aria-hidden="true">
            →
          </span>
        </a>
      {/each}
    </nav>
  </div>
</section>

<style>
  .project-name {
    line-height: 1.2;
    letter-spacing: -0.035em;
  }

  .project-description {
    letter-spacing: -0.015em;
    word-break: keep-all;
    text-wrap: pretty;
  }

  @media (max-width: 767px) {
    .project-arrow {
      display: none;
    }
  }
</style>
