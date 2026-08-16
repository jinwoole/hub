<script>
  import ProjectDetail from '$lib/ProjectDetail.svelte';
  import { language } from '$lib/stores/language';
  import { t } from '$lib/translations';

  $: content = t($language, 'main.projects');
  $: project = content.items.find((item) => item.slug === 'cloudia');
</script>

<ProjectDetail {project} {content} />
