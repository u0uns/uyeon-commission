# 이유연 COMMISSION

화이트·실버·눈 내리는 분위기의 반응형 제페토 유니티 커미션 홈페이지입니다.

## 포함 파일
- `index.html` 방문자 홈페이지
- `admin.html` 관리자 페이지 (`/admin.html`)
- `styles.css` 디자인 및 반응형 스타일
- `app.js` 방문자 화면 렌더링, 작품 모달, 신청 양식 복사, 눈 효과
- `admin.js` 관리자 기능
- `netlify/functions/site-data.mjs` 관리자 인증 및 콘텐츠 저장 API
- `assets/uyeon-profile.jpeg` 제공된 프로필 이미지

## Netlify 배포 방법
1. 이 ZIP의 압축을 풉니다.
2. 폴더 전체를 GitHub 저장소에 업로드합니다.
3. Netlify에서 **Add new site → Import an existing project**로 저장소를 연결합니다.
4. Build command는 비워 두고 Publish directory는 `.` 로 설정합니다.
5. Netlify 사이트의 **Site configuration → Environment variables**에서 `ADMIN_PASSWORD`를 추가하고 충분히 강한 비밀번호를 설정합니다.
6. 사이트를 배포합니다. 첫 배포 후 관리자 페이지 `/admin.html`에 접속해 설정한 비밀번호로 로그인합니다.

Netlify Functions와 Netlify Blobs가 콘텐츠를 저장합니다. 첫 배포 전 `ADMIN_PASSWORD`를 반드시 설정하세요. 비밀번호를 설정하지 않으면 관리자 API는 잠겨 있습니다.

## 작품 등록
관리자 페이지의 작품 관리에서 제목·설명·가격·영상 링크·썸네일을 등록할 수 있습니다. YouTube 일반 영상/Shorts와 Vimeo 링크를 지원합니다. 직접 업로드는 썸네일 4MB, 동영상 12MB까지 지원하며 큰 영상은 YouTube/Vimeo 링크 사용을 권장합니다.

## 가격 및 문구 수정
관리자 페이지의 가격 관리와 소개·혜택 관리에서 수정 후 저장하면 방문자 홈페이지에 반영됩니다.

## 중요
- 이 패키지는 Netlify 배포용 소스 프로젝트이며, 아직 인터넷에 공개 배포된 사이트는 아닙니다.
- 관리자 비밀번호는 코드에 넣지 말고 Netlify 환경 변수에만 설정하세요.
- `ADMIN_PASSWORD`를 변경한 뒤에는 사이트를 다시 배포해야 새 비밀번호가 관리자 로그인에 적용됩니다. 저장된 홈페이지 콘텐츠(Netlify Blobs)는 재배포해도 그대로 유지됩니다.
- 업로드 파일은 Netlify Blobs의 JSON 콘텐츠에 저장됩니다. 대용량 영상은 외부 영상 플랫폼 링크를 사용하세요.
- 카카오톡, 제페토 링크와 Discord ID는 요청에서 제공한 정보로 설정되어 있습니다.
