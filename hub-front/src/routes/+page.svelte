<script>
  import { onMount } from 'svelte';
  import { language } from '#lib/stores/language.js';
  import { t } from '#lib/translations.js';
  import ProjectIndex from '#lib/ProjectIndex.svelte';
  $: breakAt = $language === 'ko' ? 2 : 1;

  // Subtitle typewriter state
  $: subtitleTexts = t($language, 'main.heroSubtitles');
  let reducedMotion = false;
  let subtitleDisplay = '';
  let subtitleIsDeleting = false;
  let subtitleCurrentIndex = 0;
  let subtitleTypingTimer;
  const subtitleTypeSpeed = 80;
  const subtitleDeleteSpeed = 45;
  const subtitlePauseMs = 2000;
  const subtitleEmptyPauseMs = 800;
  
  $: projectContent = t($language, 'main.projects');
  $: section3Answers = t($language, 'main.section3.answer');
  
  // Hero texts
  $: titleText = t($language, 'main.heroTitle');

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reducedMotion = true;
      return;
    }
    // start subtitle typewriter loop
    const typeSubtitle = () => {
      const currentText = subtitleTexts[subtitleCurrentIndex] || '';
      if (subtitleIsDeleting) {
        subtitleDisplay = currentText.substring(0, subtitleDisplay.length - 1);
        if (subtitleDisplay === '') {
          subtitleIsDeleting = false;
          subtitleCurrentIndex = (subtitleCurrentIndex + 1) % subtitleTexts.length;
          subtitleTypingTimer = setTimeout(typeSubtitle, subtitleEmptyPauseMs);
          return;
        }
        subtitleTypingTimer = setTimeout(typeSubtitle, subtitleDeleteSpeed);
      } else {
        subtitleDisplay = currentText.substring(0, subtitleDisplay.length + 1);
        if (subtitleDisplay === currentText) {
          subtitleTypingTimer = setTimeout(() => {
            subtitleIsDeleting = true;
            typeSubtitle();
          }, subtitlePauseMs);
          return;
        }
        subtitleTypingTimer = setTimeout(typeSubtitle, subtitleTypeSpeed);
      }
    };
    typeSubtitle();
    
    return () => clearTimeout(subtitleTypingTimer);
  });
</script>

<div class="home">
  <section class="hero">
    <div class="relative animate-fade-up">
      <h1>
        {titleText.split(' ').slice(0, breakAt).join(' ')}
        <span>{titleText.split(' ').slice(breakAt).join(' ')}</span>
      </h1>
      <p><span class="sr-only">{subtitleTexts[0]}</span><span aria-hidden="true">{reducedMotion ? subtitleTexts[0] : subtitleDisplay}</span></p>
    </div>
    <a href="#intro" aria-label="Scroll to next section" title="Scroll to next section">
      <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3v17m-7-7 7 7 7-7"/>
      </svg>
    </a>
  </section>

  <section id="intro">
    <div class="exchange">
      <h2>{t($language, 'main.section2.left').join(' ')}</h2>
      <p>{#each t($language, 'main.section2.right') as line}<span>{line}</span>{' '}{/each}</p>
    </div>
    <div class="exchange">
      <h2>{t($language, 'main.section3.question')}</h2>
      <p>{#each section3Answers as line}<span>{line}</span>{' '}{/each}</p>
    </div>
  </section>

  <!-- Section 4: Project index -->
  <ProjectIndex content={projectContent} />
  
  <!-- Section 5: Simple resume preview -->
  <section class="py-24">
    <div class="max-w-5xl mx-auto px-6 lg:px-8 text-center">
      <h2 class="text-3xl md:text-4xl font-light mb-16 text-primary-black tracking-tight">{t($language, 'main.simpleResume.title')}</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-16 text-left">
        <!-- Experience -->
        <div class="animate-fade-up">
          <h3 class="text-xs uppercase tracking-super-wide text-primary-gray mb-8">{t($language, 'main.simpleResume.experience')}</h3>
          <div class="space-y-8">
            {#each t($language, 'main.simpleResume.companies') as company}
              <div class="group">
                <div class="flex items-start gap-4">
                  <div class="w-2 h-2 rounded-full bg-primary-black mt-2 group-hover:scale-150 transition-transform"></div>
                  <div>
                    <h4 class="font-normal text-lg text-primary-black">{company.name}</h4>
                    <div class="mt-2 space-y-3">
                      {#each company.roles as role}
                        <div>
                          <p class="text-sm text-primary-gray">{role.team}</p>
                          <p class="text-xs text-primary-gray mt-1 tracking-wide">{role.duration}</p>
                        </div>
                      {/each}
                    </div>
                  </div>
                </div>
              </div>
            {/each}
          </div>
        </div>
        
        <!-- Skills -->
        <div class="animate-fade-up" style="animation-delay: 0.2s;">
          <h3 class="text-xs uppercase tracking-super-wide text-primary-gray mb-8">{t($language, 'main.simpleResume.expertise')}</h3>
          <div class="space-y-3">
            {#each t($language, 'main.simpleResume.skills') as skill}
              <div class="group flex items-center gap-3">
                <div class="w-1 h-1 rounded-full bg-primary-gray group-hover:bg-accent-blue transition-colors"></div>
                <span class="text-sm text-primary-black font-normal">{skill}</span>
              </div>
            {/each}
          </div>
        </div>
      </div>
      
      <!-- CTA Button -->
      <div class="mt-20 animate-fade-up" style="animation-delay: 0.4s;">
        <a 
          href="/resume" 
          class="group inline-flex items-center gap-3 px-10 py-4 border border-primary-black text-primary-black rounded-full hover:bg-primary-black hover:text-white transition-all duration-500"
        >
          <span class="font-light tracking-wide">{t($language, 'main.simpleResume.viewFull')}</span>
          <svg class="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </div>
  </section>
</div>

<style>
  .home {
    word-break: keep-all;
  }

  .hero {
    position: relative;
    display: grid;
    place-items: center;
    min-height: max(420px, calc(86svh - 80px));
    padding: 0 20px 8svh;
    text-align: center;
  }

  h1 {
    font-size: clamp(2rem, 4.3vw, 3.75rem);
    font-weight: 300;
    line-height: 1.32;
    letter-spacing: -0.035em;
  }

  .hero p {
    min-height: 3em;
    margin-top: 20px;
    font-size: clamp(1rem, 1.5vw, 1.25rem);
    font-weight: 400;
    letter-spacing: -0.01em;
    color: var(--color-primary-gray);
  }

  .hero p::after {
    content: '';
    display: inline-block;
    width: 1px;
    height: 1em;
    margin-left: 4px;
    vertical-align: -0.1em;
    background: #aaa;
  }

  .hero a {
    position: absolute;
    bottom: 12%;
    padding: 14px;
    color: #888;
    transition: transform 0.25s;
  }

  .hero a:hover { transform: translateY(4px); }

  #intro {
    max-width: 56rem;
    margin: auto;
    padding: 4rem 2rem;
    scroll-margin-top: 64px;
  }

  .exchange {
    display: grid;
    grid-template-columns: 2fr 3fr;
    gap: 10%;
    padding: 4rem 0;
    align-items: start;
  }

  .exchange + .exchange { border-top: 1px solid #eee; }

  .exchange h2 {
    font-size: clamp(22px, 2.1vw, 28px);
    font-weight: 300;
    letter-spacing: -0.035em;
    line-height: 1.45;
    text-wrap: balance;
  }

  .exchange p {
    font-size: clamp(16px, 1.35vw, 19px);
    font-weight: 400;
    line-height: 1.8;
    letter-spacing: -0.02em;
    color: #555;
  }

  .exchange span { display: block; }

  @media (prefers-reduced-motion: reduce) {
    .animate-fade-up { animation: none; }
  }

  @media (max-width: 700px) {
    h1 { font-size: clamp(28px, 8vw, 38px); }
    h1 span { display: block; }
    .exchange { grid-template-columns: 1fr; gap: 20px; padding: 36px 0; }
    #intro { padding: 2rem 1.5rem; }
  }
</style>
