# Front Study

바닐라 자바스크립트로 프론트엔드 핵심 개념을 단계별로 학습한 실습 프로젝트입니다.

---

## 학습 단계 요약

| 단계 | 파일 | 주요 개념 |
|------|------|-----------|
| 1 | `001기본태크.html` ~ `004폼태그.html` | HTML 시맨틱 태그, 폼 |
| 2 | `006js_SPA.html` ~ `012.html` | JS 기초, DOM 조작, 이벤트 |
| 3 | `todolist.html`, `lotto.html`, `cal.html` | createElement, localStorage |
| 4 | `200.html` ~ `201모듈화/` | 객체, 클래스, 모듈화 |
| 5 | `300api.html` ~ `300api_await_display_func.html` | 비동기(async/await), API |
| 6 | `travel/` | 모듈 분리, SPA 대시보드 완성 |

---

## 핵심 개념별 정리

### 1. 시맨틱 HTML (Semantic HTML)

의미 없는 `<div>` 대신 역할을 명확히 하는 태그를 사용합니다.

```html
<header>   <!-- 헤더 영역 -->
<nav>      <!-- 네비게이션 -->
<main>     <!-- 본문 -->
<aside>    <!-- 사이드바 -->
<section>  <!-- 섹션 구분 -->
<article>  <!-- 독립된 콘텐츠 -->
<footer>   <!-- 하단 영역 -->
```

**travel/index.html** 에서 적용 예시:
```html
<header> → 검색창
<aside>  → 사이드 메뉴 (Travel / Movie)
<nav>    → 지역별 버튼 목록
<article>→ 상세 정보 표시 영역
<footer> → 저작권 표시
```

---

### 2. JS 동기 vs 비동기

#### 동기 (Synchronous)
코드가 위에서 아래로 순서대로 실행됩니다. 앞 작업이 끝나야 다음으로 넘어갑니다.

```js
console.log("1번");
console.log("2번");
console.log("3번");
// 출력: 1번 → 2번 → 3번 (순서 보장)
```

#### 비동기 (Asynchronous)
서버 요청처럼 시간이 걸리는 작업은 기다리지 않고 다음 코드를 먼저 실행합니다.

```js
// Promise 방식
fetch(url)
  .then(response => response.json())
  .then(data => console.log(data));

// async/await 방식 (가독성이 더 좋음)
async function getData() {
    try {
        const response = await fetch(url);  // 응답 올 때까지 대기
        const data = await response.json(); // 파싱 완료까지 대기
        console.log(data);
    } catch (err) {
        alert('서버 연결 실패');
    }
}
```

**적용 파일:** `300api_await.html`, `travel/js/data.js`

---

### 3. createElement & DOM 조작

`innerHTML` 대신 `createElement`로 요소를 만들면 이벤트 연결과 재사용이 쉽습니다.

```js
// innerHTML 방식 - 단순하지만 이벤트 연결이 불편
container.innerHTML = `<button>클릭</button>`;

// createElement 방식 - 이벤트를 직접 붙일 수 있음
const button = document.createElement('button');
button.textContent = '클릭';
button.addEventListener('click', () => { /* 처리 */ });
container.appendChild(button);
```

**todolist.html 적용 예시** - `createItemElement()` 함수:
```js
function createItemElement(item) {
    const itemEl = document.createElement("div");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.isDone;
    checkbox.onclick = () => { item.isDone = !item.isDone; render(); };

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "X";
    deleteBtn.onclick = () => {
        todoItems = todoItems.filter(t => t.id !== item.id);
        render();
    };

    itemEl.appendChild(checkbox);
    itemEl.appendChild(deleteBtn);
    return itemEl; // 완성된 요소 반환
}
```

**travel/js/render.js 적용 예시** - 네비게이션 버튼 동적 생성:
```js
export function renderNav(data, type) {
    data.forEach(item => {
        const button = document.createElement('button');
        button.textContent = item[config.buttonKey];
        button.addEventListener('click', () => renderInfo(item, type));
        navSection.appendChild(button);
    });
}
```

---

### 4. localStorage

브라우저를 닫아도 데이터가 유지됩니다. (새로고침해도 데이터 보존)

```js
// 저장 (문자열만 저장되므로 객체는 JSON으로 변환)
localStorage.setItem('todos', JSON.stringify(todoItems));

// 불러오기
const saved = localStorage.getItem('todos');
todoItems = saved ? JSON.parse(saved) : [];

// 삭제
localStorage.removeItem('todos');
```

| 구분 | 설명 |
|------|------|
| `sessionStorage` | 탭을 닫으면 삭제 |
| `localStorage` | 브라우저를 닫아도 유지 |

---

### 5. SPA (Single Page Application)

페이지 전체를 새로 불러오지 않고, **필요한 부분만 JS로 교체**하는 방식입니다.

```
MPA (기존 방식): 링크 클릭 → 서버에서 HTML 전체 수신 → 화면 깜빡임
SPA (현재 방식): 클릭 → JS가 데이터만 요청 → 해당 영역만 교체 → 부드러운 전환
```

**travel 프로젝트 흐름:**
```
사용자 클릭 (Travel / Movie)
    ↓
app.js: loadDashboard(type) 호출
    ↓
data.js: fetch로 서버 API 호출 → JSON 수신
    ↓
render.js: renderNav() + renderInfo() → DOM 업데이트
```

---

## 최종 프로젝트: Travel & Movie Dashboard

`travel/` 폴더의 멀티 대시보드 — 위에서 배운 모든 개념이 적용된 최종 결과물입니다.

### 파일 역할 분리 (모듈화)

```
travel/
├── index.html       ← 시맨틱 HTML 구조
├── css/style.css    ← 스타일
└── js/
    ├── app.js       ← 이벤트 처리, 흐름 제어 (진입점)
    ├── data.js      ← API 통신 (async/await, fetch)
    ├── render.js    ← DOM 렌더링 (createElement, innerHTML)
    └── config.js    ← 데이터 키 설정 (travel/movie 공통화)
```

### 주요 기능

- **사이드바 메뉴** — Travel / Movie 전환 (SPA 방식, 페이지 이동 없음)
- **네비게이션 버튼 동적 생성** — `createElement`로 데이터 수만큼 버튼 생성
- **실시간 검색** — 입력값으로 이름/지역/태그/설명 전체 필터링
- **Config 기반 범용 렌더링** — travel/movie 구조가 달라도 같은 render 함수 재사용

### 검색 로직

```js
const filtered = currentData.filter(item => {
    const mainText  = (item[config.mainKey]  || "").toLowerCase();
    const subText   = (item[config.subKey]   || "").toLowerCase();
    const listText  = item[config.listKey] ? item[config.listKey].join(" ").toLowerCase() : "";
    const descText  = (item.description || "").toLowerCase();
    return mainText.includes(keyword) || subText.includes(keyword) ||
           listText.includes(keyword) || descText.includes(keyword);
});
```

---

## 실행 방법

1. `travel/js/data.js`의 `BASE_URL`을 로컬 서버 주소로 변경
2. `travel/index.html`을 브라우저에서 열기 (Live Server 추천)

---

## 기술 스택

`HTML5` `CSS3` `Vanilla JS (ES6+)` `ES Modules` `Fetch API` `async/await`
