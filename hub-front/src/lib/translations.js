export const translations = {
  ko: {
    // Header/Layout
    nav: {
      home: 'Home',
      projects: 'Projects',
      resume: 'Resume',
      contact: 'Contact'
    },
    
    // Contact Info
    contact: {
      name: '이진우',
      email: 'jinwoolee42@outlook.com',
      linkedin: 'LinkedIn Profile',
      title: 'Contact'
    },
    
    // Main Page
    main: {
      heroTitle: '속도로 증명하는 AI 네이티브 해결사',
      heroSubtitles: [
        '빠르게 만들고 더 빠르게 학습합니다.',
        '작은 시작, 빠른 반복, 큰 임팩트.',
        '빠르게 실험하고 과감히 수확합니다.',
        '속도를 무기로, 결과로 증명합니다.'
      ],
      
      section2: {
        left: ['홈페이지를', '만들었네요,', '개발자인가요?'],
        right: ['그럼요.', '불가능하던 아이디어를 오늘 가능하게 하고,', '작은 상상력을 의미있는 변화로 만들고 있어요']
      },
      
      section3: {
        question: '무엇을 하고 있나요?',
        answer: ['누구나 세상을 바꿀 수 있도록', '칩, 클라우드, 모델, 어플리케이션을 잇는', '토대를 구축하고 있어요']
      },
      
      projects: {
        title: 'Projects',
        viewProject: '프로젝트 보기',
        back: 'Projects로 돌아가기',
        labels: {
          problem: '문제',
          architecture: '구조',
          scope: '담당 범위',
          outcome: '결과'
        },
        items: [
          {
            slug: 'genia',
            number: '01',
            title: 'Gen:iA',
            teaser: '모델 추론부터 기업 데이터 기반 AI 에이전트까지 잇는 AI 서비스 라인업',
            summary: 'Gen:iA는 모델 추론 인프라와 기업 데이터 기반 대화형 에이전트로 구성된 AI 서비스 라인업입니다.',
            products: [
              {
                title: 'Gen:iA',
                type: 'Inference Platform',
                summary: 'GPU와 NPU 등 이기종 가속기 자원을 모델 단위로 추상화하고, KV Cache 상태를 고려해 LLM 요청을 적절한 추론 워커로 라우팅하는 서비스입니다.',
                role: '기획 · 자원 추상화 · 라우팅 아키텍처 및 핵심 구현',
                problem: '가속기마다 실행 환경과 성능 특성이 다른 상황에서, 사용자가 하드웨어의 차이를 의식하지 않도록 자원을 모델 단위로 추상화해야 했습니다. 동시에 어떤 추론 워커로 요청을 보낼지가 효율을 좌우했으며, 특히 기존 KV Cache를 재사용할 수 있는 워커를 우선하는 라우팅 전략이 중요했습니다.',
                scope: [
                  '이기종 가속기 자원의 모델 단위 추상화 구조 설계',
                  '모델·자원 상태 기반 요청 라우팅 구조 설계 및 구현',
                  'KV Cache 재사용을 고려한 라우팅 전략 설계'
                ],
                outcome: '가속기별 차이를 모델 중심의 서비스 경계 뒤로 감추고, KV Cache 활용 가능성을 워커 선택에 반영하는 추론 라우팅 기반을 구축했습니다.',
                flow: ['Model Request', 'KV Cache-aware Router', 'Model Resource Pool', 'GPU / NPU Workers']
              },
              {
                title: 'Gen:iA Chat',
                type: 'Conversational AI Agent',
                summary: '기업이 보유한 데이터를 LLM과 연결해, 사용자가 대화를 통해 조직의 지식과 업무 맥락을 활용할 수 있게 하는 AI 에이전트 서비스입니다.',
                role: '프로젝트 총괄 · 제품 방향 설정 · 아키텍처 및 개발 리딩',
                problem: '기업의 데이터와 LLM을 연결하고, 사용자가 대화만으로 필요한 정보와 기능을 활용할 수 있는 서비스 경험이 필요했습니다.',
                scope: [
                  '기업 데이터와 LLM을 연결하는 제품 방향 및 요구사항 정의',
                  '서비스 아키텍처와 핵심 기술 의사결정 리딩',
                  '개발 우선순위 조율 및 팀 실행 관리'
                ],
                outcome: '제품 방향과 기술 구조, 개발 우선순위를 정렬해 기업 데이터를 대화형 AI 에이전트로 활용할 수 있는 서비스 기반을 마련했습니다.',
                flow: ['Enterprise Data', 'LLM', 'AI Agent']
              }
            ]
          },
          {
            slug: 'cloudia',
            number: '02',
            title: 'Cloud:iA Kubernetes',
            teaser: 'KVM 기반 프라이빗 클라우드 Cloud:iA를 위한 Kubernetes 자동화·제어 구조',
            summary: 'KVM 기반 프라이빗 클라우드 서비스 Cloud:iA에서 VM 위에 Kubernetes 클러스터를 자동 배포하고 운영하기 위한 아키텍처와 제어 구조를 설계했습니다.',
            role: '서비스 아키텍처 설계 · 제어 에이전트 개발',
            problem: 'Cloud:iA의 KVM 가상화 환경에서 Kubernetes 클러스터를 VM 위에 자동으로 구성하고, Management Plane과 Service VM 사이의 연결과 격리를 일관된 서비스 흐름으로 정리해야 했습니다.',
            scope: [
              'VM 기반 Kubernetes 자동 배포·구성 흐름 설계',
              'Management Plane과 Service VM 간 연결 구조 및 격리 경계 정의',
              '클러스터 생명주기 제어 에이전트 설계·개발'
            ],
            outcome: '인프라와 서비스 사이의 제어 경계를 정리하고, 반복 가능한 Kubernetes 운영 기반을 구축했습니다.',
            flow: ['Cloud:iA', 'Service Layer', 'Control Agent', 'Kubernetes']
          }
        ],
        strategy: {
          title: '기술과 비즈니스를 함께 봅니다.',
          description: '경영전략팀에서 시장과 경쟁 구도를 분석하고, 기술적 가능성을 실제 사업 기회와 연결하는 관점을 쌓았습니다.',
          highlights: ['시장 및 경쟁사 분석', '글로벌 파트너십 전략', '신규 사업 기회와 타당성 검토']
        }
      },
      
      simpleResume: {
        title: 'Simple Resume',
        experience: 'Experience',
        expertise: 'Expertise',
        viewFull: 'View Full Resume',
        
        companies: [
          {
            name: 'TmaxCloud',
            roles: [
              {
                team: '경영전략팀',
                duration: '2023.12 — 2025.02'
              }
            ]
          },
          {
            name: 'iAcloud',
            roles: [
              {
                team: '연구개발 2팀 / 팀장',
                duration: '2026.06 — Present'
              },
              {
                team: '연구기획팀 / 전임 연구원',
                duration: '2025.02 — 2026.06'
              }
            ]
          }
        ],
        
        skills: ['Agent Driven Development', 'Cloud Architecture', 'Business Strategy', 'Technical Leadership']
      }
    },
    
    // Resume Page
    resume: {
      profile: {
        name: '이진우',
        title: 'AI Native Developer',
        location: 'Seoul, South Korea'
      },
      
      sections: {
        experienceTimeline: 'Experience Timeline',
        education: 'Education',
        certifications: 'Certifications',
        skillsExpertise: 'Skills & Expertise',
        current: 'Current'
      },
      
      experiences: [
        {
          position: '팀장',
          team: '연구개발 2팀',
          company: 'iAcloud',
          duration: '2026.06',
          endDate: 'Present',
          details: [
            'Gen:iA 프로젝트 총괄'
          ]
        },
        {
          position: '전임 연구원',
          team: '연구기획팀',
          company: 'iAcloud',
          duration: '2025.02',
          endDate: '2026.06',
          details: [
            'Cloud:iA Kubernetes Service 설계 및 개발',
            'Gen:iA Inference Service 설계 및 개발'
          ]
        },
        {
          position: '팀원',
          team: '경영전략팀',
          company: 'TmaxCloud',
          duration: '2023.12',
          endDate: '2025.02',
          details: [
            '시장 리서치 및 경쟁사 분석',
            '글로벌 파트너십 전략 수립',
            '신규 사업 기회 발굴 및 타당성 검토'
          ]
        }
      ],
      
      education: [
        {
          school: '42 Seoul',
          degree: 'Programming',
          field: 'Alumni',
          year: '2021.09',
          endYear: '2023.09'
        },
        {
          school: '중앙대학교',
          degree: '사회학',
          field: "학사",
          year: '2016.03',
          endYear: '2022.08'
        }
      ],
      
      certifications: [
        {
          institution: 'AWS',
          title: 'Solutions Architect Associate',
          year: '2024.09',
          badge: '☁️'
        },
        {
          institution: 'AWS',
          title: 'Cloud Practitioner',
          year: '2023.07',
          badge: '☁️'
        },
        {
          institution: 'English',
          title: 'OPIc IH',
          year: '2023.09',
          badge: '🌐'
        }
      ],
      
      skills: {
        Technical: ['Agent Driven Development', 'GPU/NPU Operation', 'Cloud Architecture'],
        Business: ['Strategic Planning', 'Market Research'],
        Languages: ['Korean', 'English']
      }
    }
  },
  
  en: {
    // Header/Layout
    nav: {
      home: 'Home',
      projects: 'Projects',
      resume: 'Resume',
      contact: 'Contact'
    },
    
    // Contact Info
    contact: {
      name: 'Jinwoo Lee',
      email: 'jinwoolee42@outlook.com',
      linkedin: 'LinkedIn Profile',
      title: 'Contact'
    },
    
    // Main Page
    main: {
      heroTitle: 'AI-Native Problem Solver',
      heroSubtitles: [
        'Build fast, learn faster.',
        'Small starts, rapid iterations, big impact.',
        'Experiment quickly, harvest boldly.',
        'Speed as a weapon, proven by results.'
      ],
      
      section2: {
        left: ['You built', 'a website,', 'are you a developer?'],
        right: ['Of course.', "I'm working to make ambitious ideas practical,", 'and turn ideas into meaningful change.']
      },
      
      section3: {
        question: 'What are you working on?',
        answer: ['Connecting Chip, Cloud, Model, and App.', 'So anyone can change the world.']
      },
      
      projects: {
        title: 'Projects',
        viewProject: 'View project',
        back: 'Back to Projects',
        labels: {
          problem: 'Problem',
          architecture: 'Architecture',
          scope: 'Responsibilities',
          outcome: 'Outcome'
        },
        items: [
          {
            slug: 'genia',
            number: '01',
            title: 'Gen:iA',
            teaser: 'An AI service lineup spanning model inference and enterprise data-powered AI agents',
            summary: 'Gen:iA is an AI service lineup comprising model inference infrastructure and conversational agents grounded in enterprise data.',
            products: [
              {
                title: 'Gen:iA',
                type: 'Inference Platform',
                summary: 'An inference service that abstracts heterogeneous GPU and NPU resources around models and routes LLM requests to suitable inference workers with awareness of KV cache state.',
                role: 'Planning · Resource Abstraction · Routing Architecture and Core Development',
                problem: 'GPU and NPU backends expose different runtimes and performance characteristics, but clients needed a model-centric interface that hid accelerator-specific details. Routing quality was equally critical: requests had to reach suitable inference workers, with preference for workers that could reuse existing KV cache state.',
                scope: [
                  'Designed model-scoped resource abstraction across heterogeneous accelerators',
                  'Designed and implemented model- and resource-aware request routing',
                  'Designed a KV cache-aware routing strategy to improve cache reuse'
                ],
                outcome: 'Established a model-centric service boundary across heterogeneous accelerators and a routing foundation that incorporates KV cache reuse into worker selection.',
                flow: ['Model Request', 'KV Cache-aware Router', 'Model Resource Pool', 'GPU / NPU Workers']
              },
              {
                title: 'Gen:iA Chat',
                type: 'Conversational AI Agent',
                summary: 'A conversational AI agent service that connects enterprise data to LLMs so people can use organizational knowledge and business context through dialogue.',
                role: 'Project Leadership · Product Direction · Architecture and Engineering Leadership',
                problem: 'Enterprise data had to be connected to LLMs through a service experience that lets people access relevant information and capabilities through conversation.',
                scope: [
                  'Defined product direction and requirements for connecting enterprise data to LLMs',
                  'Led service architecture and key technical decisions',
                  'Coordinated development priorities and team delivery'
                ],
                outcome: 'Aligned product direction, technical architecture, and development priorities to establish the foundation for an enterprise conversational AI agent service.',
                flow: ['Enterprise Data', 'LLM', 'AI Agent']
              }
            ]
          },
          {
            slug: 'cloudia',
            number: '02',
            title: 'Cloud:iA Kubernetes',
            teaser: 'Kubernetes automation and control for the KVM-based Cloud:iA private cloud platform',
            summary: 'Designed the architecture and control structure for automatically deploying and operating Kubernetes clusters on VMs within Cloud:iA, a KVM-based private cloud service.',
            role: 'Service Architecture · Control Agent Development',
            problem: 'Within Cloud:iA’s KVM virtualization environment, Kubernetes clusters had to be configured automatically on VMs while connectivity and isolation between the Management Plane and Service VMs remained clearly defined.',
            scope: [
              'Designed automated Kubernetes provisioning and configuration on VMs',
              'Defined connectivity and isolation boundaries between the Management Plane and Service VMs',
              'Designed and developed the agent for cluster lifecycle control'
            ],
            outcome: 'Clarified the control boundary between infrastructure and service layers and established a repeatable Kubernetes operations foundation.',
            flow: ['Cloud:iA', 'Service Layer', 'Control Agent', 'Kubernetes']
          }
        ],
        strategy: {
          title: 'I connect technology with business context.',
          description: 'My experience in corporate strategy sharpened how I evaluate markets, competition, and the path from technical possibility to business opportunity.',
          highlights: ['Market and competitive analysis', 'Global partnership strategy', 'New business discovery and feasibility']
        }
      },
      
      simpleResume: {
        title: 'Simple Resume',
        experience: 'Experience',
        expertise: 'Expertise',
        viewFull: 'View Full Resume',
        
        companies: [
          {
            name: 'TmaxCloud',
            roles: [
              {
                team: 'Strategy Team',
                duration: '2023.12 — 2025.02'
              }
            ]
          },
          {
            name: 'iAcloud',
            roles: [
              {
                team: 'R&D Team 2 / Team Lead',
                duration: '2026.06 — Present'
              },
              {
                team: 'Research Planning Team / Researcher',
                duration: '2025.02 — 2026.06'
              }
            ]
          }
        ],
        
        skills: ['Agent Driven Development', 'GPU/NPU Operation', 'Cloud Architecture', 'Business Strategy']
      }
    },
    
    // Resume Page
    resume: {
      profile: {
        name: 'Jinwoo Lee',
        title: 'AI Native Developer',
        location: 'Seoul, South Korea'
      },
      
      sections: {
        experienceTimeline: 'Experience Timeline',
        education: 'Education',
        certifications: 'Certifications',
        skillsExpertise: 'Skills & Expertise',
        current: 'Current'
      },
      
      experiences: [
        {
          position: 'Team Lead',
          team: 'R&D Team 2',
          company: 'iAcloud',
          duration: '2026.06',
          endDate: 'Present',
          details: [
            'Led the Gen:iA project'
          ]
        },
        {
          position: 'Researcher',
          team: 'Research Planning Team',
          company: 'iAcloud',
          duration: '2025.02',
          endDate: '2026.06',
          details: [
            'Designed and developed Cloud:iA Kubernetes Service',
            'Designed and developed Gen:iA Inference Service'
          ]
        },
        {
          position: 'Team Member',
          team: 'Strategy Team',
          company: 'TmaxCloud',
          duration: '2023.12',
          endDate: '2025.02',
          details: [
            'Market research and competitive analysis',
            'Established global partnership strategies',
            'Discovered new business opportunities and feasibility reviews'
          ]
        }
      ],
      
      education: [
        {
          school: '42 Seoul',
          degree: 'Programming',
          field: 'Alumni',
          year: '2021.09',
          endYear: '2023.09'
        },
        {
          school: 'Chung-Ang University',
          degree: 'Sociology',
          field: "Bachelor's Degree",
          year: '2016.03',
          endYear: '2022.08'
        }
      ],
      
      certifications: [
        {
          institution: 'AWS',
          title: 'Solutions Architect Associate',
          year: '2024.09',
          badge: '☁️'
        },
        {
          institution: 'AWS',
          title: 'Cloud Practitioner',
          year: '2023.07',
          badge: '☁️'
        },
        {
          institution: 'English',
          title: 'OPIc IH',
          year: '2023.09',
          badge: '🌐'
        }
      ],
      
      skills: {
        Technical: ['Agent Driven Development', 'GPU/NPU Operation', 'Cloud Architecture'],
        Business: ['Strategic Planning', 'Market Research'],
        Languages: ['Korean', 'English']
      }
    }
  }
};

export function t(lang, path) {
  const keys = path.split('.');
  let value = translations[lang];
  
  for (const key of keys) {
    value = value?.[key];
  }
  
  return value || path;
}
