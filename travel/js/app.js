import { getData } from './data.js';
import { renderNav, renderInfo, renderSearchResults } from './render.js';
import { dashboardConfig } from './config.js'; 

let currentData = []; 
let currentType = ''; // 초기값 비워둠

const menuList = document.querySelector("#menu-list");
const mainTitle = document.querySelector("#main-title");
const searchInput = document.querySelector("#search-input");
const searchBtn = document.querySelector("#search-btn");

// 데이터 로드 및 초기화 함수
async function loadDashboard(type) {
    try {
        currentType = type; //선택한타입으로 커렌트타입지정 (travle,movie)
        mainTitle.textContent = type.toUpperCase();
        currentData = await getData(type);
        
        renderNav(currentData, type);
        if (currentData.length > 0) renderInfo(currentData[0], type);
    } catch (err) {
        alert('데이터 로드 실패!');
    }
}

// 검색 엔진 (Config의 Key 활용)
function performSearch() {
    const config = dashboardConfig[currentType]; // 현재 타입의 설정을 가져옴 movie,travel
    // console.log(dashboardConfig[currentType]);
    const keyword = searchInput.value.trim().toLowerCase();
    // console.log(keyword);
    if (!keyword) {
        if (currentData.length > 0) renderInfo(currentData[0], currentType);
        return;
    }

    const filtered = currentData.filter(item => {
        // key가 있는 없는지로 체크
        const mainText = (item[config.mainKey] || "").toLowerCase();
        const subText = (item[config.subKey] || "").toLowerCase();
        const categoryText = (item.category || item.genre || "").toLowerCase(); // 공통 필드
        const listText = item[config.listKey] ? item[config.listKey].join(" ").toLowerCase() : "";
        const descText = (item.description || "").toLowerCase();
        //사용자검색(키워드) 가  각 config key마다 포함여부확인해서 리턴
        return mainText.includes(keyword) || 
               subText.includes(keyword) || 
               categoryText.includes(keyword) ||
               listText.includes(keyword) ||
               descText.includes(keyword);
    });
    //
    // console.log(`검색 결과: ${filtered.length}`);
    renderSearchResults(filtered, currentType);
}

// 이벤트 리스너
searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') performSearch();
});
//콜백 버튼클릭시 검색실행
searchBtn.addEventListener('click', performSearch);
//클릭한 사이드바의 값으로 타입해결
menuList.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    loadDashboard(li.dataset.type);
    //검색창조기화
    searchInput.value = ""; 
});

// 초기화 로직  
// config의 첫 번째 키를 가져와서 자동으로 시작 (ex: 0번째trvael 1번쨰Movie)
const initialType = Object.keys(dashboardConfig)[0];
loadDashboard(initialType);