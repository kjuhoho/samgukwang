/* English — place names, modern locations, people, titles, traits */
(function () {
  var I = SG.i18n, T = {
    /* places */
    '사비성': 'Sabi Fortress', '웅진성': 'Ungjin Fortress', '한성(위례성)': 'Hanseong (Wirye)', '가림성': 'Garim Fortress', '석성': 'Seokseong', '황산벌': 'Hwangsan Plain', '탄현': 'Tanhyeon Pass', '기벌포': 'Gibeolpo', '백강구(백촌강)': 'Baekgang Estuary', '주류성': 'Juryuseong', '임존성': 'Imjonseong', '득안성(동방성)': 'Deukanseong (Eastern Bang)', '고사성(중방성)': 'Gosaseong (Central Bang)', '남원(남방성 후보)': 'Namwon (Southern Bang?)', '두량윤성': 'Duryangyunseong', '고마미지현': 'Gomamiji County',
    '서라벌(금성)': 'Seorabeol (Geumseong)', '대야성': 'Daeyaseong', '관산성': 'Gwansanseong', '삼년산성': 'Samnyeonsanseong', '상주(사벌)': 'Sangju (Sabeol)', '추풍령': 'Chupungnyeong Pass', '대구(달구벌)': 'Daegu (Dalgubeol)', '남천정(남천주)': 'Namcheonjeong', '당항성': 'Danghangseong', '덕물도': 'Deongmuldo Island', '국원성(충주)': 'Gugwonseong (Chungju)', '하슬라(강릉)': 'Haseulla (Gangneung)', '아차산성': 'Achasanseong', '칠중성': 'Chiljungseong', '매소성': 'Maesoseong', '호로고루': 'Horogoru',
    '평양성(장안성)': 'Pyongyang (Jangan Fortress)', '국내성': 'Gungnaeseong', '요동성': 'Liaodong Fortress', '신성': 'Sinseong', '안시성': 'Ansiseong', '비사성': 'Bisaseong', '비열홀': 'Biyeolhol', '부여성': 'Buyeoseong',
    '내주(萊州)': 'Laizhou', '등주(登州)': 'Dengzhou', '성산(成山)': 'Chengshan', '영주(營州)': 'Yingzhou', '장안': "Chang'an", '낙양': 'Luoyang',
    '하카타(나노쓰)': 'Hakata (Nanotsu)', '아사쿠라 궁': 'Asakura Palace', '다자이후/미즈키': 'Dazaifu / Mizuki', '쓰시마': 'Tsushima', '이키': 'Iki', '나니와': 'Naniwa', '아스카': 'Asuka', '오미 오쓰': 'Otsu, Omi', '탐라': 'Tamna (Jeju)',
    '한강(욱리하·아리수)': 'Han River', '금강(웅진강·백마강)': 'Geum River', '낙동강(황산강)': 'Nakdong River', '섬진강(대사강)': 'Seomjin River', '임진강': 'Imjin River', '대동강(패수)': 'Taedong River', '압록강(마자수)': 'Yalu River', '청천강(살수)': 'Cheongcheon River (Salsu)', '백두산': 'Mt. Baekdu', '지리산': 'Mt. Jiri',
    /* modern locations */
    '충남 부여군 부여읍': 'Buyeo, South Chungcheong', '충남 공주시 공산성': 'Gongsanseong, Gongju', '서울 송파구 풍납·몽촌토성': 'Pungnap & Mongchon Fortresses, Seoul', '충남 부여군 임천면 성흥산성': 'Seongheungsanseong, Buyeo', '충남 부여군 석성면': 'Seokseong-myeon, Buyeo', '충남 논산시 연산면 일대': 'Yeonsan, Nonsan', '대전 동구 마도령·숯고개 일대(통설 중 하나)': 'Madoryeong area, Daejeon (one theory)', '충남 서천군 장항읍 금강 하구': 'Geum River mouth, Janghang', '금강 하류(통설) / 동진강 하구(설)': 'Lower Geum River (common view) / Dongjin River mouth', '충남 서천군 한산면 건지산성(통설) 외': 'Geonjisanseong, Hansan (common view) etc.', '충남 예산군 대흥면 봉수산성': 'Bongsusanseong, Yesan', '충남 논산시 은진면(설)': 'Eunjin, Nonsan (theory)', '전북 정읍시 고부면': 'Gobu, Jeongeup', '전북 남원시': 'Namwon, North Jeolla', '전북 정읍·고부 일대(설)': 'Jeongeup / Gobu area (theory)', '전남 장흥군(설)': 'Jangheung, South Jeolla (theory)',
    '경북 경주시 월성': 'Wolseong, Gyeongju', '경남 합천군 합천읍': 'Hapcheon, South Gyeongsang', '충북 옥천군 옥천읍 삼양리': 'Okcheon, North Chungcheong', '충북 보은군 보은읍': 'Boeun, North Chungcheong', '경북 상주시': 'Sangju, North Gyeongsang', '경북 김천~충북 영동 경계': 'Gimcheon–Yeongdong border', '대구광역시': 'Daegu', '경기 이천시 설봉산성': 'Seolbongsanseong, Icheon', '경기 화성시 서신면 당성': 'Dangseong, Hwaseong', '인천 옹진군 덕적도': 'Deokjeokdo, Incheon', '충북 충주시': 'Chungju, North Chungcheong', '강원 강릉시': 'Gangneung, Gangwon', '서울 광진구': 'Gwangjin-gu, Seoul', '경기 파주시 적성면 중성산성': 'Jungseongsanseong, Paju', '경기 연천군 은대리성(통설)': 'Eundaeriseong, Yeoncheon (common view)', '경기 연천군 장남면': 'Jangnam, Yeoncheon',
    '평양직할시': 'Pyongyang', '중국 길림성 집안시': "Ji'an, Jilin, China", '중국 요령성 요양시': 'Liaoyang, Liaoning, China', '중국 요령성 무순시 고이산성': 'Goisanseong, Fushun, China', '요령성 해성시 영성자산성(통설)': 'Yingchengzi, Haicheng, Liaoning (common view)', '요령성 대련시 대흑산산성': 'Daeheuksan, Dalian, Liaoning', '강원도 안변군': 'Anbyon, Kangwon', '길림성 농안현': 'Nong’an, Jilin', '산동성 내주시': 'Laizhou, Shandong', '산동성 봉래': 'Penglai, Shandong', '산동성 영성 성산두': 'Chengshantou, Shandong', '요령성 조양시': 'Chaoyang, Liaoning', '섬서성 서안': "Xi'an, Shaanxi", '하남성 낙양': 'Luoyang, Henan',
    '일본 후쿠오카시': 'Fukuoka, Japan', '일본 후쿠오카현 아사쿠라시': 'Asakura, Fukuoka, Japan', '일본 후쿠오카현 다자이후시': 'Dazaifu, Fukuoka, Japan', '일본 나가사키현 쓰시마': 'Tsushima, Nagasaki, Japan', '일본 나가사키현 이키': 'Iki, Nagasaki, Japan', '일본 오사카': 'Osaka, Japan', '일본 나라현 아스카': 'Asuka, Nara, Japan', '일본 시가현 오쓰시': 'Otsu, Shiga, Japan', '제주도': 'Jeju Island', '한강': 'Han River', '금강': 'Geum River', '낙동강': 'Nakdong River', '섬진강': 'Seomjin River', '대동강': 'Taedong River', '압록강': 'Yalu River', '청천강': 'Cheongcheon River',
    /* people */
    '의자왕': 'King Uija', '성충': 'Seongchung', '흥수': 'Heungsu', '의직': 'Uijik', '상영': 'Sangyeong', '계백': 'Gyebaek', '태자 융': 'Crown Prince Yung', '태자 효': 'Crown Prince Hyo', '부여태': 'Buyeo Tae', '문사': 'Munsa', '예식진': 'Ye Sikjin', '복신': 'Boksin', '도침': 'Dochim', '흑치상지': 'Heukchi Sangji', '사타상여': 'Sata Sangyeo', '지수신': 'Jisusin', '부여풍': 'Buyeo Pung',
    '태종 무열왕(김춘추)': 'King Taejong Muyeol (Kim Chunchu)', '김유신': 'Kim Yusin', '문무왕(김법민)': 'King Munmu (Kim Beopmin)', '김인문': 'Kim Inmun', '김품일': 'Kim Pumil', '김흠순(흠춘)': 'Kim Heumsun', '김문영': 'Kim Munyeong', '반굴': 'Bangul', '관창': 'Gwanchang', '김천존': 'Kim Cheonjon', '죽지': 'Jukji', '알천': 'Alcheon',
    '당 고종(이치)': 'Emperor Gaozong of Tang', '소정방': 'Su Dingfang', '유인원': 'Liu Renyuan', '유인궤': 'Liu Rengui', '손인사': 'Sun Renshi', '왕문도': 'Wang Wendu', '유백영': 'Liu Baiying', '설인귀': 'Xue Rengui', '이적': 'Li Ji',
    '제명(사이메이)': 'Empress Saimei', '중대형(덴지)': 'Naka no Ōe (Tenji)', '아베노히라부': 'Abe no Hirafu', '아즈미노히라부': 'Azumi no Hirafu', '가미쓰케노와카코': 'Kamitsukeno Wakako', '사이노아지마사': 'Sai no Ajimasa', '하타노타쿠쓰': 'Hata no Takutsu',
    '연개소문': 'Yeon Gaesomun', '보장왕': 'King Bojang', '연남생': 'Yeon Namsaeng', '연남건': 'Yeon Namgeon', '연남산': 'Yeon Namsan', '연정토': 'Yeon Jeongto', '왕제 무(武)': 'Prince Mu (the king’s brother)', '아불화도가': 'Abulhwadoga', '을지문덕': 'Eulji Mundeok', '왕제 건무': 'Prince Geonmu', '강이식': 'Gang Isik', '안시성주(양만춘)': 'Lord of Ansi (Yang Manchun)', '고연수': 'Go Yeonsu',
    '태자 근구수': 'Crown Prince Geungusu', '막고해': 'Makgohae', '목라근자': 'Mongnageunja', '문주': 'Munju', '목협만치': 'Mokhyeop Manchi', '태자 여창': 'Crown Prince Yeochang', '좌평 연모': 'Jwapyeong Yeonmo', '윤충': 'Yunchung', '박제상': 'Bak Jesang', '왕제 미사흔': 'Prince Misaheun', '이사부': 'Isabu', '거칠부': 'Geochilbu', '김무력': 'Kim Muryeok', '사다함': 'Sadaham', '필탄': 'Piltan', '김원술': 'Kim Wonsul', '시득': 'Sideuk', '문훈': 'Munhun',
    '고국원왕': 'King Gogugwon', '미상': 'Unknown',
    /* titles / roles */
    '백제 31대 왕': '31st King of Baekje', '신라 29대 왕': '29th King of Silla', '고구려 28대 왕': '28th King of Goguryeo', '좌평': 'Jwapyeong', '좌평(유배 중)': 'Jwapyeong (in exile)', '장군': 'General', '달솔': 'Dalsol', '태자': 'Crown Prince', '태자(사료에 따라 상이)': 'Crown Prince (sources differ)', '왕자': 'Prince', '왕손': 'Royal Grandson', '웅진방 장군': 'General of Ungjin Bang', '부흥군 지도자': 'Restoration Army Leader', '승려·부흥군 지도자': 'Monk & Restoration Leader', '풍달군장': 'Chief of Pungdal', '부흥군 장수': 'Restoration Army General', '부흥 백제왕': 'Restored King of Baekje', '대장군(상대등 등)': 'Grand General (Sangdaedeung, etc.)', '태자→문무왕': 'Crown Prince → King Munmu', '장군(대당총관)': 'General (Tang Front Commander)', '독군': 'Commander', '화랑': 'Hwarang', '상대등': 'Sangdaedeung', '황제': 'Emperor', '신구도행군대총관': 'Grand Marshal of the Singu Campaign', '웅진도독부 사마·진장': 'Sima & Garrison Chief of Ungjin', '검교대방주자사': 'Prefect of Daebang', '부여도행군총관': 'Marshal of the Buyeo Campaign', '웅진도독': 'Governor of Ungjin', '요동도행군대총관': 'Grand Marshal of the Liaodong Campaign', '여제': 'Empress', '황태자(칭제)': 'Crown Prince (self-styled emperor)', '장군(전군)': 'General (vanguard)', '대막리지': 'Daemakriji', '막리지': 'Makriji', '장군(동생)': 'General (younger brother)', '군주': 'Sovereign', '참모': 'Advisor', '장수': 'General', '무장': 'Warrior',
    /* traits */
    '해동증자': 'Zengzi of the East', '말년 사치': 'Late-life Extravagance', '극간': 'Fierce Remonstrance', '충절': 'Loyalty', '선견': 'Foresight', '속전론': 'Quick-Strike Advocate', '신중론': 'Caution Advocate', '결사': 'Death-or-Glory', '포로': 'Captive', '자립 시도': 'Bid for Independence', '투항': 'Surrender', '부흥운동': 'Restoration Movement', '승려': 'Monk', '명장': 'Famed General', '투항 후 당 장군': 'Tang General after Surrender', '끝까지 항전': 'Resisted to the End', '왜 체류 왕자': 'Prince Resident in Wa', '외교': 'Diplomacy', '연합': 'Alliance', '삼국통일의 주역': 'Architect of Unification', '화랑 출신': 'Former Hwarang', '통일 완수': 'Completed Unification', '당 숙위': 'Tang Palace Guard', '관창의 아버지': 'Father of Gwanchang', '김유신의 동생': 'Brother of Kim Yusin', '기벌포 전투': 'Battle of Gibeolpo', '순국': 'Died for the Realm', '소년 용사': 'Boy Warrior', '득오와의 일화': 'Tale of Deugo', '원로': 'Elder Statesman', '서돌궐 평정': 'Pacified the Western Turks', '사비 주둔': 'Sabi Garrison', '백강 전투': 'Battle of Baekgang', '군정 정비': 'Military Reform', '증원군': 'Reinforcements', '용맹': 'Valor', '고구려 정벌': 'Goguryeo Campaign', '백강 후 방어체제': 'Post-Baekgang Defense', '수군': 'Navy', '선발대': 'Vanguard', '백강 전사': 'Fell at Baekgang', '독재': 'Autocracy', '대당 강경': 'Hardline on Tang', '허수아비': 'Puppet', '형제 내분': 'Sibling Strife', '당에 투항': 'Defected to Tang', '항전': 'Resistance', '신라 투항': 'Defected to Silla', '고무': 'Inspire', '수성': 'Defender', '기습': 'Ambusher', '기동': 'Mobile', '공성': 'Besieger', '수전': 'Naval',
    '방어전에서 지형 효과 +10%': 'Terrain bonus +10% when defending', '매복·측후방 기동 때 사기 +8': 'Morale +8 on ambush / flanking', '돌격·측후방 기동 때 사기 +6': 'Morale +6 on charge / flanking', '해안·바다에서 사기 +8': 'Morale +8 on coast / sea', '성을 칠 때 사기 +7': 'Morale +7 when assaulting a fortress', '언제나 사기 +5': 'Morale +5 always',
    '통솔': 'Command', '무용': 'Valor', '지략': 'Intellect', '정치': 'Politics', '충성': 'Loyalty', '통솔·무용·지략·정치·충성': 'Command · Valor · Intellect · Politics · Loyalty'
  };
  I.add('en', T);
  I.add('en', {
    '개로왕': 'King Garo', '근초고왕': 'King Geunchogo', '눌지마립간': 'Maripgan Nulji', '문무왕': 'King Munmu', '보장왕': 'King Bojang', '선덕여왕': 'Queen Seondeok', '성왕': 'King Seong', '영양왕': 'King Yeongyang', '진흥왕': 'King Jinheung', '태종 무열왕': 'King Taejong Muyeol', '무열왕': 'King Muyeol', '요충별 배치 (천 명)': 'Deployment by stronghold (thousands)', '4세기': '4th c.', '5세기': '5th c.', '6세기': '6th c.', '7세기': '7th c.', '6~7세기': '6th–7th c.',
    '서해 (황해)': 'Yellow Sea', '서해': 'Yellow Sea', '동해': 'East Sea', '남해': 'South Sea', '발해': 'Bohai Sea', '대한해협': 'Korea Strait',
    '회원진': 'Huiyuanzhen', '연군': 'Yanjun', '평주(노룡)': 'Pingzhou (Lulong)', '어양': 'Yuyang', '청주(익도)': 'Qingzhou (Yidu)', '제주(역성)': 'Jizhou (Licheng)', '밀주': 'Mizhou', '기주(임기)': 'Qizhou (Linqi)', '해주': 'Haizhou', '서주(팽성)': 'Xuzhou (Pengcheng)', '초주(산양)': 'Chuzhou (Shanyang)', '양주(강도)': 'Yangzhou (Jiangdu)',
    '죽령': 'Jungnyeong Pass', '계립령(하늘재)': 'Gyerimnyeong (Haneuljae) Pass', '명활성': 'Myeonghwalseong', '거열성': 'Georyeolseong', '독산성': 'Doksanseong', '북한산성': 'Bukhansanseong', '우두주(춘천)': 'Uduju (Chuncheon)', '대가야(고령)': 'Dae Gaya (Goryeong)', '금관가야(김해)': 'Geumgwan Gaya (Gimhae)', '안라국(함안)': 'Alla (Haman)', '금마저(익산)': 'Geummajeo (Iksan)', '오골성': 'Ogolseong', '백암성': 'Baegamseong', '건안성': 'Geonanseong', '환도성(산성자산성)': 'Hwandoseong (Shanchengzishan)', '용성(전연 도읍)': 'Longcheng (Former Yan capital)', '임유관(수 방면)': 'Linyu Pass (Sui side)', '대성산성(평양 방면)': 'Daeseongsanseong (Pyongyang side)',
    '요령 요중·신민 일대(설)': 'Liaozhong / Xinmin, Liaoning (theory)', '요령 의현': 'Yixian, Liaoning', '하북 노룡현': 'Lulong, Hebei', '천진 계주구': 'Jizhou, Tianjin', '산동 청주시': 'Qingzhou, Shandong', '산동 제남시': 'Jinan, Shandong', '산동 제성시': 'Zhucheng, Shandong', '산동 임기시': 'Linyi, Shandong', '강소 연운항시': 'Lianyungang, Jiangsu', '강소 서주시': 'Xuzhou, Jiangsu', '강소 회안시': 'Huai’an, Jiangsu', '강소 양주시': 'Yangzhou, Jiangsu', '충북 단양·경북 영주 경계': 'Danyang / Yeongju border', '경북 문경 · 충북 충주 경계': 'Mungyeong / Chungju border', '경북 경주시': 'Gyeongju, North Gyeongsang', '경남 거창군': 'Geochang, South Gyeongsang', '경기 오산 독성산성 설(학설 대립)': 'Doksanseong, Osan (disputed)', '서울·경기 북한산': 'Bukhansan, Seoul / Gyeonggi', '강원 춘천시': 'Chuncheon, Gangwon', '경북 고령군': 'Goryeong, North Gyeongsang', '경남 김해시': 'Gimhae, South Gyeongsang', '경남 함안군': 'Haman, South Gyeongsang', '전북 익산시': 'Iksan, North Jeolla', '요령 단둥 봉황산성': 'Fenghuangshan, Dandong, Liaoning', '요령 요양시 연주성': 'Yanzhoucheng, Liaoyang, Liaoning', '요령 개주시 고력성': 'Gaoli Fortress, Gaizhou, Liaoning', '길림성 집안시': "Ji'an, Jilin", '요령 조양시': 'Chaoyang, Liaoning', '하북 진황도 산해관': 'Shanhaiguan, Qinhuangdao, Hebei', '평양시 대성구역': 'Taesong District, Pyongyang',
    '삼국왕': 'Samgukwang', '역사를 바꾸는 왕의 결단': 'The King Who Changes History', '금성': 'Geumseong', '사비': 'Sabi', '역사': 'Historical', '가상': 'Hypothetical', '일반': 'General', '[가상]': '[Hypothetical]'
  });
  I.rule('en', /^\?~(\d+)\(당 압송 후 사망\)$/, '?~$1 (died after being taken to Tang)');
  I.rule('en', /^(\d+)세기$/, '$1th century');
  I.rule('en', /^(고구려|백제|신라) (\d+)대 왕$/, '$2th King of $1');
  I.rule('en', /^(고구려|백제|신라) (\d+)대$/, '$2th ruler of $1');
})();

/* English — 역사 자료 문구 보강(2026-12-23): 장군 약력·지명 설명·군제·출전 기록·지휘관 메모·출처 표기 */
(function () {
  var I = SG.i18n;
  I.add('en', {
    /* 인물·직책·기관 이름 */
    '선덕왕': 'King Seondeok', '법흥왕': 'King Beopheung', '개루왕': 'King Gaeru', '아달라이사금': 'King Adalla', '김춘추': 'Kim Chunchu', '김법민': 'Kim Beopmin', '이근행': 'Li Jinxing', '사이메이': 'Empress Saimei',
    '백강': 'Baekgang', '웅진도독부': 'Ungjin Commandery', '안동도호부': 'Protectorate General to Pacify the East', '정병': 'Jeongbyeong', '덕솔': 'Deoksol', '대대로': 'Daedaero',
    '왕족': 'Royal kin', '권신': 'Powerful minister', '소장': 'Junior general', '대신': 'Minister', '관리': 'Official', '왜(일본)': 'Wa (Japan)',
    /* 지도 겹침·경로 이름 */
    '{n}년 {n}월 직전': 'Just before Month {2}, Year {1}', '{n}년 (백제 부흥운동기)': 'Year {n} (Baekje Restoration Movement)', '{n}년 (고구려 멸망 직후)': 'Year {n} (just after Goguryeo’s fall)', '{n}년 (나당전쟁 종료)': 'Year {n} (end of the Silla–Tang War)',
    '당 웅진 주둔지': 'Tang Ungjin garrison zone', '당 안동도호부(명목)': 'Tang Protectorate General to Pacify the East (nominal)', '당 웅진도독부(명목)': 'Tang Ungjin Commandery (nominal)', '당 안동도호부(요동)': 'Tang Protectorate General to Pacify the East (Liaodong)',
    '신라 육군 진군로': 'Silla army advance route', '신라 수군(법민)': 'Silla fleet (Beopmin)', '당 수군 진군로': 'Tang fleet route', '의자왕 피신': 'King Uija’s flight', '왜 수군 경로': 'Wa fleet route', '당 수군(백강)': 'Tang fleet (Baekgang)',
    '신라·당 육군(주류성)': 'Silla–Tang army (Juryuseong)', '김유신 군량 수송': 'Kim Yusin’s supply convoy', '당 이적군 진군로': 'Tang Li Ji army advance route', '신라군 평양 합류': 'Silla army joins at Pyongyang',
    '부소산성': 'Busosanseong', '몽촌토성': 'Mongchon Earthen Fortress', '금산군 진산면~완주 운주 경계(늘티·숯고개)': 'Geumsan Jinsan–Wanju Unju border (Neulti & Sutgogae passes)', '대전 서구·유성 방면 설': 'Daejeon Seo-gu / Yuseong theory', '전북 군산 쪽 설': 'Gunsan, North Jeolla theory',
    '동진강 하구설(주류성=위금암산성설과 연동)': 'Dongjin River estuary theory (tied to Juryuseong = Wigeumamsanseong)', '전북 부안 위금암산성(우금산성)': 'Wigeumamsanseong (Ugeumsanseong), Buan, North Jeolla', '충남 홍성 학성산성 등 설': 'Hakseongsanseong, Hongseong, South Chungcheong theory etc.',
    '양주 대모산성설': 'Yangju Daemosanseong theory', '대성산성': 'Daeseongsanseong', '환도산성': 'Hwandosanseong', '대석교 석붕산산성설': 'Dashiqiao Shipengshan fortress theory',
    /* 병종·편제 */
    '신라 육군': 'Silla army', '서당': 'Seodang', '수군 · 공성구 보유': 'Navy & siege equipment',
    '부병제 기반 정규 보병.': 'Regular infantry of the Fubing militia system.', '장군 직속 정예.': 'Elite troops under a general’s direct command.', '돌궐·거란 등 이민족 기병.': 'Cavalry of foreign peoples such as the Göktürks and Khitan.',
    '당군 노는 강력했다고 평가.': 'Tang crossbows are rated as powerful.', '충차·운제·포거 등.': 'Battering rams, cloud ladders, catapults and the like.', '병력·보급.': 'Troops and supplies.', '성 방어용 노와 포석.': 'Crossbows and stone-throwers for fortress defense.',
    '지방 호족이 거느린 병력.': 'Forces led by local clan chiefs.', '백강 전투 규모 수치는 사료 간 편차가 큼.': 'Figures for the scale of the Baekgang battle vary widely among sources.', '{n}년 이후 다자이후 일대 방어.': 'Defended the Dazaifu area from Year {n} on.',
    '{n}년 법민이 이끈 수군·덕물도 합류는 사실.': 'That the fleet led by Beopmin in Year {n} joined at Deongmuldo is a fact.', '{n}년 서해 도해, {n}년 백강 전투에 투입.': 'Crossed the Yellow Sea in Year {n}; committed to the Baekgang battle in Year {n}.',
    '능력치는 게임 추상화': 'Stats are a game abstraction',
    '{n}방(방령 {n}인=달솔급, 방 아래 군 단위 군장 {n}인=덕솔급), 방당 병력 {n}~{n}명(주서·북사 계열 전승)': '{1} bang (each led by a Dalsol-rank Bangnyeong; {3} Deoksol-rank commanders per county under each bang), {4}–{5} troops per bang (per the Zhou/Beishi tradition)',
    '중앙 {n}부, {n}관등(좌평~극우), 좌평 {n}인': 'Central government of {1} ministries, {2} ranks (Jwapyeong to Geukwoo), {3} Jwapyeong',
    '수군·무기 세부 편제는 사료 부족 — 상당 부분 추정': 'Naval and weapons organization is poorly documented — largely inferred',
    '{n}정({n}년 설치 이후 확충, 지방 주둔 상비군), 서당({n}·{n}·{n} 등 시기 이설, {n}서당으로 정비)': '{1} Jeong (expanded after founding in Year {2}; regional standing armies), Seodang (dates vary: {3}, {4}, {5}; reorganized into {6} Seodang)',
    '법당(軍役 보조 조직), 화랑도(정신적·인적 기반)': 'Beopdang (military-service support body), Hwarangdo (spiritual and human base)', '선부(船府, {n}·{n} 등 설치 연대 이설)': 'Seonbu (Naval Office; founding dates vary: {1}, {2})', '천보노(弩) — 구진천 {n}년 기록': 'Cheonbo-no crossbow — recorded under Gujincheon in Year {n}',
    '대막리지 연개소문 체제({n}~{n}), 막리지·대대로': 'Daemakriji Yeon Gaesomun regime ({1}–{2}); Makriji and Daedaero', '성(城) 중심 방어, 말갈·거란 등 이민족 부대 편입': 'Fortress-centered defense; units of Malgal, Khitan and other peoples incorporated', '조의선인(皂衣仙人) 등 무사 집단(사료 기록 한정적)': 'Warrior bands such as the Jouiseonin (records are limited)',
    '부병제(府兵制) 기반 징병, 번병(이민족 병력) 병용': 'Conscription under the Fubing system, with foreign auxiliaries (Fanbing)', '행군총관 체제(원정군 편성), 도행군대총관': 'Marching-commander system for expeditionary armies, with a Grand Commander-in-Chief of the route army', '수군·공성구 보유, {n}년 신구도행군 {n}만(사료 수치) 규모 전승': 'Fielded a navy and siege gear; the Sinku route army of Year {1} is recorded at {2}0k (source figure)',
    '국조·반조 등 지방 호족 병력 동원': 'Mobilized forces of local chiefs such as the Kunitsuko and Agatanushi', '{n}년 백촌강 전투에 약 {n}명(천지 {n}년 {n}월 기사) 규모 전승': 'About {2} men are recorded at the Baekchon River battle of Year {1} (Tenji, Year {3}, month {4})', '백강 패전 후 방인(防人)·수성(水城)·봉화 등 방어체제 정비': 'After the Baekgang defeat, built up defenses: sakimori guards, water-fortresses and signal fires',
    /* 지휘관 메모(군사 회의 창에 나옴) */
    '대막리지. {n}년 사수에서 당군 격파': 'Daemakriji. Defeated the Tang army at the Sa River in Year {n}', '{n}년 평양성 최후 항전': 'Last stand at Pyongyang in Year {n}', '연개소문의 맏아들': 'Eldest son of Yeon Gaesomun',
    '{n}년 황산벌 결사대 {n}천': 'Led {2}k death-or-glory troops at Hwangsanbeol in Year {1}', '{n}~{n}년 신라 서부 공략': 'Campaigns against western Silla, {1}–{2}', '달솔. 뒤에 부흥군을 이끎': 'Dalsol. Later led the restoration army',
    '{n}년 칠중성에서 고구려군 격퇴': 'Drove back the Goguryeo army at Chiljungseong in Year {n}', '{n}년 백제 {n}성 공취, {n}년 비담의 난 진압': 'Took {2} Baekje fortresses in Year {1}; put down Bidam’s revolt in Year {3}',
    '{n}년 대장군으로 황산벌 돌파': 'Broke through Hwangsanbeol as Grand General in Year {n}', '{n}년 좌장군': 'Left General, Year {n}', '{n}년 우장군': 'Right General, Year {n}', '당 수군과 함께 덕물도로 옴': 'Came to Deongmuldo with the Tang fleet',
    '{n}년 대당대총관': 'Grand Commander against Tang, Year {n}', '여러 차례 당을 오간 왕의 아우': 'The king’s younger brother, who went to Tang many times', '{n}년 석성 전투에서 당군 격파': 'Defeated the Tang army at the Battle of Seokseong in Year {n}',
    /* 장군 약력 */
    '{n}년 정예 {n}만으로 북도를 지킨 왕의 아우': 'The king’s younger brother who held the northern route with {2}0k elite troops in Year {1}', '{n}년 전연군과 싸우다 전사한 장수': 'General killed fighting the Former Yan army in Year {n}', '{n}년 살수에서 수의 별동대를 무너뜨림': 'Crushed Sui’s detached force at the Salsu River in Year {n}',
    '{n}년 평양성에서 수 수군을 유인해 격파': 'Lured in and destroyed the Sui fleet at Pyongyang in Year {n}', '{n}년 병마원수로 전하는 인물 [전승]': 'Said to have served as Supreme Commander in Year {n} [tradition]', '{n}년 안시성을 지켜 냄. 이름은 후대 전승': 'Held Ansiseong in Year {n}. The name is a later tradition',
    '{n}년 주필산 전투의 지휘관': 'Commander at the Battle of Jupilsan in Year {n}', '{n}년 치양에서 고구려군 {n}천을 벰': 'Cut down {2}k Goguryeo troops at Chiyang in Year {1}', '추격을 멈추라 간한 장군': 'The general who urged halting the pursuit', '남방 경략을 이끈 장수 [일본서기]': 'General who led the southern campaigns [Nihon Shoki]',
    '상좌평. {n}년 신라에 구원을 청함': 'Sangjwapyeong. Asked Silla for aid in Year {n}', '문주를 호위해 남쪽으로 간 신하': 'Retainer who escorted Munju south', '{n}년 관산성 공격을 주도(뒤의 위덕왕)': 'Led the attack on Gwansanseong in Year {n} (later King Widuk)', '{n}년 오곡 벌판에서 고구려군과 싸움': 'Fought the Goguryeo army on the Ogok plain in Year {n}',
    '{n}년 대야성 함락': 'Fall of Daeyaseong in Year {n}', '{n}년 왕의 아우들을 구해 온 충신': 'Loyal retainer who rescued the king’s younger brothers in Year {n}', '왜에서 돌아온 왕의 아우': 'The king’s younger brother, back from Wa', '{n}년 도살성·금현성, {n}년 대가야 정벌': 'Took Dosalseong and Geumhyeonseong in Year {1}; conquered Dae Gaya in Year {2}',
    '{n}년 죽령 이북 {n}군 점령': 'Seized {2} districts north of Jungnyeong in Year {1}', '{n}년 신주 군주. 관산성 승전': 'Governor of Sinju in Year {n}. Victory at Gwansanseong', '{n}년 대가야 성문을 먼저 깨뜨린 화랑': 'The Hwarang who first broke the Dae Gaya gate in Year {n}', '{n}년 옥문곡 전투에 나선 장군': 'General at the Battle of Okmungok in Year {n}',
    '{n}년 매소성 전투에서 공을 세움': 'Distinguished himself at the Battle of Maesoseong in Year {n}', '{n}년 기벌포에서 당 수군과 {n}번 싸워 이김': 'Won {2} battles against the Tang fleet at Gibeolpo in Year {1}', '{n}년 천성에서 설인귀를 격파': 'Defeated Xue Rengui at Cheonseong in Year {n}',
    '무왕의 맏아들. {n}년 신라 대야성 등 {n}여 성 공략, 말년 정국 혼란. {n}년 사비성 함락 후 웅진으로 피신했다가 항복, 당으로 압송.': 'Eldest son of King Mu. Took Silla’s Daeyaseong and over {2} other fortresses in Year {1}; politics grew chaotic late in his reign. After Sabi fell in Year {3} he fled to Ungjin, surrendered, and was taken to Tang.',
    '의자왕의 향락을 극간하다 투옥되어 옥사. 죽기 전 "육지는 탄현, 수군은 기벌포를 막으라"는 유언 상소를 올렸다고 전한다.': 'Fiercely remonstrated against King Uija’s revelry and died in prison. Before dying he is said to have sent a last memorial: “Block Tanhyeon by land and Gibeolpo by sea.”',
    '죄를 입어 고마미지현에 유배. {n}년 의자왕이 대책을 묻자 탄현·백강 봉쇄와 지구전을 건의했으나 대신들이 반대.': 'Exiled to Gomamiji County for an offense. When King Uija asked for a plan in Year {n}, he advised sealing Tanhyeon and the Baekgang and fighting a long war, but the ministers objected.',
    '{n}년 어전회의에서 당군을 먼저 치자고 주장. 이전 윤충 휘하로 대야성 전역 등에 참여한 것으로 전한다.': 'Argued at the Year {n} court council for striking the Tang army first. Earlier he is said to have served under Yunchung in campaigns such as Daeyaseong.',
    '{n}년 회의에서 당군은 멀리서 와 오래 버티기 어려우니 지연하고 신라를 먼저 치자는 안을 낸 인물로 전한다.': 'Said to have proposed at the Year {n} council that, since the Tang army came from afar and could not hold out long, they should delay and strike Silla first.',
    '{n}년 결사대 {n}천으로 황산벌에서 신라군 {n}만(사료 수치)을 상대해 네 차례 막아냈으나 패전·전사. 출전 전 처자를 직접 베었다는 일화가 전한다.': 'In Year {1} he faced {3}0k Silla troops (source figure) at Hwangsanbeol with {2}k death-or-glory troops, held four times, then was defeated and killed. A story says he slew his own wife and children before the march.',
    '의자왕의 아들. {n}년 당에 압송된 뒤 당에서 관직(사농경)을 받고 이후 웅진도독이 되었다.': 'Son of King Uija. After being taken to Tang in Year {n}, he received an office there (Minister of Agriculture) and later became Governor of Ungjin.',
    '의자왕 태자로 전하나 사료마다 태자 융·효의 관계 기술이 엇갈린다. {n}년 사비성 함락 시 항복.': 'Said to be King Uija’s crown prince, though sources differ on how Crown Princes Yung and Hyo relate. Surrendered when Sabi fell in Year {n}.',
    '사비성 포위 때 스스로 왕을 칭하고 성을 지켰으나 태자 융의 아들 문사가 항복하자 병사들이 따라 나가 무너졌다.': 'During the siege of Sabi he proclaimed himself king and held the city, but when Crown Prince Yung’s son Munsa surrendered, the soldiers followed him out and the defense collapsed.',
    '태자 융의 아들. 사비성 포위 때 먼저 성문을 나가 항복해 부여태 측 결속을 깼다고 전한다.': 'Son of Crown Prince Yung. During the siege of Sabi he is said to have left the gate first and surrendered, breaking the unity of Buyeo Tae’s side.',
    '웅진방 장군으로서 의자왕을 사로잡아 당에 항복했다고 알려진다(묘지명 기록). 당에서 좌위위대장군 등을 지냈다.': 'Known as the Ungjin-region general who seized King Uija and surrendered to Tang (epitaph record). Served in Tang as Left Guard General and other posts.',
    '백제 종실 출신 무장. 도침과 주류성에서 거병, 왜에 있던 부여풍을 왕으로 옹립하나 이후 내분 끝에 풍에게 살해된다.': 'Warrior of Baekje’s royal kin. Rose with Dochim at Juryuseong and enthroned Buyeo Pung, then in Wa, as king, but after infighting was killed by Pung.',
    '승려로서 부흥군을 이끌었으나 복신과 다투어 복신에게 살해되었다.': 'A monk who led the restoration army but quarreled with Boksin and was killed by him.',
    '백제 서부 출신 장군. {n}년 당에 항복했다가 임존성에서 부흥운동에 가담, 이후 당에 귀순해 당나라 장군으로 활약.': 'General from western Baekje. Surrendered to Tang in Year {n}, joined the restoration movement at Imjonseong, then submitted to Tang again and served as a Tang general.',
    '흑치상지와 함께 임존성에서 부흥군을 이끌다 당에 귀순한 장수.': 'General who led the restoration army at Imjonseong with Heukchi Sangji, then submitted to Tang.', '임존성을 끝까지 지키다 {n}년 말 성이 함락되자 고구려로 달아났다.': 'Held Imjonseong to the end and fled to Goguryeo when the fortress fell late in Year {n}.',
    '의자왕의 아들로 왜에 인질로 체류하다 {n}년 귀국해 왕으로 추대. {n}년 백강 패전 후 고구려로 달아났고 당에서 영남 유배.': 'Son of King Uija, held as a hostage in Wa; returned in Year {1} and was enthroned. After the defeat at Baekgang in Year {2} he fled to Goguryeo and was later exiled by Tang to Lingnan.',
    '{n}년 대야성 패전 후 고구려·왜·당을 오가며 동맹을 모색, {n}년 당과의 군사동맹을 이끌었다. {n}년 즉위.': 'After the loss of Daeyaseong in Year {1} he traveled between Goguryeo, Wa and Tang seeking alliances, and brokered a military alliance with Tang in Year {2}. Enthroned in Year {3}.',
    '가야계 후손. {n}년 황산벌 전투를 총지휘하고 {n}~{n}년 전쟁에서 신라군을 이끌었다.': 'Descendant of the Gaya line. Commanded the Battle of Hwangsanbeol in Year {1} and led the Silla army in the wars of {2}–{3}.',
    '{n}년 태자로서 수군을 이끌고 덕물도에서 소정방과 합류. {n}년 즉위.': 'As crown prince in Year {1} he led the fleet and joined Su Dingfang at Deongmuldo. Enthroned in Year {2}.',
    '무열왕의 아들. 당에 오래 머물며 당·신라 연락을 맡았고 {n}년 이후 당군과 협력 작전.': 'Son of King Muyeol. Stayed long in Tang as the Tang–Silla liaison and, from Year {n}, ran joint operations with the Tang army.',
    '황산벌에서 아들 관창을 선봉으로 내보내 사기를 높였다.': 'At Hwangsanbeol he sent his son Gwanchang to the vanguard to raise morale.', '황산벌 전투에서 아들 반굴을 내보내 군의 사기를 끌어올렸다고 전한다.': 'At Hwangsanbeol he is said to have sent his son Bangul forward to lift the army’s morale.',
    '{n}년 약속 기일에 늦어 소정방이 문책(군령으로 목을 베려 함)하려 하자 김유신이 반발했다는 일화의 대상.': 'The man at the center of an anecdote: in Year {n} Su Dingfang tried to punish him (by military law, beheading) for missing the appointed date, and Kim Yusin protested.',
    '김흠순의 아들. 황산벌에서 홀로 적진에 돌격해 전사.': 'Son of Kim Heumsun. Charged the enemy lines alone at Hwangsanbeol and was killed.', '{n}세 화랑. 계백에게 사로잡혔다 풀려난 뒤 다시 돌격하다 죽었고, 이 일이 신라군의 사기를 끌어올렸다.': 'Hwarang aged {n}. Captured by Gyebaek and released, he charged again and died, which lifted the Silla army’s morale.',
    '김유신 휘하 장군으로 알려진 인물.': 'Known as a general under Kim Yusin.', '진덕·무열·문무 시대 장군. 군직을 지내며 고구려·백제 정벌에 참여.': 'General of the Jindeok, Muyeol and Munmu eras. Held military posts and took part in the campaigns against Goguryeo and Baekje.',
    '선덕여왕 말 비담의 난 진압에 관여한 원로 장군. 진덕왕 사후 섭정 대상으로 거론되었으나 춘추에게 양보했다고 전한다.': 'Veteran general who helped put down Bidam’s revolt at the end of Queen Seondeok’s reign. Mentioned as a regent candidate after Queen Jindeok’s death but said to have yielded to Chunchu.',
    '{n}년 소정방에게 백제 정벌을 명했다.': 'In Year {n} he ordered Su Dingfang to conquer Baekje.', '{n}년 백제 정벌군 총사령관. 사비성을 함락하고 의자왕을 압송했다.': 'Commander-in-chief of the Baekje expedition in Year {n}. Took Sabi and brought King Uija to Tang.',
    '{n}년 이후 사비성에 남아 당군을 지휘, 부흥군에 포위되었다 구원을 받았다.': 'Stayed in Sabi from Year {n} commanding the Tang army; was besieged by the restoration army and then relieved.', '{n}년 백강에서 왜·백제 연합군을 격파한 지휘관이자 부흥운동 진압의 핵심 인물.': 'Commander who defeated the Wa–Baekje allied force at Baekgang in Year {n} and a key figure in crushing the restoration movement.',
    '{n}년 증원군을 이끌고 와 유인궤와 합류했다.': 'Came with reinforcements in Year {n} and joined Liu Rengui.', '{n}년 웅진도독에 임명되었으나 부임 중 사망했다.': 'Appointed Governor of Ungjin in Year {n} but died on the way to his post.',
    '백제 정벌 관련 당 장수(세부 사적은 불분명).': 'Tang general connected with the conquest of Baekje (details unclear).', '고구려 전쟁에 공을 세운 당 장수. {n}년대 이후 신라와의 전쟁에도 투입.': 'Tang general distinguished in the Goguryeo wars. Also committed to the war against Silla from the {n}s on.',
    '{n}년 평양성 함락을 지휘한 당의 원수.': 'Tang marshal who commanded the fall of Pyongyang in Year {n}.', '백제 구원 군을 일으키려 규슈로 이동했다가 {n}년 아사쿠라궁에서 사망.': 'Moved to Kyushu to raise a relief army for Baekje and died at the Asakura palace in Year {n}.',
    '백강 패전 후 다자이후 수성, 방인·봉화 등 방어체제를 정비하고 {n}년 오미로 천도.': 'After the Baekgang defeat he fortified Dazaifu, built up sakimori and signal-fire defenses, and moved the capital to Omi in Year {n}.', '동북 원정 경험의 수군 장군으로 백제 구원군 후속 병력에 참여했다고 전한다.': 'A naval general with northeastern-campaign experience, said to have joined the follow-up forces of the Baekje relief army.',
    '{n}년 부여풍을 호송한 후속 병력과 함께 도해, 백강 전투 근처에서 전사했다고 전한다.': 'Crossed the sea in Year {n} with the follow-up force escorting Buyeo Pung and is said to have died near the Baekgang battle.', '{n}년 전군을 이끌고 신라 정벌에 나섰다고 일본서기가 전한다.': 'The Nihon Shoki says he led the whole army to attack Silla in Year {n}.',
    '백제 구원군 장수(상세 미상). ※발음·한자 표기는 사료·번역에 따라 다름.': 'General of the Baekje relief army (details unknown). Note: pronunciation and kanji vary by source and translation.', '백제 구원군 지휘관의 한 사람으로 {n}년 백강에서 전사.': 'One of the relief-army commanders; killed at Baekgang in Year {n}.',
    '{n}년 정변으로 영류왕을 제거하고 보장왕을 옹립, 대막리지로 실권을 장악하고 당에 맞섰다.': 'Removed King Yeongnyu in a coup in Year {n}, enthroned King Bojang, and seized real power as Daemakriji to stand against Tang.', '연개소문에 의해 옹립. {n}년 평양성 함락 때 당에 항복.': 'Enthroned by Yeon Gaesomun. Surrendered to Tang when Pyongyang fell in Year {n}.',
    '연개소문의 맏아들. 아버지 사후 동생들과 권력 다툼 끝에 당에 투항해 침공의 길잡이가 되었다.': 'Eldest son of Yeon Gaesomun. After his father’s death he lost a power struggle with his brothers, went over to Tang, and became the invaders’ guide.', '형 남생을 몰아내고 실권을 쥐어 당군에 항전했다. 평양성 함락 후 유배.': 'Drove out his elder brother Namsaeng, took real power and resisted the Tang army. Exiled after Pyongyang fell.',
    '연개소문의 아들. 평양성 말기 보장왕과 함께 항복.': 'Son of Yeon Gaesomun. Surrendered with King Bojang at the end of the siege of Pyongyang.', '연개소문의 동생. {n}년 {n}성 {n}호를 이끌고 신라에 투항.': 'Younger brother of Yeon Gaesomun. Defected to Silla in Year {1} bringing {2} fortresses and {3} households.'
  });
})();

/* English — 지명 설명(note)과 출처(src) 보강(2026-12-23) */
(function () {
  var I = SG.i18n;
  I.add('en', {
    '{n}년 천도한 백제 말기 수도. 부소산성(북)·나성(외곽). {n} 함락.': 'Capital of late Baekje, moved here in Year {1}. Busosanseong (north) and the outer Naseong wall. Fell in {2}.',
    '{n}~{n} 수도, 의자왕 피신처({n}), 이후 당 웅진도독부 치소. {n}방의 북방성.': 'Capital {1}–{2}; King Uija’s refuge ({3}); later seat of Tang’s Ungjin Commandery. Northern fortress of the {4} bang.',
    '{n}년 이전 백제 수도. 풍납토성=하남위례성설 유력, 몽촌토성 병존.': 'Baekje’s capital before Year {n}. Pungnap Earthen Fortress = Hanam Wirye is the leading theory, with Mongchon Earthen Fortress alongside.',
    '사비 남서 방어 거점. {n} 이후 부흥군 거점 중 하나, {n} 신라가 공격.': 'Southwestern defense post of Sabi. One of the restoration bases after {1}; attacked by Silla in {2}.',
    '{n}~{n} 나당전쟁 때 신라가 공략(석성 전투).': 'Assaulted by Silla in the Silla–Tang War, {1}–{2} (Battle of Seokseong).',
    '{n}.{n}~{n} 계백 {n}천 vs 김유신 {n}만. 반굴·관창 일화.': '{1}.{2}–{3}: Gyebaek’s {4}k vs Kim Yusin’s {5}0k. The Bangul and Gwanchang episodes.',
    '성충·흥수가 방어를 건의한 신라군 진입로. 비정지 학설 대립.': 'Silla army’s approach route that Seongchung and Heungsu urged defending. The exact site is disputed.',
    '성충·흥수가 방어 건의. {n} 당 수군 상륙, {n} 신라가 당 수군 격파.': 'Defense urged by Seongchung and Heungsu. Tang fleet landed in {1}; Silla beat the Tang fleet in {2}.',
    '{n}.{n}~{n} 왜·부흥군 vs 당·신라 수군. 금강 하구설이 다수, 동진강설 존재.': '{1}.{2}–{3}: Wa and restoration army vs the Tang and Silla fleets. Most favor the Geum River estuary; a Dongjin River theory also exists.',
    '복신·도침·풍의 부흥군 본거지, {n} 함락. 비정지 학설 대립.': 'Base of the restoration army of Boksin, Dochim and Pung; fell in {n}. The exact site is disputed.',
    '흑치상지·지수신의 부흥군 최후 거점, {n} 함락.': 'Last stronghold of the restoration army of Heukchi Sangji and Jisusin; fell in {n}.',
    '{n}방 중 동방성. 위치 미확정.': 'Eastern fortress of the {n} bang. Location unconfirmed.', '{n}방 중 중방성. 고사부리=고부.': 'Central fortress of the {n} bang. Gosabuli = Gobu.', '{n}방 중 남방성(구지하성) 비정 후보. 확정 아님.': 'Candidate site for the southern fortress (Gujihaseong) of the {n} bang. Not confirmed.',
    '{n} 신라군이 공격 실패(복신군 승). 위치 불명.': 'Silla’s attack failed in {n} (Boksin’s army won). Location unknown.', '흥수가 유배되어 있던 곳(『삼국사기』 의자왕 {n}년).': 'Where Heungsu was in exile (Samguk Sagi, King Uija, Year {n}).',
    '신라 수도. 월성(반월성)·첨성대·황룡사.': 'Silla’s capital. Wolseong (Banwolseong), Cheomseongdae and Hwangnyongsa.', '{n} 백제 윤충에 함락(김품석 사망). 서부 전선 요충.': 'Fell to Baekje’s Yunchung in {n} (Kim Pumseok died). A key post on the western front.',
    '{n} 성왕 전사 전투지. 신라군 서진로.': 'Site of the battle where King Seong was killed in {n}. Silla army’s westward route.', '신라 중서부 거점·군수 기지.': 'Silla’s central-western base and supply depot.', '신라 낙동강 중류 거점.': 'Silla’s mid-Nakdong River base.',
    '신라 → 백제 중부로 넘어가는 통로(추정 진군로).': 'Passage from Silla into central Baekje (presumed march route).', '신라 서쪽 집결·진군 거점.': 'Silla’s western assembly and march-off base.', '신라 한강 방면 군단 본영. {n} 김유신 군 출발 후 합류 지점.': 'Headquarters of Silla’s Han River corps. Rendezvous point after Kim Yusin’s army set out in {n}.',
    '신라의 서해 대중국 교통항. 법민 수군 출항지({n}).': 'Silla’s Yellow Sea port for traffic with China. Departure point of Beopmin’s fleet ({n}).', '{n} 소정방 수군과 김법민 수군 합류지.': 'Where Su Dingfang’s fleet and Kim Beopmin’s fleet joined in {n}.', '신라 중원경 전신. 남한강 거점.': 'Forerunner of Silla’s Jungwongyeong. A South Han River base.', '신라 동북 거점.': 'Silla’s northeastern base.',
    '한강 요충. 고구려-신라-백제 쟁탈지.': 'Key point on the Han River, contested by Goguryeo, Silla and Baekje.', '임진강 남안. 신라의 대고구려 최전선.': 'South bank of the Imjin River. Silla’s front line against Goguryeo.', '{n} 신라가 당 이근행 군 격파. 연천설·양주 대모산성설.': 'Silla defeated Tang’s Li Jinxing army in {n}. Yeoncheon theory and Yangju Daemosanseong theory.',
    '임진강 북안 고구려 성. {n} 호로하 전투 관련.': 'Goguryeo fortress on the north bank of the Imjin River. Linked to the Horo River battle of {n}.', '{n}년 이래 고구려 수도. {n} 나당연합군 함락.': 'Goguryeo’s capital since Year {1}. Fell to the Silla–Tang allied army in {2}.', '고구려 옛 수도(~{n}). 압록강 북안.': 'Goguryeo’s old capital (until {n}). North bank of the Yalu River.',
    '고구려 서방 최대 거점. {n} 당 태종 공략.': 'Goguryeo’s largest western stronghold. Assaulted by Emperor Taizong of Tang in {n}.', '요동 방면 북쪽 거점. {n} 이적이 함락, {n} 안동도호부 이전지.': 'Northern base on the Liaodong side. Taken by Li Ji in {1}; site to which the Protectorate General moved in {2}.', '{n} 당 태종 격퇴. 해성설·대석교설.': 'Repelled Emperor Taizong of Tang in {n}. Haicheng theory and Dashiqiao theory.',
    '요동반도 남단 해안 요충.': 'Coastal stronghold at the southern tip of the Liaodong Peninsula.', '동해안 북부 거점. {n}~ 신라 진출, 후 고구려 회복.': 'Northern east-coast base. Silla advanced here from {n}; Goguryeo later regained it.', '고구려 북방 거점. {n}~{n} 설인귀 공략.': 'Goguryeo’s northern base. Attacked by Xue Rengui, {1}–{2}.',
    '{n} 소정방 수군 출항지.': 'Departure port of Su Dingfang’s fleet in {n}.', '당의 대고구려·신라 항로 출발항.': 'Tang’s departure port for sea routes to Goguryeo and Silla.', '산동반도 동단. 황해 횡단 기점.': 'Eastern tip of the Shandong Peninsula. Starting point for crossing the Yellow Sea.', '당의 요서 거점. 거란 접경.': 'Tang’s Liaoxi base. Borders the Khitan.', '당 수도(지도 밖).': 'Tang’s capital (off the map).', '당 동도(지도 밖).': 'Tang’s eastern capital (off the map).',
    '{n}~{n} 왜 파병군 집결·출항항.': 'Assembly and departure port of Wa’s expeditionary army, {1}–{2}.', '{n} 사이메이 천황 임시 궁, {n}월 사망.': 'Temporary palace of Empress Saimei in {1}; she died in month {2}.', '{n}~{n} 미즈키·오노성 축조(백강 패전 후 방비).': 'Mizuki and Ōno fortresses built {1}–{2} (defense after the Baekgang defeat).', '왜-한반도 항로 중간 기착지.': 'Stopover on the sea route between Wa and the peninsula.', '항로 중간 기착지.': 'Stopover on the sea route.',
    '왜 수군 출항항(오사카만).': 'Departure port of Wa’s fleet (Osaka Bay).', '왜 왕궁 소재지.': 'Seat of Wa’s royal palace.', '{n} 천도지.': 'Site of the capital move in {n}.', '{n}~{n} 백제·신라와 교류. 도읍 위치 불명(제주시 일대 추정).': 'Had exchanges with Baekje and Silla, {1}–{2}. Capital location unknown (presumed around Jeju City).',
    '삼국 쟁탈의 중심 하천.': 'The central river contested by the Three Kingdoms.', '웅진·사비를 잇는 백제 대동맥. 하류=백강.': 'Baekje’s main artery linking Ungjin and Sabi. Its lower course is the Baekgang.', '신라 서부 경계 하천.': 'River on Silla’s western border.', '백제-신라 남부 경계.': 'Southern Baekje–Silla boundary.', '신라-고구려 국경 하천.': 'River forming the Silla–Goguryeo border.',
    '평양을 끼고 흐름.': 'Flows past Pyongyang.', '고구려-당 국경 하천.': 'River forming the Goguryeo–Tang border.', '{n} 살수대첩 하천.': 'River of the great Salsu victory of {n}.', '한반도 북방 최고봉.': 'Highest peak of the northern peninsula.', '백제-신라 남부 경계 산지.': 'Mountain range on the southern Baekje–Silla boundary.',
    '수·당이 요하 서쪽에 둔 전진 기지. 고구려 원정의 군량 집결지.': 'Forward base set up by Sui and Tang west of the Liao River. Supply depot for the Goguryeo campaigns.', '요서의 군. 영주와 요하 사이의 길목.': 'A commandery of Liaoxi. The route between Yingzhou and the Liao River.', '하북에서 요서로 나가는 관문 고을. 북평군.': 'Gateway town from Hebei to Liaoxi. Beiping Commandery.',
    '유주 동쪽의 큰 고을. 하북 북부의 군사 거점.': 'Large town east of Youzhou. Military base of northern Hebei.', '산동의 중심 고을. 북해군.': 'Central town of Shandong. Beihai Commandery.', '황하 하류의 큰 고을. 제남군.': 'Large town on the lower Yellow River. Jinan Commandery.', '산동 남쪽 해안의 고을. 고밀군.': 'Town on Shandong’s southern coast. Gaomi Commandery.',
    '산동과 회북을 잇는 고을. 낭야군.': 'Town linking Shandong and northern Huai. Langya Commandery.', '황해에 면한 항구 고을. 동해군.': 'Port town facing the Yellow Sea. Donghai Commandery.', '남북을 잇는 요충. 팽성군.': 'Key point linking north and south. Pengcheng Commandery.', '회수와 운하가 만나는 항구. 신라·일본 사절이 드나든 길목.': 'Port where the Huai River meets the canal. A route used by Silla and Japanese envoys.',
    '대운하와 장강이 만나는 천하의 부유한 고을. 수 양제가 머물던 강도.': 'Wealthy town where the Grand Canal meets the Yangtze. Jiangdu, where Emperor Yang of Sui stayed.', '신라와 고구려의 국경 고개. {n}년 고구려가 "죽령 이북 땅"의 반환을 요구함.': 'Border pass between Silla and Goguryeo. In Year {n} Goguryeo demanded the return of “the land north of Jungnyeong.”',
    '한강 상류와 낙동강 상류를 잇는 고개. 신라 아달라왕 {n}년({n}) 개통 기사.': 'Pass linking the upper Han and upper Nakdong rivers. Recorded as opened in Year {1} ({2}) of Silla’s King Adalla.', '서라벌 동쪽 산성. {n}년 비담이 이곳에 주둔해 월성과 대치.': 'Mountain fortress east of Seorabeol. Bidam camped here in Year {n}, facing Wolseong.',
    '신라 서쪽 변경의 산성. 가야·백제 방면을 막는 거점.': 'Mountain fortress on Silla’s western frontier. A post guarding the Gaya and Baekje side.', '{n}년 고구려·예가 공격하자 신라 주진이 구원한 성. 한강 이북설과 오산설이 갈린다.': 'Fortress that Silla’s regional garrison relieved when Goguryeo and Ye attacked in Year {n}. Theories split between north of the Han River and Osan.',
    '한강 북쪽의 산성. 백제·고구려·신라가 차례로 차지한 요충. 문무왕 {n}년({n}) 신라가 쌓았다는 기사도 있음.': 'Mountain fortress north of the Han River, held in turn by Baekje, Goguryeo and Silla. One account says Silla built it in Year {1} ({2}) of King Munmu.', '강원 내륙 거점. 신라 선덕왕·문무왕 대에 주(州)로 편제.': 'Inland Gangwon base. Organized as a province (ju) under Silla’s Seondeok and Munmu.',
    '고령 지산동 고분군이 있는 가야 맹주. {n}년 신라 이사부·사다함에게 병합.': 'Gaya’s leading power, with the Goryeong Jisan-dong tombs. Annexed by Silla’s Isabu and Sadaham in Year {n}.', '{n}년 구형왕이 신라에 항복한 가야 소국.': 'Gaya state whose King Guhyeong surrendered to Silla in Year {n}.', '{n}세기 가야 연맹의 한 축. 일본서기에 자주 등장.': 'One pillar of the Gaya confederacy in the {n}th century. Often appears in the Nihon Shoki.',
    '무왕 대 미륵사·왕궁 조성. {n}년 신라가 고구려 안승을 이곳에 두었다고 전함.': 'Mireuksa temple and a royal palace were built here under King Mu. Said to be where Silla placed Goguryeo’s Anseung in Year {n}.', '압록강 방면 고구려의 대형 산성. 당군이 우회로로 노린 성.': 'Large Goguryeo mountain fortress on the Yalu side. The fortress the Tang army aimed at by a detour.', '{n}년 이세적·당군에게 함락된 요동 방어선의 성.': 'Fortress on the Liaodong defensive line that fell to Li Shiji and the Tang army in Year {n}.',
    '{n}년 당군이 공격한 성. 요동 남쪽의 요충.': 'Fortress attacked by the Tang army in Year {n}. Key point in southern Liaodong.', '{n}년 전연 모용황이 함락한 고구려 위기의 성.': 'Goguryeo fortress at the center of the crisis when Former Yan’s Murong Huang took it in Year {n}.', '전연의 도읍. {n}년 고구려 침공의 출발점.': 'Capital of Former Yan. Starting point of the invasion of Goguryeo in Year {n}.', '{n}년 영양왕이 말갈군 {n}만을 거느리고 먼저 공격한 수나라 쪽 관문.': 'Sui-side pass that King Yeongyang attacked first in Year {1}, leading {2}0k Malgal troops.',
    '장안성 이전 평양 일대 고구려의 중심 산성.': 'Goguryeo’s central mountain fortress around Pyongyang before the move to Jang’an Fortress.',
    '{n}년 마천성을 중수한 기록이 있습니다.': 'There is a record of Macheonseong being repaired in Year {n}.', '의자왕은 {n}·{n}·{n}·{n}·{n}·{n}년에 {rival}를 공격했습니다.': 'King Uija attacked {rival} in the years {1}, {2}, {3}, {4}, {5} and {6}.',
    '백제본기: {n}~{n}년 거의 매년 정월 {great}에 입조했습니다.': 'Baekje Annals: from Year {1} to {2}, nearly every year in the first month, he paid court to {great}.', '실제로는 {rival}와 화친 시도 기록이 없고, {rival} 사신 김법민이 성 반환을 요구한 기사가 {n}년에 있습니다.': 'In reality there is no record of an attempt to make peace with {rival}; instead there is an entry from Year {n} of {rival}’s envoy Kim Beopmin demanding the return of fortresses.',
    '{n}년 {great} 고종이 새서로 {rival}에서 빼앗은 성의 반환을 권고했습니다(백제는 따르지 않음).': 'In Year {n}, Emperor Gaozong of {great} urged by a sealed letter that the fortresses taken from {rival} be returned (Baekje did not comply).', '{n}년 {ally}와 화친하고 {rival} 당항성을 공격, {n}년 {ally}·말갈과 함께 {rival}를 공격했습니다.': 'In Year {1} he made peace with {ally} and attacked {rival}’s Danghangseong; in Year {2} he attacked {rival} together with {ally} and Malgal.',
    '{n}년 {n}월 {far}와 통호했다는 기록이 있습니다.': 'There is a record of relations opened with {far} in month {2} of Year {1}.', '{n}관등과 {n}부 제도는 {cap} 시기 백제에 있었던 것으로 전하며, 이를 정비하는 행위는 가상입니다.': 'The {1}-rank and {2}-ministry systems are said to have existed in Baekje in the {cap} period; reorganizing them here is hypothetical.',
    '실제로 백제는 {n}년 웅진, {n}년 사비로 천도했고 신라·고구려도 도읍을 옮긴 사례가 있습니다.': 'In fact Baekje moved its capital to Ungjin in Year {1} and to Sabi in Year {2}, and Silla and Goguryeo also have cases of moving theirs.', '백제의 요서 경략설은 학설일 뿐 {n}세기에는 사료 근거가 없습니다.': 'The theory of Baekje’s conquest of Liaoxi is only a theory; there is no source basis for it in the {n}th century.',
    '백제본기: 즉위 {n}년 순행 후 죄수 용서, {n}년 융을 태자로 삼고 대사면.': 'Baekje Annals: in Year {1} of the reign, after a royal tour he pardoned prisoners; in Year {2} he made Yung crown prince and proclaimed a general amnesty.', '일본서기 계열에 즉위 초 왕족·유력자 추방 전승이 있으나 삼국사기에는 없어 단정할 수 없습니다.': 'The Nihon Shoki tradition has a story of royals and powerful men being expelled early in the reign, but the Samguk Sagi lacks it, so it cannot be asserted.',
    '{n}년 태자궁을 사치스럽게 손질하고 망해정을 세웠다는 기록이 있습니다.': 'There is a record that in Year {n} he lavishly refurbished the crown prince’s palace and built the Manghaejeong pavilion.', '백제본기 {n}년 봄: 크게 가물어 백성이 굶주렸다는 기사. (이 이벤트의 발생 연도는 매번 다릅니다)': 'Baekje Annals, spring of Year {n}: a great drought left the people hungry. (The year this event occurs differs each time.)',
    '백제본기 {n}년 {n}월: 천둥이 치고 얼음이 얼지 않았다는 재이 기사.': 'Baekje Annals, month {2} of Year {1}: a portent entry about thunder and no ice forming.', '백제본기 {n}년 {n}월: 붉은 말이 북악 오함사에 들어가 울다 죽었다는 기사. 사관이 멸망의 복선으로 배치한 서술입니다.': 'Baekje Annals, month {2} of Year {1}: a red horse entered Ohamsa on Bugak, cried and died. The historians placed this as a foreshadowing of the fall.',
    '{n}년 왕자 융을 태자로 삼은 기록이 있으며, {n}년 사료에는 둘째 아들 태가 {cap}에서 자립하는 대목이 있습니다.': 'There is a record of Prince Yung being made crown prince in Year {1}, and a passage in the Year {2} sources of the second son Tae making himself independent in {cap}.', '{n}·{n}·{n}년 등 {great} 사신·조서 기사가 있습니다.': 'There are entries on envoys and edicts of {great} in Years {1}, {2}, {3} and others.',
    '{n}년 {n}월 {far}와 통호한 기록. 백제의 불교·기술은 {far}에 큰 영향을 주었다고 전합니다.': 'Record of relations opened with {far} in month {2} of Year {1}. Baekje’s Buddhism and technology are said to have greatly influenced {far}.', '{n}년 {ally}와 화친, {n}년 {ally}·말갈과 {rival}를 함께 공격한 기사.': 'Entries on peace with {ally} in Year {1} and a joint attack on {rival} with {ally} and Malgal in Year {2}.',
    '{n}년 {n}월 {rival} 장군 유신이 침략해 일곱 성을 취한 기사 등 {rival}의 반격이 여러 차례 있었습니다.': '{rival} counterattacked several times, such as the entry of month {2} of Year {1} when {rival}’s general Yusin invaded and took seven fortresses.'
  });
  /* 출처(src) 표기: 책 이름·편명이 알려진 말로만 이뤄진 글만 영어로 바꾼다(모르는 말이 하나라도 있으면 그대로 둔다) */
  var BK = {
    '삼국사기': 'Samguk Sagi', '삼국유사': 'Samguk Yusa', '구당서': 'Old Book of Tang', '신당서': 'New Book of Tang', '일본서기': 'Nihon Shoki', '주서': 'Book of Zhou', '북사': 'History of the Northern Dynasties', '수서': 'Book of Sui', '한원': 'Hanyuan', '통전': 'Tongdian', '진서': 'Book of Jin', '자치통감': 'Zizhi Tongjian',
    '고구려본기': 'Goguryeo Annals', '신라본기': 'Silla Annals', '백제본기': 'Baekje Annals', '문무왕기': 'Annals of King Munmu', '열전': 'Biographies', '지리지': 'Geographic Treatise', '직관지': 'Treatise on Offices', '병지': 'Military Treatise', '천지기': 'Tenji Chronicle', '제명기': 'Saimei Chronicle', '흠명기': 'Kinmei Chronicle', '재기': 'Annals',
    '일반': 'General', '학설': 'Scholarly theory', '게임': 'Game', '추상화': 'abstraction', '사적': 'Historic Site', '발굴조사': 'excavation survey', '서울': 'Seoul', '향토사': 'local history', '한국학중앙연구원': 'Academy of Korean Studies', '고분벽화': 'Tomb murals', '세계유산': 'World Heritage', '고구려': 'Goguryeo', '유적': 'sites', '지리': 'Geography',
    '단편': 'fragmentary', '묘지명': 'epitaph', '남생': 'Namsaeng', '남산': 'Namsan', '예식진': 'Ye Sikjin', '학계': 'scholarship', '해석': 'interpretation', '표기': 'spelling', '이설': 'variants', '위치': 'location', '통설': 'consensus', '기록': 'records', '혼재': 'mixed', '단편적': 'fragmentary', '기사': 'entry', '상': 'Part 1', '입당구법순례행기': 'Record of a Pilgrimage to Tang in Search of the Law', '숭상': 'esteem', '대전': 'Daejeon', '금산': 'Geumsan', '병서': 'military texts', '등': 'etc.', '수군': 'navy', '저서': 'works'
  };
  var PER = { '소정방': 'Su Dingfang', '유인궤': 'Liu Rengui', '설인귀': 'Xue Rengui', '이적': 'Li Ji', '흑치상지': 'Heukchi Sangji', '계백': 'Gyebaek', '관창': 'Gwanchang', '김유신': 'Kim Yusin', '김인문': 'Kim Inmun', '개소문': 'Gaesomun', '구진천': 'Gujincheon', '고종': 'Emperor Gaozong', '태종무열왕': 'King Taejong Muyeol', '문무왕': 'King Munmu', '의자왕': 'King Uija', '보장왕': 'King Bojang', '선덕왕': 'King Seondeok', '진흥왕': 'King Jinheung', '법흥왕': 'King Beopheung', '영양왕': 'King Yeongyang', '고국원왕': 'King Gogugwon', '개루왕': 'King Gaeru', '반굴': 'Bangul', '죽지랑': 'Jukjirang', '성왕': 'King Seong' };
  I.rules.en.push([/^(?:삼국사기|삼국유사|구당서|신당서|일본서기|주서|북사|수서|한원|통전|진서|자치통감|고분벽화|세계유산|지리 일반|일반 학설|학설|게임 추상화|서울 발굴조사|사적 제|예식진 묘지명)/, function (m) {
    var s = m.input, out = '', ok = true;
    s.split(/([ ,;·()\/]+|\d+)/).forEach(function (t) {
      if (!ok || t === '' || /^[ ,;·()\/\d]+$/.test(t)) { out += t === '·' ? ' · ' : t; return; }
      var v = BK[t] || PER[t];
      if (!v) { var mm = /^(.+)전$/.exec(t); if (mm && (PER[mm[1]] || I.dict.en[mm[1]])) v = (/^(고구려|백제|신라|왜|당)$/.test(mm[1]) ? 'Account of ' : 'Biography of ') + (PER[mm[1]] || I.dict.en[mm[1]]); }
      if (!v && /^제$/.test(t)) v = 'No.';
      if (!v && /^호$/.test(t)) v = '';
      if (!v && /^[가-힣]+$/.test(t) && I.dict.en[t] && !/[가-힣]/.test(I.dict.en[t])) v = I.dict.en[t];
      if (v == null) ok = false; else out += v;
    });
    return ok ? out.replace(/\s+/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')').replace(/ ,/g, ',').trim() : null;
  }]);
})();

/* English — 출병 창·자유 칙령·맺음·침공 급보·천도 화면 보강(2026-12-23).
   무작위 플레이가 거의 닿지 않는 화면이라, 일본어 사전에만 있던 글을 영어로 옮긴다. 이미 있는 번역은 덮어쓰지 않는다. */
(function () {
  var I = SG.i18n, KO = /[가-힣]/;
  function A(o) { var d = I.dict.en; for (var k in o) if (!Object.prototype.hasOwnProperty.call(d, k)) d[k] = o[k]; }
  function RF(re, fn) { I.rules.en.push([re, fn]); }
  function tr(s) { var x = I.t(s); return typeof x === 'string' && !KO.test(x) ? x : null; }
  function kf(n, u) { var v = parseFloat(n) * (u === '만' ? 10 : 1); return (Math.round(v * 10) / 10) + 'k'; }
  A({
    /* 출병 창 */
    '의 성입니다.': '’s fortress.', '현재 우호 관계({n})입니다. 공격하면 관계가 무너지고 그 나라가 적으로 돌아섭니다.': 'Currently friendly (relations {n}). Attacking will break relations and turn that nation into an enemy.',
    '당을 치면 당의 개입이 크게 늘어납니다.': 'Attacking Tang greatly increases Tang’s intervention.', '원정로': 'Route', '바다 건너': 'across the sea',
    '{n}일 행군': '{n}-day march', '행군 손실 예상': 'expected march losses', '피로로 사기': 'fatigue morale', '추가 군량 {n}': 'extra provisions {n}', '도중 매복 위험': 'ambush risk on the way', '풍랑 위험': 'storm risk', '낮음': 'Low', '높음': 'High',
    '가까운 곳이라 부담이 적습니다.': 'It is close, so the burden is light.', '너무 먼 원정입니다.': 'This expedition is too far.', '가까운 성부터 차지해 거점을 넓히면 손실이 줄어듭니다.': 'Taking nearby fortresses first to widen your base reduces losses.',
    '본국 공백': 'Home-front gap', '이 원정군은 올해 말까지 돌아오지 못합니다. 그동안 본국에 남는 병력은 약': 'This army cannot return until the end of this year. Troops left at home meanwhile: about',
    '이 원정군은 내년 말까지 돌아오지 못합니다. 그동안 본국에 남는 병력은 약': 'This army cannot return until the end of next year. Troops left at home meanwhile: about',
    '{n}명': '{n} men', '(전체 {n}명 중). 침공을 받으면 이 병력으로 막아야 합니다.': '(of {n} total). If invaded, these troops must hold the line.',
    '🚩 가까운 곳이라 싸움이 끝나면 곧 돌아옵니다. 본국 수비에 공백이 생기지 않습니다.': '🚩 It is close, so the army returns soon after the fight. The home defense is left without a gap.',
    '동원 비율': 'Mobilization ratio', '취소 (행동력은 쓰이지 않음)': 'Cancel (no action points spent)', '동원 가능한 야전 병력 {n}명': 'Field troops available {n}',
    '정면 공격': 'Frontal Assault', '정직한 야전·공성. 변수가 적다.': 'Straightforward field battle or siege. Few variables.', '기습·야습': 'Ambush / Night Raid', '첫 합 큰 타격. 첩보 {n} 미만이면 역습 위험.': 'Heavy blow in the first clash. Risk of a counterstrike if intelligence is under {n}.',
    '장기 포위·공성': 'Prolonged Siege', '성을 에워싸 서서히 압박. 군량 {n} 추가 소모. 공성기가 없어도 성벽을 조금씩 허물고, 공성기가 있으면 훨씬 빠르다.': 'Encircle the fortress and squeeze it slowly. Uses {n} extra provisions. Even without siege engines the walls wear down bit by bit; with engines it is much faster.',
    '공략할 곳이 남아 있지 않습니다.': 'No targets are left to attack.', '공략할 대상이 남아 있지 않습니다.': 'No targets are left to attack.', '출병을 거두었습니다.': 'The expedition was called off.', '출병을 거두었습니다. (행동력은 쓰이지 않았습니다)': 'The expedition was called off. (No action points were spent.)',
    '출병을 거두었습니다. 군을 움직이려던 비용만 나갔습니다.': 'The expedition was called off. Only the cost of mobilizing the army was spent.', '그곳은 공략할 수 없습니다.': 'That place cannot be attacked.', '목록으로': 'List view',
    '은(는) 바다 건너에 있습니다. 수군(현재 {n})이 {n} 이상이어야 원정할 수 있습니다.': 'lies across the sea. Naval strength (currently {1}) must be at least {2} to mount the expedition.',
    '궁·노병이 부족합니다.': 'You lack archers and crossbowmen.', '기병이 부족합니다.': 'You lack cavalry.', '공성할 성곽이 아닙니다.': 'This is not a fortress that can be besieged.', '좁은 지형에서는 우회할 공간이 없습니다.': 'There is no room to maneuver around in narrow terrain.', '적 편성을 전혀 알 수 없습니다.': 'The enemy’s composition is completely unknown.',
    '행동력 부족': 'Not enough action points', '자원 부족': 'Not enough resources', '조건 미충족': 'Conditions not met', '제정할 법령 없음': 'No law left to enact', '공략할 곳 없음': 'No target left to attack',
    '징집병': 'Levies', '정병 보병': 'Regular infantry', '보조병': 'Auxiliaries', '구릉·산지': 'Hills & mountains', '좁은 길목': 'Narrow pass', '강변·도하': 'River crossing', '부흥군': 'Restoration army',
    /* 자유 칙령 */
    '교지': 'Royal Decree', '참모의 해석': 'Advisor’s interpretation', '정해진 명령에 없는 뜻이라': 'It matches no set command, so it was filed under', '분야로 보고 효과를 추정했습니다.': 'and its effect was estimated.',
    '정해진 명령에 없는 뜻이라 일반적인 시행으로 보고 효과를 추정했습니다.': 'It matches no set command, so it was treated as an ordinary measure and its effect was estimated.',
    '공격 목표:': 'Attack target:', '공격할 곳이 분명치 않아 지도에서 직접 고르게 합니다.': 'The target is unclear, so you will pick it directly on the map.', '법령:': 'Law:', '상대:': 'Counterpart:',
    '수치 변화': 'Stat changes', '시행 결과': 'Result', '금 {n}→{n}': 'Gold {1}→{2}', '행동력 {n}→{n}': 'Action Points {1}→{2}', '행동력': 'Action Points',
    '종교': 'Religion', '문화': 'Culture', '경제': 'Economy', '엄벌': 'Harsh Punishment', '향락': 'Revelry', '선정': 'Benevolent Rule', '공작': 'Covert Operations',
    '군영에 왕의 뜻이 전해지자 장수들이 병사를 닦달해 새 진법을 시험했습니다.': 'When the king’s will reached the camps, the generals drove their soldiers to try out new formations.',
    '병기고가 열리고 군사들이 구령에 맞춰 움직였습니다.': 'The armory was opened and the troops moved to the drill commands.', '관청의 서리들이 장부를 들고 뛰어다니며 왕의 뜻을 시행했습니다.': 'Clerks of the offices ran about with ledgers, carrying out the king’s will.',
    '시장과 창고가 손질되고 재물의 흐름이 조금 바뀌었습니다.': 'Markets and storehouses were tidied and the flow of wealth shifted a little.', '사신들이 왕의 뜻을 품고 길을 나섰습니다.': 'Envoys set out carrying the king’s will.', '외교 문서가 몇 차례 오갔습니다.': 'Diplomatic letters passed back and forth a few times.',
    '제관들이 의식을 준비하고 사람들이 모여 기원했습니다.': 'Ritual officials prepared the ceremony and people gathered to pray.', '향이 피어오르는 가운데 왕의 뜻이 하늘에 고해졌습니다.': 'As incense rose, the king’s will was announced to Heaven.',
    '박사들이 붓을 들어 왕의 뜻을 문서로 남겼습니다.': 'Scholars took up their brushes and set the king’s will down in writing.', '학자와 장인들이 모여 새 일을 시작했습니다.': 'Scholars and artisans gathered and began new work.',
    '형리들이 움직이자 도성이 서늘하게 조용해졌습니다.': 'When the magistrates moved, the capital fell chillingly quiet.', '엄한 처벌의 소문이 퍼졌습니다.': 'Word of harsh punishment spread.',
    '궁중에서 며칠 동안 잔치가 이어졌습니다.': 'Feasting went on in the palace for several days.', '풍악이 울리고 술이 돌았습니다.': 'Music rang out and wine went around.',
    '관아마다 왕의 은덕이 선포되었습니다.': 'The king’s benevolence was proclaimed at every office.', '곳곳에서 왕을 칭송하는 소리가 들렸습니다.': 'Praise for the king could be heard everywhere.',
    '밀사들이 어둠 속에서 움직였습니다.': 'Secret envoys moved in the dark.', '비밀리에 오가는 서신이 늘었습니다.': 'Secret letters multiplied.', '참모들은 뜻을 헤아리다 우선 작은 시행을 해 보기로 했습니다.': 'The advisors weighed your will and decided to try a small trial first.',
    '그러나 전례가 없는 일이라 시행 중에 잡음이 많아 기대한 성과가 나오지 않았습니다.': 'But with no precedent there was much friction in carrying it out, and the hoped-for results did not come.',
    '뜻밖에 호응이 좋아 성과가 기대 이상이었습니다.': 'Unexpectedly the response was good and the results exceeded expectations.', '낯선 일이라 시행은 더뎠으나 작은 성과는 있었습니다.': 'It was unfamiliar, so carrying it out was slow, but there were small gains.',
    '낯선 일이었으나 참모들이 무난히 시행했습니다.': 'It was unfamiliar, but the advisors carried it out without trouble.', '참모가 뜻을 정확히 헤아리지 못해, 일반적인 시행으로 갈음했습니다.': 'The advisor could not grasp your intent exactly and substituted an ordinary measure.',
    '※ 사료에 정해진 선택지가 아니므로 참모(내장 AI)가 상황에 맞춰 효과를 추정했습니다. [가상]': '※ This is not a choice set by the sources, so the advisor (built-in AI) estimated the effects to fit the situation. [Hypothetical]',
    '행동력이 모자랍니다. 한 해를 넘긴 뒤에 다시 명하십시오.': 'You are out of action points. Issue the order again after the year turns.', '참모가 아룁니다 — "뜻은 알겠사오나 자원이 모자랍니다."': 'The advisor reports — “I understand your will, but we lack the resources.”',
    '정말 항복하고 나라를 넘기겠습니까?': 'Really surrender and hand over the nation?', '정말 왕위에서 물러나겠습니까?': 'Really step down from the throne?',
    /* 맺음 */
    '패업 — 판을 뒤집은 왕': 'Supremacy — The King Who Turned the Tables', '쇠락 — 나라가 기운 왕': 'Decline — The King Under Whom the Realm Waned', '항복 — 나라를 넘긴 왕': 'Surrender — The King Who Handed Over the Realm',
    '퇴위 — 자리를 내려놓은 왕': 'Abdication — The King Who Stepped Down', '패망 — 나라를 잃은 왕': 'Ruin — The King Who Lost the Realm',
    '당신은 스스로 항복을 택했습니다. 피는 줄었으나 나라는 사라졌습니다.': 'You chose to surrender. Less blood was shed, but the nation was gone.', '당신은 스스로 왕위를 물려주었습니다. 이후의 일은 다음 왕의 몫입니다.': 'You passed on the throne of your own will. What follows is for the next king.',
    '결정적인 싸움에서 패해 나라가 무너졌습니다.': 'You lost the decisive battle and the nation collapsed.', '후세는 그를 예측하기 어렵고 과감했던 군주로 기억했습니다.': 'Posterity remembered him as a bold and unpredictable ruler.', '후세는 그를 전례에 얽매이지 않은 군주로 기억했습니다.': 'Posterity remembered him as a ruler unbound by precedent.',
    '군은 병력 {n}천, 훈련도 {n} 수준이었고, 재위 중 {n}번 출병해 {n}번 성을 얻었습니다.': 'Your army stood at {1}k troops with training around {2}; over your reign you marched out {3} times and took fortresses {4} times.', '점령지 {n}곳': '{n} occupied sites',
    '재위 중 반포한 법령은 {n}건입니다.': 'Laws you proclaimed during your reign: {n}.', '재위 중 반포한 법령은 {n}건(율령 포함)입니다.': 'Laws you proclaimed during your reign: {n} (including the Yulyeong code).',
    /* 천도 화면 */
    '천도 — 항전은 계속된다': 'Capital Moved — The Fight Goes On', '그러나 나라는 끝나지 않았습니다. 아직': 'But the nation is not finished. There are still', '{n}곳': '{n} sites', '의 성이 우리 깃발 아래 있습니다. 조정은': 'fortresses under our banner. The court has moved to', '(으)로 옮겨 다시 섰습니다.': ', where it has been set up anew.',
    '실제 역사와 다른 길입니다. 병력의 {n}할이 흩어졌고 왕권과 민심이 크게 흔들렸습니다. 도성을 두 번 더 잃으면(또는 남은 성이 {n}곳 아래로 줄면) 나라가 무너집니다.': 'This is a path different from real history. {1}0% of the troops scattered, and royal authority and public favor were badly shaken. If you lose the capital twice more (or the remaining fortresses fall below {2}), the nation collapses.',
    /* 침공·약탈 */
    '목표가 정해졌습니다:': 'Target set:', '이(가) 조서를 내려 우리의 죄를 묻고 대군을 일으켰습니다.': 'issued an edict condemning our offenses and raised a great army.', '의 군이 예고 없이 움직였습니다.': '’s army moved without warning.', '바다를 건너온 선단이 해안에 닿았습니다.': 'A fleet that crossed the sea has reached the coast.', '변경의 봉수가 일제히 올랐습니다.': 'The frontier beacons all went up at once.',
    '간신히 막아 냈으나 나라가 크게 지쳤습니다.': 'You barely held them off, but the nation is badly worn out.', '약탈하던 무리를 바다로 몰아냈습니다.': 'You drove the raiders back out to sea.', '쫓아내기는 했으나 바닷가 마을의 피해가 컸습니다.': 'You drove them off, but the seaside villages suffered heavily.',
    '해안 고을이 약탈당했습니다. 곡식과 재물, 백성을 잃었습니다.': 'Coastal towns were plundered. Grain, wealth and people were lost.', '습격은 실패했고 전선 몇 척이 돌아오지 못했습니다.': 'The raid failed and several warships never returned.', '큰 희생을 치렀으나 당군을 바다로 몰아냈습니다.': 'At great cost you drove the Tang army back into the sea.',
    '두 해 안에': 'Within two years', '이들과의 관계를 끌어올리거나(조공·화친·동맹) 세력 확장을 늦추면 연합을 막을 수 있습니다.': 'Raise your relations with them (tribute, peace, alliance) or slow your expansion, and the coalition can be prevented.',
    '해양': 'Maritime', '{n}년 정월~{n}월': 'Year {1}, month 1–{2}'
  });
  /* 규칙 */
  RF(/^(.+?) (· 승산 .+)$/, function (m) { var a = tr(m[1]), b = tr(m[2]); return a != null && b != null ? a + ' ' + b : null; });
  RF(/^(?:수비 )?(약 )?(\d+(?:\.\d+)?)(천|만)$/, function (m) { return (/^수비/.test(m.input) ? 'Garrison ' : '') + (m[1] ? '~' : '') + kf(m[2], m[3]); });
  RF(/^수비 추정 (.+)$/, function (m) { var x = tr(m[1]); return x != null ? 'Garrison estimate ' + x : null; });
  RF(/^출병 — (.+)$/, function (m) { var x = tr(m[1]); return x != null ? 'Expedition — ' + x : null; });
  RF(/^출발 거점 (.+)$/, function (m) { var x = tr(m[1]); return x != null ? 'Starting base ' + x : null; });
  RF(/^(.+)에서 약$/, function (m) { var x = tr(m[1]); return x != null ? 'from ' + x + ', about' : null; });
  RF(/^아군 (\d+(?:\.\d+)?) : 적 (\d+(?:\.\d+)?) — (.+)$/, function (m) { var x = tr(m[3]); return x != null ? 'Ours ' + m[1] + ' : Enemy ' + m[2] + ' — ' + x : null; });
  RF(/^(아군|적) (.+?)이\(가\) (?:아군|적) 편성을 잘 상대합니다\.$/, function (m) { var u = tr(m[2]); if (u == null) return null; u = u.toLowerCase(); return m[1] === '아군' ? 'Our ' + u + ' counter the enemy’s composition well.' : 'The enemy’s ' + u + ' counter our composition well.'; });
  RF(/^「(.+?)」 명령으로 받아들였습니다\.$/, function (m) { var x = tr(m[1]); return x != null ? 'Taken as the 「' + x + '」 command.' : null; });
  RF(/^지금은 (할|공격할) 수 없습니다 — (.+)$/, function (m) { var x = tr(m[2]); return x != null ? (m[1] === '할' ? 'Not possible right now — ' : 'You cannot attack right now — ') + x : null; });
  RF(/^수입 금 ([+-]?[\d,]+), 군량 ([+-]?[\d,]+)\(군 유지비 포함\)\.$/, function (m) { return 'Income: gold ' + m[1] + ', provisions ' + m[2] + ' (army upkeep included).'; });
  RF(/^(신라|백제|고구려|가야|당|왜|수|말갈|거란) ([^\s()]+)\(([^()]+)\)$/, function (m) { var a = tr(m[1]), b = tr(m[2]), c = tr(m[3]); return a != null && b != null && c != null ? a + ' ' + b + ' (' + c + ')' : null; });
  RF(/^(.+?)의 대군이 국경을 넘었다는 급보입니다\.$/, function (m) { var x = tr(m[1]); return x != null ? 'Urgent word: the great host of ' + x + ' has crossed the border.' : null; });
  RF(/^(.+?)이\(가\) 변경 여러 성을 한꺼번에 치고 있습니다\.$/, function (m) { var x = tr(m[1]); return x != null ? 'Urgent word: ' + x + ' is striking several frontier fortresses at once.' : null; });
  RF(/^봉수가 연이어 오르며 (.+?)의 침공을 알립니다\.$/, function (m) { var x = tr(m[1]); return x != null ? 'Beacon fires rise one after another, announcing the invasion by ' + x + '.' : null; });
  RF(/^(.+?)의 군이 변경을 짓밟았습니다\.$/, function (m) { var x = tr(m[1]); return x != null ? 'The army of ' + x + ' trampled our frontier.' : null; });
  RF(/^(.+?)의 원정군은 큰 피해를 입고 물러났습니다\.$/, function (m) { var x = tr(m[1]); return x != null ? 'The expeditionary army of ' + x + ' withdrew after heavy losses.' : null; });
  RF(/^그러나 (.+?)의 분노는 이미 일어났습니다\.$/, function (m) { var x = tr(m[1]); return x != null ? 'But the wrath of ' + x + ' has already been stirred.' : null; });
  RF(/^(.+?)이\(가\) 우리의 팽창을 경계해 군을 모아 온 끝\.?$/, function (m) { var x = tr(m[1]); return x != null ? x + ' grew wary of our expansion and gathered its forces.' : null; });
  RF(/^(.+?)이\(가\) 함락되었습니다\.$/, function (m) { var x = tr(m[1]); return x != null ? x + ' has fallen.' : null; });
  RF(/^\(관계 (\d+)\) 쪽이 사신을 주고받으며 우리를 경계합니다\.$/, function (m) { return '(Relations ' + m[1] + ') are trading envoys and growing wary of us.'; });
})();

/* English — 공격 목표에 붙는 사료 메모(tg(...)의 hist) 보강(2026-12-23). {rival}·{ally} 자리표시는 엔진이 번역 뒤에 이름으로 바꿔 끼운다(sandbox.js P.L) */
(function () {
  var I = SG.i18n;
  I.add('en', {
    '{n}년 백제군 {n}만이 공격, 고구려 고국원왕이 전사(삼국사기)': 'In {1}, a Baekje army of {2}0k attacked and Goguryeo’s King Gogugwon was killed (Samguk Sagi)', '이 방면 개별 공략 기록은 없음(가상)': 'No record of a separate assault in this direction (hypothetical)',
    '근초고왕 대 공략 기록 없음(가상)': 'No record of an assault in King Geunchogo’s reign (hypothetical)', '{n}년 장수를 보내 고구려 남쪽 변경을 습격(삼국사기)': 'In {n}, sent a general to raid Goguryeo’s southern border (Samguk Sagi)',
    '이 방면 공략 기록은 없음(가상)': 'No record of an assault in this direction (hypothetical)', '개로왕 대에 평양성 공격 기록은 없음(가상)': 'No record of an attack on Pyongyang in King Garo’s reign (hypothetical)',
    '{n}년 나제 연합으로 수복(삼국사기·일본서기)': 'Recovered in {n} by the Baekje–Silla alliance (Samguk Sagi, Nihon Shoki)', '성왕 대 공략 기록은 없음(가상)': 'No record of an assault in King Seong’s reign (hypothetical)',
    '{n}년 고구려군 {n}만이 치양을 쳤으나 백제에 격파됨(삼국사기)': 'In {1}, a Goguryeo army of {2}0k attacked Chiyang but was defeated by Baekje (Samguk Sagi)', '고국원왕이 한강 방면을 공략한 사료는 없음(가상)': 'No source records King Gogugwon attacking toward the Han River (hypothetical)',
    '근초고왕 대 백제의 중심지. 공략 기록은 없음(가상)': 'Baekje’s center in King Geunchogo’s reign. No record of an assault (hypothetical)', '{n}년 고구려군이 공격했으나 신라 진평왕의 원군에 물러남(삼국사기)': 'In {n}, Goguryeo attacked but withdrew before King Jinpyeong’s Silla relief force (Samguk Sagi)',
    '{n}년 신라 북변을 쳐 {n}천 명을 사로잡음(삼국사기)': 'In {1}, raided Silla’s northern border and took {2}k people captive (Samguk Sagi)', '이 방면 공략 기록은 영양왕 대에 없음(가상)': 'No record of an assault in this direction in King Yeongyang’s reign (hypothetical)',
    '{n}년 고구려·백제·말갈이 신라 {n}성을 공격(삼국사기)': 'In {1}, Goguryeo, Baekje and Malgal attacked {2} Silla fortresses (Samguk Sagi)', '이 방면 공격은 보장왕 대 사료에 구체 기록 없음(가상)': 'No concrete record in the sources of an attack in this direction in King Bojang’s reign (hypothetical)',
    '사료에 신라가 왜 땅을 친 기록은 없음(가상)': 'No source records Silla attacking Wa’s land (hypothetical)', '눌지 대 가야 공략 기록 없음(가상)': 'No record of an assault on Gaya in King Nulji’s reign (hypothetical)',
    '{n}년 신라가 {n}군을 취함(삼국사기)': 'In {1}, Silla took {2} districts (Samguk Sagi)', '{n}년 황초령·마운령 순수비(금석문)': 'Hwangchoryeong and Maunryeong inspection stele of {n} (inscription)',
    '진흥왕 대 평양성 공격 기록은 없음(가상)': 'No record of an attack on Pyongyang in King Jinheung’s reign (hypothetical)', '{n}년 백제가 함락(삼국사기), 선덕 대 신라의 탈환 기록은 없음': 'Fell to Baekje in {n} (Samguk Sagi); no record of a Silla recapture under Seondeok',
    '선덕 대 백제 본국 직접 공략 기록 없음(가상)': 'No record of a direct assault on Baekje’s homeland in Seondeok’s reign (hypothetical)', '선덕 대 고구려 본국 공략 기록은 없음(가상)': 'No record of an assault on Goguryeo’s homeland in Seondeok’s reign (hypothetical)',
    '{n}년 {n}월 {n}일 항복(삼국사기)': 'Surrendered on day {3} of month {2}, {1} (Samguk Sagi)', '{n}년 백제가 함락한 성(삼국사기)': 'Fortress that Baekje took in {n} (Samguk Sagi)', '무열왕 대 평양성 공략 기록은 없음(가상)': 'No record of an assault on Pyongyang in King Muyeol’s reign (hypothetical)',
    '{n}년 {n}월 당·신라 연합군이 함락(삼국사기)': 'Fell to the Tang–Silla allied army in month {2} of {1} (Samguk Sagi)', '문무왕 대 신라의 직접 공략 기록은 없음(가상)': 'No record of a direct Silla assault in King Munmu’s reign (hypothetical)',
    '{n}년 신라·당군이 함락(삼국사기)': 'Fell to the Silla–Tang army in {n} (Samguk Sagi)', '{n}년 성왕이 이 일대에서 전사(삼국사기)': 'King Seong was killed in this area in {n} (Samguk Sagi)', '신라의 북서 거점 산성': 'Silla’s northwestern mountain-fortress base',
    '{n}년 신라가 빼앗아 신주를 설치': 'Silla seized it in {n} and set up Sinju', '{n}년 신라·백제가 이 일대에서 충돌(삼국사기)': 'Silla and Baekje clashed in this area in {n} (Samguk Sagi)', '{n}년 이후 신라의 직접 공략은 없었음(가상)': 'No direct Silla assault after {n} (hypothetical)',
    '{n}년 신라가 {n}군을 취함': 'Silla took {2} districts in {1}', '{n}년 신라가 매소성 전투에서 이근행군을 격파(삼국사기)': 'In {n}, Silla defeated Li Jinxing’s army at the Battle of Maesoseong (Samguk Sagi)', '{n}~{n}년 신라가 백제 옛 땅의 당 세력을 몰아냄': 'Between {1} and {2}, Silla drove Tang forces out of Baekje’s old lands',
    '{n}년 안동도호부가 요동으로 철수': 'In {n}, the Protectorate General withdrew to Liaodong', '{n}년 {n}월 {rival} 미후성 등 {n}여 성 항복': 'In month {2} of {1}, over {3} fortresses including Mihuseong surrendered to {rival}',
    '{n}년 {n}월 윤충이 함락. 성주 김품석 부부 사망(김춘추의 사위·딸)': 'Taken by Yunchung in month {2} of {1}. Governor Kim Pumseok and his wife died (Kim Chunchu’s son-in-law and daughter)', '{n}년 {ally}와 연합해 공격': 'In {n}, attacked in alliance with {ally}',
    '{n}년 성왕이 전사한 격전지로 전해지는 곳': 'Said to be the battlefield where King Seong fell in {n}', '{rival}의 북서 거점 산성': '{rival}’s northwestern mountain-fortress base', '{n}년 {n}월 {ally}·말갈과 함께 {n}여 성을 공격': 'In month {2} of {1}, attacked over {3} fortresses together with {ally} and Malgal'
  });
})();

/* English — 금액 표기 바로잡기·지형 낱말·사료 없음 문구·지명 보강(2026-12-23) */
(function () {
  var I = SG.i18n;
  /* 「약 1.4만」을 「~1.40k」로 만들던 옛 항목을 빼고, 위의 금액 규칙(소수 처리)이 맡게 한다 */
  delete I.dict.en['약 {n}만']; delete I.dict.en['{n}만'];
  function A(o) { var d = I.dict.en; for (var k in o) if (!Object.prototype.hasOwnProperty.call(d, k)) d[k] = o[k]; }
  A({
    '견고': 'Sturdy', '험준': 'Rugged', '지형 견고': 'Terrain Sturdy', '지형 험준': 'Terrain Rugged', '지형 보통': 'Terrain Average',
    '사료에 이 시기 이 성을 공략한 기록은 없음 [가상]': 'No source records an assault on this fortress at this time [hypothetical]',
    '옥천': 'Okcheon', '보은': 'Boeun', '신라 관산성(옥천)': 'Silla’s Gwansanseong (Okcheon)', '신라 삼년산성(보은)': 'Silla’s Samnyeonsanseong (Boeun)', '백제 관산성 방면(옥천)': 'Baekje’s Gwansanseong side (Okcheon)'
  });
})();

/* English — 시대별 영역 설명(territories)·이동 경로 설명(routes)·출처(src) 마무리(2026-12-23) */
(function () {
  var I = SG.i18n, o = {};
  var TK = ' 영역은 사료·학설을 종합한 개략도(대략적 추정)이며 학설 차이가 있음. 해안선 밖까지 넉넉히 그려 두었고 지도 엔진이 육지로 잘라 보여 줌. 각 ring은 닫지 않은 꼭짓점 목록이고 인접 국경은 꼭짓점을 공유함.';
  var TE = ' The territories are a rough sketch combining sources and scholarly theories (an approximate estimate), and views differ. The shapes extend generously beyond the coastline and the map engine clips them to land. Each ring is an unclosed list of vertices, and adjacent borders share vertices.';
  o['의자왕 {n}년({n}) 사비 함락 직전. 백제·신라 경계는 아산만~안성천~청주 남쪽~옥천 서쪽(탄현 일대)~덕유산·지리산 능선~섬진강 하구로 잡음. 신라·고구려 경계는 임진강~철원~화천~양구~고성 북쪽. 고구려 서계는 요하, 북계는 부여성(농안) 북쪽 송화강 일대. 경계 근거는 자료조사/{n} 참조.' + TK] =
    'Just before the fall of Sabi, Year {1} of King Uija ({2}). The Baekje–Silla border is drawn from Asan Bay through the Anseong River, south of Cheongju, west of Okcheon (the Tanhyeon area), along the Deogyu and Jiri ridgelines to the mouth of the Seomjin River. The Silla–Goguryeo border runs from the Imjin River through Cheorwon, Hwacheon and Yanggu to north of Goseong. Goguryeo’s western limit is the Liao River and its northern limit the Songhua River area north of Buyeoseong (Nong’an). See the research notes/{3} for the basis of the borders.' + TE;
  o['사비·웅진 일대는 당군(웅진도독부 전신), 임존성·주류성 등 서남부는 복신·도침의 부흥군 영역으로 표시. 부흥군은 한때 {n}여 성을 호응시켰다고 하나 실제 지배 경계는 유동적이라 매우 개략적임.' + TK] =
    'The Sabi–Ungjin area is shown as held by the Tang army (forerunner of the Ungjin Commandery), and the southwest, including Imjonseong and Juryuseong, as the territory of the restoration army of Boksin and Dochim. The restoration army is said to have rallied over {n} fortresses at one point, but the real boundaries of control were fluid, so this is very rough.' + TE;
  o['{n} 평양성 함락, {n}월 안동도호부(평양) 설치. 당의 명목상 영역({n}도독부 {n}주)을 고구려 옛 땅 전체로 표시했으나 실효 지배는 요동·평양 일부에 그침. 옛 백제는 웅진도독부 명목 관할로 표시(신라 실효 장악은 {n}~{n} 확대).' + TK] =
    'Pyongyang fell in {1}, and the Protectorate General to Pacify the East was set up (at Pyongyang) in month {2}. Tang’s nominal domain ({3} commanderies and {4} prefectures) is shown covering all of the old Goguryeo land, but real control was limited to parts of Liaodong and Pyongyang. The old Baekje is shown as nominally under the Ungjin Commandery (Silla’s real hold widened {5}–{6}).' + TE;
  o['{n} 기벌포 해전 후 당이 안동도호부를 요동(신성)으로 옮김. 신라는 옛 백제 전역과 대동강~원산만 이남을 차지한 것으로 표시(대동강 이남 공인은 {n}년이므로 북계는 특히 개략적). 평양~압록강·함경도 등 옛 고구려 땅은 어느 쪽도 실효 지배하지 못한 공백으로 비워 둠.' + TK] =
    'After the naval battle of Gibeolpo in {1}, Tang moved the Protectorate General to Liaodong (Sinseong). Silla is shown holding all of the old Baekje and everything south of the Taedong River–Wonsan Bay line (the holding south of the Taedong was only recognized in {2}, so the northern border is especially rough). The old Goguryeo lands from Pyongyang to the Yalu and Hamgyeong are left blank as a void that neither side effectively controlled.' + TE;
  o['무열왕·김유신 군({n}만). 서라벌 출발({n})→남천정({n})→김유신 군 황산벌 진군({n})→사비. 중간 경유(상주·충주·청주)는 추정이며, 추풍령~옥천~대전을 넘는 직행로 설(탄현 비정과 연동)도 있음.'] =
    'Army of King Muyeol and Kim Yusin ({1}0k). Left Seorabeol ({2}) → Namcheonjeong ({3}) → Kim Yusin’s army advances to Hwangsanbeol ({4}) → Sabi. The intermediate stops (Sangju, Chungju, Cheongju) are inferred; there is also a theory of a direct route over Chupungnyeong–Okcheon–Daejeon (tied to the Tanhyeon identification).';
  o['태자 법민이 병선 {n}여 척으로 덕물도에서 소정방을 맞이함.'] = 'Crown Prince Beopmin met Su Dingfang at Deongmuldo with over {n} warships.';
  o['소정방 {n}만(수군). 내주→성산→서해 횡단→덕물도→기벌포(상륙)→백강(금강)을 거슬러 사비 남쪽. {n} 합류 약속.'] = 'Su Dingfang, {1}0k (navy). Laizhou → Chengshan → crossing the Yellow Sea → Deongmuldo → Gibeolpo (landing) → up the Baekgang (Geum River) to south of Sabi. Rendezvous promised for {2}.';
  o['사비 함락 직전 의자왕·태자 효가 웅진성으로 피신. {n} 항복.'] = 'Just before Sabi fell, King Uija and Crown Prince Hyo fled to Ungjinseong. Surrendered on {n}.';
  o['하카타 집결→이키·쓰시마→남해·서남해 연안→백강구. {n}.{n}~{n} 백강 전투. 남해안 경유점은 추정.'] = 'Assembled at Hakata → Iki and Tsushima → the south and southwest coast → the mouth of the Baekgang. Battle of Baekgang {1}.{2}–{3}. Stops along the south coast are inferred.';
  o['유인궤·손인사·유인원의 군과 두상·부여융의 수군 {n}척이 금강을 따라 백강구로 이동.'] = 'The armies of Liu Rengui, Sun Renshi and Liu Renyuan and the fleet of Du Shuang and Buyeo Yung, {n} ships in all, moved down the Geum River to the mouth of the Baekgang.';
  o['육군이 주류성을 압박, {n} 함락. 주류성 비정에 따라 종점이 달라짐.'] = 'The land army pressed Juryuseong, which fell on {n}. The end point differs depending on where Juryuseong is placed.';
  o['평양 포위 중인 소정방군에 군량 수송. 경로는 개략적 추정.'] = 'Supplies delivered to Su Dingfang’s army besieging Pyongyang. The route is a rough estimate.';
  o['이적이 신성 함락({n}) 후 압록 방면을 거쳐 평양을 포위, {n} 함락. 중간 경유점은 추정.'] = 'After taking Sinseong ({1}), Li Ji went via the Yalu side and besieged Pyongyang, which fell {2}. Intermediate stops are inferred.';
  o['문무왕이 한성주를 거쳐 평양 방면으로 진군해 당군과 합류.'] = 'King Munmu marched via Hanseongju toward Pyongyang and joined the Tang army.';
  o['공산성 사적 제{n}호'] = 'Gongsanseong, Historic Site No. {n}'; o['성흥산성 사적 제{n}호'] = 'Seongheungsanseong, Historic Site No. {n}'; o['봉수산성 사적 제{n}호'] = 'Bongsusanseong, Historic Site No. {n}'; o['경주 월성 사적 제{n}호'] = 'Gyeongju Wolseong, Historic Site No. {n}'; o['당성 사적 제{n}호'] = 'Dangseong, Historic Site No. {n}';
  o['주서(궁시 숭상 기록)'] = 'Book of Zhou (record of reverence for archery)'; o['삼국사기 직관지(설치 연대 이설)'] = 'Samguk Sagi, Treatise on Offices (founding dates vary)'; o['삼국사기 직관지(시위부)'] = 'Samguk Sagi, Treatise on Offices (Siwibu guard)';
  o['게임 추상화 (고구려 수군 기록은 단편적)'] = 'Game abstraction (records of the Goguryeo navy are fragmentary)'; o['삼국사기, 삼국유사 죽지랑조'] = 'Samguk Sagi; Samguk Yusa, the Jukjirang entry'; o['구당서 고종기'] = 'Old Book of Tang, Annals of Gaozong'; o['일본서기 천지기 {n}년 {n}월'] = 'Nihon Shoki, Tenji Chronicle, month {2} of Year {1}';
  I.add('en', o);
})();

/* English — 황산벌 장면·역병·음모·해상 작전 이름 등 실제 플레이에서 한글로 남던 글 보강(2026-12-23). 이미 있는 번역은 덮어쓰지 않는다. */
(function () {
  var I = SG.i18n;
  function A(o) { var d = I.dict.en; for (var k in o) if (!Object.prototype.hasOwnProperty.call(d, k)) d[k] = o[k]; }
  A({
    '바다': 'Sea',
    '함대 결전': 'Fleet Battle', '화공선 투입': 'Fire Ships', '야간 도해·기만': 'Night Crossing & Feint', '호송 선단 편성': 'Escort Convoy', '해상 봉쇄 (상륙 안 함)': 'Naval Blockade (no landing)', '해안 매복선': 'Coastal Ambush Ships',
    '다행히 병은 가을 무렵 잦아들었습니다.': 'Fortunately the illness subsided around autumn.', '역병이 군영까지 번져 병력이 크게 줄었습니다.': 'The plague spread into the camps and the troops were greatly reduced.',
    '음모는 성공하여 연개소문의 힘이 크게 꺾였습니다.': 'The plot succeeded, and Yeon Gaesomun’s power was greatly broken.', '음모가 발각되어 왕은 연개소문에게 거의 모든 권한을 빼앗겼습니다.': 'The plot was discovered, and the king was stripped of almost all authority by Yeon Gaesomun.',
    /* 황산벌 — 반굴과 관창(태그 사이 조각마다 따로 번역된다) */
    '네 번의 접전. 결사대는 아직 버티고 있습니다. 신라 진영에서': 'Four clashes. The suicide band is still holding. From the Silla camp,',
    '네 번의 접전. 결사대의 수는 크게 줄었으나 아직 서 있습니다. 신라 진영에서': 'Four clashes. The suicide band is much reduced but still stands. From the Silla camp,',
    '김흠순의 아들 반굴': 'Kim Heumsun’s son Bangul', '이 단기로 돌진해 전사하고, 이어': ' charges in alone and dies in battle, and then', '김품일의 {n}세 아들 관창': 'Kim Pumil’s {n}-year-old son Gwanchang', '이 홀로 말을 달려 옵니다.': ' rides out alone.',
    '관창은 사로잡혀 계백 앞에 끌려옵니다. 투구를 벗기니 나이 어린 소년입니다.': 'Gwanchang is captured and dragged before Gyebaek. When his helmet is removed, he turns out to be a young boy.'
  });
})();

/* English — 무작위 사건 결과·의자왕 660년 이야기의 갈래·연개소문 장면 등 함수가 만들어 내는 글 보강(2026-12-23). 이미 있는 번역은 덮어쓰지 않는다. */
(function () {
  var I = SG.i18n, KO = /[가-힣]/;
  function A(o) { var d = I.dict.en; for (var k in o) if (!Object.prototype.hasOwnProperty.call(d, k)) d[k] = o[k]; }
  function RF(re, fn) { I.rules.en.push([re, fn]); }
  function tr(s) { var x = I.t(s); return typeof x === 'string' && !KO.test(x) ? x : null; }
  A({
    /* 무작위 사건(events*.js) */
    '제사 직후 비가 내려 사람들은 하늘이 왕을 돌본다고 수군거렸습니다.': 'Rain fell right after the rite, and people whispered that Heaven was looking after the king.',
    '하늘은 끝내 응답하지 않았고 굶주림과 원성이 들불처럼 번졌습니다.': 'Heaven never answered, and hunger and resentment spread like wildfire.',
    '친위대가 먼저 움직여 일당을 잡아들였습니다. 조정은 숙연해졌습니다.': 'The royal guard moved first and rounded up the conspirators. The court fell solemnly quiet.',
    '체포 작전이 새어 나가 큰 혼란이 일어났습니다. 왕권이 크게 흔들렸습니다.': 'The arrest operation leaked and caused great chaos. Royal authority was badly shaken.',
    '{great} 황제의 사신이 {cap}에 도착했습니다.': 'An envoy of the {great} emperor has arrived at {cap}.',
    '{rival}가 점령 사실을 {great}에 호소했다는 소식도 함께 전해졌습니다.': 'Word also came that {rival} has appealed to {great} over the occupation.',
    '새 조서와 회사품을 가져왔다고 합니다.': 'They are said to have brought a new edict and gifts in return.',
    '성이 견고해 {rival}군은 물러났습니다.': 'The fortress held firm, and the {rival} army withdrew.',
    '성이 무너져 민가가 불타고 포로가 끌려갔습니다.': 'The fortress fell; homes burned and captives were led away.',
    '그는 {rival}의 내정을 상세히 털어놓았고 충직히 싸웠습니다.': 'He laid out the internal affairs of {rival} in detail and fought loyally.',
    '그는 첩자였습니다.': 'He was a spy.', '비밀 몇 가지가 새어 나갔습니다.': 'A few secrets leaked out.',
    '성이 다시 원래 주인의 손에 넘어갔습니다.': 'The fortress passed back into the hands of its original owner.',
    '성주는 마음을 돌렸습니다.': 'The castellan changed his mind.', '한발 먼저 성에 들어가 성주를 사로잡았습니다.': 'You entered the fortress one step ahead and captured the castellan.',
    '의 성문이 열렸습니다.': '’s gates were opened.',
    /* 고구려 이야기(연개소문) */
    '음모는 은밀히 진행되어 연개소문의 측근 몇을 제거하는 데 성공했습니다. 그러나 그의 반격이 뒤따를 것입니다.': 'The plot went forward in secret and succeeded in removing a few of Yeon Gaesomun’s close aides. But his counterstroke is sure to follow.',
    '음모는 발각되었습니다. 연개소문은 왕을 죽이지 않았으나 궁에서 모든 힘을 빼앗았습니다.': 'The plot was discovered. Yeon Gaesomun did not kill the king, but he stripped him of all power in the palace.',
    '형제는 한동안 칼을 거두었고 군도 흔들림을 멈췄습니다.': 'The brothers sheathed their swords for a while, and the army stopped wavering.',
    '중재는 받아들여지지 않았고 남생은 끝내 당에 투항했습니다.': 'The mediation was not accepted, and Namsaeng finally surrendered to Tang.',
    /* 의자왕 — 660년 이야기 */
    '당 함대를 격파해 상륙군이 크게 줄었습니다': 'You smashed the Tang fleet, and the landing force shrank greatly', '당 함대에 타격을 주어 상륙이 지연됩니다': 'You struck the Tang fleet, and the landing is delayed', '수군이 패해 당군이 그대로 상륙합니다': 'Your navy was defeated, and the Tang army lands unopposed',
    '탄현이 뚫렸습니다. 신라군이 황산벌로 몰려옵니다. 한편 당 함대는 기벌포 앞에서 <b>발이 묶였습니다</b>. 두 군의 7월 10일 합류 약속은 흔들립니다.': 'Tanhyeon has been breached. The Silla army is pouring toward Hwangsanbeol. Meanwhile the Tang fleet is <b>pinned down</b> off Gibeolpo. The pledge of both armies to join up on July 10 is wavering.',
    '탄현에서 신라군이 막혔습니다. 그러나 당군이 기벌포를 넘어 <b>사비로 직행</b>합니다. 신라군이 오기 전에 당군만으로 도성을 칠 수 있는지가 관건입니다.': 'The Silla army was stopped at Tanhyeon. But the Tang army has crossed Gibeolpo and is <b>heading straight for Sabi</b>. The question is whether the Tang can strike the capital alone before the Silla army arrives.',
    '남은 병력을 하나로 모아 승부를 거는 수밖에 없습니다.': 'There is nothing for it but to gather the remaining troops into one body and stake everything on a single battle.', '계백의 결사대를 이끌고 맞선다': 'Lead Gyebaek’s suicide band to meet them',
    '네 번의 접전.': 'Four clashes.', '결사대는 아직 버티고 있습니다.': 'The suicide band is still holding.', '결사대의 수는 크게 줄었으나 아직 서 있습니다.': 'The suicide band is much reduced but still stands.',
    '네 번의 접전. 결사대는 아직 버티고 있습니다. 신라 진영에서 <b>김흠순의 아들 반굴</b>이 단기로 돌진해 전사하고, 이어 <b>김품일의 {n}세 아들 관창</b>이 홀로 말을 달려 옵니다.': 'Four clashes. The suicide band is still holding. From the Silla camp, <b>Kim Heumsun’s son Bangul</b> charges in alone and dies in battle, and then <b>Kim Pumil’s {n}-year-old son Gwanchang</b> rides out alone.',
    '네 번의 접전. 결사대의 수는 크게 줄었으나 아직 서 있습니다. 신라 진영에서 <b>김흠순의 아들 반굴</b>이 단기로 돌진해 전사하고, 이어 <b>김품일의 {n}세 아들 관창</b>이 홀로 말을 달려 옵니다.': 'Four clashes. The suicide band is much reduced but still stands. From the Silla camp, <b>Kim Heumsun’s son Bangul</b> charges in alone and dies in battle, and then <b>Kim Pumil’s {n}-year-old son Gwanchang</b> rides out alone.',
    '성을 굳게 지키며 때를 기다린다': 'Hold the fortress firmly and bide your time', '지금 성 밖에서 당군을 선제 공격한다': 'Strike the Tang army first, outside the walls, right now', '[가상] 남은 병력으로 야전을 건다.': '[Hypothetical] Stake a field battle on the remaining troops.',
    '신라군이 오지 않는 지금, 소정방에게 사자와 금을 보내 철군을 교섭한다': 'With the Silla army not coming, send envoys and gold to Su Dingfang to negotiate a withdrawal', '[가상] 금 {n} 소모. 신라와의 약속이 어긋난 당군이 망설일 수 있다.': '[Hypothetical] Costs {n} gold. A Tang army whose pledge with Silla has gone awry may hesitate.',
    '신라군 없이 홀로 도성을 치는 일이 소정방에게도 부담입니다. 군량과 사기를 계산한 소정방은 교섭에 응합니다.': 'Attacking the capital alone, without the Silla army, is a burden even for Su Dingfang. Weighing provisions and morale, he agrees to negotiate.',
    '660년의 위기를 넘기다': 'Weathered the crisis of 660', '(성충의 계획 지원)': '(supported by Seongchung’s plan)',
    '계백의 결사대는 네 번 싸워 신라군에 큰 타격을 주었으나, 힘이 다해 갑니다.': 'Gyebaek’s suicide band fought four times and dealt Silla a heavy blow, but its strength is running out.',
    '결사대가 끝내 신라 삼군의 총공격을 막아 냈습니다. (실제 역사와 다릅니다.)': 'The suicide band finally held off the all-out assault of Silla’s three armies. (This differs from real history.)',
    '계백은 장렬히 전사하고, 좌평 충상·상영 등 20여 명이 포로가 되었습니다.': 'Gyebaek died a heroic death, and more than twenty men, including the chief ministers Chungsang and Sangyeong, were taken prisoner.',
    '적은 손실이 커지고 군량·사기가 흔들립니다.': 'The enemy’s losses mount, and its provisions and morale waver.', '방어선이 무너졌습니다.': 'The defensive line has collapsed.',
    '당의 선단이 무너졌습니다. (사료에 없는 결과)': 'The Tang fleet has collapsed. (A result not in the sources.)', '왜선이 불타고 바닷물이 붉어졌다고 전합니다. 풍은 도주하고 주류성은 항복합니다.': 'It is recorded that the Wa ships burned and the sea ran red. Pung flees, and Juryuseong surrenders.',
    '사료 속 이 전투의 지휘관': 'The commander of this battle in the sources', '부흥군·왜 연합': 'Restoration army & Wa alliance', '당 유인궤 수군': 'Tang navy under Liu Rengui', '계백 결사대': 'Gyebaek’s suicide band',
    '당 사신': 'Tang envoy'
  });
  /* 「…의 성문이 열렸습니다. 성은 X의 손에 넘어갔습니다.」 — 마지막 문장은 나라 이름이 끼어 있어 규칙으로 */
  RF(/^성은 (.+?)의 손에 넘어갔습니다\.$/, function (m) { var x = tr(m[1]); return x != null ? 'The fortress passed into ' + x + '’s hands.' : null; });
})();

/* English — 해상 작전 기록 끝의 ✔·✘ 표시와 몇몇 지명·부대 이름 마무리(2026-12-23) */
(function () {
  var I = SG.i18n, KO = /[가-힣]/;
  function A(o) { var d = I.dict.en; for (var k in o) if (!Object.prototype.hasOwnProperty.call(d, k)) d[k] = o[k]; }
  function tr(s) { var x = I.t(s); return typeof x === 'string' && !KO.test(x) ? x : null; }
  A({
    '신주': 'Sinju', '한강 하류': 'Lower Han River', '신라 신주(한강 하류)': 'Silla’s Sinju (lower Han River)', '백제 도성 방면(사비)': 'Baekje capital area (Sabi)', '당 이근행군(임진강 북쪽)': 'Tang army of Li Jinxing (north of the Imjin River)'
  });
  I.rules.en.push([/^(.+?) ([✔✘])$/, function (m) { var x = tr(m[1]); return x != null ? x + ' ' + m[2] : null; }]);
})();

/* English — 도읍 함락·천도·멸망 알림, 지형 설명줄, 맡긴 정무 머리말(2026-12-23) */
(function () {
  var I = SG.i18n, KO = /[가-힣]/;
  function A(o) { var d = I.dict.en; for (var k in o) if (!Object.prototype.hasOwnProperty.call(d, k)) d[k] = o[k]; }
  function RF(re, fn) { I.rules.en.push([re, fn]); }
  function tr(s) { var x = I.t(s); return typeof x === 'string' && !KO.test(x) ? x : null; }
  A({ '맡긴 정무': 'Delegated Affairs', '{n}~{n}년': 'Years {1}–{2}' });
  RF(/^(.+?) — 기병 ×(\d+(?:\.\d+)?), 궁·노 ×(\d+(?:\.\d+)?)(\. 기병이 많은 쪽이 제 힘을 못 씁니다\.)?$/, function (m) {
    var x = tr(m[1]); return x != null ? x + ' — Cavalry ×' + m[2] + ', archers & crossbows ×' + m[3] + (m[4] ? '. The side with more cavalry cannot use its strength.' : '') : null;
  });
  RF(/^(— )?(?:(.+?)의 공격으로 )?(.+?)은\(는\) (.+?)\(으\)로 달아나 조정을 다시 세웠습니다\.(?: 국력 (\d+) → (\d+)\.)?(?: 그곳마저 잃으면 나라가 무너집니다\.)?$/, function (m) {
    var by = m[2] ? tr(m[2]) : '', who = tr(m[3]), to = tr(m[4]); if (by == null || who == null || to == null) return null;
    return (m[1] || '') + (by ? 'Under attack by ' + by + ', ' : '') + who + ' fled to ' + to + ' and set up its court anew.' + (m[5] ? ' Power ' + m[5] + ' → ' + m[6] + '.' : '') + (/그곳마저/.test(m.input) ? ' If even that is lost, the nation will collapse.' : '');
  });
  RF(/^(— )?(?:(.+?)의 공격으로 )?도읍 (.+?)이\(가\) 함락되어 (.+?)의 조정이 무너졌습니다\.(?: 남은 성들은 주인을 잃고 이웃 나라들이 차례로 차지할 것입니다\.)?$/, function (m) {
    var by = m[2] ? tr(m[2]) : '', pl = tr(m[3]), who = tr(m[4]); if (by == null || pl == null || who == null) return null;
    return (m[1] || '') + (by ? 'Under attack by ' + by + ', the' : 'The') + ' capital ' + pl + ' fell and the court of ' + who + ' collapsed.' + (/남은 성들은/.test(m.input) ? ' The remaining fortresses will lose their master and be taken by neighboring states one after another.' : '');
  });
})();

/* English — 전투 기록의 부대 이름과 몇몇 알림 문장 마무리(2026-12-24). 이미 있는 번역은 덮어쓰지 않는다. */
(function () {
  var I = SG.i18n;
  function A(o) { var d = I.dict.en; for (var k in o) if (!Object.prototype.hasOwnProperty.call(d, k)) d[k] = o[k]; }
  A({
    /* 의자왕 660년 전투의 부대 이름. 패주 문장은 이름 끝의 「군」을 떼고 「… army」를 붙이므로 떼어 낸 형태도 함께 둔다 */
    '계백과 야전군': 'Gyebaek’s field army', '계백과 야전': 'Gyebaek’s field',
    '사비 방어군': 'Sabi defenders', '사비 방어': 'Sabi defensive',
    '탄현 방어군': 'Tanhyeon defenders', '탄현 방어': 'Tanhyeon defensive',
    '기벌포 방어군': 'Gibeolpo defenders', '기벌포 방어': 'Gibeolpo defensive',
    '당·신라군': 'Tang–Silla army', '당·신라': 'Tang–Silla',
    '백제 수군': 'Baekje navy', '백제 수': 'Baekje naval',
    '당 함대': 'Tang fleet', '당 상륙군': 'Tang landing force', '당 상륙': 'Tang landing',
    '주인 잃은 성들의 향방': 'Fate of the Masterless Fortresses',
    '군량이 바닥나 병사들이 이탈하고 민심이 흔들렸습니다.': 'Provisions ran out, soldiers deserted, and public favor wavered.'
  });
})();

/* English — 침공 「이유」 줄의 나머지 문구(2026-12-24) */
(function () {
  var I = SG.i18n, KO = /[가-힣]/;
  function A(o) { var d = I.dict.en; for (var k in o) if (!Object.prototype.hasOwnProperty.call(d, k)) d[k] = o[k]; }
  function tr(s) { var x = I.t(s); return typeof x === 'string' && !KO.test(x) ? x : null; }
  A({
    '우리가 {n}년에 그 땅을 친 일에 대한 보복': 'revenge for our strike on their land in {n}',
    '원정으로 본국이 빈 틈': 'the opening left at home by our expedition',
    '우리가 너무 커져 이웃이 위협을 느낀 것': 'our growth has made our neighbors feel threatened'
  });
  I.rules.en.push([/^(.+?)이\(가\) 우리의 팽창을 경계해 군을 모아 온 끝$/, function (m) { var x = tr(m[1]); return x != null ? x + ' grew wary of our expansion and massed its army' : null; }]);
})();

/* English — 해상 작전 창의 병력 요약줄, 연합군 침공의 제목·결과 문장(2026-12-24) */
(function () {
  var I = SG.i18n, KO = /[가-힣]/;
  function A(o) { var d = I.dict.en; for (var k in o) if (!Object.prototype.hasOwnProperty.call(d, k)) d[k] = o[k]; }
  function tr(s) { var x = I.t(s); return typeof x === 'string' && !KO.test(x) ? x : null; }
  A({
    '우리 수군 {n}': 'Our navy {n}',
    '적 선단(추정) ≈{n}': 'Enemy fleet (est.) ≈{n}', '적 선단(추정) {n}': 'Enemy fleet (est.) {n}', '적 선단(추정) ?': 'Enemy fleet (est.) ?', '적 선단(추정) ≈?': 'Enemy fleet (est.) ≈?',
    '연합군을 물리쳤습니다. 연합에 금이 가기 시작했습니다.': 'You beat back the allied army. Cracks have begun to appear in the coalition.',
    '큰 피를 흘렸으나 연합군을 돌려보냈습니다.': 'At the cost of heavy bloodshed, you turned the allied army back.',
    '연합군이 변경을 휩쓸었습니다. 성이 넘어가고 백성이 끌려갔습니다.': 'The allied army swept through the frontier. Fortresses fell and people were carried off.'
  });
  /* 「A·B 연합군의 침공」 — 일반 「…의 침공」 규칙보다 먼저 걸리도록 맨 앞에 끼운다 */
  I.rules.en.unshift([/^(.+) 연합군의 침공(?: — (승리|패배))?$/, function (m) {
    var x = tr(m[1]); if (x == null) return null;
    return x + ' Coalition Invasion' + (m[2] ? ' — ' + (m[2] === '승리' ? 'Victory' : 'Defeat') : '');
  }]);
})();

/* English — 견제 연합(경계·결성·해체·연합군 침공 소개)과 「…선단」 부대 이름 보강(2026-12-24) */
(function () {
  var I = SG.i18n, KO = /[가-힣]/;
  function A(o) { var d = I.dict.en; for (var k in o) if (!Object.prototype.hasOwnProperty.call(d, k)) d[k] = o[k]; }
  function tr(s) { var x = I.t(s); return typeof x === 'string' && !KO.test(x) ? x : null; }
  A({
    '우리 세력이 지나치게 커졌다고 이웃들이 판단했기 때문입니다.': 'Our neighbors judged that our power had grown too great.',
    '거듭 패한 연합은 뜻을 잃고 흩어졌습니다.': 'The coalition, beaten again and again, lost heart and scattered.',
    '연합에 남은 나라가 없습니다.': 'No nations remain in the coalition.',
    '우리 세력이 줄자 연합은 명분을 잃었습니다.': 'With our power diminished, the coalition lost its justification.',
    '외교의 노력으로 이웃 나라들이 손을 잡을 명분이 사라졌습니다.': 'Thanks to diplomatic effort, the neighbors no longer have a reason to join hands.',
    '이(가) 군을 합쳐 국경을 넘었습니다.': ' joined their armies and crossed the border.',
    '({n}년 결성된 연합의 {n}년째 공세) 지금까지의 어떤 침공보다 큰 규모입니다.': '(Year {2} of the offensive by the coalition formed in {1}) This is larger than any invasion so far.'
  });
  /* 「우리가 점령지 3곳·멸망시킨 나라 1곳·불어난 병력(으)로 지나치게 커졌다고 …」 — 이유 목록을 영어로 이어 붙인다 */
  I.rules.en.push([/^우리가 (.+)\(으\)로 지나치게 커졌다고 이웃들이 판단했기 때문입니다\.$/, function (m) {
    var parts = m[1].split('·'), out = [], q;
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if ((q = /^점령지 (\d+)곳$/.exec(p))) out.push(q[1] + ' occupied holding' + (q[1] === '1' ? '' : 's'));
      else if ((q = /^멸망시킨 나라 (\d+)곳$/.exec(p))) out.push(q[1] + ' state' + (q[1] === '1' ? '' : 's') + ' we destroyed');
      else if (p === '불어난 병력') out.push('a swollen army');
      else return null;
    }
    var list = out.length === 1 ? out[0] : out.length === 2 ? out[0] + ' and ' + out[1] : out.slice(0, -1).join(', ') + ', and ' + out[out.length - 1];
    return 'Our neighbors judged that we had grown too large, with ' + list + '.';
  }]);
  /* 「가야 선단」「왜 선단」 */
  I.rules.en.push([/^(.+) 선단$/, function (m) { var x = tr(m[1]); return x != null ? x.replace(/ \(Japan\)$/, '') + ' fleet' : null; }]);
})();

/* English — 견제 연합 결성 알림의 나머지 문장(2026-12-24) */
(function () {
  var I = SG.i18n;
  function A(o) { var d = I.dict.en; for (var k in o) if (!Object.prototype.hasOwnProperty.call(d, k)) d[k] = o[k]; }
  A({
    '끝내': 'In the end,',
    '세력이 손을 잡았습니다.': 'forces have joined hands.',
    '연합군이 이따금 쳐들어올 수 있습니다.': 'The allied army may invade from time to time.',
    '두 번 물리치거나, 한 나라와 관계를 {n} 이상으로 올려 떼어 내면 연합은 무너집니다.': 'Defeat it twice, or raise relations with one nation to {n} or higher to peel it away, and the coalition collapses.',
    '(실제 역사와 다른 전개)': '(a development that differs from real history)'
  });
})();
