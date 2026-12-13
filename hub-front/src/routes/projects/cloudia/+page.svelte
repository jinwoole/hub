<script>
  import ProjectDetail from '#lib/ProjectDetail.svelte';
  import { language } from '#lib/stores/language.js';
  import { t } from '#lib/translations.js';

  $: content = t($language, 'main.projects');
  $: project = content.items.find((item) => item.slug === 'cloudia');
</script>

<ProjectDetail {project} {content} />
