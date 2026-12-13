<script>
  import ProjectLineupDetail from '#lib/ProjectLineupDetail.svelte';
  import { language } from '#lib/stores/language.js';
  import { t } from '#lib/translations.js';

  $: content = t($language, 'main.projects');
  $: project = content.items.find((item) => item.slug === 'genia');
</script>

<ProjectLineupDetail {project} {content} />
