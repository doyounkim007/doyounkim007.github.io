# Doyoun Kim — 개인 홈페이지

소개와 CV를 한 페이지에 담은 홈페이지예요.
**무료**인 GitHub Pages로 운영할 수 있고, 서버나 유료 서비스, 별도 프로그램 설치가 필요 없어요.

> 핵심 규칙: **글을 고칠 때는 `content` 폴더만 열면 돼요.**
> 디자인은 `design` 폴더에 따로 있어서, 내용을 고쳐도 디자인이 망가지지 않아요.

---

## 목차
1. [폴더 구성](#1-폴더-구성)
2. [내 컴퓨터에서 미리 보기](#2-내-컴퓨터에서-미리-보기)
3. [내용 파일을 고칠 때 지킬 3가지](#3-내용-파일을-고칠-때-지킬-3가지)
4. [항목별 수정 방법](#4-항목별-수정-방법)
5. [GitHub Pages에 올리기 (처음 한 번)](#5-github-pages에-올리기-처음-한-번)
6. [올린 뒤에 수정하기](#6-올린-뒤에-수정하기)
7. [문제가 생겼을 때](#7-문제가-생겼을-때)

---

## 1. 폴더 구성

```
homepage/
├─ index.html          ← 페이지의 뼈대 (거의 고칠 일 없음)
├─ README.md           ← 지금 읽고 있는 설명서
│
├─ content/            ← ★ 홈페이지 글 (여기만 고치면 돼요)
│   ├─ profile.js        이름, 소개 문단, 버튼, 사진·CV 파일 이름
│   ├─ news.js           News (최근 소식)
│   ├─ research.js       Research Interests (연구 분야, 연구 그림)
│   ├─ education.js      Education (학력)
│   ├─ experience.js     Research Experience (연구 경력)
│   ├─ publications.js   Publications (논문)
│   ├─ patents.js        Patents (특허)
│   ├─ presentations.js  Presentations (학회 발표)
│   ├─ awards.js         Honors & Awards (수상)
│   ├─ gallery.js        Academic Activities (학회·수상·연구·공동연구 사진)
│   └─ skills.js         Technical Skills (기술)
│
├─ images/             ← 사진·그림
│   ├─ profile.jpg       프로필 사진
│   ├─ research-overview.png  연구 그림
│   └─ gallery/          Academic Activities 사진을 넣는 폴더
│
├─ files/              ← 다운로드용 파일
│   └─ CV_Doyoun_Kim.pdf  "CV" 버튼이 여는 파일
│
└─ design/             ← 디자인 (평소에는 건드리지 않아요)
    ├─ style.css         색상·글꼴·간격
    └─ site.js           content 파일을 읽어 화면을 그리는 코드
```

---

## 2. 내 컴퓨터에서 미리 보기

`index.html`을 **더블클릭**하면 브라우저(Chrome 등)에서 열려요.
`content` 파일을 고치고 저장한 다음, 브라우저에서 **새로고침(F5)** 하면 바뀐 내용이 보여요.

**파일 여는 프로그램**
- 메모장으로도 고칠 수 있어요. `content` 폴더의 파일을 우클릭하고 **연결 프로그램 → 메모장**을 고르세요.
- 무료 프로그램인 [VS Code](https://code.visualstudio.com/)를 쓰면 색깔로 구분돼서 실수가 훨씬 줄어요. (추천)

---

## 3. 내용 파일을 고칠 때 지킬 3가지

`content` 파일은 이런 모양이에요.

```js
{ date: "2025.03", title: "Asflo Young Future Researcher Award", org: "Powder Metallurgy & Materials Conference" },
```

1. **따옴표 `" "` 안의 글자만 바꾸세요.** 왼쪽의 `date:`, `title:` 같은 이름표는 그대로 두세요.
2. **항목 끝의 쉼표 `,`를 지우지 마세요.** 항목을 복사해서 붙여 넣을 때 쉼표까지 같이 복사하세요.
3. **글 안에 큰따옴표 `"`를 직접 쓰지 마세요.** 둥근 따옴표 `“ ”`나 작은따옴표 `'`를 쓰세요. (`China's`처럼 작은따옴표는 괜찮아요)

`//`로 시작하는 줄은 설명(메모)이라서 화면에 나오지 않아요.

**글 안에서 쓸 수 있는 서식** (소개, News, 연구 소개 등에서 사용)

| 이렇게 쓰면 | 이렇게 보여요 |
|---|---|
| `**굵은 글씨**` | **굵은 글씨** |
| `*기울임*` | *기울임* |
| `[Paper](https://doi.org/...)` | 클릭되는 링크 "Paper" |

---

## 4. 항목별 수정 방법

### 4-1. 프로필 사진 바꾸기
1. 새 사진의 파일 이름을 `profile.jpg`로 바꿔요.
2. `images` 폴더에 있는 기존 `profile.jpg`를 새 파일로 덮어써요.

- 사진 파일 크기는 1MB 이하가 좋아요. 세로가 조금 긴 사진(증명사진 비율)이 잘 맞아요.
- 얼굴이 잘려 보이면 `content/profile.js`의 `photoPosition: "50% 30%"`에서 **두 번째 숫자**를 조절해요. 숫자가 작을수록 사진 위쪽이 보여요.
- `.png` 파일을 그대로 쓰고 싶다면 `profile.js`의 `photo: "images/profile.jpg"`를 `"images/profile.png"`로 바꾸면 돼요.

### 4-2. CV 바꾸기
1. 새 CV PDF의 이름을 `CV_Doyoun_Kim.pdf`로 바꿔요.
2. `files` 폴더의 기존 파일을 덮어써요.

파일 이름을 다르게 하고 싶으면 `content/profile.js`의 `cv: "files/CV_Doyoun_Kim.pdf"`도 같이 바꾸세요.

### 4-3. 소개 문단, 이메일, 버튼 (`content/profile.js`)
- `bio`에서 따옴표 하나가 문단 하나예요.
- `email`을 바꾸면 Email 버튼의 주소도 바뀌어요.
- **Google Scholar, LinkedIn, ORCID 버튼:** `url: ""` 안에 주소를 넣으면 버튼이 나타나고, 비워 두면 숨겨져요.
  ```js
  { label: "Google Scholar", icon: "scholar", url: "https://scholar.google.com/citations?user=XXXX" },
  ```

### 4-4. News 추가 (`content/news.js`)
`SITE.news = [` 바로 **아래 줄**에 새 소식을 추가해요. 맨 위에 둘수록 위에 보여요.
```js
SITE.news = [
  { date: "2027.01", text: "Gave an oral presentation at **ABC Conference**." },
  { date: "2026.04", text: "..." },
```
News를 숨기고 싶으면 `[ ]` 사이를 모두 지워서 `SITE.news = [ ];`로 만드세요.

### 4-5. Research (`content/research.js`)
- `intro`: 연구 소개 문장
- `topics`: 회색 상자로 보이는 연구 주제. 줄을 추가하거나 지우면 돼요.
- `image`: 연구 그림. 새 그림을 `images` 폴더에 넣고 파일 이름을 적어요. 그림을 빼려면 `image: ""`로 비우세요.

### 4-6. Education (`content/education.js`) / Research Experience (`content/experience.js`)
`{`부터 `},`까지가 항목 하나예요. 통째로 복사해서 맨 위에 붙여 넣고 내용을 바꾸세요.
```js
  {
    period: "2027.09 – Present",
    degree: "Ph.D. in Biomedical Engineering",
    school: "ABC University, USA",
    details: [
      "Advisor: Prof. ...",
    ],
  },
```
Research Experience에서는 `pi: true`로 적으면 파란 **PI** 표시가 붙어요.

### 4-7. Publications 논문 추가 (`content/publications.js`)
`items: [` 바로 아래에 붙여 넣어요. **번호 [12], [11] … 는 자동으로 매겨지고, 내 이름도 자동으로 굵게 + 밑줄 처리돼요.**
```js
      items: [
        {
          authors: "Doyoun Kim, Hanbyeol Son and Hyo-Ryoung Lim",
          title: "New Paper Title",
          journal: "Biosensors and Bioelectronics", volume: "", year: "2027",
          status: "",
          doi: "10.1016/j.bios.2027.xxxxx",
        },
```
- **아직 출판 전인 논문:** `journal: ""`로 비우고 `status: "Submitted"`처럼 적어요.
- **출판된 뒤:** `journal`, `year`, `doi`를 채우고 `status: ""`로 비워요.
- **DOI:** `10.`으로 시작하는 번호만 적으면 링크가 자동으로 만들어져요.
- 맨 위 `summary`의 논문 수(Published: 8 …)는 **직접** 고쳐 주세요.
- 내 이름 표기가 새로 생기면(예: "D. Kim") `profile.js`의 `myNames`에 추가하세요.

### 4-8. Patents (`content/patents.js`) / Presentations (`content/presentations.js`)
논문과 같아요. `items: [` 바로 아래에 추가하면 번호가 자동으로 매겨져요.
- 발표의 `type`에는 `"Oral"` 또는 `"Poster"`를 적어요.
- `summary`의 개수는 직접 고쳐 주세요.

### 4-9. Honors & Awards (`content/awards.js`)
`SITE.awards = [` 아래에 한 줄을 추가해요.
```js
  { date: "2027.05", title: "Best Poster Award", org: "ABC Conference" },
```

### 4-10. Academic Activities 사진 추가 (`content/gallery.js` + `images/gallery/`)
학회 발표, 수상, 연구 활동, 공동연구 사진을 올리는 곳이에요. 사진 아래에 날짜와 설명이 보이고, 사진을 누르면 크게 볼 수 있어요.
**사진이 하나도 없으면 이 섹션은 홈페이지에 보이지 않아요.** 첫 사진을 추가하면 나타나요.

**① 사진 올리기**
- GitHub 저장소에서 `images` → `gallery` 폴더로 들어가요.
- **Add file → Upload files**로 사진을 올리고 **Commit changes**를 눌러요.
- 파일 이름은 영어 소문자·숫자·하이픈만 써요. 예) `2026-04-kpmmc-oral.jpg`
- 사진은 한 장에 1MB 이하로 줄여서 올리는 게 좋아요. 방법은 `images/gallery/README.md`에 있어요.

**② `content/gallery.js`에 사진 정보 추가**
`↓↓↓ 여기에 사진을 추가하세요 ↓↓↓` 줄 바로 아래에 붙여 넣어요. 위에 있을수록 먼저 보여요.
```js
    {
      photo: "images/gallery/2026-04-kpmmc-oral.jpg",
      date: "2026.04",
      category: "Conference",
      caption: "Oral presentation at the Korea Powder Metallurgy & Materials Conference",
    },
```

| 항목 | 설명 |
|---|---|
| `photo` | 사진 경로. **대문자와 소문자까지 똑같이** 적어야 해요. (`.JPG`와 `.jpg`는 달라요) |
| `date` | 날짜. 자유 형식이에요. (`"2026.04"`, `"Oct. 2025"` 등) |
| `category` | 분류: `"Conference"`, `"Award"`, `"Research"`, `"Collaboration"` 중 하나. 분류가 2가지 이상이면 사진 위에 분류 버튼이 자동으로 생겨요. 새 이름을 쓰면 그 이름의 버튼이 생겨요. |
| `caption` | 사진 아래 설명. `**굵게**`, `[글자](링크)`를 쓸 수 있어요. |
| `position` *(선택)* | 사진이 잘려 보일 때 보일 부분을 조절해요. 예) `position: "50% 20%"` (세로 숫자가 작을수록 위쪽이 보여요) |
| `link` *(선택)* | 관련 기사나 학회 페이지 주소. 설명 옆에 "More →" 링크가 생겨요. |

**그 밖의 설정** (`gallery.js` 위쪽)
- `title`: 섹션 제목. `"Gallery"`로 바꿔도 돼요.
- `menu`: 위쪽 메뉴에 보이는 이름이에요.
- `showFirst: 6`: 처음에 사진 6장만 보이고, 나머지는 **Show all** 버튼으로 펼쳐져요. `0`으로 하면 모두 보여요.

**사진 대신 "Photo not found"가 보이면** `photo`에 적은 파일 이름과 실제 파일 이름이 다른 거예요. 대문자, 소문자, 확장자(.jpg/.png)를 확인하세요.

**사진을 지우려면** `gallery.js`에서 그 사진의 `{`부터 `},`까지를 지우면 돼요. 사진 파일은 남아 있어도 괜찮아요.

### 4-11. Technical Skills (`content/skills.js`)
`items` 안에 줄을 추가하거나 지우면 돼요.

### 4-12. 마지막 업데이트 날짜, 브라우저 탭 제목
- 맨 아래 "Last updated": `content/profile.js`의 `lastUpdated`
- 검색 결과에 보이는 설명: `index.html` 위쪽의 `<meta name="description" ...>`

### 4-13. (선택) 색 바꾸기
`design/style.css` 위쪽의 `--accent: #2f5fd0;`가 링크와 강조에 쓰이는 파란색이에요. 다른 색 코드로 바꿔 보세요.

---

## 5. GitHub Pages에 올리기 (처음 한 번)

GitHub Pages는 GitHub이 무료로 제공하는 홈페이지 공간이에요. 주소는 `https://아이디.github.io` 형태가 돼요.

### ① GitHub 계정 만들기
[github.com](https://github.com)에서 **Sign up**을 눌러 가입해요.
**아이디(username)가 홈페이지 주소가 돼요.** 예를 들어 `doyounkim`으로 만들면 `https://doyounkim.github.io`가 돼요.

### ② 저장소(Repository) 만들기
1. 로그인한 뒤 오른쪽 위 **+** → **New repository**를 눌러요.
2. **Repository name**에 `아이디.github.io`를 정확히 적어요. (예: `doyounkim.github.io`)
3. **Public**을 선택해요. (무료 계정은 Public이어야 Pages를 쓸 수 있어요)
4. **Create repository**를 눌러요.

### ③ 파일 올리기
1. 만들어진 저장소 화면에서 **uploading an existing file** 링크를 눌러요.
   (안 보이면 **Add file → Upload files**)
2. 파일 탐색기에서 `homepage` 폴더를 열고, **폴더 안의 내용 전부**(`index.html`, `README.md`, `content`, `design`, `images`, `files`)를 선택해서 브라우저 창으로 끌어다 놓아요.
   - ⚠️ `homepage` 폴더 자체가 아니라 **그 안의 내용물**을 올려야 해요. `index.html`이 저장소의 맨 위에 있어야 해요.
3. 아래쪽 **Commit changes**를 눌러요.

### ④ Pages 켜기
1. 저장소 위쪽 메뉴에서 **Settings** → 왼쪽 메뉴 **Pages**로 가요.
2. **Build and deployment**의 **Source**를 **Deploy from a branch**로 해요.
3. **Branch**를 `main`, 폴더는 `/ (root)`로 고르고 **Save**를 눌러요.

### ⑤ 확인
1~3분쯤 지나 `https://아이디.github.io`에 접속하면 홈페이지가 보여요.
진행 상황은 저장소의 **Actions** 탭에서 볼 수 있어요. 초록색 체크 표시가 나오면 완료된 거예요.

이 주소를 CV, 지원서, 이메일 서명에 넣으면 돼요.

---

## 6. 올린 뒤에 수정하기

### 방법 A. GitHub 웹사이트에서 바로 고치기 (가장 쉬움)
1. 저장소에서 고칠 파일을 눌러요. (예: `content` → `news.js`)
2. 오른쪽 위 **연필 아이콘(✏️)**을 눌러요.
3. 내용을 고친 다음 오른쪽 위 **Commit changes…** → **Commit changes**를 눌러요.
4. 1~3분 뒤 홈페이지에 반영돼요. 바로 안 보이면 **Ctrl+F5**로 새로고침해요.

### 방법 B. 사진·CV 같은 파일 바꾸기
1. 저장소에서 해당 폴더(`images` 또는 `files`)로 들어가요.
2. **Add file → Upload files**로 **같은 이름**의 새 파일을 올리면 덮어써져요.
3. **Commit changes**를 눌러요.

### 방법 C. 내 컴퓨터에서 고친 뒤 다시 올리기
내 컴퓨터의 `homepage` 폴더에서 고치고 미리 본 다음, 바뀐 파일만 방법 B처럼 올려요. 같은 이름이면 덮어써져요.

> ⚠️ **GitHub에서 직접 고친 적이 있다면 조심하세요.** 내 컴퓨터의 파일은 GitHub에서 고친 내용을 모르기 때문에, 그대로 올리면 GitHub에서 고친 내용이 사라져요.
> 내 컴퓨터에서 작업하기 전에 저장소의 초록색 **Code → Download ZIP**으로 최신 파일을 받아서 그 파일로 작업하세요.

> 💡 실수해도 괜찮아요. GitHub은 모든 수정 기록을 저장해요. 파일을 열고 **History**를 누르면 예전 버전을 볼 수 있어요.

---

## 7. 문제가 생겼을 때

**화면 위에 노란 상자로 "내용 파일을 읽지 못했어요"가 떠요.**
상자에 적힌 파일에 문법 실수가 있어요. 방금 고친 부분에서 다음을 확인하세요.
- 항목 끝의 쉼표 `,`가 빠지지 않았나요?
- 따옴표 `"`가 열고 닫는 짝이 맞나요?
- 글 안에 큰따옴표 `"`를 넣지 않았나요? (`“ ”`로 바꾸세요)
- `{ }`, `[ ]` 괄호 짝이 맞나요?

VS Code로 열면 문제 있는 곳에 빨간 밑줄이 보여요.

**사진이나 그림 대신 "DK" 글자, 또는 깨진 그림이 보여요.**
파일 이름이 정확한지 확인하세요. GitHub에서는 **대문자와 소문자를 구분**해요. `Profile.JPG`와 `profile.jpg`는 다른 파일이에요.

**고쳤는데 홈페이지가 그대로예요.**
1~3분 기다린 뒤 **Ctrl+F5**로 새로고침하세요. 저장소의 **Actions** 탭에서 진행 상황을 확인할 수 있어요.

**글꼴이 조금 달라 보여요.**
인터넷이 연결되지 않은 상태에서 미리 보면 기본 글꼴로 보일 수 있어요. 올린 사이트에서는 정상으로 나와요.
