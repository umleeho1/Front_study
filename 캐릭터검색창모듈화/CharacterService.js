class Character {
    constructor(name, level, role, server) {
        this.name = name;
        this.level = parseInt(level);
        this.role = role;
        this.server = server;

    }
}

export class CharacterService {
    constructor() {
        this.storageKey = "characters";
        this.members = [];
        this.subscribers = []; //구독자 함수명단 (콜백함수들이 들어올배열)
        this.loadData();
        
        //index.html과mapleUnion.html은 다른인스턴스 service를 생성하고 이용중
        //storage가 바뀌었을때 이벤트로 notify()를 해줘야 받는 쪽도 갱신가능
        //dom위의 window의 이벤트로 storage가갱신되면 notify실행
        window.addEventListener('storage', (e) => {
            if(e.key === this.storageKey){
                this.loadData();
                this.notify(); //데이터 변경
            }

        });
    }

    subscribe(callback){
        this.subscribers.push(callback);
    }
    notify(){
        this.subscribers.forEach(callback =>{
            callback(this.getMembers());

        });
    }

    loadData() {
        const saved = localStorage.getItem(this.storageKey);
        this.members = saved ? JSON.parse(saved) : [];
    }

    // 얕은 복사로 데이터 전달
    getMembers() {
        return [...this.members];
    }


    saveData(){
        localStorage.setItem(this.storageKey,JSON.stringify(this.members));

        this.notify();
    }

    // saveData() {
    //     localStorage.setItem(this.storageKey, JSON.stringify(this.members));

    //     //얕은복사로 데이터를 전달시 index.html과 mapliUnion.html의경우 한문서에서의 데이터변경을
    //     //다른 문서에서 알아채지못한다. 그럼어떻게해야할까? 이벤트를 줘야한다
    //     //제미나이좀 돌려보니까 dispatchEvent를 쓰면 신호를 줄 수 있다고한다
    //     //save시 신호를주자 신호를주는 객체는누구냐 window다 window는 dom윗단 조상님이니까
    //     //다른 dom끼리도 알아챌수있다. 이신호를 바탕으로 최신화를 해주면 동적으로 움직이는 페이지가 나온다.
    //     //생각하고 테스트를했는데 F5를 눌러야만 갱신이된다. 뭐가문제일까?
    //     const event = new CustomEvent('CharacterDataChanged', {
    //         detail: this.getMembers() // 복사된 최신 데이터를 실어서 보냄
    //     });
    //     window.dispatchEvent(event);
    // }
    addMember(name, level, role, server) {
        //flag를 이용한 중복 체크
        let flag = false; //flag true면 중복

        this.members.forEach(m => {
            if (m.name === name) {
                alert(`${name}은 중복된 캐릭터등록입니다.`);
                flag = true;
            }
        });

        // 중복체크
        if (flag) {
            return false;
        }
        const newChar = new Character(name, level, role, server);
        this.members.push(newChar);
        this.saveData();

        return true;
    }

    // 캐릭터 삭제
    removeMember(name) {
        this.members = this.members.filter(m => m.name !== name);
        this.saveData();
    }

    // 통계 데이터 계산(유니온계산)
    getStats() {
        let totalLevel = 0;

        //레벨합산
        this.members.forEach(m => {
            totalLevel += m.level;
        });

        return {
            totalLevel: totalLevel,
            count: this.members.length
        };
    }
}