# GEMS Auto Gallery Apps Script

이 문서는 Google Form 응답을 공개 갤러리에 자동 반영하기 위한 최소 운영 스크립트입니다.

## 전제

- Google Form에서 `이메일 주소 수집`을 켜는 것을 권장합니다.
- 공개 동의 문항이 있어야 합니다.
- 결과물 링크 문항이 있어야 합니다.
- 원본 응답 시트는 공개하지 않습니다.
- 아래 Apps Script 웹앱만 공개하고, 웹앱은 공개 가능한 필드만 JSON으로 내보냅니다.

## 사이트 연결 방식

웹앱 배포 후 나온 URL을 아래 둘 중 하나로 사용합니다.

```text
/gallery-demo?json=APPS_SCRIPT_WEB_APP_URL
```

또는 Vercel 환경변수에 등록합니다.

```text
VITE_PUBLIC_GALLERY_JSON_URL=APPS_SCRIPT_WEB_APP_URL
```

## Apps Script 코드

Google Form 응답 스프레드시트에서 `확장 프로그램 > Apps Script`를 열고 아래 코드를 붙여넣습니다.

```javascript
const CONFIG = {
  // 비워두면 첫 번째 시트를 응답 시트로 사용합니다.
  responseSheetName: '',
  defaultCategory: 'GEMS',
  defaultTools: 'Gemini',
  defaultThumbnailUrl: '',
};

function doGet() {
  const sheet = getResponseSheet_();
  const rows = readRows_(sheet);
  const publicRows = latestBySubmitter_(
    rows
      .map(toGalleryRow_)
      .filter((row) => row.project_url && row.is_public === 'true')
  );

  const body = JSON.stringify({ items: publicRows }, null, 2);
  return ContentService
    .createTextOutput(body)
    .setMimeType(ContentService.MimeType.JSON);
}

function getResponseSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (CONFIG.responseSheetName) {
    return spreadsheet.getSheetByName(CONFIG.responseSheetName);
  }
  return spreadsheet.getSheets()[0];
}

function readRows_(sheet) {
  const values = sheet.getDataRange().getValues();
  const headers = values.shift().map((header) => String(header).trim());

  return values
    .filter((row) => row.some((cell) => String(cell).trim()))
    .map((row) => {
      return headers.reduce((record, header, index) => {
        record[header] = row[index];
        return record;
      }, {});
    });
}

function toGalleryRow_(record) {
  const submittedAt = pick_(record, ['타임스탬프', 'Timestamp', '제출일시', 'submitted_at']);
  const email = pick_(record, ['이메일 주소', 'Email Address', '이메일', 'email']);
  const name = pick_(record, ['이름', '성명', 'name']);
  const teamName = pick_(record, ['팀명', '조', 'team_name']);
  const title = pick_(record, ['프로젝트 제목', '결과물 제목', '제목', 'project_title']);
  const url = pick_(record, ['결과물 링크', '링크', 'URL', 'project_url']);
  const description = pick_(record, ['결과물 설명', '설명', 'description']);
  const tools = pick_(record, ['사용 도구', '도구', 'tools']) || CONFIG.defaultTools;
  const category = pick_(record, ['카테고리', 'category']) || CONFIG.defaultCategory;
  const consent = pick_(record, ['공개 동의', '공개동의', 'public_consent']);

  return {
    submitted_at: toIsoString_(submittedAt),
    submitter_key: String(email || name || teamName || title).trim(),
    display_order: '',
    project_title: String(title || 'GEMS 결과물').trim(),
    team_name: String(teamName || name || '개인').trim(),
    category: String(category).trim(),
    tools: String(tools).trim(),
    description: String(description || '').trim(),
    project_url: normalizeUrl_(String(url || '').trim()),
    thumbnail_url: CONFIG.defaultThumbnailUrl,
    is_featured: 'false',
    is_public: isConsentTrue_(consent) ? 'true' : 'false',
  };
}

function pick_(record, names) {
  for (const name of names) {
    if (record[name] !== undefined && String(record[name]).trim() !== '') {
      return record[name];
    }
  }
  return '';
}

function latestBySubmitter_(rows) {
  const latest = {};

  rows.forEach((row) => {
    const key = row.submitter_key || `${row.team_name}:${row.project_title}`;
    const current = latest[key];
    if (!current || Date.parse(row.submitted_at) >= Date.parse(current.submitted_at)) {
      latest[key] = row;
    }
  });

  return Object.values(latest);
}

function isConsentTrue_(value) {
  const normalized = String(value || '').trim().toLowerCase();
  return ['true', 'yes', 'y', '1', '예', '동의', '동의함', '공개'].includes(normalized);
}

function normalizeUrl_(url) {
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  return `https://${url}`;
}

function toIsoString_(value) {
  if (value instanceof Date) return value.toISOString();
  const parsed = new Date(value);
  if (!Number.isNaN(parsed.getTime())) return parsed.toISOString();
  return new Date().toISOString();
}
```

## 배포 방법

1. Apps Script 편집기 오른쪽 위 `배포 > 새 배포`를 누릅니다.
2. 유형은 `웹 앱`을 선택합니다.
3. 실행 사용자는 `나`를 선택합니다.
4. 액세스 권한은 `모든 사용자`를 선택합니다.
5. 배포 후 나온 웹앱 URL을 복사합니다.
6. 브라우저에서 웹앱 URL을 열어 `{ "items": [...] }` 형태가 보이는지 확인합니다.
7. 사이트에서 `/gallery-demo?json=웹앱URL` 형식으로 테스트합니다.

## 운영 규칙

- 공개 동의가 없는 제출은 갤러리에 보이지 않습니다.
- 결과물 링크가 없는 제출은 갤러리에 보이지 않습니다.
- 같은 이메일이 여러 번 제출하면 최신 제출만 남습니다.
- 이메일은 `submitter_key`로만 쓰이며 화면에는 표시하지 않습니다.
