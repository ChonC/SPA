# SPA 프로그래밍 안내

[영문 README의 Programming Instructions](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/README.md#programming-instructions)를 한국어로 옮겼습니다. 원문의 영화관 찾기는 설계 예시입니다. 1번 그림은 제안한 개념 모델이며, 2~6번은 [Java 소스](https://github.com/ChonC/SPA/tree/1c9449fa9683b2a5fe4ea29009831339913496d6/src)의 주유소 찾기 구현을 바탕으로 다시 그렸습니다. 각 그림 아래에는 코드 해설을 덧붙였습니다.

그림에서 남색은 SPA 공통 클래스와 인터페이스, 청록색은 CityFinder의 구현입니다. 기울임꼴 클래스명은 추상 클래스입니다. `+`는 public, `#`는 protected, `-`는 private이며 밑줄은 정적 멤버입니다. 일부 필드와 메서드, 매개변수는 생략했습니다.

## 1단계 · 결정 요인 파악하기

먼저 작업의 결과를 좌우하는 결정 요인(Decision Factor, DF)을 찾습니다. 예를 들어 영화관 찾기 모듈을 개발한다면 영화 제목, 상영 시간, 영화관까지의 거리, 관람료 등이 결정 요인이 될 수 있습니다.

![영화관 찾기의 결정 요인](../images/uml/ko/movie_df.svg)

### 영화관 찾기 설계 예시

“저녁 7시 이후에 이 영화를 볼 수 있는 가장 가까운 영화관은 어디인가요?” 이때 영화 제목과 상영 시간은 후보를 거르는 조건이고, 거리는 후보의 순서를 정하는 기준입니다.

그림의 세 클래스는 영화관 예시를 설명하기 위해 제안한 구조입니다. 저장소에 구현된 응용 사례는 주유소를 찾는 CityFinder입니다.

[README](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/README.md#programming-instructions) · [README.ko](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/README.ko.md)

## 2단계 · 결정 질문 만들기

각 결정 요인에 대해 사용자의 선호를 묻는 결정 질문(Decision Question, DQ)을 만듭니다. 사용자의 답변을 기록하고 XML 데이터를 검색해 조건에 맞는 영화관을 모두 찾습니다.

`spa.question` 패키지의 `Question` 인터페이스는 질문의 기본 구조를 제공합니다. 이 인터페이스를 구현해 각 결정 질문을 만듭니다.

![결정 질문의 공통 인터페이스](../images/uml/ko/question.svg)

### 한 질문에서 두 기준을 비교하는 방법

영화관을 고를 때 “가까운 곳과 관람료가 저렴한 곳 중 어느 쪽을 우선할까요?”라고 물을 수 있습니다. CityFinder의 `Q4_PriceDistance`도 가격과 거리를 한 질문에서 비교합니다.

`doAction()`은 사용자가 방금 고른 답을 적용합니다. `doAutoAction()`은 질문 ID로 기록된 답을 찾아 같은 작업을 수행합니다. 그림은 화면 패널을 제외한 네 질문 클래스를 보여 줍니다.

[Question](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/spa/question/Question.java) · [Q1_GasType](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/cityfind/gasfind/que/Q1_GasType.java) · [Q4_PriceDistance](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/cityfind/gasfind/que/Q4_PriceDistance.java)

## 3단계 · 질문의 순서와 분기 정하기

결정 질문을 만들었다면 `DecisionProcess` 클래스에 논리적인 순서로 배치합니다. 이 클래스는 사용자에게 차례로 질문을 제시하고 답변을 받아 의사결정 과정(Decision Process, DP)을 파악합니다.

공통 상위 클래스인 `DecisionProcess`를 상속해 작업에 맞는 의사결정 과정을 구현합니다.

![다음 질문을 정하는 구조](../images/uml/ko/DecisionProcess.svg)

### 브랜드를 지정하지 않으면 왜 3번을 건너뛸까요?

2번 질문에서 특정 브랜드를 원한다고 답하면 3번에서 브랜드를 고릅니다. 모든 브랜드를 허용하면 바로 4번에서 가격과 거리 중 무엇을 우선할지 묻습니다. 이 분기는 `Q2_AskBrand.setNextQuestion()`이 정합니다.

`GasDecisionProcess`는 현재 상태에 맞춰 사용자 입력용 화면은 `getNextPanelQuestion()`으로, 자동 재생용 질문은 `getNextQuestion()`으로 만듭니다.

[DecisionProcess](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/spa/DecisionProcess.java) · [GasDecisionProcess](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/cityfind/gasfind/GasDecisionProcess.java) · [Q2_AskBrand](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/cityfind/gasfind/que/Q2_AskBrand.java)

## 4단계 · XML 태그와 데이터 객체 정의하기

영화관용 SAX 파서가 XML을 읽을 수 있도록 태그를 정의하는 클래스와 영화관 정보를 담는 클래스를 만듭니다. 태그 클래스는 XML에서 어떤 태그를 읽을지 지정합니다.

`MovieTheaterElement`는 XML의 영화관 속성에 대응하는 필드를 갖춘 데이터 객체입니다. 읽어 온 영화관 정보를 메모리에 보관합니다. 태그 클래스는 `ShopXMLTag`를, 데이터 객체는 `ShopElement`를 상속해 구현합니다.

![XML 태그와 데이터 객체](../images/uml/ko/element.svg)

### XML 값이 객체의 필드에 들어가는 과정

예를 들어 `<brand>Chevron</brand>`를 읽을 때 `GasXMLTag.getTagId("brand")`는 태그 번호 10을 반환합니다. `GasSAXParser`가 이 번호와 값을 `GasElement.setElementValue()`에 넘기면 `brand` 필드에 Chevron이 저장됩니다.

영화관 모듈에서도 같은 방식으로 영화 제목, 상영 시간, 관람료를 나타내는 태그와 필드를 연결할 수 있습니다.

[ShopElement](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/spa/ShopElement.java) · [GasElement](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/cityfind/gasfind/GasElement.java) · [GasXMLTag](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/cityfind/gasfind/sax/GasXMLTag.java) · [GasSAXParser](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/cityfind/gasfind/sax/GasSAXParser.java)

## 5단계 · SAX로 XML 검색과 정렬 구현하기

의사결정 과정에서 필요한 검색을 수행할 수 있도록 SAX 기반의 XML 처리 패키지를 만듭니다. 이 패키지의 클래스에 XML 파일에서 사용자 조건에 맞는 영화관을 모두 찾는 검색 메서드를 구현합니다.

`spa.sax` 패키지의 공통 클래스를 상속해 영화관 검색용 SAX 패키지를 구성할 수 있습니다.

![SAX 검색과 정렬](../images/uml/ko/spa.sax.svg)

### 검색 조건과 결과를 공유하는 방법

`GasSAXManager`가 검색 조건을 설정하면 `GasSAXParser`가 XML을 읽습니다. 두 클래스는 같은 `GasTask` 객체를 통해 검색 조건과 결과를 공유합니다.

`findShopHasGas()`로 원하는 연료를 파는 곳을 찾고, 필요하면 `findBrandShops()`로 브랜드를 거릅니다. 마지막으로 `sortLowestGas()` 또는 `sortShortestDistance()`로 후보를 정렬합니다.

[ShopSAXManager](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/spa/sax/ShopSAXManager.java) · [GasSAXManager](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/cityfind/gasfind/sax/GasSAXManager.java) · [GasSAXParser](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/cityfind/gasfind/sax/GasSAXParser.java) · [GasTask](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/cityfind/gasfind/sax/GasTask.java)

## 6단계 · 의사결정 기록을 저장하고 재생하기

사용자가 내린 결정을 `spa.dph` 패키지의 `DPHwriter`로 기록해 저장합니다. 이렇게 만든 의사결정 기록(Decision Process History, DPH)을 `DPHreader`로 읽으면 같은 선택을 자동으로 적용할 수 있습니다.

![의사결정 기록의 작성과 재생](../images/uml/ko/dph.svg)

### 휴스턴에서 기록하고 오스틴에서 재생한 결과

Java 예제는 질문에 답할 때마다 질문 ID와 답을 `DecisionProcess.userDPH`에 XML 문자열로 보관합니다. 3번처럼 복수 선택이 가능한 질문은 각 답을 `<answer>`로 감쌉니다. 재생 시 `CityFinder.oneClickAutomation()`이 질문별로 `doAutoAction()`을 호출합니다.

일반 휘발유, Chevron, 가까운 거리 순으로 선택했을 때 휴스턴의 첫 결과는 5215 Richmond Ave였습니다. 같은 기록을 오스틴에 적용하자 2819 Guadalupe St가 첫 결과로 나왔습니다.

[DPHwriter](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/spa/dph/DPHwriter.java) · [DPHreader](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/spa/dph/DPHreader.java) · [Q3_ChooseBrands](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/cityfind/gasfind/que/Q3_ChooseBrands.java) · [CityFinder](https://github.com/ChonC/SPA/blob/1c9449fa9683b2a5fe4ea29009831339913496d6/src/cityfind/CityFinder.java)

### Java 예제에서 생성한 DPH

일반 무연 휘발유(1), 브랜드 지정(1), Chevron(1), 거리 우선(2)을 선택한 기록입니다. 브랜드를 지정하지 않으면 2번 답이 2가 되고 3번 항목은 생성되지 않습니다.

```xml
<dph id="GasDecisionProcess::demo-0.1::12-9-2001">
<question id="1">1</question>
<question id="2">1</question>
<question id="3">
	<answer>1</answer>
</question>
<question id="4">2</question>
</dph>
```

이 XML에는 질문 ID와 답변이 들어갑니다. 분기와 검색·정렬 로직은 Java 코드에 있습니다. 원본 Java 예제의 DPH는 메모리에 유지됩니다. 브라우저 데모의 XML 다운로드 기능과 구분해야 합니다.
