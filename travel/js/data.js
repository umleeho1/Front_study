//책임:api로 데이터를 불러와서 json형태로 넘겨줌
const BASE_URL = 'http://192.168.0.12:8080';

export async function getData(type) {
    const endpoint = type === 'travel' ? '/getTravel2' : '/getMovie2';
    
    try {
        const response = await fetch(`${BASE_URL}${endpoint}`);
        //리스폰스문제는아님
        // if(!response.ok){
        //     alert("리스폰스이상해");
        //     return
        // }
        return await response.json();
    } catch (err) {
        alert('서버에 연결이 안됩니다 전화주세요122')

    }
}