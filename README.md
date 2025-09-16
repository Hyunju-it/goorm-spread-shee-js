### 자바스크립트를 이용해서 Spread Sheet 앱 만들기

## 구현된 기능
- [x] 현재 focus 된 셀의 위쪽 헤더 왼쪽 헤더가 함께 하늘색으로 하이라이트 되게 해 줍니다.
- [x] 작성된 모든 데이터들을 Export SpreadSheet 버튼을 눌러서 Excel 파일로 생성합니다.
- [x] 생성된 Excel 파일을 구글 Spreadsheet 에서 Import 하면 같은 데이터가 나오게 합니다.

## 프로젝트 구조
```
goorm-spread-shee-js/
├── index.html       # 메인 HTML 파일
├── style.css        # CSS 스타일시트
├── script.js        # JavaScript 로직
├── README.md        # 프로젝트 문서
└── img/             # 이미지 폴더
    └── Spread_Sheet_js.gif
```

## 사용 방법
1. `index.html` 파일을 웹 브라우저에서 열기
2. 셀을 클릭하여 데이터 입력
3. 셀에 포커스가 있을 때 해당 행/열 헤더가 하늘색으로 하이라이트됨
4. "Export SpreadSheet" 버튼을 클릭하여 Excel 파일로 내보내기

## 주요 기능
- **20x10 스프레드시트 그리드**: A-J 열, 1-20 행
- **헤더 하이라이트**: 선택된 셀의 행/열 헤더가 하늘색으로 강조표시
- **데이터 입력 및 저장**: 실시간으로 입력 데이터 저장
- **Excel 내보내기**: XLSX 라이브러리를 사용한 Excel 파일 생성
- **구글 스프레드시트 호환성**: 내보낸 Excel 파일을 구글 스프레드시트에서 임포트 가능

## 기술 스택
- **HTML5**: 기본 구조
- **CSS3**: 스타일링 및 레이아웃
- **Vanilla JavaScript**: 핵심 로직
- **SheetJS (xlsx)**: Excel 파일 생성 라이브러리

## 참고 이미지
![Spread_Sheet_js.gif](img/Spread_Sheet_js.gif)