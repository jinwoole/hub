<script>
  import ProjectLineupDetail from '$lib/ProjectLineupDetail.svelte';
  import { language } from '$lib/stores/language';
  import { t } from '$lib/translations';

  $: content = t($language, 'main.projects');
  $: project = content.items.find((item) => item.slug === 'genia');
</script>

<ProjectLineupDetail {project} {content} />
