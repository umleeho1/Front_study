    //1.영화클래스
    class Movie {
        constructor(title, actor){
            this.title=title;
            this.actor=actor;
        }
    }
    // 2.영화 관리 서비스 클래스
    //movieservice라는 파일을 만들고 movieservice객체를 외부에서 사용하게 해 주겠다(export)
    export class MovieService{
        constructor(){
            this.movies=[] //객체 자신의 변수 생성,영화저장
        }
        //영화추가기능
        addMovie(title,actor){
            const movie = new Movie(title,actor);
            // 예측할수 있는 기능 : 중복체크
            this.movies.push(movie);
        }
        //영화 데이터 주기
        getMovie(){
            return [...this.movies]  //배열의 얕은 복사

        }
        //index위치 영화 삭제
        removeMovie(index){
            this.movies.splice(index,1) //index위치에서 1개 삭제
        }
    }
