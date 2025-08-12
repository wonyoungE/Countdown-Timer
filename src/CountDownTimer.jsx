import { useEffect, useRef, useState } from "react";
import "./CountDownTimer.css";

function CountDownTimer() {
  // 시간 상태
  const [time, setTime] = useState(0);
  // 타이머 작동 상태
  const [isRunning, setIsRunning] = useState(false);

  // useRef로 객체 만들기
  // {current: 타이머ID}
  const intervalRef = useRef(null);

  // 타이머 로직
  // 화면 렌더링 시 최초 실행
  useEffect(() => {
    if (isRunning) {
      console.log(intervalRef);
      // 시작, 재시작
      // 1초마다 time을 1씩 증가시키기
      // setInterval은 숫자 ID를 반환
      intervalRef.current = setInterval(() => {
        // 함수형 업데이트
        setTime((prev) => prev + 1);
      }, 1000); // 1초마다

      // 시작일 때 함수를 만들어서 리액트에게 반환하는 개념임
      // 그러면 리액트는 이 함수를 다음 실행 때 쓸 클린업 함수로 기억해두는 것
      // cleanup 함수는 if문 안에서 만들어지고 반환되지만, 실행은 if문 밖에서, 즉 리액트가 알아서 하는 거
      return () => {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      };
    }

    // isRunning이 false가 되면 리액트가 저장해둔 클린업 함수를 호출하고 끝냄!
    return;
  }, [isRunning]); // isRunning이 변할 때마다 useEffect 실행

  return (
    <>
      <header>
        <h1>{time}</h1>
      </header>
      <div>
        <button
          onClick={() => {
            setIsRunning(true);
          }}
        >
          시작
        </button>
        <button
          onClick={() => {
            setIsRunning(false);
          }}
        >
          정지
        </button>
        <button
          onClick={() => {
            setIsRunning(false);
            setTime(0);
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }}
        >
          초기화
        </button>
      </div>
    </>
  );
}

export default CountDownTimer;
