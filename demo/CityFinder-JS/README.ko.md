# CityFinder · JavaScript

Chon Chung의 [SPA 원본](https://github.com/ChonC/SPA)을 브라우저에서 실행할 수 있게 옮긴 버전입니다. 휴스턴에서 어떤 주유소를 고를지 한번 답해 보세요. SPA가 그 답변을 XML로 기록해 두었다가 오스틴에서 새 주유소를 찾습니다.

## 바로 실행하기

압축을 풀고 **CityFinder.html**을 더블클릭하세요. 지도와 주유소 정보가 들어 있어 로컬 서버나 Java 설치 없이 사용할 수 있습니다. 원본의 예제 데이터이므로 현재 가격이나 위치를 알아보는 용도로 쓰지 마세요.

1. 휴스턴에서 **일반 휘발유**를 고릅니다.
2. **네, 직접 고르겠습니다**를 누른 후 Chevron과 Shell을 선택합니다.
3. **가까운 거리**를 선택하고 **휴스턴 결과 보기**를 누릅니다.
4. **기록 보기**를 열면 1번 질문의 연료와 3번 질문의 복수 답변 등을 볼 수 있습니다. **XML 저장**으로 파일을 내려받을 수 있습니다.
5. 창을 닫고 **오스틴에서 재생**을 누르세요. 같은 기준으로 38곳 중 16곳을 찾습니다. 가장 가까운 곳은 2819 Guadalupe St의 Chevron으로, 예제상 거리는 0.5마일입니다.

결과에서 지도 번호를 누르면 해당 순위의 주소와 전화번호가 표시됩니다. **조건 수정**으로 답변을 바꿔 보세요. 두 번째 질문에서 모든 브랜드를 비교하면 3번 질문을 건너뜁니다.

현재 답변은 탭의 메모리에만 보관합니다. 처음부터 다시 시작하거나 새로 고침하면 사라집니다. XML 다운로드는 백업·분석용이며 외부 파일을 다시 불러오는 화면은 없습니다.

## 코드 읽기

가장 먼저 [DecisionProcess.js](src/spa/DecisionProcess.js)와 이를 상속한 [GasDecisionProcess.js](src/cityfind/gasfind/GasDecisionProcess.js)를 나란히 열어 보세요.

| 경로 | 역할 |
| --- | --- |
| `src/spa/` | 공통 부모 클래스 DecisionProcess와 ShopElement |
| `src/spa/question/` | 질문의 공통 동작 |
| `src/spa/dph/` | Decision Process History 기록과 읽기 |
| `src/spa/sax/` | 매장 XML을 순서대로 읽고 조건에 맞는 ID 수집 |
| `src/spa/util/` | 정렬, 값 객체와 시간 측정 |
| `src/cityfind/gasfind/` | 주유소 검색에 맞게 확장한 처리 과정, 질문, XML 검색 |
| `src/cityfind/gui/` | 질문 패널, 지도와 결과 목록 |
| `src/cityfind/CityFinder.js` | 실행 진입점과 화면 전환 |

**Record** 단계에서는 각 질문의 `doAction()`이 답변을 적용하고 DPH에 추가합니다. **Play** 단계에서는 `reset()`으로 데이터만 오스틴으로 바꾸고 각 질문의 `doAutoAction()`이 DPH를 읽어 검색합니다. 예를 들어 3번 질문의 1과 3은 Chevron과 Shell을 뜻합니다. XML에 휴스턴의 검색 결과나 프로그램 코드 자체를 저장하지 않습니다.

## 수정 및 검증

Node.js 20 이상에서 이 폴더를 열고 아래 명령을 실행하세요. 외부 npm 패키지는 사용하지 않습니다.

```sh
node tests/parity.js
node build.js
```

첫 명령은 Java에서 얻은 기준 데이터와 비교합니다. 두 번째 명령은 소스 파일, 지도와 XML을 묶어 CityFinder.html을 다시 만듭니다. 수정은 생성 파일 대신 src 폴더와 page.html, style.css에서 하세요. 새 모듈을 추가할 때는 order.json에도 경로를 넣어야 합니다.

[원본 파일 대조표와 변경 사항](PORTING.md) · [원본 Java 주석 모음](JAVA-COMMENTS.md) · [라이선스](LICENSE.md)
