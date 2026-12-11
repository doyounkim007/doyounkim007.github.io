// =====================================================================
// 프로필: 이름, 소개, 버튼, 사진, CV
// "따옴표" 안의 글자만 바꾸면 돼요. 따옴표와 쉼표(,)는 지우지 마세요.
// 글 안에서 쓸 수 있는 서식:  **굵게**   *기울임*   [보이는 글자](https://링크주소)
// =====================================================================

SITE.profile = {
  name: "Doyoun Kim",
  initials: "DK",                    // 왼쪽 위 네모 로고 글자
  tagline: "Biosensor Researcher · Materials Engineer · Healthcare Devices",

  // 소개 문단: 따옴표 하나가 문단 하나예요. 문단을 늘리려면 줄을 복사하세요.
  bio: [
    "I am a researcher at [Pukyong National University](https://www.pknu.ac.kr) in Busan, South Korea, working with Professor Hyo-Ryoung Lim. I received my M.S. in Humanbio Convergence and my B.Eng. in Materials Science and Engineering from Pukyong National University.",
    "My research focuses on **non-enzymatic, non-invasive metabolite sensors**, from designing electrochemically active materials to building small, patient-centered sensor platforms. I have developed glucose and cholesterol sensors that work with saliva, and I have published this work in journals including *Biosensors and Bioelectronics* and *Trends in Analytical Chemistry*. I want to turn sensor technology into healthcare tools that people can use every day.",
  ],

  // 사진: images 폴더에 넣은 파일 이름
  photo: "images/profile.jpg",
  // 사진이 잘려 보일 때 조절: "가로% 세로%" (세로 숫자가 작을수록 사진 위쪽이 보여요)
  photoPosition: "50% 30%",

  // CV 버튼이 여는 파일 (files 폴더)
  cv: "files/CV_Doyoun_Kim.pdf",

  email: "dodo6789@pukyong.ac.kr",

  // 버튼 링크: url 이 비어 있으면("") 버튼이 숨겨져요.
  // icon 에 쓸 수 있는 값: scholar, linkedin, github, orcid, link
  links: [
    { label: "Google Scholar", icon: "scholar",  url: "" },
    { label: "LinkedIn",       icon: "linkedin", url: "" },
    { label: "ORCID",          icon: "orcid",    url: "" },
  ],

  // 논문·특허·발표 목록에서 굵게 + 밑줄로 표시할 내 이름 (표기가 여러 개면 모두 적기)
  myNames: ["Doyoun Kim", "Do Youn Kim"],

  // 맨 아래 "Last updated" 날짜
  lastUpdated: "December 2026",
};
