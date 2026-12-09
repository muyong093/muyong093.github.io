
// 두 자리 숫자 만들기
function two(n) {
  if (n < 10) {
    return '0' + n;
  }
  return '' + n;
}

// 시계 업데이트
function updateClock() {
  let now = new Date();
  let hour = now.getHours();
  let msg = '';

  if (hour < 6) {
    msg = '🌙 늦은 밤이네요.';
  } else if (hour < 12) {
    msg = '☀️ 좋은 아침입니다.';
  } else if (hour < 18) {
    msg = '🌤️ 좋은 오후입니다.';
  } else {
    msg = '🌆 좋은 저녁입니다.';
  }
// 요일 배열
  let days = ['일', '월', '화', '수', '목', '금', '토'];
  let text = now.getFullYear() + '년 ' + (now.getMonth() + 1) + '월 ' +
             days[now.getDay()] + '요일 ' +
             two(hour) + ':' + two(now.getMinutes()) + ':' + two(now.getSeconds());

  document.getElementById('greeting').innerHTML = msg;
  document.getElementById('clock').innerHTML = text;
}

// 테마 바꾸기
function setTheme(name) {
  let btn = document.getElementById('themeBtn');
  if (name === 'dark') {
    document.body.setAttribute('class', 'dark');
    btn.innerHTML = '라이트 모드';
  } else {
    document.body.setAttribute('class', '');
    btn.innerHTML = '다크 모드';
  }
}

window.onload = function () {
  //시계
  updateClock();
  setInterval(updateClock, 1000);

  //다크 모드
  document.getElementById('themeBtn').onclick = function () {
    if (document.body.getAttribute('class') === 'dark') {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  };
};
