# CityFinder 웹 이식 기록

[ChonC/SPA의 Java 소스](https://github.com/ChonC/SPA/tree/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src)를 기준으로 2026년 12월 13일에 JavaScript로 이식했습니다. 소스의 저작자·저작권 고지와 원본 라이선스를 유지했습니다. LGPL 2.1 이상에 관한 내용은 LICENSE.md와 COPYING.LESSER를, 정렬 코드의 별도 고지는 FastQSortAlgorithm.js를 참고하세요.

## 구현에서 달라진 점

- Java 패키지와 동일한 상대 경로에 ES 모듈을 두었습니다. 부모 패키지 spa에서 자식 패키지 cityfind를 import하지 않습니다. 자식 쪽에서 공통 처리 과정을 상속합니다.
- Java 인터페이스는 메서드 계약이나 상수를 담은 JS 클래스로 표현했습니다. 정적 필드로 공유하던 검색 상태는 개별 검색 객체로 옮겼습니다. DPHreader의 싱글턴 호출 방식은 유지했습니다.
- Java AWT, 파일 경로와 원격 URL 처리는 HTML/CSS, DOM 이벤트와 내장 리소스로 대체했습니다. 기존 시작 화면을 생략하고 바로 첫 질문을 띄웁니다. 한국어 안내, 이전 단계, 조건 수정, 순위 선택, DPH 보기와 XML 다운로드를 추가했습니다. 지도 번호가 겹치면 번호만 조금 옮깁니다.
- ShopSAXParser는 동봉된 XML과 프로그램이 생성한 DPH에 맞춘 소형 이벤트 파서입니다. 범용 XML 파서로 사용하지 마세요. 휴스턴과 오스틴의 GIF와 XML 파일은 원본 그대로입니다.
- 영문 클래스 설명, 주요 메서드의 JavaDoc, TODO와 작성자 메모를 대응하는 코드에 남겼습니다. 일부 원문은 과거 AWT 화면, Java 매개변수나 당시 구현 상태를 설명합니다. 원래의 위치와 문맥은 [주석 모음](JAVA-COMMENTS.md)과 원본 링크에서 확인할 수 있습니다.
- 원본의 모든 공개 API나 GUI를 그대로 구현한 범용 Java 호환 라이브러리는 아닙니다. 이식과 검증의 범위는 동봉된 두 도시의 주유소 검색 과정입니다.

## 원본 대조 방법

tests/JavaReference.java는 원본의 로컬 파일 생성자(demo-0.7)를 호출합니다. 원본의 Windows 경로 표기를 수용하기 위해 임시 폴더에 두 XML을 복사하며 매번 정적 검색 상태를 초기화합니다. 4종 연료 × 16가지 브랜드 조건(지정 없음 1가지와 복수 선택 포함 15가지) × 2가지 정렬로 총 128건을 실행합니다.

tests/java.tsv의 열은 입력 조건, UTF-8 DPH를 Base64로 인코딩한 값, 휴스턴 순위 ID, 오스틴 순위 ID입니다. tests/parity.js는 기록 전체가 동일한지, 재생 전후 기록이 유지되는지, 두 도시의 ID 순서가 동점까지 일치하는지 확인합니다. 총 256개 목록, 4,608개 항목을 비교했습니다. 주소·전화번호·좌표·가격은 값의 존재 여부만 검사합니다.

기준 데이터를 다시 만들려면 JDK 21과 위 커밋의 Java 원본을 준비합니다. 아래는 이 폴더 옆에 SPA-master가 있는 경우입니다.

```sh
mkdir -p classes
javac -encoding windows-1252 --add-exports java.desktop/sun.awt.image=ALL-UNNAMED -d classes $(find ../SPA-master/src -name '*.java') tests/JavaReference.java
java -Djava.awt.headless=true -cp classes JavaReference ../SPA-master/src > reference.tsv
diff tests/java.tsv reference.tsv
node tests/parity.js
```

## 원본 파일 대조표

각 열의 경로는 src 폴더 기준입니다.

| Java | JavaScript | 원문 주석 |
| --- | --- | --- |
| [spa/DecisionProcess.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/DecisionProcess.java) | [spa/DecisionProcess.js](src/spa/DecisionProcess.js) | [보기](JAVA-COMMENTS.md#file-0) |
| [spa/ShopElement.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/ShopElement.java) | [spa/ShopElement.js](src/spa/ShopElement.js) | [보기](JAVA-COMMENTS.md#file-1) |
| [spa/dph/DPH_tag.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/dph/DPH_tag.java) | [spa/dph/DPH_tag.js](src/spa/dph/DPH_tag.js) | [보기](JAVA-COMMENTS.md#file-2) |
| [spa/dph/DPHreader.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/dph/DPHreader.java) | [spa/dph/DPHreader.js](src/spa/dph/DPHreader.js) | [보기](JAVA-COMMENTS.md#file-3) |
| [spa/dph/DPHwriter.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/dph/DPHwriter.java) | [spa/dph/DPHwriter.js](src/spa/dph/DPHwriter.js) | [보기](JAVA-COMMENTS.md#file-4) |
| [spa/question/Question.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/question/Question.java) | [spa/question/Question.js](src/spa/question/Question.js) | [보기](JAVA-COMMENTS.md#file-5) |
| [spa/sax/ShopSAXManager.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/sax/ShopSAXManager.java) | [spa/sax/ShopSAXManager.js](src/spa/sax/ShopSAXManager.js) | [보기](JAVA-COMMENTS.md#file-6) |
| [spa/sax/ShopSAXParser.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/sax/ShopSAXParser.java) | [spa/sax/ShopSAXParser.js](src/spa/sax/ShopSAXParser.js) | [보기](JAVA-COMMENTS.md#file-7) |
| [spa/sax/ShopSAX_Command.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/sax/ShopSAX_Command.java) | [spa/sax/ShopSAX_Command.js](src/spa/sax/ShopSAX_Command.js) | [보기](JAVA-COMMENTS.md#file-8) |
| [spa/sax/ShopTask.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/sax/ShopTask.java) | [spa/sax/ShopTask.js](src/spa/sax/ShopTask.js) | [보기](JAVA-COMMENTS.md#file-9) |
| [spa/sax/ShopXMLTag.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/sax/ShopXMLTag.java) | [spa/sax/ShopXMLTag.js](src/spa/sax/ShopXMLTag.js) | [보기](JAVA-COMMENTS.md#file-10) |
| [spa/util/FastQSortAlgorithm.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/util/FastQSortAlgorithm.java) | [spa/util/FastQSortAlgorithm.js](src/spa/util/FastQSortAlgorithm.js) | [보기](JAVA-COMMENTS.md#file-11) |
| [spa/util/ShopVO.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/util/ShopVO.java) | [spa/util/ShopVO.js](src/spa/util/ShopVO.js) | [보기](JAVA-COMMENTS.md#file-12) |
| [spa/util/Sort.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/util/Sort.java) | [spa/util/Sort.js](src/spa/util/Sort.js) | [보기](JAVA-COMMENTS.md#file-13) |
| [spa/util/TimeTool.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/util/TimeTool.java) | [spa/util/TimeTool.js](src/spa/util/TimeTool.js) | [보기](JAVA-COMMENTS.md#file-14) |
| [cityfind/CityFinder.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/CityFinder.java) | [cityfind/CityFinder.js](src/cityfind/CityFinder.js) | [보기](JAVA-COMMENTS.md#file-15) |
| [cityfind/gasfind/GasDecisionProcess.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/GasDecisionProcess.java) | [cityfind/gasfind/GasDecisionProcess.js](src/cityfind/gasfind/GasDecisionProcess.js) | [보기](JAVA-COMMENTS.md#file-16) |
| [cityfind/gasfind/GasElement.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/GasElement.java) | [cityfind/gasfind/GasElement.js](src/cityfind/gasfind/GasElement.js) | [보기](JAVA-COMMENTS.md#file-17) |
| [cityfind/gasfind/que/Q1_GasType.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/que/Q1_GasType.java) | [cityfind/gasfind/que/Q1_GasType.js](src/cityfind/gasfind/que/Q1_GasType.js) | [보기](JAVA-COMMENTS.md#file-18) |
| [cityfind/gasfind/que/Q2_AskBrand.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/que/Q2_AskBrand.java) | [cityfind/gasfind/que/Q2_AskBrand.js](src/cityfind/gasfind/que/Q2_AskBrand.js) | [보기](JAVA-COMMENTS.md#file-19) |
| [cityfind/gasfind/que/Q3_ChooseBrands.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/que/Q3_ChooseBrands.java) | [cityfind/gasfind/que/Q3_ChooseBrands.js](src/cityfind/gasfind/que/Q3_ChooseBrands.js) | [보기](JAVA-COMMENTS.md#file-20) |
| [cityfind/gasfind/que/Q4_PriceDistance.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/que/Q4_PriceDistance.java) | [cityfind/gasfind/que/Q4_PriceDistance.js](src/cityfind/gasfind/que/Q4_PriceDistance.js) | [보기](JAVA-COMMENTS.md#file-21) |
| [cityfind/gasfind/sax/GasSAXManager.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/sax/GasSAXManager.java) | [cityfind/gasfind/sax/GasSAXManager.js](src/cityfind/gasfind/sax/GasSAXManager.js) | [보기](JAVA-COMMENTS.md#file-22) |
| [cityfind/gasfind/sax/GasSAXParser.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/sax/GasSAXParser.java) | [cityfind/gasfind/sax/GasSAXParser.js](src/cityfind/gasfind/sax/GasSAXParser.js) | [보기](JAVA-COMMENTS.md#file-23) |
| [cityfind/gasfind/sax/GasSAX_Command.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/sax/GasSAX_Command.java) | [cityfind/gasfind/sax/GasSAX_Command.js](src/cityfind/gasfind/sax/GasSAX_Command.js) | [보기](JAVA-COMMENTS.md#file-24) |
| [cityfind/gasfind/sax/GasTask.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/sax/GasTask.java) | [cityfind/gasfind/sax/GasTask.js](src/cityfind/gasfind/sax/GasTask.js) | [보기](JAVA-COMMENTS.md#file-25) |
| [cityfind/gasfind/sax/GasXMLTag.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/sax/GasXMLTag.java) | [cityfind/gasfind/sax/GasXMLTag.js](src/cityfind/gasfind/sax/GasXMLTag.js) | [보기](JAVA-COMMENTS.md#file-26) |
| [cityfind/gui/I_MsgDisplay.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/I_MsgDisplay.java) | [cityfind/gui/I_MsgDisplay.js](src/cityfind/gui/I_MsgDisplay.js) | [보기](JAVA-COMMENTS.md#file-27) |
| [cityfind/gui/MapCanvas.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/MapCanvas.java) | [cityfind/gui/MapCanvas.js](src/cityfind/gui/MapCanvas.js) | [보기](JAVA-COMMENTS.md#file-28) |
| [cityfind/gui/OneClickStatusPanel.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/OneClickStatusPanel.java) | [cityfind/gui/OneClickStatusPanel.js](src/cityfind/gui/OneClickStatusPanel.js) | [보기](JAVA-COMMENTS.md#file-29) |
| [cityfind/gui/QuestionPanel.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/QuestionPanel.java) | [cityfind/gui/QuestionPanel.js](src/cityfind/gui/QuestionPanel.js) | [보기](JAVA-COMMENTS.md#file-30) |
| [cityfind/gui/StartPanel.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/StartPanel.java) | [cityfind/gui/StartPanel.js](src/cityfind/gui/StartPanel.js) | [보기](JAVA-COMMENTS.md#file-31) |
| [cityfind/gui/ToNextCityPanel.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/ToNextCityPanel.java) | [cityfind/gui/ToNextCityPanel.js](src/cityfind/gui/ToNextCityPanel.js) | [보기](JAVA-COMMENTS.md#file-32) |
| [cityfind/gui/gasfind/que/panel/QP1_GasType.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/gasfind/que/panel/QP1_GasType.java) | [cityfind/gui/gasfind/que/panel/QP1_GasType.js](src/cityfind/gui/gasfind/que/panel/QP1_GasType.js) | [보기](JAVA-COMMENTS.md#file-33) |
| [cityfind/gui/gasfind/que/panel/QP2_AskBrand.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/gasfind/que/panel/QP2_AskBrand.java) | [cityfind/gui/gasfind/que/panel/QP2_AskBrand.js](src/cityfind/gui/gasfind/que/panel/QP2_AskBrand.js) | [보기](JAVA-COMMENTS.md#file-34) |
| [cityfind/gui/gasfind/que/panel/QP3_ChooseBrands.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/gasfind/que/panel/QP3_ChooseBrands.java) | [cityfind/gui/gasfind/que/panel/QP3_ChooseBrands.js](src/cityfind/gui/gasfind/que/panel/QP3_ChooseBrands.js) | [보기](JAVA-COMMENTS.md#file-35) |
| [cityfind/gui/gasfind/que/panel/QP4_PriceDistance.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/gasfind/que/panel/QP4_PriceDistance.java) | [cityfind/gui/gasfind/que/panel/QP4_PriceDistance.js](src/cityfind/gui/gasfind/que/panel/QP4_PriceDistance.js) | [보기](JAVA-COMMENTS.md#file-36) |
