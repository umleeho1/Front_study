//책임: 들어오는 데이터에 상태변화에 따라 랜더링
import { dashboardConfig } from './config.js';

const infoDisplay = document.querySelector(".info-display");
const navSection = document.querySelector("#region-nav");

// config에서 정리한 key value로 랜더링
function createInfoHTML(value, config) {
    // 값이 있을 때만 HTML을 생성하고 없으면 빈 문자열을 저장
    const subInfoHTML = value[config.subKey] ? `<p><strong>${config.subLabel}:</strong>${value[config.subKey]}</p>` : '';
    const ratingHTML = value[config.ratingKey] ? `<p><strong>평점:</strong> ${value[config.ratingKey]}</p>` : '';
    const categoryHTML = value[config.categoryKey] ? `<p><strong>${config.categoryLabel}:</strong> ${value[config.categoryKey]}</p>` : '';

    return `
        <div class="info">
            <h2>${value[config.mainKey]}</h2> 
            <div class="status-info">
                ${subInfoHTML} 
                ${ratingHTML} 
                ${categoryHTML} 
            </div>
            <p class="desc"><strong>설명:</strong> ${value.description}</p>
            <p class="extra-list">
                <strong>${config.listLabel}:</strong> 
                ${value[config.listKey] ? value[config.listKey].join(', ') : '정보 없음'}
            </p>
        </div>
    `;
}
//nav로 클릭info화면
export function renderInfo(value, type) {
    const config = dashboardConfig[type];
    infoDisplay.innerHTML = createInfoHTML(value, config);
}
//검색완료 info화면
export function renderSearchResults(results, type) {
    const config = dashboardConfig[type];
    if (results.length === 0) {
        infoDisplay.innerHTML = `<div class="no-result">검색 결과가 없습니다.</div>`;
        return;
    }
    
    // 검색된 결과의 총 개수를 상단에 출력
    const countHTML = `<p class="search-summary">총 ${results.length}개의 결과를 찾았습니다.</p>`;
    
    // 모든 검색 결과를 map으로 돌려 리스트 형태로 결합
    const listHTML = results.map(item => createInfoHTML(item, config)).join('<hr class="search-divider">');
    
    infoDisplay.innerHTML = countHTML + listHTML;
}
//nav 화면
export function renderNav(data, type) {
    const config = dashboardConfig[type];
    navSection.innerHTML = "";
    //요소갯수만큼 nav버튼생성 buttenkey사용
    data.forEach(item => {
        const button = document.createElement('button');
        //console.log(item[config.buttonKey])
        button.textContent = item[config.buttonKey];
        button.addEventListener('click', () => renderInfo(item, type));
        navSection.appendChild(button);
    });
}
// 초기 로딩 시 전체 리스트를 보여주고 싶을 때 사용하는 함수
export function renderAll(data, type) {
    renderSearchResults(data, type);
}