# Kapehorn Tower Live

케이프혼 타워 ALT2의 주차 운영을 시뮬레이션하는 웹 뷰어입니다. 이 저장소는 정적 배포 파일만 담습니다.

- [기본 뷰어](https://bluemetalkevin.github.io/ktower-live/)에서 LIVE를 켜면 하루 운영으로 시작합니다.
- [하루 운영 바로가기](https://bluemetalkevin.github.io/ktower-live/?live=day&r1in=2.5&r1out=4&r2in=2.5&r2out=4)에서 평일 또는 휴일과 방문 수요를 선택합니다. 08시부터 22시까지 입출차를 접수합니다.
- [이전 버전 v0.3.16](https://bluemetalkevin.github.io/ktower-live/versions/v0.3.16/)은 별도로 보관합니다.

## v0.3.52

하루를 새로 시작할 때마다 시드가 바뀝니다. 상세 통계에서 시드를 확인할 수 있습니다. 같은 일정을 다시 보려면 같은 운영 조건과 버전에서 주소에 `&seed=45`처럼 시드를 지정합니다. 관제 및 혼잡도 테스트도 LIVE 패널의 탭에서 선택할 수 있습니다.

수요와 체류 시간, 차량 제원 및 설비 동작에는 가정값이 포함됩니다. 결과는 설계 검토용입니다.

## 자료와 라이선스

Sketchfab 차량 모델은 경량화하고 치수와 방향을 조정했습니다. 차량별 출처는 LIVE 설비 정보의 차량 모델 출처와 각 모델에 포함되어 있습니다. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)을 따릅니다.

- 2022 Ferrari 296 GTB by matlop00739
- 2021 Lamborghini Huracán STO by DisneyCars
- 2017 McLaren 720S by Ddiaz Design
- [2023 Land Rover Range Rover Evoque](https://sketchfab.com/3d-models/2023-land-rover-range-rover-evoque-f9997207d55d4f5eb9d02240986bd07f) by twr422
- [Chevrolet Damas](https://sketchfab.com/3d-models/chevrolet-damas-70f8556e4b3840e7b975f0e000b54757) by own.guest

기존 버전의 Poly Haven 질감은 CC0입니다. 건물과 차량, 지도, 글꼴, 질감 등 개별 자료에는 해당 출처의 이용 조건이 적용됩니다. 코드의 [라이선스](LICENSE)와 [외부 라이브러리 및 글꼴 안내](licenses/)를 참고하세요.
