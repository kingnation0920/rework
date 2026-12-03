# GEMS 만들기 과제 운영 구조

## 오늘 바로 쓸 최소 흐름

1. Google Form을 만든다.
2. 응답을 Google Sheet로 연결한다.
3. 검토 전 원본은 `submissions` 탭에서 관리한다.
4. 공개해도 되는 결과물만 `public_gallery` 탭에 복사한다.
5. `public_gallery` 탭을 CSV로 게시해 `/gallery-demo`에서 읽는다.

## Google Form 문항

- 이름
- 이메일
- 팀명
- 프로젝트 제목
- 결과물 링크
- 결과물 설명
- 사용 도구
- 공개 동의

## submissions 탭 컬럼

```text
submitted_at
submitter_key
name
email
team_name
project_title
project_url
description
tools
category
public_consent
review_status
is_public
is_featured
thumbnail_url
feedback
reviewed_by
reviewed_at
display_order
```

## public_gallery 탭 컬럼

```text
display_order
submitted_at
submitter_key
project_title
team_name
category
tools
description
project_url
thumbnail_url
is_featured
is_public
```

## 운영 규칙

- 제출 직후 `review_status`는 `검토대기`로 둔다.
- `is_public`은 검토 전까지 `FALSE`로 둔다.
- 공개할 결과물만 `public_gallery`에 복사한다.
- 공개 탭에는 이메일, 전화번호, 내부 피드백을 넣지 않는다.
- 같은 제출자가 여러 번 제출하면 `submitter_key`가 같은 행 중 `submitted_at`이 가장 최신인 행만 갤러리에 보인다.
- `submitter_key`는 Google Form의 이메일 주소를 쓰거나, 운영자가 식별 가능한 내부 키를 사용한다. 화면에는 표시하지 않는다.
- 우수작은 `is_featured=TRUE`로 표시한다.
