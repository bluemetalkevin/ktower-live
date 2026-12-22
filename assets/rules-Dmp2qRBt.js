var e=`# 인테리어 배치 규칙과 빌드의 숫자 한 곳(계획 3.5절). 검사 코드는 숫자를 박지 않고 이 파일에서 읽는다.
# 기준표(docs/criteria.md, tools/qa/criteria.json)에 인테리어 줄이 들어오면 그 줄을 먼저 읽고 이 파일은 비어 있는 값만 채운다
# (총괄에게 제안한 줄은 reports/kt-interior-build.md 7절). 값마다 status: design(이쪽이 정한 설계 값), provisional(출처 확인 필요).
contract: { name: ktower/interior-rules, version: 0 }

placement:
  # 실 안: 가구 발자국이 자기 실의 빈 바닥(실 다각형에서 건물 부품을 뺀 곳) 안. 넘쳐도 되는 넓이(계산 오차)
  roomSpillMm2: { value: 1, status: design }
  # 기둥, 벽, 유리 외벽, 문틀과 부피 겹침 0, 맞닿음만 허용. 겹침으로 보는 넓이의 아래 한도(계산 오차)
  solidOverlapMm2: { value: 1, status: design }
  # 가구끼리 부피 겹침(시안 배치표는 멈춤, 사용자 배치는 붉게 경고)
  itemOverlapMm2: { value: 1, status: design }
  # 문 앞 비우기: 문 양쪽에 문폭 x 이 깊이의 띠. 문짝이 도는 범위는 도면 문 블록의 범위(extract의 block_extent)
  # 몸 윤곽: 기둥과 벽, 칸막이, 문짝 여닫이 자리를 바닥 윤곽(바닥 위 100mm 아래의 껍질)과 함께 가구 GLB 전체 꼭짓점의 평면 볼록 껍질로도 봄.
  # 의자 등받이, 책상 상판, 화분 잎이 기둥과 유리 외벽, 구획 벽에 들어가던 것을 잡음(검수 visual-gate2-v1 J4, J7). false로 두면 바닥 윤곽만(이전 동작)
  bodyOutline: { value: true, status: design }
  # 문짝 여닫이 자리: 층 조각 부품 표의 door 칸(경첩, 닫힌 쪽, 여는 쪽)으로 그린 부채꼴을 이 각도 간격의 바깥 접선 꺾은선으로 덮음(호보다 작게 잡히지 않음)
  leafSwingArcStepDeg: { value: 5, status: design }
  doorClearDepthMm: { value: 1200, status: provisional, openIssueNo: null, note: "출처 확인 필요(장애인 편의시설 기준의 출입문 앞 활동 공간 1.2m 안팎으로 보이나 원문 미확인)" }
  # 통로: 실의 문 사이(문이 하나면 문에서 실 안 가장 넓은 빈 곳까지)를 잇는 이 폭의 길 하나 이상
  passageWidthMm: { value: 900, status: provisional, openIssueNo: null, note: "명세 제안값(명세 4.8, 10절 검사 1). 출처 확인 필요" }
  # 의원의 주 통로는 이 폭을 알림으로만(멈추지 않음)
  clinicMainPassageWidthMm: { value: 1200, status: provisional, openIssueNo: null, note: "출처 확인 필요(의료기관 시설 기준 원문 미확인), 알림만" }
  # 통로 검사의 격자 칸과, 문턱 둘레의 칸 안에서 정확한 거리를 재는 점 간격(판정 오차는 이 간격의 반 안)
  passageCellMm: { value: 50, status: design }
  passageSubSampleMm: { value: 10, status: design }
  # 통로를 막는 것으로 보는 높이: 밑면이 이보다 낮은 건물 부품과 가구(몸 높이 띠)
  passageBodyHeightMm: { value: 1800, status: design }
  # 문 앞 비울 곳에 걸리는 가구: 밑면이 문 높이(이 값)보다 낮은 것. 문 높이는 도면에 없음(미확정 26번), 임시
  doorZoneHeightMm: { value: 2100, status: provisional, openIssueNo: null, note: "문 높이가 도면에 없어(26번) 2,100으로 둠" }
  # 앞 비울 곳에 걸리는 가구: 밑면이 이보다 낮은 것(벽걸이 장처럼 높이 뜬 것은 앞을 막지 않음)
  frontClearIgnoreAboveMm: { value: 700, status: design }
  # 높이: 가구 높이가 반자 높이에서 이 값을 뺀 것 아래
  ceilingMarginMm: { value: 100, status: design }
  # 지지직 미리 보기: 같은 방향으로 이 거리 안에 평행하게 겹치는 면 짝 0(결정 23절의 20mm)
  flickerParallelMm: { value: 20, status: design }
  # 평행 면으로 보는 각도 한도(도)와 겹친 길이 아래 한도(mm). 이보다 짧게 겹치는 것은 모서리 닿음으로 봄
  flickerAngleDeg: { value: 1, status: design }
  flickerMinOverlapMm: { value: 10, status: design }
  # 바닥에 놓는 가구의 밑면 높이 허용(이 값보다 뜨면 떠 있음, 검사 2)
  floatToleranceMm: { value: 0.5, status: design }
  # 바닥 장식(가구 목록 floorDecor: 깔개처럼 높이 20mm 이하의 decor, 약속 (다) 4절)을 바닥 윗면에서 띄우는 높이(mm). 빌드의 자리 풀기와
  # 화면의 가구 편집기가 같은 값으로 밑면을 이만큼 올림(바닥 윗면과 깔개 밑면이 한 평면에 겹쳐 지지직거리지 않게). 도면과 기준표에 없는
  # 우리 쪽 정한 값이라 임시. 벽 띄움 wallGapMm 2와 같은 크기로 둠(11-30 총괄 결정, 작업 kt-floor-decor)
  floorDecorLiftMm: { value: 2, status: provisional, note: "우리 쪽 제안값(벽 띄움 wallGapMm와 같은 2mm). 출처 없음" }
  # 벽에 붙일 때 벽과 띄우는 틈(사용자 배치의 붙이기, 지지직 대비)
  wallGapMm: { value: 2, status: provisional, note: "제안값" }
  # 벽 붙기 거리(사용자 배치, 명세 4.8)
  wallSnapMm: { value: 300, status: provisional, note: "제안값" }
  # 사용자 배치의 회전 걸음(R키, 두 손가락 비틀기, 끌기 끝의 붙임. Alt를 누르면 붙이지 않음). 명세 4.8의 15도
  rotateStepDeg: { value: 15, status: design, note: "명세 4.8" }
  # 사용자 배치를 주소의 # 뒤에 넣는 글자 수 한도(넘으면 기기 안 저장과 파일만, 명세 4.6의 2 "짧으면")
  # 가구 편집기(차례 7)의 격자 붙기 간격 고르기(mm, 0은 끔). 판의 "격자" 단추가 이 차례로 돈다(접수 231의 새-231-가구-5)
  editorGridChoicesMm: { value: [0, 100, 250, 500], status: design, note: "가구 편집기 격자 고르기" }
  # 가구 편집기의 복제가 원래 가구 옆에 띄우는 틈(mm). 발자국 반지름에 더해 겹치지 않는 자리를 찾음
  # 가구 편집기의 Scale Tool(새-231-가구-4): 가구 목록(서고)에 scaleRange가 없는 가구의 배율 범위. 임시 값(미확정 330번, 총괄 11-30).
  # 처음은 늘 1배(실물 크기), 바꾼 가구는 판에 배율이 보이고 이 범위를 쓰면 "임시 값"이 붙음. 서고에 scaleRange가 있으면 그것을 따름
  editorScaleRange: { value: { min: 0.5, max: 2 }, status: provisional, note: "미확정 330번(총괄 11-30 임시 값)" }
  editorCopyGapMm: { value: 200, status: design, note: "가구 편집기 복제 자리" }
  # 가구 편집기 Transform Gizmo의 반지름(가운데에서 Move Tool axis 화살 밑동, Rotate ring까지) 화면 화소. Unity Scene 보기처럼 카메라 거리,
  # 확대, 창 크기와 상관없이 늘 같은 화소로 그림(3-76, Jack 12-08 "유니티처럼"). Unity 기본 Move Tool axis 길이(약 80px)에 맞춘 우리 쪽 값
  editorGizmoPx: { value: 80, status: design, note: "Unity 기본 Gizmo 크기에 맞춘 값(3-76)" }
  # 가구 편집기에서 받침(윗면이 있는 가구, topHeightMm) 위로 올려놓을 수 있는 바닥 가구의 분류(12-01 Jack "테이블 위에 있는 화분 ... 그 후로 위로 옮길 수 가 없음").
  # 서고의 placement on-top 가구는 늘 받침 위로만. 이 분류의 바닥 가구는 끌거나 Move Tool로 옮길 때 받침 윗면 위에 오면 그 위에 놓이고 벗어나면 바닥으로.
  # 근거: 11-26 판 Jinny 시안에서 받침 위에 놓인 floor 가구의 분류가 plant 136, decor 2(의자, 탁자, 수납은 0)
  editorOnTopCategories: { value: [plant, decor], status: design, note: "받침 위로 올릴 수 있는 바닥 가구 분류(Jinny 시안의 받침 위 가구에서)" }
  # 가구 편집기 목록에서 벽걸이 가구(placement wall)를 처음 걸 때의 가운데 높이(mm, 층 바닥에서). 가구 종류(category)별, 없는 종류는 default.
  # 밑면 높이(onWall.zMm) = 가운데 - 가구 높이(sizeMm.h)의 반(0 아래로 가지 않음). 가구 목록 줄에 wallCenterMm이 있으면 그것이 먼저(임시 값 아님).
  # 근거: 액자를 거는 흔한 높이는 그림 가운데를 바닥에서 57에서 60인치(1,448에서 1,524mm)에 두는 것(미술관 관례, 평균 눈높이).
  # https://www.apartmenttherapy.com/how-to-hang-artwork-properly-57-inches-above-the-floor-6174 , https://www.bobvila.com/articles/how-high-to-hang-pictures/
  # 그 범위의 가운데 1,500을 둠(이 사이트 축척의 눈높이 1.63m보다 낮음). 액자가 아닌 벽걸이(장, 선반, 거울)의 높이는 근거가 없어 같은 값을 임시로(미확정 331번)
  editorWallStartCenterMm: { value: { decor: 1500, default: 1500 }, status: provisional, note: "미확정 331번(총괄 11-30, 액자는 흔한 거는 높이)" }
  editHashMaxChars: { value: 1800, status: provisional, note: "제안값(주소를 메신저로 보낼 때 잘리지 않을 길이로 어림)" }

partitions:
  # 인테리어 칸막이(도면 근거 없이 놓는 것): 끝과 건물 부품 사이에 남는 틈이 이보다 짧으면 실패(사람이 지나지 못하고 끊어져 보임, 원칙 5)
  minGapMm: { value: 600, status: design }
  # 잘라 내고 남은 조각의 폭과 길이 아래 한도(가는 조각 금지)
  minPieceWidthMm: { value: 50, status: design }
  minPieceLengthMm: { value: 150, status: design }
  # 1A 부품과 부피 겹침으로 보는 아래 한도(계산 오차)
  overlapVolumeMm3: { value: 1000, status: design }
  # 유리 칸막이 밑면을 바닥판 윗면에서 띄우는 값. 0이면 밑면(아래를 봄)과 바닥판 윗면(위를 봄)이 같은 높이로 맞닿아 깊이를 다툼
  # (Jack 12-01 "3,5층 유리 지지직, 유리와 바닥이 만나는 쪽"). 20은 층 보기 먼 거리(약 70m)의 깊이 해상도 3 x z²/(near 0.05 x 2^24)보다 큰 해석 값.
  # 실제 유리 칸막이의 바닥 레일 높이 안이라 걷기 눈높이에서 띄움이 거의 보이지 않음(확인 필요)
  glassFloorGapMm: { value: 20, status: design }
  # 칸막이 끝이 실 경계선을 넘어 외창 안쪽 면까지 닿을 때 받아 주는 실 밖 깊이의 위 한도(mm, tools/interior/lib/partition-joins.mjs).
  # 도면 실 경계선이 외창 안쪽 면보다 안쪽에 그려진 자리(2-5F 의원 북쪽: 경계 y 21600, 유리 21700)에서 외창에 붙인 칸막이가 실 밖으로 잡히던 것(3-30).
  # 끝 토막이 축에 나란하고, 실 밖 부분이 끝에서 시작하는 직사각형이며, 끝이 바닥에서 칸막이 높이까지 닿는 유리나 멀리언에 붙고, 같은 깊이의 실 안 뿌리가
  # 걷는 바닥판 위일 때만 받음(이 건물 바닥판은 경계선에서 끝나 띠 아래는 비어 있음). 그 띠는 실 다각형, 바닥 넓이, 가구 자리로 바꾸지 않음.
  # 200은 이 건물에서 잰 띠 100(경계선에서 유리 안쪽 면까지)의 두 배이고 벽 하나 두께(약 200) 안이라 다른 방으로 뚫고 나가지 못함(제안 값)
  facadeClosureMaxMm: { value: 200, status: design, note: "이 건물 외창 띠 100의 두 배, 벽 하나 두께 안(3-30 제안 값)" }
  # 알려진 칸막이 걸림: 키는 "<시안>/<층> <검사> <칸막이 id> <방 열쇠>". 걷을 때까지 실패 대신 미확정 알림(warn)으로 내고 빌드 보고 unconfirmed와
  # 목록 파일 unconfirmed에 남기며 칸막이는 그대로 실음(tools/interior/build.mjs). 목록에 없는 새 걸림은 그대로 실패.
  # 12-07 clinic-small 여덟 줄은 3-30에서 facadeClosureMaxMm 규칙으로 풀어 걷음
  known: []

walls:
  # 벽 구간의 면 자리: 실 경계선에서 안쪽으로 건물 부품(기둥 제외)이 들어온 깊이를 이 범위 안에서 찾는다
  faceSearchMm: { value: 600, status: design }
  # 벽 구간을 덮는 부품을 찾는 띠의 반폭(경계선 양쪽)
  coverBandMm: { value: 20, status: design }
  # 가구를 붙일 수 있는 벽 구간: 문과 열린 곳을 뺀 덮인 길이가 이 비율 이상
  attachableCoverRatio: { value: 0.5, status: design }
  # 벽 구간의 문 자리: 문 발자국이 경계선에서 이 거리 안이면 그 구간의 문으로 셈
  doorNearMm: { value: 300, status: design }

joinRooms:
  # 시안의 방 합치기(theme.yaml joinRooms, 약속 (다) 7절). 두 방 사이에 도면이 세우는 벽이 없을 때만 한 방처럼 봄(tools/interior/rules/join.mjs).
  # 두 실 다각형의 마주 보는 변을 찾는 거리(벽 하나의 두께 안팎). 이 안에서 마주 보면 그 사이의 벽 부품을 찾음
  searchGapMm: { value: 600, status: design }
  # 맞닿은 것으로 보는 두 다각형 사이 틈(계산 오차). 벽이 없어도 이보다 벌어지면 그 틈이 어느 방에도 들지 않아 합치지 않음
  touchToleranceMm: { value: 10, status: design }
  # 마주 보는 경계가 이보다 짧으면 맞닿지 않은 것(통로 폭 900과 같게)
  minSharedMm: { value: 900, status: design }
  # 경계선 양쪽으로 벽 부품을 찾는 띠의 반폭
  bandMm: { value: 150, status: design }
  # 경계를 따라 이 길이 이상 덮는 부품이 두 방을 가르는 벽. 모서리에서 직각으로 만나는 벽은 그 두께(이 값보다 짧음)만 덮어 세지 않음
  wallMinAlongMm: { value: 400, status: design }
  # 두 방을 가르지 않는 막는 부품의 갈래(기둥은 방 안이나 경계에 서도 두 방을 나누지 않음)
  ignoreCls: { value: [column], status: design }
  # 경계를 따라 짚는 점 간격
  sampleMm: { value: 50, status: design }

roomMap:
  # 방 번호 그림의 칸 하나(조정 D1, 명세 R4 대안)
  cellMm: { value: 50, status: design }
  # 화면 셰이더가 면에서 안쪽으로 짚는 거리(계획 3.5)
  probeMm: { value: 25, status: design }

rooms:
  # 방 넓이를 건물 자료 areaM2와 견주는 허용(㎡)
  areaToleranceM2: { value: 0.01, status: design }
  # 실 이름에서 용도 약칭(방 열쇠 이름의 앞부분). 표에 없는 이름의 실은 인테리어 대상 밖
  uses:
    "제1종근린생활시설 (휴게음식점)": cafe
    "제1종근린생활시설 (의원)": clinic
    "제1종근린생활시설 (의원_라운지)": lounge
    "제1종근린생활시설 (일반음식점)": restaurant
    # 11-25 둘째 묶음: 공용 홀, 화장실, 지하 소매점도 방 자료(벽 덮개 구간)를 내어 벽 마감이 문과 창을 피해 서게 함.
    # 화장실의 위생기구와 칸막이는 건물 자료(도면 블록, 1A-15)가 세우므로 가구 배치는 하지 않음(basic-layout-rules.yaml uses에 없음)
    "HALL": hall
    "화장실": toilet
    "제1종근린생활시설 (소매점)": retail
  # 인테리어 대상 조각. 지하는 건물 시안(ALT1, ALT2)마다 조각이 달라 두 벌 다 둠(방 자료와 벽 마감은 조각마다 섬).
  # 지하 홀(HALL)은 건물 자료의 넓이 글(label.areaM2)과 실 다각형 넓이가 0.18에서 0.28㎡ 달라 방 검사가 막으므로 넣지 않음
  # (rooms/<판>.yaml에서 지하 홀 줄을 뺌. 건물 자료 쪽 일이라 보고서 kt-art-interior-rooms-filled-and-parking-floors 남은 것에 적음)
  # 2-5F_A는 2층에서 5층 평면 대안 006A(한 실). 건물 시안의 층 조각이 아니라 층 구성(목록 파일 storeys[].layouts)의 대안 평면이라
  # 시안 배치표는 <층>@2-5F_A.yaml로 둠(3-73). 12-07부터 있는 장이라 그 앞 판에서는 piecesInBuilding이 미확정으로 알리고 건너뜀
  pieces: ["1F", "2-5F", "2-5F_A", "6F", "PH1", "PH2", "B1_ALT1", "B1_ALT2"]
  # 대상에서 빼는 실(실 부품 id). 까닭을 적음
  excludeSpaces:
    - { space: "B1_ALT1:space:HALL:AE049", why: "건물 자료 넓이 글 29.1482㎡와 실 다각형 넓이 28.8725㎡가 달라 방 검사가 막음(건물 자료 쪽 일)" }
    - { space: "B1_ALT2:space:HALL:B09DF", why: "건물 자료 넓이 글 28.6416㎡와 실 다각형 넓이 28.3662㎡가 달라 방 검사가 막음(건물 자료 쪽 일)" }
  # 붙박이 바닥 마감(지니가 만든 층 바닥)이 방 넓이의 minShare 이상을 덮으면 그 방의 시안 바닥 칠을 뺌(건물 바닥 위에 마감 하나만, Wing 12-16).
  # maxHeightMm 이하로 얇고 걸음을 막지 않는 붙박이만 바닥 마감으로 봄. 일부만 덮인 홀은 남는 자리가 맨바닥이 되므로 칠을 둠
  floorCover:
    minShare: { value: 0.9, status: design }
    maxHeightMm: { value: 60, status: design }
  # 가구가 모델로 들어온 붙박이 가벽(지니 가벽)을 뚫고 반대쪽으로 나왔는지 재는 값(tools/interior/lib/wall-pierce.mjs, Wing 12-16).
  # 벽은 두 면 사이가 minWallMm에서 maxWallMm인 것, 반대쪽 면에 reachMm 안으로 닿으면 겉에 비치므로 뚫은 것으로 셈
  wallPierce:
    assetPattern: { value: "^hansil-shell-.*-partition-", status: design }
    heightStepMm: { value: 100, status: design }
    maxHeightMm: { value: 2400, status: design }
    minWallMm: { value: 40, status: design }
    maxWallMm: { value: 320, status: design }
    reachMm: { value: 3, status: design }
  # 막는 부품으로 읽는 건물 부품: 밑면이 이보다 낮은 것(층 바닥 기준, 위쪽에만 있는 부품은 가구를 막지 않음)
  solidMaxBottomMm: { value: 2400, status: design }
  # 문 앞뒤 실을 가릴 때 문 가운데에서 벽 법선 쪽으로 짚는 거리
  doorSideProbeMm: { value: 400, status: design }
  # 바깥 방(테라스, 옥상 정원, tools/interior/lib/outdoor.mjs). 도면의 테라스 바닥 무늬(추출 terrace의 part)와 그 조각의 바닥판(윗면 FL)이
  # 겹치는 곳에서 실내 실(건물 자료 실 부품 전부)과 cutKinds의 부품(벽, 난간, 파라펫, 코어 벽, 유리, 멀리언, 외장, 승강기, 계단)을 뺀 곳.
  # 좌표는 사람이 적지 않음(원칙 1, 10). 무늬가 없는 조각에는 바깥 방을 만들지 않음. 반자 없음, 바닥 마감 하나(floorMaterial)
  outdoor:
    hatchParts: ["테라스 바닥 무늬"]
    name: "테라스"
    use: terrace
    cutKinds: [wall, core-wall, glass, mullion, exterior-finish, elevator, stair]
    # 빼고 남은 덩어리 가운데 이보다 작은 것은 방으로 세지 않음(기둥 둘레 조각 등)
    minAreaM2: { value: 1, status: design }
    # 열쇠 이름(<조각>:room:<이름>)과 화면 이름. 표에 없는 조각은 terrace, "테라스". 이름만 정하고 좌표는 정하지 않음
    names:
      PH1: { key: terrace, label: "테라스" }
      PH2: { key: roof-garden, label: "옥상 정원(도면 글자 테라스)", why: "총괄 결정 11-30(PH2는 최상층 옥상의 바깥 자리). 도면 글자는 PH2 AA3A2 \\"테라스\\"" }
    # 바깥 방의 바닥 마감(시안 배치표에 이 방이 없으면 빌드가 이 마감으로 빈 방을 넣음). 벽과 천장 마감은 없음
    floorMaterial: mat-floor-outdoor-paver
    # 바깥 방이 실내 실이나 반자(ceiling 부품)와 겹쳐도 되는 넓이(㎡). 넘으면 방 검사 실패
    overlapToleranceM2: { value: 0.01, status: design }

# 천장 높이의 정본은 data/building-spec.json의 ceiling(12월 14일 도면부터). 여기 값은 건축 스펙이 없는 옛 도면만 쓴다. 새 도면의 높이를 여기에 적지 않는다.
# 옛 임시 값: 조사 에이전트가 단면 A-FINL-6 선에서 추정한 값(계획 1.1의 4번). 미확정
ceilingHeightsMm:
  status: provisional
  # 미확정 목록(data/values/open-issues.yaml)의 번호. 총괄이 줄을 넣으면 그 번호를 적음(그 전에는 null이고 목록 파일 openIssues에 싣지 않음)
  openIssueNo: null
  note: "계획 1.1의 4번, 단면 A-FINL-6 선 추정(조사 에이전트). 1A 천장 결과로 바꿈"
  storeys: { 1F: 4000, 2F: 2800, 3F: 2800, 4F: 2800, 5F: 2700, 6F: 3000 }

# 붙박이 GLB의 둘째 UV(TEXCOORD_1). 굽기 계획 갈래가 펴기 도구를 고르기 전까지의 임시 펴기(삼각형마다 격자 칸 하나, 겹침 없음, 결정적)
lightmapUv:
  method: triangle-grid
  status: provisional
  openIssueNo: null
  texelMm: { value: 50, status: provisional }

# 방 채움과 몰림(점검표 인테리어-28, 인테리어-14, tools/interior/rules/spread.mjs). 실 열쇠 하나를 한 방으로 세면 칸막이로 나눈 작은 방과
# 넓은 실의 가운데가 비어도 지나가므로, 실을 격자로 훑어 칸막이(문 자리도 막힌 것으로 봄)와 바닥에 닿는 건물 부품으로 나뉜 칸마다 센다
spread:
  # 이 쓰임의 실만 봄(화장실은 위생기구를 건물 자료가 세우므로 뺌). 홀은 지나는 곳이라 넓게 빈 바닥은 보지 않음(freeRadiusByUse)
  uses: [clinic, cafe, restaurant, lounge, retail, hall]
  # 시안 배치표는 fail이면 빌드가 멈춤(placement와 같음)
  severity: fail
  # 바닥을 훑는 격자 칸. 판정 오차는 칸의 반 안
  cellMm: { value: 200, status: design }
  # 밑면이 이 높이보다 낮은 건물 부품만 바닥을 나누는 것으로 봄(기둥과 벽. 보와 반자 위 설비는 뺌)
  solidBelowMm: { value: 100, status: design }
  # 이보다 좁은 칸(칸막이 끝과 벽 사이 틈, 기둥 옆 구석)은 가구 0이어도 셈하지 않음. 4층 수납 칸(6.2㎡에서 7.0㎡)보다 작게
  minRegionAreaM2: { value: 4, status: design }
  # 넓게 빈 바닥: 칸 경계(벽, 칸막이)와 가구 어느 쪽에도 닿지 않는 가장 큰 원의 반지름이 이보다 크면 "가운데가 빔".
  # 3,000이면 지름 6m 원. 옛 판 1층 카페(2,817)는 지나고, 벽에만 붙인 5층 의원(5,547)과 4층 의원 동쪽 바닥은 걸림(11-30 잰 값)
  maxFreeRadiusMm: { value: 3000, status: design }
  freeRadiusByUse: { hall: { value: 100000, status: design, note: "홀은 승강기 앞 지나는 곳이라 비어 있어야 함(보지 않음)" } }
  # 몰림: 서로 다른 묶음(같이 움직이는 묶음, 없으면 가구 하나)의 움직이는 가구 사이 틈이 이보다 좁은 짝이 하나라도 있으면 몰림.
  # 의자를 빼고 사람이 지나려면 이보다 넓어야 함. 벽 선반 줄(222)과 진료 의자 곁 기구 운반대(220)는 붙여 쓰는 짝이라 그보다 작게 둠.
  # 옛 판 6층 음식점은 짝 17, 가장 좁은 20mm(11-30 잰 값). tools/interior/retarget-old-layouts.mjs가 밀 때도 이 값을 지킴
  minGroupGapMm: { value: 200, status: design }
  # 치우침(인테리어-14, 11-30 KT 실내 묶음 A): 가구 발자국 넓이로 무게를 준 가운데가 칸 가운데에서 떨어진 거리를 칸 넓이의 제곱근으로 나눈 값.
  # 고르게 채우면 0에 가깝고, 정사각 칸의 가구 전부가 한쪽 절반에 있으면 0.25, 3분의 1 띠면 0.33, 한 귀퉁이 4분의 1이면 0.35.
  # 한도 0.33은 "가구 전부가 칸의 3분의 1 띠에 몰린 정도"를 잡는 제안 값(미확정). 11-30 잰 값: 20㎡ 넘는 칸 가운데 가장 큰 것이 basic-1 1층 카페 0.315,
  # old-version-1은 2층 의원 0.267, 6층 음식점은 0.16 아래. 작은 칸(가구 한둘)과 홀(지나는 곳이라 벽 쪽에 둠)은 보지 않음
  maxCentroidOffset: { value: 0.33, status: provisional }
  minItemsForOffset: { value: 3, status: design }
  minOffsetAreaM2: { value: 20, status: design }
  offsetSkipUses: [hall]
  # 밝혀 둔 남은 칸(11-30, reports/kt-interior-stage6.md "남은 것"). 빌드는 알림으로 내고 시험은 이 목록과 지금 걸림이 같은지 봄(고쳐지면 걷음).
  # 3층 두 칸은 옛 판 P2의 "unobserved-support"(kind unobserved, 옛 판에도 가구 0)이고, 옛 판 notes가 "서측 닫힌 지원실은 시안에서 내부가
  # 확인되지 않아 장비나 수술 기능을 추정하지 않는다"로 일부러 비워 둔 닫힌 지원실임. 실 자료(rooms/<판>.yaml)는 칸이 아니라 실 하나에 use clinic만
  # 두고 이 검사는 칸막이로 나뉜 칸마다 실의 use를 그대로 씀. 채울지는 Jack 확인 필요(12-01 reports/kt-interior-storey-rooms.md 결정 카드)
  # 2층 의원 큰 쪽의 넓게 빈 바닥(3,138mm)은 12-01 fill-from-base-theme가 빈 원 칸을 발자국 가운데로 보게 고쳐 바탕 대기 벤치 하나로 채움(2,926mm, 걷음)
  known:
    - { key: "jinny-selected-interiors-1/6F emptyRegion 6F:room:restaurant 칸 0", status: provisional, why: "Jinny 승인 2026-12-01: 상담실 앞 17.08㎡ 통로를 의도적으로 비움. 기존 배치와 통행 공간 보존. 해당 칸 emptyRegion만 경고로 기록하며 배치나 칸막이가 바뀌면 재검토" }
    - { key: "old-version-1/3F emptyRegion 2-5F:room:clinic-large 칸 4", status: provisional, why: "옛 판 P2 unobserved-support-3 자리(11.04㎡). 옛 판에도 가구 0" }
    - { key: "old-version-1/3F emptyRegion 2-5F:room:clinic-small 칸 0", status: provisional, why: "옛 판 P2 unobserved-support-1 자리(12.48㎡). 옛 판에도 가구 0" }

# 탁자에는 앉을 것이 따름(인테리어-14, 12-01 그림 판정 "6층 주방 조리대 뒤 의자 없는 둥근 식탁"). tools/interior/rules/seating.mjs, 빌드가 실마다 봄
seating:
  # 이 쓰임의 실만 봄(화장실 제외, spread.uses와 같음)
  uses: [clinic, cafe, restaurant, lounge, retail, hall]
  severity: fail
  tableCategories: [table]
  seatCategories: [seat]
  # 앉아 쓰지 않는 탁자 꼴은 가구 id 머리로 뺌. 콘솔(벽에 붙인 좁은 탁자), 진열대, 소파 앞 커피 탁자와 곁 탁자는 의자가 따르지 않음
  # (12-01 Jinny 선택 8개 층 PR 561을 들일 때 콘솔 넷과 커피 탁자 하나가 걸림. 옛 판 6층 식탁 같은 앉는 탁자만 이 검사의 뜻)
  # Jinny 한실 가구(design-) 가운데 앉아 쓰지 않는 시술대(skin-table), 진열대(display), 받침(source), 차 받침(tea)도 뺌
  # (Wing 12-19: 지니 가구 전체를 빼지 않고 이 꼴만 뺌. 한실 레이아웃 2, 3, 5, 6층에서 아홉 개가 걸렸음. Jinny께 분류 확인을 부탁할 것)
  notSeatTables: ["^console-", "^table-coffee-", "^table-side-", "^display-", "^design-\\\\d+f-(skin-table|display|source|tea)-"]
  # 탁자와 앉을 것의 몸 윤곽 사이 틈. 소파 앞 낮은 탁자는 400mm 남짓 띄움(12-01 잰 값: basic-1 6층 라운지 401mm)이라 그보다 크게
  # Wing 12-19에 500에서 600으로 넓힘: Jinny 한실 1층 카페의 소파 사이 낮은 탁자가 585mm(사람이 앉아 손이 닿는 거리)
  maxSeatGapMm: { value: 600, status: design }
  minSeats: { value: 1, status: design }
  # 까닭과 함께 밝혀 둔 탁자(열쇠 "<시안> <층> <실> <가구 id>")는 걷을 때까지 알림(warn). 지금 없음
  known:
    - { key: "jinny-selected-interiors-1/5F 2-5F:room:clinic-large i059", status: provisional, why: "Jinny 시안(PR 561)의 둥근 탁자. 가장 가까운 앉을 것 925mm. 진열인지 앉는 탁자인지 Jinny께 확인 필요(12-01), 걷을 때까지 알림" }
`;export{e as t};