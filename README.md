# 아노지오 수원지사 홈페이지 (시안)

공개 주소: https://ttory81.github.io/anozio-suwon/ (GitHub Pages)

층간소음매트 시공 사업 **아노지오 수원지사**의 반응형 원페이지 홈페이지입니다.
이 폴더 하나만 그대로 올리면 어떤 호스팅에서든 바로 열립니다. (서버·프로그램 설치 필요 없음)

## 폴더 구성

```
anozio-suwon-site/
├── index.html                화면 전체(문구·구성)
├── favicon.png               브라우저 탭 아이콘
├── site.webmanifest          홈 화면에 추가할 때 쓰는 설정
├── preview-desktop.png       PC 화면 미리보기 (1280px, 전체)
├── preview-mobile.png        모바일 화면 미리보기 (390px, 전체)
└── assets/
    ├── css/style.css         디자인(색상·여백·반응형)
    ├── js/main.js            메뉴, 전후사진 비교, FAQ 동작
    ├── fonts/                Pretendard 웹폰트
    └── img/                  실제 시공 사진·로고·구성도
```

## 올리는 방법 (택 1)

1. **Netlify (가장 간단)** — https://app.netlify.com/drop 에 이 폴더를 끌어다 놓으면 끝. 주소가 바로 생깁니다.
2. **Cloudflare Pages** — 대시보드 → Pages → Upload assets → 이 폴더 업로드.
3. **GitHub Pages** — 새 저장소에 이 폴더 내용을 올리고 Settings → Pages → Branch: main / root 선택.
4. **기존 웹호스팅(카페24 등)** — FTP로 이 폴더 내용을 `public_html`(또는 `www`)에 업로드.

올린 뒤 도메인을 연결하면 `https://내주소/` 로 바로 접속됩니다.
주소가 정해지면 `index.html`의 `og:image` 값을 `https://내주소/assets/img/hero.jpg` 처럼 전체 주소로 바꿔 주세요(카톡·SNS 미리보기 이미지).

## 수정하는 곳

| 바꾸고 싶은 것 | 위치 |
| --- | --- |
| 전화번호·블로그·인스타 주소 | `index.html`에서 `1670-3613`, `blog.naver.com/qstop`, `instagram.com/anozio_suwon` 검색 후 일괄 변경 |
| 문구(제목·설명·FAQ) | `index.html` 본문 |
| 색상(아이보리·네이비·포인트 블루) | `assets/css/style.css` 맨 위 `:root` 값 |
| 사진 교체 | `assets/img/`의 같은 파일명으로 덮어쓰기 (권장 가로 800~1200px, JPG) |
| 전후 비교 사진 | `ba-living-a-*`, `ba-living-c-*`, `ba-hall-*` (before/after 짝) |

## 넣은 내용의 근거

아노지오 공식 홈페이지용 이미지·설명 PDF(22p)와 실제 시공 블로그 글에서 확인된 내용만 넣었습니다.

- 1200 = 1200×1200×24T, 600 = 600×600×23T / 화이트카라·베이지카라
- 6겹 레이어, 8중 락킹·이물받이, 논슬립 레더필, 고압발포 PU폼, 99.9% UV·방오·항균 필름
- 120개 이상 특허, KC·CE 등 4단계 안심 검증, 제주 제외 전국 시공, 온누리상품권 결제 가능
- 실제 시공 사례: 춘천 아테라 더퍼스트 34평 84A · 1200 베이지 전체시공 · 오전 9시~오후 3시 (휜 벽·팬트리 문 조정)
- 수원 호매실 스타힐스 24평, 시흥 장현 호반써밋 34평 시공 사진

**가격·보증기간·인증번호·사업자등록번호는 확인된 자료가 없어 넣지 않았습니다.** 필요하면 알려진 값만 추가하면 됩니다.
