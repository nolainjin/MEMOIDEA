// E&C 센터 오픈 관리 시스템 - 데이터

const workflowData = {
    phases: [
        {
            id: 1,
            title: "Phase 1: 기획 및 준비",
            duration: "4-6주",
            weeks: [
                {
                    week: "Week 1-2",
                    title: "사업 계획 수립",
                    checklist: [
                        {
                            id: "p1w1-1",
                            text: "비전/미션/핵심가치 최종 확정",
                            completed: false
                        },
                        {
                            id: "p1w1-2",
                            text: "타겟 고객 정의 (연령, 지역, 특성)",
                            completed: false
                        },
                        {
                            id: "p1w1-3",
                            text: "경쟁 분석 (주변 학습상담센터, 학원)",
                            completed: false
                        },
                        {
                            id: "p1w1-4",
                            text: "SWOT 분석",
                            completed: false
                        },
                        {
                            id: "p1w1-5",
                            text: "사업 모델 설정",
                            completed: false,
                            subItems: [
                                { id: "p1w1-5-1", text: "상담 프로그램 유형 (1:1, 소그룹 등)", completed: false },
                                { id: "p1w1-5-2", text: "가격 정책", completed: false },
                                { id: "p1w1-5-3", text: "운영 시간", completed: false }
                            ]
                        },
                        {
                            id: "p1w1-6",
                            text: "예산 계획 수립",
                            completed: false,
                            subItems: [
                                { id: "p1w1-6-1", text: "초기 투자 비용", completed: false },
                                { id: "p1w1-6-2", text: "월별 운영 비용", completed: false },
                                { id: "p1w1-6-3", text: "손익분기점 분석", completed: false }
                            ]
                        }
                    ],
                    deliverables: [
                        "사업계획서 (Business Plan)",
                        "예산표 (Budget Sheet)",
                        "경쟁분석 보고서"
                    ]
                },
                {
                    week: "Week 3-4",
                    title: "법적 요건 및 입지 선정",
                    checklist: [
                        {
                            id: "p1w2-1",
                            text: "사업자 등록",
                            completed: false,
                            subItems: [
                                { id: "p1w2-1-1", text: "업종 선택 (교육서비스업)", completed: false },
                                { id: "p1w2-1-2", text: "상호명 등록: E&C, 질문을 만나다", completed: false }
                            ]
                        },
                        {
                            id: "p1w2-2",
                            text: "필요 인허가 확인 및 취득",
                            completed: false,
                            subItems: [
                                { id: "p1w2-2-1", text: "학원 설립/운영 등록 (해당 시)", completed: false },
                                { id: "p1w2-2-2", text: "개인정보보호 관련 준비", completed: false }
                            ]
                        },
                        {
                            id: "p1w2-3",
                            text: "보험 가입",
                            completed: false,
                            subItems: [
                                { id: "p1w2-3-1", text: "상해보험", completed: false },
                                { id: "p1w2-3-2", text: "화재보험", completed: false },
                                { id: "p1w2-3-3", text: "배상책임보험", completed: false }
                            ]
                        },
                        {
                            id: "p1w2-4",
                            text: "입지 선정",
                            completed: false,
                            subItems: [
                                { id: "p1w2-4-1", text: "접근성 (대중교통, 주차)", completed: false },
                                { id: "p1w2-4-2", text: "주변 학교 분포", completed: false },
                                { id: "p1w2-4-3", text: "경쟁 시설과의 거리", completed: false },
                                { id: "p1w2-4-4", text: "임대료 협상", completed: false }
                            ]
                        },
                        {
                            id: "p1w2-5",
                            text: "계약 체결",
                            completed: false,
                            subItems: [
                                { id: "p1w2-5-1", text: "임대차 계약서 검토", completed: false },
                                { id: "p1w2-5-2", text: "계약 조건 확인", completed: false }
                            ]
                        }
                    ],
                    deliverables: [
                        "사업자등록증",
                        "임대차계약서",
                        "보험증권"
                    ]
                },
                {
                    week: "Week 5-6",
                    title: "팀 구성 및 역할 분담",
                    checklist: [
                        {
                            id: "p1w3-1",
                            text: "조직 구조 설계",
                            completed: false,
                            subItems: [
                                { id: "p1w3-1-1", text: "센터장", completed: false },
                                { id: "p1w3-1-2", text: "학습상담사 (인원 결정)", completed: false },
                                { id: "p1w3-1-3", text: "행정/운영 담당", completed: false }
                            ]
                        },
                        {
                            id: "p1w3-2",
                            text: "채용 계획 수립",
                            completed: false,
                            subItems: [
                                { id: "p1w3-2-1", text: "직무 기술서 (Job Description)", completed: false },
                                { id: "p1w3-2-2", text: "필요 자격 요건", completed: false },
                                { id: "p1w3-2-3", text: "급여 수준 결정", completed: false }
                            ]
                        },
                        {
                            id: "p1w3-3",
                            text: "채용 공고 및 면접",
                            completed: false
                        },
                        {
                            id: "p1w3-4",
                            text: "직원 교육 계획 수립",
                            completed: false,
                            subItems: [
                                { id: "p1w3-4-1", text: "브랜드 이해 교육", completed: false },
                                { id: "p1w3-4-2", text: "상담 기법 교육", completed: false },
                                { id: "p1w3-4-3", text: "시스템 사용 교육", completed: false }
                            ]
                        }
                    ],
                    deliverables: [
                        "조직도",
                        "직무기술서",
                        "채용 공고문",
                        "교육 커리큘럼"
                    ]
                }
            ]
        },
        {
            id: 2,
            title: "Phase 2: 브랜딩 및 마케팅",
            duration: "3-4주",
            weeks: [
                {
                    week: "Week 7-8",
                    title: "브랜드 아이덴티티 구축",
                    checklist: [
                        {
                            id: "p2w1-1",
                            text: "로고 디자인",
                            completed: false,
                            subItems: [
                                { id: "p2w1-1-1", text: "컨셉 3안 제작", completed: false },
                                { id: "p2w1-1-2", text: "내부 검토 및 선정", completed: false },
                                { id: "p2w1-1-3", text: "최종안 완성", completed: false }
                            ]
                        },
                        {
                            id: "p2w1-2",
                            text: "브랜딩 가이드라인 확정",
                            completed: false,
                            subItems: [
                                { id: "p2w1-2-1", text: "컬러 팔레트", completed: false },
                                { id: "p2w1-2-2", text: "타이포그래피", completed: false },
                                { id: "p2w1-2-3", text: "톤앤매너", completed: false }
                            ]
                        },
                        {
                            id: "p2w1-3",
                            text: "명함 디자인",
                            completed: false
                        },
                        {
                            id: "p2w1-4",
                            text: "브로슈어/팜플렛 디자인",
                            completed: false
                        },
                        {
                            id: "p2w1-5",
                            text: "간판 디자인",
                            completed: false
                        }
                    ],
                    deliverables: [
                        "로고 파일 (AI, PNG, SVG)",
                        "브랜딩 가이드라인 문서",
                        "인쇄물 디자인 파일"
                    ]
                },
                {
                    week: "Week 9-10",
                    title: "온라인 마케팅 준비",
                    checklist: [
                        {
                            id: "p2w2-1",
                            text: "웹사이트 개발",
                            completed: false,
                            subItems: [
                                { id: "p2w2-1-1", text: "도메인 구매", completed: false },
                                { id: "p2w2-1-2", text: "호스팅 설정", completed: false },
                                { id: "p2w2-1-3", text: "홈페이지 제작", completed: false },
                                { id: "p2w2-1-4", text: "모바일 최적화", completed: false },
                                { id: "p2w2-1-5", text: "SEO 최적화", completed: false }
                            ]
                        },
                        {
                            id: "p2w2-2",
                            text: "SNS 계정 개설",
                            completed: false,
                            subItems: [
                                { id: "p2w2-2-1", text: "인스타그램", completed: false },
                                { id: "p2w2-2-2", text: "네이버 블로그", completed: false },
                                { id: "p2w2-2-3", text: "유튜브 (선택)", completed: false }
                            ]
                        },
                        {
                            id: "p2w2-3",
                            text: "오픈 전 콘텐츠 제작",
                            completed: false,
                            subItems: [
                                { id: "p2w2-3-1", text: "소개 영상", completed: false },
                                { id: "p2w2-3-2", text: "블로그 포스트 5-10개", completed: false },
                                { id: "p2w2-3-3", text: "인스타그램 피드 계획", completed: false }
                            ]
                        },
                        {
                            id: "p2w2-4",
                            text: "온라인 홍보 전략 수립",
                            completed: false,
                            subItems: [
                                { id: "p2w2-4-1", text: "키워드 광고 (네이버, 구글)", completed: false },
                                { id: "p2w2-4-2", text: "SNS 광고", completed: false },
                                { id: "p2w2-4-3", text: "커뮤니티 마케팅", completed: false }
                            ]
                        }
                    ],
                    deliverables: [
                        "웹사이트",
                        "SNS 계정",
                        "콘텐츠 라이브러리",
                        "마케팅 전략서"
                    ]
                }
            ]
        },
        {
            id: 3,
            title: "Phase 3: 공간 및 시스템 구축",
            duration: "4-5주",
            weeks: [
                {
                    week: "Week 11-12",
                    title: "공간 설계 및 인테리어",
                    checklist: [
                        {
                            id: "p3w1-1",
                            text: "공간 설계",
                            completed: false,
                            subItems: [
                                { id: "p3w1-1-1", text: "상담실 (1:1) 개수 결정", completed: false },
                                { id: "p3w1-1-2", text: "대기 공간", completed: false },
                                { id: "p3w1-1-3", text: "사무 공간", completed: false },
                                { id: "p3w1-1-4", text: "화장실, 휴게 공간", completed: false }
                            ]
                        },
                        {
                            id: "p3w1-2",
                            text: "인테리어 시공",
                            completed: false,
                            subItems: [
                                { id: "p3w1-2-1", text: "바닥/벽지 공사", completed: false },
                                { id: "p3w1-2-2", text: "조명 설치", completed: false },
                                { id: "p3w1-2-3", text: "간판 설치", completed: false },
                                { id: "p3w1-2-4", text: "가구 배치", completed: false }
                            ]
                        },
                        {
                            id: "p3w1-3",
                            text: "학습 환경 조성",
                            completed: false,
                            subItems: [
                                { id: "p3w1-3-1", text: "책상, 의자", completed: false },
                                { id: "p3w1-3-2", text: "화이트보드/칠판", completed: false },
                                { id: "p3w1-3-3", text: "서적, 교구", completed: false },
                                { id: "p3w1-3-4", text: "식물, 소품", completed: false }
                            ]
                        }
                    ],
                    deliverables: [
                        "공간 설계도",
                        "인테리어 완공 사진",
                        "가구/비품 목록"
                    ]
                },
                {
                    week: "Week 13-14",
                    title: "IT 시스템 구축",
                    checklist: [
                        {
                            id: "p3w2-1",
                            text: "하드웨어 구매 및 설치",
                            completed: false,
                            subItems: [
                                { id: "p3w2-1-1", text: "컴퓨터/노트북", completed: false },
                                { id: "p3w2-1-2", text: "프린터/스캐너", completed: false },
                                { id: "p3w2-1-3", text: "태블릿 (상담용)", completed: false },
                                { id: "p3w2-1-4", text: "인터넷 회선 설치", completed: false },
                                { id: "p3w2-1-5", text: "와이파이 설정", completed: false }
                            ]
                        },
                        {
                            id: "p3w2-2",
                            text: "소프트웨어 준비",
                            completed: false,
                            subItems: [
                                { id: "p3w2-2-1", text: "학생 관리 시스템", completed: false },
                                { id: "p3w2-2-2", text: "일정 관리 시스템", completed: false },
                                { id: "p3w2-2-3", text: "화상 상담 도구 (Zoom 등)", completed: false },
                                { id: "p3w2-2-4", text: "문서 작성 도구", completed: false }
                            ]
                        },
                        {
                            id: "p3w2-3",
                            text: "보안 설정",
                            completed: false,
                            subItems: [
                                { id: "p3w2-3-1", text: "개인정보보호 시스템", completed: false },
                                { id: "p3w2-3-2", text: "백업 시스템", completed: false },
                                { id: "p3w2-3-3", text: "CCTV 설치 (필요시)", completed: false }
                            ]
                        }
                    ],
                    deliverables: [
                        "IT 인프라 구축 완료",
                        "시스템 사용 매뉴얼"
                    ]
                },
                {
                    week: "Week 15",
                    title: "운영 시스템 세팅",
                    checklist: [
                        {
                            id: "p3w3-1",
                            text: "예약/일정 관리 시스템 설정",
                            completed: false
                        },
                        {
                            id: "p3w3-2",
                            text: "학생 정보 관리 양식",
                            completed: false
                        },
                        {
                            id: "p3w3-3",
                            text: "상담 기록지 양식",
                            completed: false
                        },
                        {
                            id: "p3w3-4",
                            text: "학부모 상담 보고서 양식",
                            completed: false
                        },
                        {
                            id: "p3w3-5",
                            text: "내부 커뮤니케이션 도구 (슬랙, 카카오워크 등)",
                            completed: false
                        },
                        {
                            id: "p3w3-6",
                            text: "회계/결제 시스템",
                            completed: false,
                            subItems: [
                                { id: "p3w3-6-1", text: "POS 시스템 또는 온라인 결제", completed: false },
                                { id: "p3w3-6-2", text: "세금계산서 발행 시스템", completed: false }
                            ]
                        }
                    ],
                    deliverables: [
                        "각종 양식 세트",
                        "운영 시스템 세팅 완료"
                    ]
                }
            ]
        },
        {
            id: 4,
            title: "Phase 4: 프로그램 개발",
            duration: "5-6주",
            weeks: [
                {
                    week: "Week 16-17",
                    title: "상담 프로그램 설계",
                    checklist: [
                        {
                            id: "p4w1-1",
                            text: "학습상담 프로그램 구조화",
                            completed: false,
                            subItems: [
                                { id: "p4w1-1-1", text: "초기 진단 프로세스", completed: false },
                                { id: "p4w1-1-2", text: "상담 세션 구성 (회차별)", completed: false },
                                { id: "p4w1-1-3", text: "목표 설정 방법론", completed: false },
                                { id: "p4w1-1-4", text: "진행 평가 방법", completed: false }
                            ]
                        },
                        {
                            id: "p4w1-2",
                            text: "어휘 학습 프로그램 개발",
                            completed: false,
                            subItems: [
                                { id: "p4w1-2-1", text: "체험적 어휘 학습 커리큘럼", completed: false },
                                { id: "p4w1-2-2", text: "단어-경험 연결 활동", completed: false },
                                { id: "p4w1-2-3", text: "맥락 속 학습 활동", completed: false },
                                { id: "p4w1-2-4", text: "관계망 확장 활동", completed: false }
                            ]
                        },
                        {
                            id: "p4w1-3",
                            text: "질문 개발 프로그램",
                            completed: false,
                            subItems: [
                                { id: "p4w1-3-1", text: "질문 만들기 워크숍", completed: false },
                                { id: "p4w1-3-2", text: "탐구 활동 설계", completed: false },
                                { id: "p4w1-3-3", text: "성찰 일지 작성법", completed: false }
                            ]
                        },
                        {
                            id: "p4w1-4",
                            text: "연령/수준별 커리큘럼",
                            completed: false,
                            subItems: [
                                { id: "p4w1-4-1", text: "초등 고학년용", completed: false },
                                { id: "p4w1-4-2", text: "중학생용", completed: false },
                                { id: "p4w1-4-3", text: "고등학생용", completed: false }
                            ]
                        }
                    ],
                    deliverables: [
                        "상담 프로그램 가이드북",
                        "어휘 학습 교재",
                        "활동지 세트",
                        "진단 도구"
                    ]
                },
                {
                    week: "Week 18-19",
                    title: "교육 자료 제작",
                    checklist: [
                        {
                            id: "p4w2-1",
                            text: "학생용 자료",
                            completed: false,
                            subItems: [
                                { id: "p4w2-1-1", text: "학습 일지 양식", completed: false },
                                { id: "p4w2-1-2", text: "단어장 템플릿", completed: false },
                                { id: "p4w2-1-3", text: "질문 노트", completed: false },
                                { id: "p4w2-1-4", text: "활동 워크시트", completed: false }
                            ]
                        },
                        {
                            id: "p4w2-2",
                            text: "학부모용 자료",
                            completed: false,
                            subItems: [
                                { id: "p4w2-2-1", text: "프로그램 안내 책자", completed: false },
                                { id: "p4w2-2-2", text: "가정 연계 활동 가이드", completed: false },
                                { id: "p4w2-2-3", text: "성장 리포트 양식", completed: false }
                            ]
                        },
                        {
                            id: "p4w2-3",
                            text: "상담사용 자료",
                            completed: false,
                            subItems: [
                                { id: "p4w2-3-1", text: "상담 매뉴얼", completed: false },
                                { id: "p4w2-3-2", text: "사례별 대응 가이드", completed: false },
                                { id: "p4w2-3-3", text: "질문 데이터베이스", completed: false },
                                { id: "p4w2-3-4", text: "평가 루브릭", completed: false }
                            ]
                        }
                    ],
                    deliverables: [
                        "교육 자료 패키지",
                        "인쇄 및 제본 완료"
                    ]
                },
                {
                    week: "Week 20-21",
                    title: "평가 시스템 구축",
                    checklist: [
                        {
                            id: "p4w3-1",
                            text: "학습 진단 도구 개발",
                            completed: false,
                            subItems: [
                                { id: "p4w3-1-1", text: "어휘력 진단 테스트", completed: false },
                                { id: "p4w3-1-2", text: "학습 태도 검사", completed: false },
                                { id: "p4w3-1-3", text: "흥미/적성 검사", completed: false }
                            ]
                        },
                        {
                            id: "p4w3-2",
                            text: "성장 추적 시스템",
                            completed: false,
                            subItems: [
                                { id: "p4w3-2-1", text: "정기 평가 도구", completed: false },
                                { id: "p4w3-2-2", text: "포트폴리오 구성", completed: false },
                                { id: "p4w3-2-3", text: "성취 마일스톤", completed: false }
                            ]
                        },
                        {
                            id: "p4w3-3",
                            text: "피드백 시스템",
                            completed: false,
                            subItems: [
                                { id: "p4w3-3-1", text: "학생 만족도 조사", completed: false },
                                { id: "p4w3-3-2", text: "학부모 피드백 양식", completed: false },
                                { id: "p4w3-3-3", text: "프로그램 개선 프로세스", completed: false }
                            ]
                        }
                    ],
                    deliverables: [
                        "평가 도구 세트",
                        "성장 추적 대시보드"
                    ]
                }
            ]
        },
        {
            id: 5,
            title: "Phase 5: 테스트 및 시범 운영",
            duration: "2-3주",
            weeks: [
                {
                    week: "Week 22",
                    title: "내부 테스트",
                    checklist: [
                        {
                            id: "p5w1-1",
                            text: "직원 교육",
                            completed: false,
                            subItems: [
                                { id: "p5w1-1-1", text: "브랜드 이해 교육", completed: false },
                                { id: "p5w1-1-2", text: "상담 기법 워크숍", completed: false },
                                { id: "p5w1-1-3", text: "시스템 사용법 교육", completed: false },
                                { id: "p5w1-1-4", text: "역할극 연습", completed: false }
                            ]
                        },
                        {
                            id: "p5w1-2",
                            text: "프로세스 시뮬레이션",
                            completed: false,
                            subItems: [
                                { id: "p5w1-2-1", text: "예약부터 상담까지 전 과정", completed: false },
                                { id: "p5w1-2-2", text: "비상 상황 대응 연습", completed: false },
                                { id: "p5w1-2-3", text: "학부모 상담 연습", completed: false }
                            ]
                        },
                        {
                            id: "p5w1-3",
                            text: "시스템 점검",
                            completed: false,
                            subItems: [
                                { id: "p5w1-3-1", text: "IT 시스템 작동 확인", completed: false },
                                { id: "p5w1-3-2", text: "예약 시스템 테스트", completed: false },
                                { id: "p5w1-3-3", text: "결제 시스템 테스트", completed: false }
                            ]
                        }
                    ],
                    deliverables: [
                        "교육 완료 보고서",
                        "시스템 점검 체크리스트"
                    ]
                },
                {
                    week: "Week 23-24",
                    title: "시범 운영 (Beta Test)",
                    checklist: [
                        {
                            id: "p5w2-1",
                            text: "시범 운영 대상 모집",
                            completed: false,
                            subItems: [
                                { id: "p5w2-1-1", text: "지인/직원 자녀 초대", completed: false },
                                { id: "p5w2-1-2", text: "5-10명 베타 테스터", completed: false },
                                { id: "p5w2-1-3", text: "무료/할인 조건 제공", completed: false }
                            ]
                        },
                        {
                            id: "p5w2-2",
                            text: "시범 상담 진행",
                            completed: false,
                            subItems: [
                                { id: "p5w2-2-1", text: "초기 진단 실시", completed: false },
                                { id: "p5w2-2-2", text: "2-3회 상담 세션", completed: false },
                                { id: "p5w2-2-3", text: "학부모 상담", completed: false }
                            ]
                        },
                        {
                            id: "p5w2-3",
                            text: "피드백 수집",
                            completed: false,
                            subItems: [
                                { id: "p5w2-3-1", text: "학생 인터뷰", completed: false },
                                { id: "p5w2-3-2", text: "학부모 설문조사", completed: false },
                                { id: "p5w2-3-3", text: "내부 회고", completed: false }
                            ]
                        },
                        {
                            id: "p5w2-4",
                            text: "개선 사항 도출 및 반영",
                            completed: false,
                            subItems: [
                                { id: "p5w2-4-1", text: "프로그램 수정", completed: false },
                                { id: "p5w2-4-2", text: "시스템 개선", completed: false },
                                { id: "p5w2-4-3", text: "운영 프로세스 개선", completed: false }
                            ]
                        }
                    ],
                    deliverables: [
                        "시범 운영 보고서",
                        "피드백 분석 리포트",
                        "개선 사항 목록"
                    ]
                }
            ]
        },
        {
            id: 6,
            title: "Phase 6: 정식 오픈",
            duration: "1주",
            weeks: [
                {
                    week: "Week 25",
                    title: "그랜드 오픈",
                    checklist: [
                        {
                            id: "p6w1-1",
                            text: "오픈 1주일 전 - 최종 점검",
                            completed: false,
                            subItems: [
                                { id: "p6w1-1-1", text: "공간 청결 상태", completed: false },
                                { id: "p6w1-1-2", text: "모든 시스템 작동 확인", completed: false },
                                { id: "p6w1-1-3", text: "교육 자료 준비 완료", completed: false },
                                { id: "p6w1-1-4", text: "직원 최종 브리핑", completed: false }
                            ]
                        },
                        {
                            id: "p6w1-2",
                            text: "오픈 이벤트 준비",
                            completed: false,
                            subItems: [
                                { id: "p6w1-2-1", text: "초대장 발송", completed: false },
                                { id: "p6w1-2-2", text: "기념품 준비", completed: false },
                                { id: "p6w1-2-3", text: "다과 준비", completed: false },
                                { id: "p6w1-2-4", text: "포토존 설치", completed: false }
                            ]
                        },
                        {
                            id: "p6w1-3",
                            text: "홍보 활동",
                            completed: false,
                            subItems: [
                                { id: "p6w1-3-1", text: "보도자료 배포", completed: false },
                                { id: "p6w1-3-2", text: "SNS 오픈 공지", completed: false },
                                { id: "p6w1-3-3", text: "주변 학교 홍보", completed: false }
                            ]
                        },
                        {
                            id: "p6w1-4",
                            text: "오픈 당일",
                            completed: false,
                            subItems: [
                                { id: "p6w1-4-1", text: "환영 인사", completed: false },
                                { id: "p6w1-4-2", text: "센터 투어", completed: false },
                                { id: "p6w1-4-3", text: "프로그램 소개 세션", completed: false },
                                { id: "p6w1-4-4", text: "1:1 상담 체험 (선택)", completed: false },
                                { id: "p6w1-4-5", text: "현장 등록 접수", completed: false },
                                { id: "p6w1-4-6", text: "SNS 실시간 업데이트", completed: false },
                                { id: "p6w1-4-7", text: "사진/영상 촬영", completed: false }
                            ]
                        },
                        {
                            id: "p6w1-5",
                            text: "오픈 1주일 후",
                            completed: false,
                            subItems: [
                                { id: "p6w1-5-1", text: "오픈 행사 결과 정리", completed: false },
                                { id: "p6w1-5-2", text: "SNS 후기 게시", completed: false },
                                { id: "p6w1-5-3", text: "감사 인사 (참석자)", completed: false },
                                { id: "p6w1-5-4", text: "초기 문의 응대", completed: false }
                            ]
                        }
                    ],
                    deliverables: [
                        "오픈 행사 사진/영상",
                        "초기 등록 학생 명단",
                        "오픈 결과 보고서"
                    ]
                }
            ]
        },
        {
            id: 7,
            title: "Phase 7: 운영 및 개선",
            duration: "지속",
            weeks: [
                {
                    week: "첫 3개월",
                    title: "안정화",
                    checklist: [
                        {
                            id: "p7w1-1",
                            text: "매주 체크리스트",
                            completed: false,
                            subItems: [
                                { id: "p7w1-1-1", text: "팀 미팅 (운영 이슈 공유)", completed: false },
                                { id: "p7w1-1-2", text: "상담 일정 확인", completed: false },
                                { id: "p7w1-1-3", text: "SNS 콘텐츠 업로드 (주 2-3회)", completed: false }
                            ]
                        },
                        {
                            id: "p7w1-2",
                            text: "매월 체크리스트",
                            completed: false,
                            subItems: [
                                { id: "p7w1-2-1", text: "월간 실적 리뷰", completed: false },
                                { id: "p7w1-2-2", text: "학생 만족도 조사", completed: false },
                                { id: "p7w1-2-3", text: "프로그램 개선 회의", completed: false },
                                { id: "p7w1-2-4", text: "마케팅 효과 분석", completed: false },
                                { id: "p7w1-2-5", text: "재무 상태 점검", completed: false }
                            ]
                        }
                    ],
                    deliverables: [
                        "주간 미팅 노트",
                        "월간 운영 보고서"
                    ]
                },
                {
                    week: "3-6개월",
                    title: "성장 및 확장",
                    checklist: [
                        {
                            id: "p7w2-1",
                            text: "프로그램 다양화",
                            completed: false,
                            subItems: [
                                { id: "p7w2-1-1", text: "신규 프로그램 기획", completed: false },
                                { id: "p7w2-1-2", text: "단기 특강/워크숍", completed: false },
                                { id: "p7w2-1-3", text: "온라인 프로그램 검토", completed: false }
                            ]
                        },
                        {
                            id: "p7w2-2",
                            text: "커뮤니티 구축",
                            completed: false,
                            subItems: [
                                { id: "p7w2-2-1", text: "학생 커뮤니티 활동", completed: false },
                                { id: "p7w2-2-2", text: "학부모 간담회", completed: false },
                                { id: "p7w2-2-3", text: "뉴스레터 발행", completed: false }
                            ]
                        },
                        {
                            id: "p7w2-3",
                            text: "성과 분석",
                            completed: false,
                            subItems: [
                                { id: "p7w2-3-1", text: "학습 성과 데이터 분석", completed: false },
                                { id: "p7w2-3-2", text: "성공 사례 정리", completed: false },
                                { id: "p7w2-3-3", text: "케이스 스터디 작성", completed: false }
                            ]
                        },
                        {
                            id: "p7w2-4",
                            text: "확장 계획",
                            completed: false,
                            subItems: [
                                { id: "p7w2-4-1", text: "추가 상담사 채용 검토", completed: false },
                                { id: "p7w2-4-2", text: "공간 확장 검토", completed: false },
                                { id: "p7w2-4-3", text: "2호점 계획 (장기)", completed: false }
                            ]
                        }
                    ],
                    deliverables: [
                        "분기별 운영 보고서",
                        "성공 사례집",
                        "확장 전략 문서"
                    ]
                }
            ]
        }
    ]
};
