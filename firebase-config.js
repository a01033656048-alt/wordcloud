// ============================================================
// [1] Firebase 프로젝트 설정 정보
// Firebase 콘솔(console.firebase.google.com)에서 복사한 값을
// 아래 따옴표("") 안에 붙여 넣어 주세요.
// ============================================================
const firebaseConfig = {
  apiKey: "AIzaSyCqEYpJs5V9hdS7XeWwfPeMaShecYlrKZ8",
  authDomain: "wordcloud-2d4d5.firebaseapp.com",
  databaseURL: "https://wordcloud-2d4d5-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "wordcloud-2d4d5",
  storageBucket: "wordcloud-2d4d5.firebasestorage.app",
  messagingSenderId: "224047148196",
  appId: "1:224047148196:web:a147f7c2abe2d4a5770a31"
};

// ============================================================
// [2] Firebase 초기화 및 데이터베이스 연결
// ============================================================
// 위 설정값을 바탕으로 Firebase 앱을 시작합니다.
firebase.initializeApp(firebaseConfig);

// 다른 HTML 파일에서 공통으로 사용할 실시간 데이터베이스(db) 객체를 만듭니다.
const db = firebase.database();