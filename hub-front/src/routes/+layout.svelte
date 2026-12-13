<!-- Header.svelte -->
<script>
  import "../app.css";
  import { fade, fly } from 'svelte/transition';
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { language } from '#lib/stores/language.js';
  import { t } from '#lib/translations.js';
  
  let { children } = $props();
  let isDrawerOpen = $state(false);
  let scrollY = 0;
  let isScrolled = $state(false);
  
  const contactName = $derived(t($language, 'contact.name'));
  const contactEmail = $derived(t($language, 'contact.email'));
  const contactLinkedIn = "www.linkedin.com/in/jinwoo-lee-profile";
  
  onMount(() => {
    const handleScroll = () => {
      scrollY = window.scrollY;
      isScrolled = scrollY > 10;
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });
  
  const handleKeydown = (e) => {
    if (e.key === 'Escape' && isDrawerOpen) {
      isDrawerOpen = false;
    }
  };
</script>

<svelte:window onkeydown={handleKeydown} />

<header class="site-header fixed top-0 left-0 right-0 z-40 transition-all duration-300 {isScrolled ? 'site-header--glass' : ''}">
  <div class="absolute top-0 left-0 z-10 h-px w-full bg-gradient-to-r from-transparent via-white to-transparent opacity-70"></div>
  <nav class="relative z-10 mx-auto flex max-w-7xl items-center justify-between p-4 sm:p-6 lg:px-8" aria-label="Global">
    <div class="flex flex-1">
      <a href="/" class="-m-1.5 p-1.5">
        <span class="sr-only">{contactName}</span>
        <div class="text-xl sm:text-2xl font-light tracking-wider text-primary-black hover:text-accent-blue transition-colors duration-300" style="font-family: 'Pretendard', sans-serif; font-weight: 300;">
          {contactName}
        </div>
      </a>
    </div>

    <div class="flex gap-x-4 sm:gap-x-6 lg:gap-x-12">
      <a href="/#projects" class="group relative text-sm sm:text-base font-normal tracking-normal leading-6 {page.url.pathname.startsWith('/projects') ? 'text-accent-blue' : 'text-primary-black hover:text-accent-blue'} transition-colors duration-300">
        {t($language, 'nav.projects')}
        <span class="absolute bottom-0 left-0 w-0 h-[1px] bg-accent-blue group-hover:w-full transition-all duration-300"></span>
      </a>

      {#if page.url.pathname === '/resume'}
        <a href="/" class="group relative text-sm sm:text-base font-normal tracking-normal leading-6 text-primary-black hover:text-accent-blue transition-colors duration-300">
          {t($language, 'nav.home')}
          <span class="absolute bottom-0 left-0 w-0 h-[1px] bg-accent-blue group-hover:w-full transition-all duration-300"></span>
        </a>
      {:else}
        <a href="/resume" class="group relative text-sm sm:text-base font-normal tracking-normal leading-6 text-primary-black hover:text-accent-blue transition-colors duration-300">
          {t($language, 'nav.resume')}
          <span class="absolute bottom-0 left-0 w-0 h-[1px] bg-accent-blue group-hover:w-full transition-all duration-300"></span>
        </a>
      {/if}
    </div>

    <!-- Contact 버튼을 클릭하면 드로어 열림 -->
    <div class="flex flex-1 justify-end gap-x-4 sm:gap-x-6">
      <!-- Language Toggle -->
      <button
        type="button"
        onclick={() => language.toggleLanguage()}
        class="relative text-sm sm:text-base font-normal tracking-normal leading-6 text-primary-black hover:text-accent-blue transition-colors duration-300 underline underline-offset-4 decoration-1"
      >
        {$language === 'ko' ? 'EN' : 'KR'}
      </button>
      
      <button type="button" onclick={() => isDrawerOpen = true} class="group relative text-sm sm:text-base font-normal tracking-normal leading-6 text-primary-black hover:text-accent-blue transition-all duration-300">
        <span class="flex items-center gap-1">
          {t($language, 'nav.contact')}
          <span aria-hidden="true" class="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
        </span>
      </button>
    </div>
  </nav>
</header>

<main class="pt-20">
  {@render children()}
</main>

<!-- 하단의 추가 Contact 버튼 (오른쪽 정렬) -->
<div class="flex justify-end mt-16 mr-4 sm:mr-6 lg:mr-8 mb-16">
  <button type="button" onclick={() => isDrawerOpen = true} class="group relative text-sm sm:text-base font-normal tracking-normal leading-6 text-primary-black hover:text-accent-blue transition-all duration-300">
    <span class="flex items-center gap-1">
      {t($language, 'nav.contact')}
      <span aria-hidden="true" class="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
    </span>
  </button>
</div>

{#if isDrawerOpen}
  <!-- 드로어 코드 -->
  <div class="fixed inset-0 z-50" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
    <!-- 배경 오버레이 - 클릭하면 드로어 닫힘 -->
    <div
      class="drawer-overlay fixed inset-0 cursor-pointer"
      onclick={() => isDrawerOpen = false}
      onkeydown={(e) => e.key === 'Escape' && (isDrawerOpen = false)}
      tabindex="0"
      role="button"
      aria-label="Close drawer"
      transition:fade
    ></div>

    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      <div class="absolute inset-0 overflow-hidden">
        <div class="fixed inset-y-0 right-0 flex max-w-full pl-10">
          <!-- 슬라이드 오버 패널 -->
          <div
            class="pointer-events-auto relative w-screen max-w-md"
            role="dialog"
            tabindex="-1"
            transition:fly={{ x: 300, duration: 300 }}
          >
            <!-- 닫기 버튼 -->
            <div class="absolute left-0 top-0 -ml-8 flex pr-2 pt-4 sm:-ml-10 sm:pr-4">
              <button type="button" onclick={() => isDrawerOpen = false} class="relative rounded-md text-gray-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-white">
                <span class="absolute -inset-2.5"></span>
                <span class="sr-only">Close panel</span>
                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div class="flex h-full flex-col overflow-y-scroll bg-glass-white backdrop-blur-xl border-l border-glass-border py-6 shadow-2xl">
              <div class="px-4 sm:px-6">
                <h2 class="text-lg font-light tracking-wider text-primary-black" id="slide-over-title">{t($language, 'contact.title')}</h2>
              </div>
              <div class="relative mt-6 flex-1 px-4 sm:px-6">
                <!-- 연락처 정보 -->
                <div class="flex flex-col space-y-4">
                  <!-- 이메일 -->
                  <a href="mailto:{contactEmail}" class="group flex items-center gap-2 text-sm text-primary-gray hover:text-accent-blue transition-colors duration-300">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                    {contactEmail}
                  </a>
                  
                  <!-- LinkedIn 프로필 -->
                  <a href={`https://${contactLinkedIn}`} target="_blank" class="group flex items-center gap-2 text-sm text-primary-gray hover:text-accent-blue transition-colors duration-300">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                    {t($language, 'contact.linkedin')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
{/if}

<style>
  @media (max-width: 480px) {
    nav { gap: 10px; }
    nav > div { gap: 10px; }
    nav > div:last-child { flex: none; }
    nav a, nav button { font-size: 13px; }
    nav a div { font-size: 16px; white-space: nowrap; }
    nav button span span { display: none; }
  }

  .site-header {
    isolation: isolate;
  }

  .drawer-overlay {
    background: rgba(15, 23, 42, 0.08);
    -webkit-backdrop-filter: blur(2px);
    backdrop-filter: blur(2px);
  }

  .site-header::before,
  .site-header::after {
    position: absolute;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    content: '';
    opacity: 0;
    transition: opacity 420ms ease, transform 420ms ease;
  }

  .site-header::before {
    transform: translateY(-4px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.24);
    background: linear-gradient(
      118deg,
      rgba(255, 255, 255, 0.2) 0%,
      rgba(255, 255, 255, 0.06) 44%,
      rgba(232, 245, 255, 0.1) 72%,
      rgba(255, 255, 255, 0.14) 100%
    );
    box-shadow:
      0 8px 28px rgba(15, 23, 42, 0.025),
      inset 0 1px 0 rgba(255, 255, 255, 0.42),
      inset 0 -1px 0 rgba(255, 255, 255, 0.08);
    -webkit-backdrop-filter: blur(16px) saturate(175%) brightness(1.03);
    backdrop-filter: blur(16px) saturate(175%) brightness(1.03);
  }

  .site-header::after {
    background:
      radial-gradient(circle at 18% -35%, rgba(255, 255, 255, 0.22), transparent 42%),
      radial-gradient(circle at 78% 145%, rgba(0, 102, 255, 0.018), transparent 44%);
  }

  .site-header--glass::before,
  .site-header--glass::after {
    opacity: 1;
    transform: translateY(0);
  }

  @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
    .site-header--glass::before {
      background: rgba(255, 255, 255, 0.68);
    }
  }
</style>
