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
        answer: ['누구나 세상을 바꿀 수 있도록', '칩, 클라우드, 모델, 비즈니스를 잇는', '토대를 구축하고 있어요']
      },
      
      projects: {
        title: 'Projects',
        viewProject: '프로젝트 보기',
        back: 'Projects로 돌아가기',
        labels: {
          problem: '문제',
          workflow: '작업 흐름',
          example: '활용 예시',
          architecture: '구조',
          scope: '담당 범위',
          outcome: '결과'
        },
        items: [
          {
            slug: 'genia',
            number: '01',
            title: 'Gen:iA',
            teaser: '프라이빗 클라우드의 연산 능력을 모두의 업무에 연결하는 AI 플랫폼',
            slogan: '모두에게 무한한 토큰을, 모든 토큰에 더 큰 가치를.',
            summary: '프라이빗 클라우드의 잠재력을 극대화하는 AI 플랫폼.\n누구나 제약 없이 AI를 활용할 수 있는 환경의 실현과\n풍부한 지능이 실질적인 비즈니스 가치로 이어지는 생태계 구축.',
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
                summary: '웹에서 사내 자료를 바탕으로 질문하고, 앞선 대화의 맥락을 이어가며 문서를 요약하거나 초안을 다듬는 대화형 AI입니다.',
                role: '프로젝트 총괄 · 제품 방향 설정 · 아키텍처 및 개발 리딩',
                problem: '여러 문서에서 필요한 내용을 찾아 보고서를 작성할 때, 질문을 바꿀 때마다 업무 배경과 참고 자료를 다시 설명해야 했습니다.',
                scope: [
                  '기업 데이터와 LLM을 연결하는 제품 방향 및 요구사항 정의',
                  '서비스 아키텍처와 핵심 기술 의사결정 리딩',
                  '개발 우선순위 조율 및 팀 실행 관리'
                ],
                outcome: '제품 방향과 기술 구조, 개발 우선순위를 정렬해 기업 데이터를 대화형 AI 에이전트로 활용할 수 있는 서비스 기반을 마련했습니다.',
                flow: ['Enterprise Data', 'LLM', 'AI Agent']
              },
              {
                title: 'Gen:iA Code',
                type: 'Coding Agent',
                summary: '저장소의 코드와 프로젝트 구조를 파악하고, 요청에 따라 관련 파일을 수정한 뒤 테스트를 실행하는 코딩 에이전트입니다.',
                workflow: ['작업 요청', '코드 분석', '코드 수정', '테스트'],
                example: '버그 수정을 요청하면 관련 코드를 찾아 수정하고, 개발자가 변경 내역과 함께 검토할 수 있도록 테스트 결과와 추가 확인이 필요한 부분을 정리합니다.'
              },
              {
                title: 'Gen:iA RED',
                type: 'Penetration Testing Agent',
                summary: '사전에 승인된 범위에서 모의침투를 수행하고, 보안팀이 발견 사항을 검토해 조치 순서를 정하도록 돕는 에이전트입니다.',
                workflow: ['범위 승인', '모의침투', '결과 검토', '개선 권고'],
                example: '보안팀은 점검 결과에서 각 항목의 근거와 영향을 확인하고, 수정 후 다시 확인할 사항을 정리할 수 있습니다.'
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
        answer: ['Connecting Chip, Cloud, Model, and Business.', 'So anyone can change the world.']
      },
      
      projects: {
        title: 'Projects',
        viewProject: 'View project',
        back: 'Back to Projects',
        labels: {
          problem: 'Problem',
          workflow: 'Workflow',
          example: 'Example',
          architecture: 'Architecture',
          scope: 'Responsibilities',
          outcome: 'Outcome'
        },
        items: [
          {
            slug: 'genia',
            number: '01',
            title: 'Gen:iA',
            teaser: 'An AI platform that puts private cloud computing power to work for everyone',
            slogan: 'Unlimited tokens for everyone. More value from every token.',
            summary: 'An AI platform that unlocks the full potential of private clouds.\nOur goal is to give everyone unrestricted access to AI and build an ecosystem where abundant intelligence translates into real business value.',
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
                summary: 'A web-based AI assistant for asking questions about company knowledge, summarizing documents, and refining drafts through follow-up conversations.',
                role: 'Project Leadership · Product Direction · Architecture and Engineering Leadership',
                problem: 'When drafting a report from multiple sources, people had to repeat the background and identify the same reference materials with each follow-up question.',
                scope: [
                  'Defined product direction and requirements for connecting enterprise data to LLMs',
                  'Led service architecture and key technical decisions',
                  'Coordinated development priorities and team delivery'
                ],
                outcome: 'Aligned product direction, technical architecture, and development priorities to establish the foundation for an enterprise conversational AI agent service.',
                flow: ['Enterprise Data', 'LLM', 'AI Agent']
              },
              {
                title: 'Gen:iA Code',
                type: 'Coding Agent',
                summary: 'A coding agent that reads a repository, edits the relevant files, and runs tests so developers can review the changes alongside the results.',
                workflow: ['Task', 'Repository context', 'Code changes', 'Tests'],
                example: 'Ask the agent to fix a bug. It traces the relevant code, makes the change, and reports which tests passed and what still needs review.'
              },
              {
                title: 'Gen:iA RED',
                type: 'Penetration Testing Agent',
                summary: 'An agent for authorized penetration tests that helps security teams organize findings and prioritize remediation within an agreed scope.',
                workflow: ['Approved scope', 'Assessment', 'Findings', 'Remediation'],
                example: 'After an assessment, the team can review the evidence and impact of each finding and identify what to verify after a fix.'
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
