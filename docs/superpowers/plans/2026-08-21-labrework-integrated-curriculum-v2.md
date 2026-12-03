# Lab Re:work 통합 AI 교육과정 제안서 v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 제공된 PPTX와 8개 PDF의 교육과정을 모두 반영한 54장 Lab Re:work 제안서 PPTX를 만든다.

**Architecture:** 기존 v1 빌더의 색상·타이포그래피·강사 자산을 재사용하되, 콘텐츠 데이터와 슬라이드 생성 로직은 v2 전용 빌더에 분리한다. 각 슬라이드는 소스 노트를 갖고, 최종 검사에서 슬라이드 수·노트 수·기관명·오버플로를 자동 확인한다.

**Tech Stack:** JavaScript ES modules, `@oai/artifact-tool`, bundled Node/Python runtime, PowerPoint render/overflow helpers.

---

### Task 1: 통합 콘텐츠 매트릭스

**Files:**
- Create: `.tmp/labrework-integrated-curriculum-v2/content-matrix.txt`
- Create: `.tmp/labrework-integrated-curriculum-v2/source-notes.txt`

- [ ] 8개 PDF와 원본 PPTX에서 과정명, 시간, 모듈, 실습, 산출물을 기록한다.
- [ ] 기관·고객사·타 강사·가격·장소·연락처를 제외할 항목으로 표시한다.
- [ ] 54장 슬라이드 번호와 소스 항목을 1:1로 연결한다.

### Task 2: v2 프레젠테이션 빌더

**Files:**
- Create: `.tmp/labrework-integrated-curriculum-v2/build-v2.mjs`
- Create: `.tmp/labrework-integrated-curriculum-v2/assets/001.jpg`
- Create: `.tmp/labrework-integrated-curriculum-v2/assets/002.jpg`
- Create: `.tmp/labrework-integrated-curriculum-v2/assets/003.jpg`
- Create: `.tmp/labrework-integrated-curriculum-v2/assets/004.jpg`
- Create: `.tmp/labrework-integrated-curriculum-v2/assets/005.jpg`

- [ ] v1의 브랜드 토큰과 공통 헤더·푸터·제목 함수를 재사용한다.
- [ ] 7개 프로그램 블록과 5개 PBL 트랙을 데이터 배열로 정의한다.
- [ ] 54장 모두에 `[Sources]` 발표자 노트를 작성한다.
- [ ] 최종 파일을 `outputs/랩리워크_AI교육과정_통합제안서_v2.pptx`로 내보낸다.

### Task 3: 구조 검사

**Files:**
- Test: `outputs/랩리워크_AI교육과정_통합제안서_v2.pptx`

- [ ] PPTX 내부 `ppt/slides/slide*.xml` 개수가 54인지 확인한다.
- [ ] `ppt/notesSlides/notesSlide*.xml` 개수가 54인지 확인한다.
- [ ] 보이는 슬라이드 XML에서 기관명·고객사명 금칙어가 0건인지 확인한다.
- [ ] 미디어가 강사 이미지 5개를 포함하는지 확인한다.

### Task 4: 렌더링과 시각 검수

**Files:**
- Create: `.tmp/labrework-integrated-curriculum-v2/proposal/slide-1.png` through `slide-54.png`
- Create: `.tmp/labrework-integrated-curriculum-v2/contact-sheet.png`

- [ ] `slides_test.py`를 실행해 오버플로 0건을 확인한다.
- [ ] `render_slides.py`로 54장을 렌더링한다.
- [ ] 각 슬라이드를 전체 크기로 확인하고 겹침·잘림·고아 줄바꿈을 수정한다.
- [ ] 표지, 섹션, 과정 상세, 사례, 강사진, 마지막 장의 시각 리듬을 확인한다.

### Task 5: 최종 산출물 정리

**Files:**
- Deliver: `outputs/랩리워크_AI교육과정_통합제안서_v2.pptx`

- [ ] 최종 PPTX의 크기와 SHA-256을 기록한다.
- [ ] 자동 생성된 검사 중간 파일은 outputs에서 제거한다.
- [ ] 최종 PPTX만 사용자에게 전달한다.
