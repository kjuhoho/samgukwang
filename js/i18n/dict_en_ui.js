/* English — UI, combat and engine text (numbers appear as {n}) */
(function () {
  var I = SG.i18n, T = {
    /* title & HUD */
    '왕을 추첨하세요': 'Draw your king', '운명의 추첨': 'Draw Your Fate', '처음으로': 'Back to title', '병력·성 배치 표시 켜기/끄기': 'Toggle troop & fortress markers', '전체 보기': 'Show whole map',
    '고구려·백제·신라의 왕이 되어, 사료 속 분기점마다 결단하십시오.': 'Become a king of Goguryeo, Baekje or Silla and decide at every turning point in the records.',
    '당신의 선택이 역사를 바꿀 수 있습니다.': 'Your choices can change history.',
    '위의 왕 이름을 누르면 12명 중 원하는 왕으로 바로 시작할 수 있습니다. 추첨은 모든 왕이 한 번씩 나올 때까지 같은 왕이 다시 나오지 않습니다.': 'Click a king above to start as any of the 12 right away. The draw will not repeat a king until every king has come up once.',
    '클릭하면 이 왕으로 바로 시작': 'Click to start as this king', '시나리오 준비 중': 'Scenario in preparation',
    '처음 화면으로 돌아갈까요? 진행 상황은 사라집니다.': 'Return to the title screen? Your progress will be lost.',
    '💬 의견 보내기 · 버그 제보': '💬 Send feedback · Report a bug', '🗺 지도 보기': '🗺 View map', '📜 정무 열기': '📜 Open governance',
    '지형: Natural Earth · AWS Terrain Tiles(SRTM 등) · 해안선은 현대 기준': 'Terrain: Natural Earth · AWS Terrain Tiles (SRTM etc.) · Coastlines are modern',
    '병력': 'Troops', '군량': 'Provisions', '금': 'Gold', '민심': 'Public Favor', '사기': 'Morale', '천': 'k', '만': '×10k', '천석': 'k bushels', '군제 · 병력': 'Army · Troops', '약 {n}천': '~{n}k', '{n}천': '{n}k', '약 {n}만': '~{n}0k', '{n}만': '{n}0k', '{n}명 ▾': '{n} men ▾',
    '왕권': 'Royal Authority', '훈련': 'Training', '방비': 'Defense', '산업': 'Economy', '첩보': 'Intelligence', '수군력': 'Naval Power', '수군': 'Navy',
    /* turn screen */
    '한 해를 보낸다 ▶': 'End the Year ▶', '🤖 맡기기': '🤖 Auto-play', '⚖ 균형 있게': '⚖ Balanced', '🎲 무작위로': '🎲 Random', '사건이 생길 때까지 계속': 'Continue until an event occurs',
    '내정': 'Domestic', '군사': 'Military', '외교': 'Diplomacy', '특수': 'Special', '참모의 말': 'Advisor says', '최근 기록': 'Recent log', '시행 중인 법령': 'Laws in force', '계속': 'Continue', '취소': 'Cancel', '목록으로': 'Back to list',
    '— 행동력 부족': '— Not enough action points', '— 자원 부족': '— Not enough resources', '— 조건 미충족': '— Conditions not met', '— 재사용까지 {n}년': '— Available again in {n} yr', '비용 없음': 'No cost',
    '현재 관계 {n}': 'Current relation {n}', '(국력 {n} · 적의 {n})': '(Power {n} · Hostility {n})', '(국력 {n} · 개입 {n})': '(Power {n} · Involvement {n})',
    '{n}년': 'Year {n}', '{n}년 결산': 'Year {n} Summary', '— 수입 금 +{n} 군량 +{n}(군 유지비 포함).': '— Income: gold +{n} provisions +{n} (army upkeep included).',
    '📍 사건 위치 다시 보기': '📍 Show event location again', '실제 역사 메모': 'Historical Note', '출처': 'Source',
    '큰 급보는 없습니다. 법령을 정비하거나 군을 키우기 좋은 때입니다.': 'No major alarms. A good time to build up laws or the army.',
    '나라가 안정되어 있습니다. 힘을 키울 때입니다.': 'The realm is stable. Time to build strength.',
    '민심이 흉흉합니다. 대사면, 조세 감면, 진휼 중 하나는 필요합니다.': 'Public sentiment is uneasy. One of amnesty, tax relief or famine relief is needed.',
    '금고가 바닥입니다. 교역이나 호구 조사로 재정을 메워야 합니다.': 'The treasury is empty. Fill it through trade or a census.',
    '군의 훈련이 느슨해졌습니다. 해마다 훈련도가 조금씩 닳습니다.': 'Army training has slackened. Training erodes a little each year.',
    '귀족들이 왕권을 얕보는 기색입니다. 회유하든 눌러 두든 손을 쓰셔야 합니다.': 'The nobles seem to look down on royal authority. Either win them over or press them down.',
    '"하고 싶은 일을 문장으로 적으시면 소신이 해석해 시행하겠습니다."': '"Write what you wish to do in a sentence, and I shall interpret and carry it out."',
    '하고 싶은 일을 문장으로 (예: 신라를 공격한다 / 군사를 훈련시켜라 / 율령을 반포하라)': 'Write what you want to do (e.g. attack Silla / drill the army / promulgate the legal code)',
    '교지': 'Decree', '뜻밖의 일:': 'Unexpected:', '천하의 움직임': 'Movements of the Realm', '(실제 역사와 다를 수 있습니다)': '(May differ from actual history)',
    '역사가 달라졌습니다': 'History has changed', '내가 만든 역사': 'History I Made', '역사 일치도 {n}%': 'Historical match {n}%', '— 선택이 실제 역사와 얼마나 같았는지의 지표입니다.': '— An indicator of how closely your choices matched real history.', '다시 시작하기 (왕 추첨으로)': 'Start again (back to the king draw)',
    '재위의 끝으로': 'To the end of the reign', '재위의 끝': 'End of the Reign', '즉위 초 — {n}년': 'Early Reign — Year {n}', '말년의 조짐 — {n}년': 'Signs of the Late Reign — Year {n}',
    '▶ 이어하기': '▶ Continue', '💾 저장된 판을 이어서 합니다.': '💾 Resuming your saved game.',
    '재위 중 반포한 법령은 {n}건입니다.': 'Laws promulgated during the reign: {n}.',
    '군은 병력 {n}천, 훈련도 {n} 수준이었고, 재위 중 {n}번 출병해 {n}번 성을 얻었습니다.': 'The army stood at {n}k troops with training {n}; across the reign it marched {n} times and took fortresses {n} times.',
    '군은 병력 {n}천, 훈련도 {n} 수준이었고, 재위 중 {n}번 출병해 {n}번 성을 얻었습니다. (점령지 {n}곳)': 'The army stood at {n}k troops with training {n}; across the reign it marched {n} times and took fortresses {n} times. ({n} holdings)',
    /* relation / threat lines */
    '관계 우호': 'Relations friendly', '관계 무난': 'Relations neutral', '관계 험악': 'Relations hostile',
    '잠잠': 'quiet', '경계': 'wary', '위협': 'threatening', '관망': 'watching', '관심': 'interested', '개입 임박': 'intervention imminent',
    '점령지 {n}곳': 'Holdings: {n}', '(재정 {n})': '(Finance {n})', '(왕권 {n})': '(Royal authority {n})', '(민심 {n})': '(Public favor {n})', '(군의 훈련 {n})': '(Army training {n})',
    /* battle */
    '⚔ 교전 시작': '⚔ Begin Battle', '교전 시작': 'Begin Battle', '패주': 'Rout', '승부를 가른 요인': 'Decisive Factors', '결과 확인': 'See Result', '전운': 'Fortunes of War', '전력 비교': 'Strength Comparison', '병종 상성': 'Unit Matchups', '실전 경험': 'Battle Experience', '계절': 'Season', '· 계절': '· Season', '평지': 'Plains',
    '· 아군 훈련': '· Our training', '· 적 훈련': '· Enemy training', '· 적 훈련 ?': '· Enemy training ?', '(첩보가 낮아 부정확)': '(inaccurate due to low intelligence)',
    '※ 승산은 어림입니다. 실제 전투에는 날씨·우연 같은': '※ The odds are approximate. In real battle, factors like weather and chance',
    '이 끼어들어 유리해 보여도 질 수 있습니다.': 'intervene, so you can lose even when it looks favorable.',
    '① 작전을 고르고 ② 아래': '① Choose a tactic, ② then press',
    '을 누르세요. 지금 선택:': '. Current choice:',
    '균형 진형': 'Balanced Formation', '방어 진형': 'Defensive Formation', '돌격': 'Charge', '매복·기습': 'Ambush & Surprise', '궁병 소모전': 'Archery Attrition', '공성·포위': 'Siege & Encirclement', '화공': 'Fire Attack', '정면 충돌': 'frontal clash', '원거리 교전': 'ranged exchange',
    '무난. 약점도 강점도 없다.': 'Plain. No weakness, no strength.',
    '방패를 세워 버틴다. 돌격에 강하고 측면 우회·궁병 사격에 약하다.': 'Hold with shields. Strong against charges; weak against flanking and archery.',
    '기세로 밀어붙인다. 궁병 위주 적에 강하나 방어 진형에 막히면 무너진다.': 'Press with momentum. Strong against archer-heavy foes, but crumbles if stopped by a defensive formation.',
    '활·쇠뇌로 서서히 깎는다. 정지한 적에 강하고 돌격에 약하다. 궁·노병이 있어야 한다.': 'Whittle down with bows and crossbows. Strong against stationary foes, weak against charges. Needs archers/crossbowmen.',
    '첫 합에 큰 타격. 험지에서 더 강하고, 간파되면 소용없다.': 'A heavy blow in the first clash. Stronger on rough terrain; useless if seen through.',
    '공성기를 앞세워 성곽을 압박한다. 성이 아니면 효과가 없다.': 'Press the walls with siege engines. No effect unless it is a fortress.',
    '건조한 가을에 크게 통하고 비 오는 여름엔 꺼진다. 징집병 진영에 특히 강하다.': 'Works greatly in dry autumn, fizzles in rainy summer. Especially strong against conscript camps.',
    '{n}합 이후 기병이 옆구리를 친다. 방어 진형 적에 강하다. 기병이 있어야 한다.': 'After round {n}, cavalry strike the flank. Strong against defensive formations. Needs cavalry.',
    '({n}합에 투입)': '(joins in round {n})', '(승산 예측에는 반영되지 않는 변수)': '(a variable not reflected in the odds forecast)',
    '전투를 치른 군의 훈련도가 +{n} 올랐습니다.': 'The battle-tested army\'s training rose by +{n}.',
    '아군의 사기가 꺾여 진형이 무너졌습니다. 훈련·지휘관·병력 잔존율이 버티는 힘을 좌우합니다.': 'Our morale broke and the formation collapsed. Training, commanders and remaining strength decide how long you hold.',
    '적군의 사기가 꺾여 진형이 무너졌습니다. 훈련·지휘관·병력 잔존율이 버티는 힘을 좌우합니다.': 'The enemy\'s morale broke and its formation collapsed. Training, commanders and remaining strength decide how long a force holds.',
    '특별한 변수는 없었습니다.': 'There were no special variables.', '적을 물리쳤습니다.': 'The enemy was driven off.',
    '운이 따르지 않았습니다. 돌발 상황이 겹쳐 예상보다 고전했습니다.': 'Luck was against us. Unexpected events piled up and we struggled more than expected.',
    '하늘이 도왔습니다. 날씨와 우연이 아군 편이었습니다.': 'Heaven helped. Weather and chance favored us.',
    '왕이 직접 군을 이끕니다. 패주하면 왕권이 흔들립니다.': 'The king leads the army himself. If routed, royal authority will be shaken.',
    '친정 실패': 'Royal Campaign Failed',
    '여름 — 장마로 활줄·진창에 불리': 'Summer — monsoon: bowstrings and mud hinder', '가을 — 건조해 화공이 잘 번집니다': 'Autumn — dry, so fire spreads easily', '여름': 'Summer', '봄': 'Spring', '가을': 'Autumn', '겨울': 'Winter',
    '(공성할 성곽이 아닙니다.)': '(Not a fortress that can be besieged.)', '(좁은 지형에서는 우회할 공간이 없습니다.)': '(On narrow terrain there is no room to flank.)', '(기병이 부족합니다.)': '(Not enough cavalry.)', '(궁·노병이 부족합니다.)': '(Not enough archers/crossbowmen.)',
    '성에 의지해 막는다': 'Defend from the fortress', '요충에 매복한다': 'Ambush at a chokepoint', '야전에서 결전한다': 'Fight a decisive field battle',
    '방비가 높을수록 유리. 피해를 줄이는 정석.': 'The higher your defense, the better. The standard way to reduce losses.',
    '사기가 높고 훈련도가 높으면 큰 승리를 노릴 수 있다.': 'With high morale and training you can aim for a big victory.',
    '첩보가 {n} 이상이어야 적의 길목을 안다. 첫 합을 크게 친다.': 'Needs intelligence {n}+ to know the enemy\'s route. Strikes hard in the first clash.',
    '싸우지 않고 넘긴다. 실패하면 처참하다.': 'Avoid fighting. A disaster if it fails.', '화친 사신을 보내 달랜다 (금 {n})': 'Send a peace envoy to placate them ({n} gold)', '재물을 주어 돌려보낸다 (금 {n})': 'Pay them to turn back ({n} gold)',
    '· 승산 ●●● 유리': '· Odds ●●● favorable', '· 승산 ●●○ 박빙(우세)': '· Odds ●●○ close (slight edge)', '· 승산 ●○○ 불리': '· Odds ●○○ unfavorable', '· 승산 ○○○ 매우 불리': '· Odds ○○○ very unfavorable',
    '화친의 사신을 보냈습니다.': 'A peace envoy was sent.',
    '변경 성들이 약탈당하고 백성이 끌려갔습니다.': 'Border fortresses were plundered and people carried off.', '피해가 컸으나 침공은 막아냈습니다.': 'Losses were heavy, but the invasion was repelled.',
    '급보가 이른 곳은': 'The alarm arrived from', '방면입니다.': 'sector.',
    /* war / council */
    '공격할 성': 'Fortress to attack', '을 지도에서 누르세요': ' — click it on the map', '상대를 고르세요.': 'Choose a target.',
    '(붉게 빛나는 {n}곳 — 어느 나라 성이든 공격할 수 있습니다)': '({n} red-glowing places — you can attack any nation\'s fortress)',
    '도성 방비': 'Capital Defense', '후방·예비': 'Rear & Reserve', '배치 확정': 'Confirm Deployment',
    '수도와 전선에 주둔시킬 병력 비율입니다. 합이 {n}%를 넘을 수 없고, 남는 분은 후방·예비군입니다.': 'Share of troops stationed at the capital and the front. The total cannot exceed {n}%; the rest become rear/reserve forces.',
    '침공이나 방어전이 벌어진 방면에 병력이 많을수록 방어가 유리합니다.': 'The more troops in the sector of an invasion or defensive battle, the stronger the defense.',
    '· 야전 가능 병력 {n}명 기준. 수도 {n}% · 전선 합 {n}%가 기본 배치입니다.': '· Based on {n} field-ready troops. Default deployment: capital {n}% · front total {n}%.',
    '— 장수들을 불러 병력을 새로 나누어 배치했습니다.': '— The generals were summoned and the troops redeployed.',
    /* misc game */
    '민란 — 성난 백성에 쫓긴 왕': 'Revolt — A King Chased by an Angry People', '중흥 — 나라를 키운 왕': 'Revival — The King Who Grew the Realm',
    '곳간은 넉넉히 채워져 있었고 백성의 마음은 이미 떠나 있었습니다.': 'The storehouses were full, but the hearts of the people had already left.',
    '쌓인 원성이 끝내 폭발했습니다. 각지에서 일어난 민란을 막지 못하고 당신의 시대는 끝났습니다.': 'Accumulated grievances finally exploded. Unable to stop the revolts rising everywhere, your era came to an end.',
    '후세는 그를 칼과 병영의 군주로 기억했습니다.': 'Posterity remembered him as a king of the sword and the barracks.',
    '후세는 그를 사신의 길을 닦아 나라를 지키려 한 군주로 기억했습니다.': 'Posterity remembered him as a king who paved the road of envoys to protect his realm.',
    '후세는 그를 나라 살림과 백성을 먼저 챙긴 군주로 기억했습니다.': 'Posterity remembered him as a king who put the state\'s livelihood and the people first.',
    '왕권이 바닥에 떨어진 틈을 타 귀족과 장수들이 궁을 에워쌌습니다.': 'Taking advantage of royal authority hitting rock bottom, nobles and generals surrounded the palace.',
    '새 도읍에서 정무를 잇는다': 'Carry on governing from the new capital',
    '이(가) 당의 손에 넘어갔습니다. 지도에 반영됩니다.': ' has fallen to Tang. It is reflected on the map.', '을(를) 차지했습니다. 지도에 반영됩니다.': ' was captured. It is reflected on the map.',
    /* world / threat / cause */
    '🕯 이웃의 경계': '🕯 Neighbors Grow Wary', '이웃의 경계': 'Neighbors Grow Wary', '견제 연합 결성': 'Containment Coalition Formed', '견제 연합 해체': 'Containment Coalition Dissolved', '경계가 누그러졌습니다': 'The wariness has eased',
    '고구려군': 'Goguryeo army', '백제군': 'Baekje army', '신라군': 'Silla army', '고구려 군': 'Goguryeo army', '백제 군': 'Baekje army', '신라 군': 'Silla army',
    '예비·후방': 'Reserve & Rear', '점령한 성의 주민': 'Residents of the captured fortress', '원정군': 'Expeditionary army'
  };
  I.add('en', T);
  // 능력치·효과 칩: "왕권 +5" "고구려 관계 −3" "징발병(명) +3000"
  var SIGN = '([+\\-−]\\d[\\d,]*)';
  I.rule('en', new RegExp('^(왕권|훈련|방비|산업|첩보|수군력|금|군량|민심|사기) ' + SIGN + '$'), '$1 $2');
  I.rule('en', new RegExp('^(.+) (관계|국력|적의|개입) ' + SIGN + '$'), '$1 $2 $3');
  I.add('en', { '관계': 'Relations', '국력': 'Power', '적의': 'Hostility', '개입': 'Involvement' });
  I.rule('en', new RegExp('^(.+)\\(명\\) ' + SIGN + '$'), '$1 $2');
  I.rule('en', /^(\d+)년 · 정무 행동력 ([●○]+)$/, 'Year $1 · Action Points $2');
  I.rule('en', /^정무 행동력 ([●○]+)$/, 'Action Points $1');
  I.rule('en', /^관계 (우호|무난|험악) · (.+)$/, 'Relations $1 · $2');
  I.add('en', { '우호': 'friendly', '무난': 'neutral', '험악': 'hostile' });
  I.rule('en', /^\[(.+)\]$/, '[$1]');
  I.rule('en', /^금 (\d+)$/, 'Gold $1'); I.rule('en', /^군량 (\d+)$/, 'Provisions $1'); I.rule('en', /^행동력 (\d+)$/, 'AP $1'); I.rule('en', /^성공 (\d+)%$/, 'Success $1%');
  I.rule('en', /^▶ 이어하기 — (.+) (\d+)년$/, '▶ Continue — $1, Year $2');
  I.rule('en', /^(.+)\(으\)로 시작할까요\?$/, 'Start as $1?');
  I.rule('en', /^(.+) · (\d+)세기$/, '$1 · $2th c.');
  I.rule('en', /^(\d+)년 · 사건 · (.+)$/, 'Year $1 · Event · $2');
  I.rule('en', /^(\d+)년 · (.+) — (.+)$/, 'Year $1 · $2 — $3');
  I.rule('en', /^(\d+)년 · (.+)$/, 'Year $1 · $2');
  I.add('en', { '악재': 'Misfortune', '재난': 'Disaster', '사회': 'Society', '정치': 'Politics', '경제': 'Economy', '창작': 'Fictional', '침공': 'Invasion', '외교 ': 'Diplomacy' });
  I.rule('en', /^(.+)의 침공$/, '$1 Invasion'); I.rule('en', /^(.+)의 침공 — (승리|패배)$/, '$1 Invasion — $2');
  I.add('en', { '승리': 'Victory', '패배': 'Defeat' });
  I.rule('en', /^(.+) 정벌 \(전쟁\)$/, 'Campaign Against $1 (War)');
  I.rule('en', /^(.+)와의 관계 악화$/, 'Worsening Relations with $1'); I.rule('en', /^(.+)과의 관계 악화$/, 'Worsening Relations with $1');
  I.rule('en', /^(.+) — 통솔 (\d+) · 무용 (\d+) · (.+)$/, '$1 — Command $2 · Valor $3 · $4');
  I.add('en', { '고무': 'Inspire', '수성': 'Defense', '기동': 'Mobility', '기습': 'Surprise', '공성': 'Siege', '수전': 'Naval' });
  I.rule('en', /^제(\d+)합\((.+)\) — (.+)$/, 'Round $1 ($2) — $3');
  I.rule('en', /^전선 · (.+)$/, 'Front · $1');
  I.rule('en', /^⚔ 군사 회의 — (.+)$/, '⚔ War Council — $1');

  /* ═══ 보강(2026-12-23): 영어 모드에서 한글이 남던 문구 — 자동 플레이 점검에서 찾은 것들 ═══ */
  I.add('en', {
    /* 라벨·말머리 */
    '사건 선택도 맡기기': 'Auto-pick event choices',
    '해를 넘길 때 생기는 사건의 선택지도 정세와 시대에 맞춰 균형 있게 골라 줍니다. 외적의 침공(전술 선택)은 직접 정합니다.': 'Event choices that come up when the year turns are also picked in a balanced way to suit the situation and era. Foreign invasions (tactics choice) are still yours to decide.',
    '{n}천 ({n}%)': '{n}k ({n}%)',
    '적': 'Enemy', '결전': 'Decisive Battle', '퇴': 'Retreat', '전사': 'Killed in action', '없음': 'none', '맞물림': 'the plans interlocked',
    '고전 끝에 승리': 'Hard-fought victory', '성을 버리고 퇴각': 'Abandoned the fortress and withdrew', '성주의 배반으로': 'by the castellan’s betrayal', '성을 버리다': 'Fortress Abandoned',
    '성을 비우고 병력과 백성을 거두어 물러났습니다. 싸우지 않았으니 군은 온전하나, 성은 적의 손에 넘어갔고 사람들의 마음이 가라앉았습니다.': 'You emptied the fortress and withdrew with the troops and the people. Having not fought, the army is intact, but the fortress fell into enemy hands and people’s spirits sank.',
    '배치 가능 병력': 'Troops available', '천 명': 'k troops',
    /* 나라·부대 이름 */
    '고구려 부흥군': 'Goguryeo Restoration Army', '후연': 'Later Yan', '북연': 'Northern Yan', '남제': 'Southern Qi', '돌궐': 'Göktürk', '일본': 'Japan',
    '노·투석': 'Crossbows & Stone-throwers', '노병': 'Crossbowmen', '정규 보병': 'Regular Infantry', '정예 장병': 'Elite Troops', '번병 기병': 'Auxiliary Cavalry', '부병 보병': 'Militia Infantry',
    '공성병기': 'Siege Engines', '수송선단': 'Transport Fleet', '어림군·장군 호위': 'Imperial Guard & Generals’ Escort', '호족 징발병': 'Clan Levies', '병선단': 'War Fleet', '방인·수성 수비': 'Sakimori & Water-Fortress Garrison',
    '신라 김유신': 'Silla · Kim Yusin', '왜 원군': 'Wa Reinforcements', '유인궤 수군': 'Liu Rengui’s Fleet',
    '정예병 일부': 'some elite troops', '정예병 많음': 'many elite troops', '공성기 일부': 'some siege engines', '공성기 많음': 'many siege engines',
    /* 지휘관 특기 설명 */
    ': 방어전에서 지형 효과 +{n}%': ': +{n}% terrain effect in defensive battles', ': 매복·측후방 기동 때 사기 +{n}': ': morale +{n} on ambushes and flank maneuvers', ': 돌격·측후방 기동 때 사기 +{n}': ': morale +{n} on charges and flank maneuvers',
    ': 해안·바다에서 사기 +{n}': ': morale +{n} on coasts and at sea', ': 성을 칠 때 사기 +{n}': ': morale +{n} when attacking fortresses', ': 언제나 사기 +{n}': ': morale +{n} at all times',
    '방어전에서 지형 효과 +{n}%': '+{n}% terrain effect in defensive battles', '매복·측후방 기동 때 사기 +{n}': 'morale +{n} on ambushes and flank maneuvers', '돌격·측후방 기동 때 사기 +{n}': 'morale +{n} on charges and flank maneuvers',
    '해안·바다에서 사기 +{n}': 'morale +{n} on coasts and at sea', '성을 칠 때 사기 +{n}': 'morale +{n} when attacking fortresses', '언제나 사기 +{n}': 'morale +{n} at all times',
    /* 군사 회의·전투 결과 */
    '(정예병·결사대가 부족합니다.)': '(Not enough elite troops.)', '(성곽 앞에서는 기병이 돌파할 수 없습니다.)': '(Cavalry cannot break through at the walls.)',
    '공격측 사기·궁병 약화': 'weakens the attackers’ morale and archers', '특이사항 없음': 'nothing special',
    '양국 관계가 {n}까지 식어 더는 외교로 달랠 수 없는 지경': 'relations between the two states have cooled to {n}, beyond what diplomacy can soothe', '우리 변경의 방비가 허술한 것': 'our border defenses are weak',
    /* 재위의 끝 */
    '유지 — 나라를 지킨 왕': 'Steady — The King Who Held the Realm', '정변 — 궁이 무너진 왕': 'Coup — A King Whose Palace Fell',
    '불교를 후원해 절과 승려가 늘었습니다.': 'You patronized Buddhism, and temples and monks multiplied.', '귀족들의 원한은 끝내 풀리지 않았습니다.': 'The nobles’ grudge was never settled.',
    '곳간은 넉넉히 채워져 있었고': 'The storehouses were full and', '곳간은 그럭저럭 유지되었으며': 'The storehouses held up well enough and', '곳간은 비어 가고 있었고': 'The storehouses were running empty and',
    '백성은 왕을 따랐습니다.': 'the people followed their king.', '백성은 담담히 살았습니다.': 'the people lived calmly.', '백성의 마음은 이미 떠나 있었습니다.': 'the hearts of the people had already left.',
    /* 연도·때 */
    '{n}년 정월': 'First month, Year {n}', '{n}년 봄': 'Spring, Year {n}', '{n}년 여름': 'Summer, Year {n}', '{n}년 가을': 'Autumn, Year {n}', '{n}년 겨울': 'Winter, Year {n}',
    /* 침공 급보 */
    '{rival}의 대군이 국경을 넘었다는 급보입니다.': 'Urgent word: the great host of {rival} has crossed the border.', '{rival}이(가) 변경 여러 성을 한꺼번에 치고 있습니다.': '{rival} is striking several border fortresses at once.',
    '봉수가 연이어 오르며 {rival}의 침공을 알립니다.': 'Beacon fires rise one after another, announcing the invasion by {rival}.', ' 우리가 먼저 그 성을 친 데 대한 보복입니다.': ' This is retaliation for our having attacked their fortress first.',
    '우리가 먼저 그 성을 친 데 대한 보복입니다.': 'This is retaliation for our having attacked their fortress first.',   /* 한 문자열에 이어 붙은 급보 글은 문장별로 쪼개져 앞 공백이 없다 */
    '{n}년 · 후계 시대 — 왕조가 이어지다': 'Year {n} · Successor Era — the dynasty continues',   /* 끝장 모드 연장 기록(연대기) */
    '바닷가 고을에서 급보가 왔습니다.': 'Urgent word has come from a seaside town.', '의 배 수십 척이 해안에 나타나 마을을 불태우고 있습니다.': '’s ships, dozens of them, have appeared off the coast and are burning villages.',
    '의 선단이 곡식과 사람을 실어 가고 있습니다.': '’s fleet is carrying off grain and people.', '수군이 약할수록 자주 겪는 일입니다.': 'This happens more often the weaker your navy is.',
    /* 나라가 무너지고 도읍을 옮길 때 */
    '남은 성들은 주인을 잃고 이웃 나라들이 차례로 차지할 것입니다.': 'The remaining fortresses lose their master, and the neighboring nations will take them one after another.',
    '그곳마저 잃으면 나라가 무너집니다.': 'If even that is lost, the nation will collapse.', '해마다 이곳의 조세와 장정이 보태집니다.': 'Each year this place adds its taxes and recruits.',
    /* 의자왕 — 660년 어전회의·병력 배치 (함수가 만드는 글이라 따로 등록) */
    '왕이 신하들에게 묻습니다. 의견은 셋으로 갈립니다.': 'The king asks his ministers. Opinions split three ways.',
    '<b>좌평 의직</b> — "당군은 멀리 바다를 건너와 배 멀미에 지쳐 있고 아직 상륙 직후라 군기가 흐트러져 있다. <b>당군부터 먼저 쳐야</b> 한다."': '<b>Jwapyeong Uijik</b> — "The Tang army has crossed the distant sea, is worn out by seasickness, and has only just landed, so its discipline is loose. <b>We must strike the Tang army first</b>."',
    '<b>달솔 상영 등</b> — "당군은 속전속결이 목적이라 예봉을 당할 수 없다. 신라는 여러 번 우리에게 패해 우리 군을 보면 겁을 낸다. <b>당군은 길을 막아 지치게 하고, 먼저 신라를 격파한 뒤 합치자</b>."': '<b>Dalsol Sangyeong and others</b> — "The Tang army wants a swift victory, and its vanguard cannot be withstood. Silla has been beaten by us many times and fears our army on sight. <b>Block the roads to wear the Tang army down, crush Silla first, and then combine our forces</b>."',
    '<b>흥수</b>(조정에 불려 와 있음) — "백강(기벌포)과 탄현은 나라의 목구멍입니다. 용사를 보내 지키고, 왕께서는 사비를 여러 겹으로 굳게 하여 적의 군량과 사기가 다하기를 기다려 치십시오."': '<b>Heungsu</b> (summoned back to court) — "The Baekgang (Gibeolpo) and Tanhyeon are the throat of the nation. Send brave warriors to guard them, and let the king fortify Sabi in many layers and wait until the enemy’s provisions and morale are spent, then strike."',
    '유배 중인 <b>좌평 흥수</b>에게 사람을 보내 의견을 묻자 답이 옵니다 — "백강(기벌포)과 탄현은 나라의 목구멍입니다. 용사를 보내 지키고, 왕께서는 사비를 여러 겹으로 굳게 하여 적의 군량과 사기가 다하기를 기다려 치십시오." 그러나 대신들은 수군거립니다 — "흥수는 오래 갇혀 임금을 원망하는 자이니 그 말을 쓸 수 없다."': 'Messengers are sent to <b>Jwapyeong Heungsu</b> in exile to ask his view, and an answer comes — "The Baekgang (Gibeolpo) and Tanhyeon are the throat of the nation. Send brave warriors to guard them, and let the king fortify Sabi in many layers and wait until the enemy’s provisions and morale are spent, then strike." But the ministers murmur — "Heungsu has been locked up long and resents the king; his words cannot be used."',
    '<b>좌평 성충</b> — "신이 올린 대로 육로는 탄현, 바다는 기벌포를 막으면 됩니다. 적이 두 곳을 넘기 전에 서두르십시오."': '<b>Jwapyeong Seongchung</b> — "As I submitted, we need only block the land route at Tanhyeon and the sea at Gibeolpo. Hurry before the enemy gets past the two places."',
    '"적이 들어오게 한 뒤 좁은 데서 치자" — 대신들의 안을 따른다': '“Let them come in, then strike where it is narrow” — follow the ministers’ plan',
    '요충에 병력을 두지 않고 기다린다. (역사에선 이미 통과된 뒤였음)': 'Wait without posting troops at the chokepoints. (In history, the enemy had already passed through.)',
    '의직의 안 — 당군이 상륙하기 전에 해안에서 선제 타격': 'Uijik’s plan — strike first on the coast before the Tang army lands',
    '[가상] 기벌포에 병력 집중, 당군 사기 저하 이용. 신라 방면은 비게 된다.': '[Hypothetical] Concentrate troops at Gibeolpo and exploit the Tang army’s low morale. The Silla front is left empty.',
    '상영의 안 — 탄현을 막아 신라를 먼저 꺾고 당과 맞선다': 'Sangyeong’s plan — block Tanhyeon, crush Silla first, then face Tang',
    '[가상] 탄현에 병력 집중. 바다는 지연책에 그친다.': '[Hypothetical] Concentrate troops at Tanhyeon. The sea is covered only by delaying tactics.',
    '흥수의 안 — 탄현과 기벌포를 함께 지키고 지구전': 'Heungsu’s plan — guard both Tanhyeon and Gibeolpo and fight a war of attrition',
    '[가상] 두 요충과 사비 모두 신경 써야 한다.': '[Hypothetical] Both chokepoints and Sabi all need attention.', '[가상] 두 요충과 사비 모두 신경 써야 한다. (성충의 계획 지원)': '[Hypothetical] Both chokepoints and Sabi all need attention. (Supports Seongchung’s plan.)',
    '왕명이 내려, 야전군을 어디에 배치할지 정해야 합니다. 병력은 한정되어 있습니다. 지형 보정이 큰 곳에 모으면 효율이 오르지만, 한 곳에 몰면 다른 곳이 비게 됩니다.': 'By royal order you must decide where to station the field army. Troops are limited. Massing them where the terrain bonus is large raises efficiency, but piling onto one spot leaves the others empty.',
    '슬라이더 위에 마우스를 올리면 해당 지점으로 지도가 이동합니다. <b>탄현</b>은 좁은 길목(신라 {n}만), <b>기벌포</b>는 갯벌 상륙로(당 상륙군)입니다.': 'Hover over a slider to move the map to that point. <b>Tanhyeon</b> is a narrow pass (Silla {n}0k); <b>Gibeolpo</b> is a tidal-flat landing route (Tang landing force).',
    '탄현 {n}천 · 기벌포 {n}천 · 수군 {n}천 · 사비 {n}천 (미배치 {n}천).': 'Tanhyeon {n}k · Gibeolpo {n}k · Navy {n}k · Sabi {n}k (unassigned {n}k).',
    '신라군 {n}만, 당 상륙군 약 {n}만이 접근합니다. 병력이 적어도 한 곳을 확실히 막아 시간을 버는 것이 목적일 수 있습니다.': 'Silla’s {n}0k and a Tang landing force of about {n}0k are approaching. Even with few troops, the aim may be to block one place for sure and buy time.'
  });
  var R = function (re, tpl) { I.rule('en', re, tpl); };
  // (큰 성) (산성) (결전) 같은 괄호 말: 안쪽이 번역될 때만 쓰고, 아니면 뒤에 오는 다른 규칙(예: (관계 {n}))에 넘긴다
  I.rules.en.push([/^\(([^()]+)\)$/, function (m) { var x = I.t(m[1]); return x === m[1] ? null : '(' + x + ')'; }]);
  // 나라 사이의 일을 적은 기록
  R(/^맹약: (.+)·(.+)$/, 'Pact: $1·$2');
  R(/^공동 출병 수락: (.+)$/, 'Joint campaign accepted: $1'); R(/^공동 출병 목표: (.+)$/, 'Joint campaign target: $1'); R(/^공동 출병: (.+) → (.+)$/, 'Joint campaign: $1 → $2');
  R(/^원군 파견: (.+)$/, 'Reinforcements sent: $1'); R(/^원군 귀환: (.+)$/, 'Reinforcements returned: $1'); R(/^원군: (.+) (\d[\d,]*)$/, 'Reinforcements: $1 $2');
  R(/^(.+) 기습 공세: (.+)$/, '$1 surprise offensive: $2'); R(/^(.+)의 연안 약탈$/, '$1 Coastal Raid');
  R(/^(.+) 도읍 (.+) 함락 — (.+) 천도$/, '$1 capital $2 falls — capital moved to $3'); R(/^(.+) 함락 — (.+)\(으\)로 천도$/, '$1 falls — capital moved to $2');
  R(/^(.+) 멸망 \(도읍 (.+) 함락\)$/, '$1 falls (capital $2 taken)'); R(/^(.+) 멸망$/, '$1 falls'); R(/^(.+) 부흥$/, '$1 restored'); R(/^(.+) 편입$/, '$1 annexed');
  R(/^(.+)\(멸망\)$/, '$1 (fallen)'); R(/^(.+)\(부흥\)$/, '$1 (restored)'); R(/^(.+)의 도읍 (.+) 함락$/, '$1’s capital $2 falls');
  R(/^— 도읍 (.+)이\(가\) 함락되어 (.+)의 조정이 무너졌습니다\.$/, '— The capital $1 has fallen, and the court of $2 has collapsed.');
  R(/^— (.+)의 공격으로 도읍 (.+)이\(가\) 함락되어 (.+)의 조정이 무너졌습니다\.$/, '— Attacked by $1, the capital $2 has fallen and the court of $3 has collapsed.');
  R(/^— (.+)은\(는\) (.+)\(으\)로 달아나 조정을 다시 세웠습니다\.$/, '— $1 fled to $2 and set up its court anew.');
  R(/^— (.+)의 공격으로 (.+)은\(는\) (.+)\(으\)로 달아나 조정을 다시 세웠습니다\.$/, '— Attacked by $1, $2 fled to $3 and set up its court anew.');
  R(/^국력 (\d+) → (\d+)\.$/, 'Power $1 → $2.');
  R(/^— 항복한 수비병과 장정 (\d[\d,]*)명이 아군에 들어왔습니다\.$/, '— $1 surrendered defenders and able-bodied men have joined our army.');
  R(/^(수|당|왜|양|가야|전연|북위|동진|말갈|거란|후연|북연|부여|탐라|돌궐) 군$/, '$1 army');
  // 재위의 끝
  R(/^당신의 재위 동안 (.+)은\(는\) 이웃을 압도하여 반도의 주도권을 쥐었습니다\.$/, 'During your reign, $1 overwhelmed its neighbors and took the lead on the peninsula.');
  R(/^당신의 재위 동안 (.+)은\(는\) 군사와 살림 모두 한 단계 올라섰습니다\.$/, 'During your reign, $1 rose a full step in both military strength and livelihood.');
  R(/^당신은 큰 흔들림 없이 (.+)을\(를\) 다음 왕에게 넘겼습니다\.$/, 'You handed $1 on to the next king without major upheaval.');
  R(/^재위가 끝날 무렵 (.+)은\(는\) 눈에 띄게 약해져 있었습니다\.$/, 'By the end of your reign, $1 had visibly weakened.');
  R(/^(.+)의 침공을 (\d+)번 받았고 그중 (\d+)번을 막아냈습니다\.$/, '$1 invaded you $2 times, and you repelled $3 of them.');
  R(/^(곳간은 .+[고며]) (백성.+)$/, '$1 $2');
  R(/^(.+)이\(가\) 패주하는 군을 수습하다 전사했습니다\. 이후 임명할 수 없습니다\.$/, '$1 fell while rallying the routed army and can no longer be appointed.');
  // 전투 결과·군사 회의
  R(/^적 태세가 아군 작전을 받아쳤습니다 \(×(.+)\)$/, 'the enemy’s stance countered our plan (×$1)');
  R(/^아군 「(.+)」 대 적 「(.+)」$/, 'Ours 「$1」 vs enemy 「$2」');
  R(/^(보병|기병|궁·노병|정예병|공성기|수군) Lv(\d+)$/, '$1 Lv$2');
  R(/^아군 (.+) \/ 적 (.+) — 숙련 등급이 높을수록 해당 병과의 공방·특기\(궁병 첫 사격, 기병 추격, 정예 사기 유지, 공성기\)가 강해집니다\.$/, 'Ours: $1 / Enemy: $2 — The higher the mastery rank, the stronger that branch’s offense, defense and specialties (archers’ first volley, cavalry pursuit, elite morale retention, siege engines).');
  R(/^(아군|적군)( (?:기병이|노병의|기마 궁수가) .+)$/, '$1$2');   // 역사적 상성 문장: 앞말(Our/The enemy’s)+뒷말(사전에 있는 조각)
})();
