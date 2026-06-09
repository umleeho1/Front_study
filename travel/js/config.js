//책임:render화면을위해서 받아온 데이터들을 render화면에맞춰 key,value형태로 정제
export const dashboardConfig = {
    travel: {
        buttonKey: 'region', //버튼으로 쓸키 (nav)
        mainKey: 'name', //메인타이틀
        subKey: 'region', //보조타이틀 ex)지역,감독
        subLabel: '지역', //서브키 이름
        categoryKey:'category',
        categoryLabel: '카테고리', 
        ratingKey: 'rating',
        listKey: 'tags', //태그 없으면 빈공간
        listLabel: '태그' // listkey이름
    },
    movie: {
        buttonKey: 'director', 
        mainKey: 'title',
        subKey: 'director',
        subLabel: '감독',
        // categoryKey: '',     
        // categoryLabel: '장르',     
        // ratingKey: '',
        listKey: 'actors',
        listLabel: '출연진' 
    }
};