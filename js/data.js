/* 가게스토리 v2 (GAGE STORY) — 업종 12종 · 능청 톤 4종 · 대표 샘플
 * 모든 문구는 이 앱을 위해 새로 쓴 오리지널 문장입니다. (외부 문구 인용 없음) */
(function () {
  'use strict';
  var GS = (window.GS = window.GS || {});

  GS.LANGS = ['ko', 'en', 'ja'];
  GS.LANG_LABEL = { ko: 'KO', en: 'EN', ja: 'JA' };

  /* 이야기 결(톤) 4종 — 기본은 '능청 노포' */
  GS.TONES = ['naughty', 'bold', 'fact', 'warm'];

  GS.TONE_META = {
    ko: {
      naughty: { name: '능청 노포', desc: '담백·뻔뻔·피식 웃기는 동네 노포 입담', emoji: '😎' },
      bold: { name: '뻔뻔한 선언', desc: '“안주만 팔겠습니다” 급 굵직한 한 방', emoji: '🔥' },
      fact: { name: '팩트폭격', desc: '연도·경력·숫자로 말하는 솔직함', emoji: '🧾' },
      warm: { name: '따뜻한 고백', desc: '오버 없이 담백하게 전하는 단골집 마음', emoji: '🍶' }
    },
    en: {
      naughty: { name: 'Cheeky old-timer', desc: 'Deadpan, brazen, makes you smirk', emoji: '😎' },
      bold: { name: 'Brazen declaration', desc: 'One big line that stops people at the door', emoji: '🔥' },
      fact: { name: 'Fact punch', desc: 'Years, numbers and straight talk', emoji: '🧾' },
      warm: { name: 'Quiet confession', desc: 'A neighborhood regular’s honest heart', emoji: '🍶' }
    },
    ja: {
      naughty: { name: 'ふてぶて老舗', desc: '淡々と、図々しく、クスッと笑える路地の口上', emoji: '😎' },
      bold: { name: '堂々宣言', desc: '「つまみしか売りません」級の一撃', emoji: '🔥' },
      fact: { name: '事実ストレート', desc: '年号・年季・数字で語る正直さ', emoji: '🧾' },
      warm: { name: '静かな告白', desc: '気取らず淡々と伝える常連店の気持ち', emoji: '🍶' }
    }
  };

  /* 업종 12종 — 라벨·명사·분위기·키워드·해시태그·메뉴 한 줄 이유·첫 인사 + 업종 전용 간판 한 줄(signs) + 약속(promise) */
  GS.INDUSTRIES = [
    {
      key: 'hof', emoji: '🍺',
      label: { ko: '호프집·주점', en: 'Beer pub & bar', ja: '居酒屋・ビアパブ' },
      noun: { ko: '호프집', en: 'pub', ja: '居酒屋' },
      vibes: {
        ko: ['시원한 생맥주 거품이 올라가는 소리', '숯불 위 꼬치가 노릇해지는 냄새', '잔을 부딪히는 웃음소리'],
        en: ['the sound of cold draft beer rising in the glass', 'the smell of skewers turning golden over the grill', 'glasses clinking with laughter'],
        ja: ['冷たい生ビールの泡が立ちのぼる音', '炭火で串がこんがり焼ける香り', 'グラスが触れ合う笑い声']
      },
      keywords: {
        ko: ['호프집', '생맥주', '수제맥주', '꼬치', '안주', '골목호프'],
        en: ['beer pub', 'draft beer', 'craft beer', 'skewers', 'pub food', 'local bar'],
        ja: ['居酒屋', '生ビール', 'クラフトビール', '串焼き', 'おつまみ', '地元の居酒屋']
      },
      hashtags: {
        ko: ['호프집', '생맥주', '수제맥주', '호프', '안주맛집', '골목호프'],
        en: ['beerpub', 'draftbeer', 'craftbeer', 'skewers', 'pubfood', 'localpub'],
        ja: ['居酒屋', '生ビール', 'クラフトビール', '串焼き', 'おつまみ', '地元居酒屋']
      },
      whys: {
        ko: ['오늘 밤 한 잔의 이유가 되는 한 접시', '잔을 부딪히게 만드는 맛', '매일 아침 정성껏 준비한 술친구'],
        en: ['the bite that gives tonight’s glass a reason', 'the taste that makes glasses clink', 'a daily-made companion to your drink'],
        ja: ['今夜の一杯の理由になる一皿', 'グラスを合わせたくなる味', '毎朝丁寧に仕込むお酒の友']
      },
      greeting: {
        ko: '오늘 하루 수고하셨어요. 편한 자리로 앉으세요.',
        en: 'You must be tired today. Take any seat you like.',
        ja: '今日もお疲れさまでした。お好きな席へどうぞ。'
      },
      signs: {
        ko: {
          naughty: ['안주만 팔겠습니다', '맥주는 곁들이는 겁니다. 진짜는 안주입니다', '과자값만 받겠습니다', '딱 한 잔만 먹고 싶을 땐 서서 드세요. 앉으면 두 잔 마십니다'],
          bold: ['과자값만 받겠습니다', '앉아서 오래 마시는 집 아닙니다. 한 잔 하고 일어나는 집입니다', '술값으로 장난 안 치겠습니다. 대신 안주는 큰 접시로', '안주 없이 술만 마시는 집 아닙니다'],
          fact: ['생맥주 통은 매일 아침 새로 정리합니다', '안주 열두 가지, 전부 주방에서 직접 만듭니다'],
          warm: ['오늘 하루 수고하셨습니다. 한 잔만 하고 가세요', '꼬치 꽂아 두었으니 편하게 앉으세요', '딱 한 잔만 하실 분, 편하게 서서 드세요']
        },
        en: {
          naughty: ['We sell snacks only', 'Beer is a side dish here — the food is the main event', 'Snack money only', 'Just one quick glass? Drink it standing. Sit down and it turns into two'],
          bold: ['Snack money only', 'Not a sit-and-stay bar. One glass, then up', 'No games with the price — just big plates of food', 'This is not a place where you drink without eating'],
          fact: ['Draft lines cleaned fresh every morning', 'Twelve bar snacks, every one made in-house'],
          warm: ['You worked hard today. Just one glass, then rest', 'Skewers are on — take any seat you like', 'Just one glass? Stand comfortably — nobody’s rushing you']
        },
        ja: {
          naughty: ['つまみしか売りません', 'ビールは添え物です。主役はつまみです', 'おつまみ代だけいただきます', '一杯だけのつもりなら立ってどうぞ。座ると二杯になります'],
          bold: ['おつまみ代だけいただきます', '座って長く飲む店ではありません。一杯飲んで立つ店です', '酒の値段で小細工はしません。その分つまみは大皿で', '酒だけ飲ませる店じゃありません'],
          fact: ['生ビールのタンクは毎朝入れ替えます', 'おつまみ12種、全部厨房で手作りです'],
          warm: ['今日もお疲れさまでした。一杯だけ飲んで帰ってください', '串を焼いてあります。どうぞお好きな席へ', '一杯だけの方、気軽に立って飲んでください']
        }
      },
      subs: {
        ko: {
          naughty: ['딱 한 잔만 먹고 싶을 때 서서 먹는 맥주 한 잔 — 과자값만 받겠습니다'],
          bold: ['딱 한 잔만 먹고 싶을 때 서서 먹는 맥주 한 잔 — 과자값만 받겠습니다 하면서 바삭한 과자 한 봉지'],
          fact: ['딱 한 잔만 먹고 싶을 때 서서 먹는 맥주 한 잔, 과자값만 받습니다'],
          warm: ['딱 한 잔만 먹고 싶은 날, 서서 편하게 드세요']
        },
        en: {
          naughty: ['One quick glass, drunk standing — snack money only'],
          bold: ['When you just want one, a standing beer — snack money only, plus a crispy bag of snacks'],
          fact: ['One standing glass when you want just one — snack money only'],
          warm: ['On a one-glass night, stand and take your time']
        },
        ja: {
          naughty: ['ちょっと一杯だけのとき、立って飲むビール一杯 — おつまみ代だけいただきます'],
          bold: ['ちょっと一杯だけのとき、立って飲むビール一杯 — おつまみ代だけ、サクサクおつまみ一袋'],
          fact: ['一杯だけのときは立ち飲みで、おつまみ代だけ'],
          warm: ['一杯だけの夜は、立って気軽にどうぞ']
        }
      },
      promise: {
        ko: ['안주가 별로면 말씀하세요. 다음 접시는 제가 더 챙겨 드립니다', '잔이 비어도 자리는 치우지 않겠습니다. 천천히 드세요'],
        en: ['If the snack isn’t right, tell us — the next plate is on me.', 'No rushing you out. Stay as long as you like.'],
        ja: ['おつまみが合わなければ言ってください。次の一皿は私がおごります', 'グラスが空いても席はそのまま。ゆっくりどうぞ']
      }
    },
    {
      key: 'hansik', emoji: '🍚',
      label: { ko: '국밥·해장국', en: 'Gukbap & hangover soup', ja: 'クッパ・酔い覚ましスープ' },
      noun: { ko: '국밥집', en: 'gukbap house', ja: 'クッパ屋' },
      vibes: {
        ko: ['뚝배기 뚜껑을 여는 순간 피어오르는 김', '구수한 국물 냄새', '정성껏 차려낸 집밥 한 상'],
        en: ['steam rising as the pot lid lifts', 'the deep, savory smell of broth', 'a home-style table set with care'],
        ja: ['土鍋の蓋を開けた瞬間に立ちのぼる湯気', '香ばしいスープの匂い', '心を込めて並べた家庭の食卓']
      },
      keywords: {
        ko: ['국밥', '해장국', '돼지국밥', '순대국', '콩나물국밥', '해장'],
        en: ['gukbap', 'hangover soup', 'pork soup', 'korean soup', 'lunch', 'korean food'],
        ja: ['クッパ', '酔い覚ましスープ', '豚クッパ', 'スンデクッパ', '韓国料理', 'ランチ']
      },
      hashtags: {
        ko: ['국밥', '해장국', '국밥집', '해장', '든든한한끼', '동네맛집'],
        en: ['gukbap', 'hangoversoup', 'koreansoup', 'lunch', 'koreanfood', 'localfood'],
        ja: ['クッパ', '酔い覚まし', '韓国料理', 'ランチ', '地元グルメ']
      },
      whys: {
        ko: ['한 끼를 든든하게 채워 주는 국물 한 숟갈', '집밥 같은 편안함', '오늘 아침부터 정성껏 끓인 맛'],
        en: ['a spoonful of broth that fills you up properly', 'the comfort of a home-cooked meal', 'simmered with care since this morning'],
        ja: ['しっかりお腹を満たすスープのひと口', '家庭の味のような安心感', '朝から丁寧に煮込んだ一杯']
      },
      greeting: {
        ko: '어서 오세요, 따뜻한 국물부터 드릴게요.',
        en: 'Welcome in — we will start you off with something warm.',
        ja: 'いらっしゃいませ、温かいスープからどうぞ。'
      },
      signs: {
        ko: {
          naughty: ['국물만 잘 끓이면 됩니다. 나머지는 욕심입니다', '해장은 보장합니다. 숙취 해소 인증은 못 해 드립니다'],
          bold: ['국물로 말하겠습니다', '육수는 거짓말하지 않습니다'],
          fact: ['새벽에 불 켜고 저녁에 끕니다. 그 사이가 우리 국물입니다', '국물은 오늘 아침에 시작한 것만 나갑니다'],
          warm: ['뜨거운 국물 한 숟갈이면 말이 필요 없습니다', '어서 오세요, 국물부터 떠 드릴게요']
        },
        en: {
          naughty: ['If the broth is right, everything else is just ambition', 'Hangover cure guaranteed. The certificate, we can’t promise'],
          bold: ['We let the broth do the talking', 'Good stock never lies'],
          fact: ['Stove on before dawn, off after dinner — that’s our broth', 'Only today’s pot goes out'],
          warm: ['One hot spoonful says it all', 'Come in — let’s start you with a warm bowl']
        },
        ja: {
          naughty: ['スープさえ上手く煮れば十分。あとは欲です', '二日酔い対策は保証します。完全回復の証明はできません'],
          bold: ['スープで語ります', '出汁は嘘をつきません'],
          fact: ['明け方に火をつけ、夕方に消す。その間がうちのスープです', '今日炊いた分だけをお出しします'],
          warm: ['熱いスープのひと口で言葉はいりません', 'いらっしゃいませ。スープからどうぞ']
        }
      },
      promise: {
        ko: ['국물이 부족하면 말없이 더 부어 드립니다', '한 끼는 든든하게. 양 적다고 느끼시면 말씀하세요'],
        en: ['Low on broth? We’ll refill it without asking.', 'A meal should fill you — tell us if it’s not enough.'],
        ja: ['スープが足りなければ無言で注ぎ足します', '一食はしっかり。足りなければ言ってください']
      }
    },
    {
      key: 'gogi', emoji: '🥩',
      label: { ko: '고깃집', en: 'Korean BBQ', ja: '焼肉・肉料理' },
      noun: { ko: '고깃집', en: 'BBQ house', ja: '焼肉店' },
      vibes: {
        ko: ['불판 위에서 지글지글 익어가는 소리', '숯불 향이 골목까지 퍼지고', '두툼한 고기 한 점의 윤기'],
        en: ['the sizzle of meat on the grill', 'charcoal smoke drifting down the alley', 'the shine of a thick, well-marbled slice'],
        ja: ['鉄板で肉がじゅうじゅう焼ける音', '路地まで漂う炭火の香り', '分厚い肉の艶']
      },
      keywords: {
        ko: ['고깃집', '숯불구이', '삼겹살', '생고기', '고기집', '회식'],
        en: ['korean bbq', 'charcoal grill', 'pork belly', 'bbq restaurant', 'dinner'],
        ja: ['焼肉', '炭火焼き', 'サムギョプサル', '焼肉店', '会食']
      },
      hashtags: {
        ko: ['고깃집', '숯불구이', '삼겹살', '생고기', '고기맛집', '회식장소'],
        en: ['koreanbbq', 'charcoalgrill', 'porkbelly', 'bbq', 'meatlover'],
        ja: ['焼肉', '炭火焼き', 'サムギョプサル', '焼肉店', '会食']
      },
      whys: {
        ko: ['숯불 향이 고기에 스며들도록', '한 점 한 점 정성껏 재어 굽는 맛', '잔에 기대지 않고 고기로 말하는 집'],
        en: ['grilled so the charcoal smoke soaks into every slice', 'marinated and turned with patience', 'a place that speaks through its meat'],
        ja: ['炭の香りをまとわせて焼き上げる', '一枚ずつ丁寧に焼き上げる味', '肉で語る店']
      },
      greeting: {
        ko: '화력 좋은 자리로 안내해 드릴게요. 편하게 앉으세요.',
        en: 'Let me seat you where the grill is just right. Make yourself comfortable.',
        ja: '火加減のいい席へご案内します。どうぞお掛けください。'
      },
      signs: {
        ko: {
          naughty: ['고기만 팔겠습니다. 불판은 저희가 관리합니다', '고기가 맛없으면 말씀하세요. 제가 먹겠습니다'],
          bold: ['불판 위에서는 거짓말이 안 됩니다', '한 점 한 점, 불 앞에서 정직하겠습니다'],
          fact: ['숯은 미리 불려 두었습니다. 기다리지 마세요', '오늘 들어온 고기만 오늘 올립니다'],
          warm: ['오늘 같이 먹을 사람, 여기 앉으세요', '고기가 익는 동안 이야기 나누시면 됩니다']
        },
        en: {
          naughty: ['We sell meat. We’ll take care of the grill', 'If the meat isn’t good, tell us — I’ll eat it myself'],
          bold: ['Nobody lies over charcoal', 'Slice by slice, honest in front of the fire'],
          fact: ['Charcoal is lit ahead of time — no waiting', 'Only today’s meat goes on the grill today'],
          warm: ['Whoever you’re eating with tonight, sit here', 'Talk while the meat cooks']
        },
        ja: {
          naughty: ['肉だけ売ります。鉄板はこちらで見ます', '肉がまずかったら言ってください。私が食べます'],
          bold: ['鉄板の前では嘘がつけません', '一枚一枚、火の前で正直に'],
          fact: ['炭は先に起こしてあります。待たせません', '今日入った肉だけを今日焼きます'],
          warm: ['今夜一緒に食べる人、こちらへどうぞ', '肉が焼ける間、お話ししていてください']
        }
      },
      promise: {
        ko: ['고기는 저희가 잘 구워 드립니다. 굽다 태우지 마세요', '불판 갈이는 언제든 불러 주세요'],
        en: ['We’ll cook it properly for you — save your energy.', 'Call us anytime to change the grill.'],
        ja: ['肉はこちらで上手に焼きます。焦がさないでください', '鉄板の交換はいつでも呼んでください']
      }
    },
    {
      key: 'pocha', emoji: '🏮',
      label: { ko: '포차·이자카야', en: 'Pocha & izakaya', ja: '屋台酒場・居酒屋' },
      noun: { ko: '포차', en: 'late-night bar', ja: '屋台酒場' },
      vibes: {
        ko: ['밤거리에 퍼지는 꼬치 냄새', '종이컵에 따르는 소주 소리', '이자카야 문 여는 순간의 따뜻한 불빛'],
        en: ['skewers smoking across the night street', 'soju pouring into a paper cup', 'the warm light as an izakaya door opens'],
        ja: ['夜の通りに広がる串の香り', '紙コップに注ぐ焼酎の音', '居酒屋の扉を開けた瞬間の温かい灯り']
      },
      keywords: {
        ko: ['포차', '이자카야', '야식', '꼬치', '오뎅', '심야술집'],
        en: ['pocha', 'izakaya', 'late night food', 'skewers', 'odeng', 'night bar'],
        ja: ['屋台酒場', '居酒屋', '夜食', '串焼き', 'おでん', '深夜酒場']
      },
      hashtags: {
        ko: ['포차', '이자카야', '야식', '꼬치', '오뎅', '심야술집'],
        en: ['pocha', 'izakaya', 'latenight', 'skewers', 'odeng', 'nightbar'],
        ja: ['屋台酒場', '居酒屋', '夜食', '串焼き', 'おでん', '深夜酒場']
      },
      whys: {
        ko: ['밤이 길어질수록 더 맛있는 안주', '한 잔의 이유가 되는 한 접시', '늦은 밤까지 기다리는 따뜻한 한 그릇'],
        en: ['a dish that gets better the longer the night runs', 'one plate that gives the glass a reason', 'a warm bowl that waits until late'],
        ja: ['夜が長くなるほど美味しいつまみ', '一杯の理由になる一皿', '遅い夜まで待つ温かい一鉢']
      },
      greeting: {
        ko: '어서 오세요. 오늘 밤은 여기서 길게 앉으세요.',
        en: 'Welcome in. Stay a while tonight.',
        ja: 'いらっしゃいませ。今夜はゆっくりしていってください。'
      },
      signs: {
        ko: {
          naughty: ['밤만 되면 문 여는 게 우리 생업입니다', '안주가 먼저입니다. 술은 그다음 순서입니다', '과자값만 받겠습니다', '딱 한 잔만 먹고 싶은 날, 서서 한 잔 어떠세요'],
          bold: ['밤새 열어 두겠습니다. 잠은 내일 잡니다', '오늘 밤의 주인공은 손님입니다'],
          fact: ['꼬치는 아침에 꽂고 저녁에 굽습니다', '가격표에 숨은 숫자 없습니다'],
          warm: ['늦은 밤, 기대 앉을 자리 하나는 남겨 두겠습니다', '하루 끝에 한 잔, 여기서 접으세요']
        },
        en: {
          naughty: ['Opening at night is our day job', 'Food comes first. Drinks are second in line', 'Snack money only', 'Just one glass kind of night? Have it standing'],
          bold: ['We stay open all night. Sleep tomorrow', 'Tonight belongs to you'],
          fact: ['Skewers are threaded in the morning, grilled at night', 'No hidden numbers on the menu'],
          warm: ['A seat by the counter is saved for your late night', 'End the day with one glass here']
        },
        ja: {
          naughty: ['夜になると店を開けるのが生業です', 'つまみが先です。お酒はその次です', 'おつまみ代だけいただきます', '一杯だけの夜は、立って一杯どうですか'],
          bold: ['朝まで開けておきます。睡眠は明日', '今夜の主役はお客さんです'],
          fact: ['串は朝に刺し、夜に焼きます', 'メニューに隠れた数字はありません'],
          warm: ['遅い夜、寄りかかれる席を一つ残しておきます', '一日の締めはここで一杯どうぞ']
        }
      },
      promise: {
        ko: ['마지막 잔까지 기다리겠습니다. 재촉하지 않습니다', '별로인 안주는 말씀해 주세요. 다음 번에 제대로 내어드립니다'],
        en: ['We wait until your last glass. No rushing.', 'Tell us if a dish missed — next round we’ll nail it.'],
        ja: ['最後の一杯まで待ちます。急かしません', '合わないつまみは言ってください。次はきちんと出します']
      }
    },
    {
      key: 'bunsik', emoji: '🍢',
      label: { ko: '분식', en: 'Snacks & tteokbokki', ja: '粉食・トッポッキ' },
      noun: { ko: '분식집', en: 'snack shop', ja: '粉食店' },
      vibes: {
        ko: ['바삭한 튀김옷이 부서지는 소리', '매콤한 떡볶이 김이 모락모락', '갓 말아낸 김밥 한 줄'],
        en: ['the crunch of a golden fried crust', 'the steam of spicy tteokbokki', 'a kimbap roll just sliced'],
        ja: ['サクサクの衣がはじける音', 'ピリ辛トッポッキの湯気', '巻きたてキンパの一本']
      },
      keywords: {
        ko: ['분식', '떡볶이', '튀김', '김밥', '라면', '순대'],
        en: ['korean snacks', 'tteokbokki', 'kimbap', 'fried snacks', 'ramyeon', 'sundae'],
        ja: ['粉食', 'トッポッキ', '天ぷら', 'キンパ', 'ラーメン', 'スンデ']
      },
      hashtags: {
        ko: ['분식', '떡볶이', '튀김', '김밥', '동네간식', '분식집'],
        en: ['koreansnacks', 'tteokbokki', 'kimbap', 'friedsnacks', 'snackshop'],
        ja: ['粉食', 'トッポッキ', '天ぷら', 'キンパ', '街のおやつ']
      },
      whys: {
        ko: ['한 입에 바삭함이 퍼지는', '매콤달콤이 딱 맞는', '갓 튀겨낸 그 순간을 그대로'],
        en: ['crisp that spreads at the first bite', 'the right balance of spicy and sweet', 'served the very moment it leaves the fryer'],
        ja: ['ひと口で広がるサクサク感', '甘辛ちょうどいい味', '揚げたてをそのまま']
      },
      greeting: {
        ko: '어서 오세요! 갓 튀겨 드릴게요, 잠깐만 기다려 주세요.',
        en: 'Welcome! We will fry it fresh for you — just a moment.',
        ja: 'いらっしゃいませ！揚げたてをお出ししますので少々お待ちください。'
      },
      signs: {
        ko: {
          naughty: ['떡볶이 국물에 김밥을 찍어도 괜찮습니다. 안 내쫓습니다', '어릴 때 먹던 그 맛입니다. 가격은 지금입니다'],
          bold: ['떡볶이 하나로 승부합니다', '양념은 아끼지 않습니다. 눈물은 조금 나올 수 있습니다'],
          fact: ['떡은 매일 아침 썰어 둡니다', '튀김 기름은 매일 바꿉니다'],
          warm: ['방과 후의 그 간식, 그대로 드릴게요', '배고픈 오후, 갓 튀긴 걸로 채워 드리겠습니다']
        },
        en: {
          naughty: ['Dip gimbap in tteokbokki sauce — we won’t kick you out', 'Same taste as childhood. Price is today’s'],
          bold: ['Tteokbokki is the whole game', 'Never stingy with sauce. It may bring a few tears'],
          fact: ['Rice cakes sliced fresh every morning', 'Frying oil changed daily'],
          warm: ['That after-school snack, just as you remember', 'Hungry afternoon? Fresh out of the fryer']
        },
        ja: {
          naughty: ['トッポッキの汁にキンパを浸しても大丈夫。追い出しません', '子どもの頃の味です。値段は今のです'],
          bold: ['トッポッキ一本で勝負します', 'タレは惜しみません。涙は少し出るかもしれません'],
          fact: ['餅は毎朝切っておきます', '揚げ油は毎日替えます'],
          warm: ['放課後のあのおやつ、そのまま出します', 'お腹の空いた午後、揚げたてで満たしてください']
        }
      },
      promise: {
        ko: ['학생이든 어른이든 같은 양 드립니다', '떡볶이 맵기 조절은 말씀만 하세요'],
        en: ['Same portion for students and grown-ups.', 'Tteokbokki spice level — just say the word.'],
        ja: ['学生でも大人でも同じ量です', 'トッポッキの辛さは言ってください']
      }
    },
    {
      key: 'cafe', emoji: '☕',
      label: { ko: '카페·디저트', en: 'Cafe & dessert', ja: 'カフェ・デザート' },
      noun: { ko: '카페', en: 'cafe', ja: 'カフェ' },
      vibes: {
        ko: ['갓 내린 원두 향', '따뜻한 라떼 위의 우유 거품', '창가에 앉은 오후의 햇살'],
        en: ['the smell of freshly ground beans', 'soft milk foam on a warm latte', 'afternoon sun resting by the window'],
        ja: ['挽きたての豆の香り', '温かいラテの上のきめ細かい泡', '窓辺に差し込む午後の日差し']
      },
      keywords: {
        ko: ['카페', '디저트카페', '라떼', '핸드드립', '케이크', '분위기좋은카페'],
        en: ['cafe', 'dessert cafe', 'latte', 'hand drip', 'cake', 'cozy cafe'],
        ja: ['カフェ', 'デザートカフェ', 'ラテ', 'ハンドドリップ', 'ケーキ', '落ち着くカフェ']
      },
      hashtags: {
        ko: ['카페', '디저트카페', '라떼', '핸드드립', '카페스타그램', '동네카페'],
        en: ['cafe', 'dessertcafe', 'latte', 'handdrip', 'coffeelover', 'localcafe'],
        ja: ['カフェ', 'デザートカフェ', 'ラテ', 'ハンドドリップ', 'カフェ巡り', '地元カフェ']
      },
      whys: {
        ko: ['한 모금에 하루가 잔잔해지는', '정성을 다해 준비한 한 잔·한 조각', '디저트와도, 커피와도 잘 어울리는'],
        en: ['a sip that settles your whole day', 'made with care, piece by piece', 'the perfect pairing for a slow afternoon'],
        ja: ['ひと口で一日が穏やかになる', '心を込めて丁寧に仕上げた', 'ゆっくりした午後にぴったりの']
      },
      greeting: {
        ko: '어서 오세요. 오늘의 원두 향부터 맡아보세요.',
        en: 'Welcome in. Start with the aroma of today’s beans.',
        ja: 'いらっしゃいませ。今日の豆の香りからどうぞ。'
      },
      signs: {
        ko: {
          naughty: ['커피는 진하게, 말은 짧게 하겠습니다', '원두는 정직합니다. 사장만 능청스럽습니다'],
          bold: ['한 잔에 값어치를 하겠습니다', '디저트가 본업이고 커피는 거들 뿐입니다'],
          fact: ['오늘 내린 커피는 오늘 다 팝니다', '원두 로스팅 날짜를 적어 드립니다'],
          warm: ['창가 자리 비워 뒀습니다. 오늘 오후는 여기서 쉬어 가세요', '한 모금에 하루가 잔잔해지면 좋겠습니다']
        },
        en: {
          naughty: ['Strong coffee, short sentences', 'The beans are honest. Only the owner is cheeky'],
          bold: ['One cup will be worth it', 'Dessert is the main job — coffee just helps'],
          fact: ['Today’s brew sells out today', 'We tell you the roast date'],
          warm: ['The window seat is saved for your afternoon', 'May one sip settle your whole day']
        },
        ja: {
          naughty: ['コーヒーは濃く、言葉は短く', '豆は正直です。店主だけがふてぶてしい'],
          bold: ['一杯で元を取らせます', 'デザートが本業、コーヒーは添え物です'],
          fact: ['今日淹れた分は今日で終わり', '焙煎日をお伝えします'],
          warm: ['窓際の席を空けてあります。今日の午後はここで休んでください', 'ひと口で一日が穏やかになれば']
        }
      },
      promise: {
        ko: ['맘에 안 드는 한 잔은 말씀해 주세요. 다시 내려 드립니다', '오래 앉으셔도 괜찮습니다. 눈치 보지 마세요'],
        en: ['If the cup isn’t right, tell us — we’ll brew it again.', 'Stay as long as you like. No side-eye.'],
        ja: ['気に入らなければ言ってください。淹れ直します', '長居しても大丈夫。気にしないでください']
      }
    },
    {
      key: 'chicken', emoji: '🍗',
      label: { ko: '치킨', en: 'Fried chicken', ja: 'チキン' },
      noun: { ko: '치킨집', en: 'chicken shop', ja: 'チキン屋' },
      vibes: {
        ko: ['갓 튀겨낸 치킨의 고소한 냄새', '바삭한 튀김옷이 부서지는 소리', '새벽까지 이어지는 치맥 이야기'],
        en: ['the warm smell of chicken fresh from the fryer', 'the crunch of golden batter', 'late-night chicken-and-beer talk'],
        ja: ['揚げたてチキンの香ばしい匂い', 'サクサクの衣がはじける音', '深夜まで続くチメクの話']
      },
      keywords: {
        ko: ['치킨', '후라이드', '양념치킨', '치킨집', '치맥', '배달치킨'],
        en: ['fried chicken', 'chicken shop', 'chimaek', 'spicy chicken', 'delivery chicken'],
        ja: ['チキン', 'フライドチキン', 'ヤンニョムチキン', 'チメク', '出前チキン']
      },
      hashtags: {
        ko: ['치킨', '후라이드', '양념치킨', '치킨집', '치맥', '동네치킨'],
        en: ['friedchicken', 'chicken', 'chimaek', 'spicychicken', 'localchicken'],
        ja: ['チキン', 'フライドチキン', 'ヤンニョムチキン', 'チメク', '地元チキン']
      },
      whys: {
        ko: ['겉은 바삭 속은 촉촉하게', '주문 후에 갓 튀겨내는', '한 마리 가득 담은 정성'],
        en: ['crisp outside, juicy inside', 'fried to order, fresh every time', 'a whole chicken’s worth of care'],
        ja: ['外はサクッ、中はジューシー', '注文後に揚げたて', '一羽分たっぷりの真心']
      },
      greeting: {
        ko: '어서 오세요! 주문하시면 갓 튀겨 드릴게요.',
        en: 'Welcome! Order up and we’ll fry it fresh for you.',
        ja: 'いらっしゃいませ！ご注文いただいてから揚げたてをお出しします。'
      },
      signs: {
        ko: {
          naughty: ['닭은 매일 아침 제가 직접 손질합니다', '치킨은 튀김옷이 아니라 마음이라고 하셔서 정성껏 입혔습니다'],
          bold: ['바삭함에는 타협 없습니다', '갓 튀긴 것만 내어드립니다. 재튀김은 없습니다'],
          fact: ['기름은 매일 갈아 끼웁니다', '닭 한 마리 분량 표기 그대로 드립니다'],
          warm: ['오늘 저녁, 같이 닭 한 마리 어떠세요', '빈손으로 오셔도 괜찮습니다. 치킨은 저희가 합니다']
        },
        en: {
          naughty: ['I clean every chicken myself each morning', 'They say chicken is heart, not batter — so we coat it with care'],
          bold: ['No compromise on crunch', 'Only fresh-fried. No re-frying'],
          fact: ['Oil changed daily', 'What the menu says a whole chicken is, that’s what you get'],
          warm: ['How about one chicken together tonight?', 'Come empty-handed — we’ll handle the chicken']
        },
        ja: {
          naughty: ['鶏は毎朝自分で下処理します', 'チキンは衣じゃなく心だと言うので、丁寧にまとわせました'],
          bold: ['サクサクには妥協しません', '揚げたてだけ。揚げ直しはしません'],
          fact: ['油は毎日替えます', '一羽分の表記どおりにお出しします'],
          warm: ['今夜、一緒にチキンはいかがですか', '手ぶらでどうぞ。チキンはこちらで用意します']
        }
      },
      promise: {
        ko: ['기다리시는 동안 미안함을 최선으로 갚겠습니다', '주문 실수는 바로 바꿔 드립니다'],
        en: ['Sorry for the wait — we’ll make it worth it.', 'Any mix-up is fixed on the spot.'],
        ja: ['待ち時間の分、最高の揚げたてで返します', '注文ミスはすぐ交換します']
      }
    },
    {
      key: 'jungsik', emoji: '🥟',
      label: { ko: '중식', en: 'Chinese kitchen', ja: '中華料理' },
      noun: { ko: '중식당', en: 'Chinese restaurant', ja: '中華料理店' },
      vibes: {
        ko: ['웍에서 불꽃이 솟는 소리', '고소한 짜장 향', '김이 모락모락 나는 짬뽕 한 그릇'],
        en: ['flames leaping from the wok', 'the rich smell of black bean sauce', 'a steaming bowl of jjamppong'],
        ja: ['中華鍋から炎が立つ音', '香ばしいジャージャーの香り', '湯気が立つチャンポン一鉢']
      },
      keywords: {
        ko: ['중식당', '짜장면', '짬뽕', '탕수육', '중화요리', '볶음밥'],
        en: ['chinese restaurant', 'jajangmyeon', 'jjamppong', 'tangsu-yuk', 'chinese food', 'fried rice'],
        ja: ['中華料理店', 'ジャージャー麺', 'チャンポン', '酢豚', '中華', 'チャーハン']
      },
      hashtags: {
        ko: ['중식당', '짜장면', '짬뽕', '탕수육', '중화요리', '동네중식'],
        en: ['chinesefood', 'jajangmyeon', 'jjamppong', 'tangsuyuk', 'chineserestaurant'],
        ja: ['中華料理', 'ジャージャー麺', 'チャンポン', '酢豚', '町中華']
      },
      whys: {
        ko: ['불맛이 살아 있는 한 접시', '갓 뽑아낸 면의 탄력', '한 그릇으로 배부른 넉넉함'],
        en: ['a plate with real wok fire', 'noodles with fresh-pulled bounce', 'one bowl that fills you up'],
        ja: ['香ばしい火力が生きている一皿', '打ちたて麺のコシ', '一鉢で満足できるボリューム']
      },
      greeting: {
        ko: '어서 오세요, 따뜻한 짜장 한 그릇 바로 올려드릴게요.',
        en: 'Welcome! A warm bowl of jajang is coming right up.',
        ja: 'いらっしゃいませ。温かいジャージャー麺をすぐお持ちします。'
      },
      signs: {
        ko: {
          naughty: ['불 관리가 요리의 팔할입니다. 나머지 이할은 제 고집입니다', '웍 소리로 먼저 인사드리겠습니다'],
          bold: ['불맛 하나는 자신 있습니다', '양은 넉넉하게, 간은 정확하게'],
          fact: ['면 반죽은 매일 아침 시작합니다', '소스는 매일 새로 만듭니다'],
          warm: ['따뜻한 짜장 한 그릇 내어드릴게요', '가족처럼 앉으세요. 넉넉히 차려 드리겠습니다']
        },
        en: {
          naughty: ['Wok control is 80% of cooking. The rest is my stubbornness', 'The wok says hello first'],
          bold: ['Wok hei is one thing we’ve got', 'Big portions, precise seasoning'],
          fact: ['Noodle dough starts every morning', 'Sauces made fresh daily'],
          warm: ['Let me bring you a warm bowl of jajang', 'Sit like family — we’ll set a generous table']
        },
        ja: {
          naughty: ['火加減が料理の八割。残り二割は私のこだわりです', 'まずは中華鍋の音でご挨拶'],
          bold: ['香ばしい火力は自信があります', '量はたっぷり、味付けは正確に'],
          fact: ['麺の生地は毎朝仕込みます', 'ソースは毎日新しく作ります'],
          warm: ['温かいジャージャー麺をお出しします', '家族のように座ってください。たっぷり用意します']
        }
      },
      promise: {
        ko: ['배부르게 드시고 가시게 하겠습니다', '매운맛 조절은 말씀하세요. 간도 맞춰 드립니다'],
        en: ['You will leave full.', 'Spice and salt — tell us how you like it.'],
        ja: ['お腹いっぱいで帰っていただきます', '辛さも塩加減もご要望どおりに']
      }
    },
    {
      key: 'beauty', emoji: '💇',
      label: { ko: '미용실·네일', en: 'Hair & nail salon', ja: '美容室・ネイル' },
      noun: { ko: '미용실', en: 'salon', ja: 'サロン' },
      vibes: {
        ko: ['새 머릿결을 거울로 확인하는 설렘', '향긋한 샴푸 거품', '손끝에 반짝이는 네일'],
        en: ['the little thrill of seeing your new hair in the mirror', 'the scent of soft shampoo foam', 'nails catching the light at your fingertips'],
        ja: ['新しい髪を鏡で見るワクワク', 'いい香りのシャンプーの泡', '指先にきらめくネイル']
      },
      keywords: {
        ko: ['미용실', '네일샵', '헤어샵', '커트', '펌', '네일아트'],
        en: ['hair salon', 'nail salon', 'haircut', 'perm', 'nail art', 'beauty salon'],
        ja: ['美容室', 'ネイルサロン', 'ヘアサロン', 'カット', 'パーマ', 'ネイルアート']
      },
      hashtags: {
        ko: ['미용실', '네일샵', '헤어샵', '커트', '펌', '네일아트'],
        en: ['hairsalon', 'nailsalon', 'haircut', 'perm', 'nailart', 'beautysalon'],
        ja: ['美容室', 'ネイルサロン', 'ヘアサロン', 'カット', 'パーマ', 'ネイルアート']
      },
      whys: {
        ko: ['거울 앞에서 한 번 더 웃게 되는', '손끝까지 기분 좋아지는', '상담부터 다르게 하는'],
        en: ['that makes you smile again in the mirror', 'that lifts your mood down to your fingertips', 'that starts with a real consultation'],
        ja: ['鏡の前でもう一度笑顔になれる', '指先まで気分が上がる', 'カウンセリングから丁寧な']
      },
      greeting: {
        ko: '어서 오세요. 오늘 어떤 스타일 원하세요? 편하게 상담해 드릴게요.',
        en: 'Welcome. What style are you thinking of today? Let’s talk it through.',
        ja: 'いらっしゃいませ。今日はどんなスタイルにしますか？ご相談からどうぞ。'
      },
      signs: {
        ko: {
          naughty: ['머리는 매일 새로 자라지만, 실력은 안 늙습니다', '커트는 가위보다 대화가 먼저입니다'],
          bold: ['거울 앞에서 한 번 더 웃게 만들어 드리겠습니다', '상담 없이 가위 들지 않습니다'],
          fact: ['사용한 약제와 재고는 다 보여 드립니다', '예약 시간은 지킵니다. 기다리게 하지 않겠습니다'],
          warm: ['오늘 하루 바꾸고 싶은 머리, 편하게 말씀해 주세요', '나오시는 길에 기분이 한 끗 달라지면 좋겠습니다']
        },
        en: {
          naughty: ['Hair grows back every day. Skill doesn’t age', 'A haircut starts with a conversation, not scissors'],
          bold: ['We’ll make you smile once more in the mirror', 'No scissors before a real consultation'],
          fact: ['We show every product we use', 'Appointments start on time'],
          warm: ['Tell us what you want to change today', 'Hope you leave a little lighter']
        },
        ja: {
          naughty: ['髪は毎日伸びますが、腕は老いません', 'カットはハサミより会話が先です'],
          bold: ['鏡の前でもう一度笑顔になっていただきます', 'カウンセリングなしでハサミは持ちません'],
          fact: ['使う薬剤も在庫もすべてお見せします', '予約時間は守ります'],
          warm: ['今日変えたい髪、お気軽にどうぞ', '帰り道、少し気分が変われば嬉しいです']
        }
      },
      promise: {
        ko: ['원하는 스타일과 다르면 말씀해 주세요. 다시 다듬어 드립니다', '머리 손상 없이, 최선의 스타일로 맞춰 드립니다'],
        en: ['Not what you pictured? Tell us and we’ll adjust it.', 'The best style, with as little damage as possible.'],
        ja: ['イメージと違えば言ってください。整え直します', '髪への負担を抑え、ベストな形に']
      }
    },
    {
      key: 'laundry', emoji: '🧺',
      label: { ko: '세탁·수선', en: 'Laundry & tailoring', ja: 'クリーニング・お直し' },
      noun: { ko: '세탁소', en: 'laundry', ja: 'クリーニング店' },
      vibes: {
        ko: ['깨끗하게 정리된 옷깃', '보송보송한 수건의 향', '바늘 한 땀 정성스러운 수선'],
        en: ['a freshly pressed collar', 'the smell of soft, clean towels', 'careful stitches put in by hand'],
        ja: ['きれいに整った襟元', 'ふわふわのタオルの香り', '一針一針丁寧なお直し']
      },
      keywords: {
        ko: ['세탁소', '수선', '드라이클리닝', '기장수선', '명품수선', '동네세탁소'],
        en: ['laundry', 'dry cleaning', 'tailoring', 'alteration', 'hemming', 'local laundry'],
        ja: ['クリーニング', 'お直し', 'ドライクリーニング', '裾上げ', 'リフォーム', '街のクリーニング']
      },
      hashtags: {
        ko: ['세탁소', '수선', '기장수선', '드라이클리닝', '명품수선', '동네세탁소'],
        en: ['laundry', 'drycleaning', 'tailoring', 'alteration', 'hemming', 'localcleaner'],
        ja: ['クリーニング', 'お直し', '裾上げ', 'ドライクリーニング', 'リフォーム', '街のクリーニング']
      },
      whys: {
        ko: ['입을수록 더 아껴지게', '옷의 수명을 늘려 드리는', '디테일까지 살려 드리는'],
        en: ['that makes you treasure it more with every wear', 'that helps your clothes last longer', 'that brings every detail back'],
        ja: ['着るほど愛着がわく', '服の寿命を延ばす', '細部まで蘇らせる']
      },
      greeting: {
        ko: '어서 오세요, 맡기실 옷 편하게 주세요.',
        en: 'Welcome — hand over anything you need cleaned or mended.',
        ja: 'いらっしゃいませ。お預けになるお品をどうぞ。'
      },
      signs: {
        ko: {
          naughty: ['옷은 거짓말을 안 합니다. 얼마나 아끼셨는지 다 보입니다', '맡기신 옷, 사장님이 직접 봅니다'],
          bold: ['얼룩 하나 남기지 않겠습니다', '바늘 한 땀, 타협 없습니다'],
          fact: ['맡기신 날짜와 찾는 날짜를 적어 드립니다', '세제와 온도는 옷감에 맞춰 따로 씁니다'],
          warm: ['입던 옷도 새 옷처럼 돌려드릴게요', '급하게 필요하셔도 편하게 말씀해 주세요']
        },
        en: {
          naughty: ['Clothes don’t lie — you can see how well they were loved', 'The owner checks every item personally'],
          bold: ['Not one stain left behind', 'Every stitch, no compromise'],
          fact: ['Drop-off and pick-up dates written down', 'Detergent and temperature matched to each fabric'],
          warm: ['We’ll make your old favorites feel new', 'In a hurry? Just tell us']
        },
        ja: {
          naughty: ['服は嘘をつきません。どれだけ大事にされたか丸見えです', '預かった服は店主が直接見ます'],
          bold: ['シミを一つも残しません', '一針一針、妥協なし'],
          fact: ['預かり日と仕上がり日をお書きします', '洗剤と温度は素材に合わせて分けます'],
          warm: ['着古した服も新品同様にお返しします', 'お急ぎでも気軽に言ってください']
        }
      },
      promise: {
        ko: ['옷감에 무리 가는 세탁은 하지 않겠습니다', '찾으실 때 꼼꼼히 보여 드리고 드립니다'],
        en: ['We won’t wash anything that could hurt the fabric.', 'We’ll show you every item at pick-up.'],
        ja: ['生地に無理な洗いはしません', 'お渡しの際に丁寧に確認します']
      }
    },
    {
      key: 'mart', emoji: '🛒',
      label: { ko: '동네마트', en: 'Neighborhood mart', ja: '街のスーパー' },
      noun: { ko: '마트', en: 'mart', ja: 'スーパー' },
      vibes: {
        ko: ['싱싱한 과일과 채소의 색', '동네 인사가 오가는 계산대', '필요한 게 다 있는 진열대'],
        en: ['bright rows of fresh fruit and vegetables', 'neighbors chatting at the checkout', 'shelves with everything you need'],
        ja: ['新鮮な果物と野菜の色', 'ご近所の挨拶が行き交うレジ', '必要なものが揃う棚']
      },
      keywords: {
        ko: ['마트', '동네마트', '과일', '채소', '정육', '생활용품'],
        en: ['mart', 'grocery', 'fruit', 'vegetables', 'butcher', 'household goods'],
        ja: ['スーパー', '街のスーパー', '果物', '野菜', '精肉', '日用品']
      },
      hashtags: {
        ko: ['마트', '동네마트', '과일', '채소', '정육', '생활용품'],
        en: ['mart', 'grocery', 'fruit', 'vegetables', 'localshop'],
        ja: ['スーパー', '街のスーパー', '果物', '野菜', '日用品']
      },
      whys: {
        ko: ['오늘 들어온 싱싱한 재료', '필요한 것만 골라 놓은 알찬 구성', '가격표 그대로 정직한'],
        en: ['fresh today, straight in', 'only the things you actually need', 'honest — the tag is the price'],
        ja: ['今日届いた新鮮な食材', '必要なものだけ揃えた構成', '値札どおりの正直さ']
      },
      greeting: {
        ko: '어서 오세요. 필요한 거 다 있나요? 천천히 보세요.',
        en: 'Welcome in. Finding everything you need? Take your time.',
        ja: 'いらっしゃいませ。お探しのものはありますか？ゆっくりどうぞ。'
      },
      signs: {
        ko: {
          naughty: ['동네마트는 사장님이 어디 있는지 보이는 게 장점입니다', '가격표 붙은 대로 받습니다. 눈치 게임 없습니다'],
          bold: ['동네에서 제일 싼 건 장담 못 합니다. 제일 정직한 건 장담합니다', '필요한 것만 팔겠습니다'],
          fact: ['오늘 들어온 과일은 오늘 앞줄에 둡니다', '가격표와 계산대 금액이 같습니다'],
          warm: ['짐 들어 드릴게요. 천천히 보세요', '동네 분들이 자주 찾는 것만 골라 놨습니다']
        },
        en: {
          naughty: ['The best thing about a corner mart? You can see the owner', 'You pay what the price tag says. No guessing games'],
          bold: ['We can’t promise the cheapest. We promise the most honest', 'Only what you need — that’s all we sell'],
          fact: ['Today’s fruit goes in the front row today', 'Shelf price equals checkout price'],
          warm: ['Let me carry that for you. Take your time', 'Only what neighbors actually buy']
        },
        ja: {
          naughty: ['街のスーパーの良さは店主がどこにいるか見えることです', '値札どおりにいただきます。駆け引きなし'],
          bold: ['一番安いとは言えません。一番正直だとは言えます', '必要なものだけ売ります'],
          fact: ['今日届いた果物は今日の最前列へ', '値札とレジの金額は同じです'],
          warm: ['重いものはお持ちします。ゆっくりどうぞ', 'ご近所さんがよく買うものだけ並べています']
        }
      },
      promise: {
        ko: ['상한 거 있으면 바로 바꿔 드립니다', '찾는 물건 있으면 말씀하세요. 없으면 가져다 드립니다'],
        en: ['If anything isn’t fresh, we’ll swap it instantly.', 'Can’t find something? Ask — we’ll get it for you.'],
        ja: ['傷んだものはすぐ交換します', '探し物があれば言ってください。なければ取り寄せます']
      }
    },
    {
      key: 'fitness', emoji: '🏋️',
      label: { ko: '헬스·필라테스', en: 'Gym & pilates', ja: 'ジム・ピラティス' },
      noun: { ko: '헬스장', en: 'gym', ja: 'ジム' },
      vibes: {
        ko: ['운동 끝 시원한 땀방울', '오늘도 해냈다는 뿌듯함', '호흡을 따라 천천히 움직이는 동작'],
        en: ['a cool sweat at the end of a session', 'the quiet pride of showing up today', 'movement following the breath, slow and steady'],
        ja: ['運動のあとの爽やかな汗', '今日もやり切った充実感', '呼吸に合わせてゆっくり動く動作']
      },
      keywords: {
        ko: ['헬스장', '필라테스', 'PT', '피티', '체형교정', '동네헬스장'],
        en: ['gym', 'pilates', 'personal training', 'fitness', 'posture', 'workout'],
        ja: ['ジム', 'ピラティス', 'パーソナル', 'フィットネス', '姿勢改善', 'ワークアウト']
      },
      hashtags: {
        ko: ['헬스장', '필라테스', 'PT', '체형교정', '동네헬스장', '운동기록'],
        en: ['gym', 'pilates', 'personaltraining', 'fitness', 'workout', 'posture'],
        ja: ['ジム', 'ピラティス', 'パーソナル', 'フィットネス', '姿勢改善', '運動記録']
      },
      whys: {
        ko: ['처음 와도 부담 없는', '자세 하나까지 봐 드리는', '꾸준히 오게 만드는'],
        en: ['beginner-friendly from day one', 'checked down to every posture detail', 'that keeps you coming back'],
        ja: ['初めてでも安心の', '姿勢のひとつまで見る', '続けたくなる']
      },
      greeting: {
        ko: '어서 오세요! 오늘 컨디션은 어떠세요?',
        en: 'Welcome! How are you feeling today?',
        ja: 'いらっしゃいませ！今日の調子はいかがですか？'
      },
      signs: {
        ko: {
          naughty: ['운동은 오셔야 시작됩니다. 저는 여기서 기다립니다', '오늘 안 오시면 내일 두 배로 힘듭니다'],
          bold: ['자세 하나까지 봐 드립니다', '보여 주기용 헬스장 아닙니다'],
          fact: ['기구 사용법은 첫날 제가 다 알려 드립니다', '상담 없이 끊지 마세요. 목적부터 듣겠습니다'],
          warm: ['처음이어도 괜찮습니다. 오늘 한 동작부터 시작하세요', '운동 끝에 웃으실 수 있게 옆에서 돕겠습니다']
        },
        en: {
          naughty: ['Exercise starts when you show up. I’ll be waiting here', 'Skip today and tomorrow is twice as hard'],
          bold: ['We’ll watch every joint', 'Not a gym for showing off'],
          fact: ['Every machine explained on day one', 'No sign-up before a consultation'],
          warm: ['First time is fine. Start with one movement today', 'We’ll be beside you so you smile at the end']
        },
        ja: {
          naughty: ['運動は来てから始まります。こちらで待っています', '今日来なければ明日は倍しんどいです'],
          bold: ['姿勢の一つまで見ます', '見せるためのジムではありません'],
          fact: ['器具の使い方は初日に全部説明します', 'カウンセリングなしで契約しません'],
          warm: ['初めてでも大丈夫。今日は一つの動きから', '運動のあと笑っていられるよう手伝います']
        }
      },
      promise: {
        ko: ['무리한 권유는 하지 않습니다', '자세가 안 되면 처음부터 다시 알려 드립니다'],
        en: ['No pushy sales.', 'If form slips, we’ll walk you through it again.'],
        ja: ['無理な勧誘はしません', 'フォームが崩れたら最初からまた教えます']
      }
    }
  ];

  /* 대표 샘플 — 1호: 잠자다 맥주집(안주만 팔겠습니다) / 2호: 서서한잔(과자값만 받겠습니다) */
  GS.SAMPLE_PRESETS = {
    ko: [
      {
        industry: 'hof',
        name: '잠자다',
        area: '수완동 골목호프',
        year: '2026년 겨울',
        career: '식자재 사장님 30년',
        story: '잠자다 맥주집이나 할까 하고 생각했습니다. 가만보니 다른 가게들은 장사가 안 되니 소주값을 내리네 어쩌네 하는데, 호프집만은 그런 이벤트를 안 하더군요. 그래서 탄생했습니다.',
        highlights: ['수제 꼬치 12종', '매일 아침 직접 담근 김치', '새벽 2시까지'],
        event: '',
        tone: 'naughty'
      },
      {
        industry: 'hof',
        name: '서서한잔',
        area: '수완동 골목호프',
        year: '2026년 겨울',
        career: '식자재 사장님 30년',
        story: '딱 한 잔만 먹고 싶을 때 서서 먹는 맥주 한 잔 — 과자값만 받겠습니다 하면서 바삭한 과자 한 봉지. 그게 이 집의 전부입니다. 앉아서 오래 마시는 집이 아니라, 한 잔 하고 일어나는 집입니다.',
        highlights: ['서서 마시는 한 잔', '바삭한 과자 한 봉지', '과자값만 받습니다'],
        event: '',
        tone: 'bold'
      }
    ],
    en: [
      {
        industry: 'hof',
        name: 'JAMJADA',
        area: 'Suwan-dong alley pub',
        year: 'Winter 2026',
        career: 'Ingredient supplier 30 years',
        story: 'I thought of opening a beer pub while lying down. Then I noticed other places were cutting soju prices because business was slow — but not a single beer pub was joining in. So here we are.',
        highlights: ['12 house-made skewers', 'House-pickled kimchi', 'Open until 2 a.m.'],
        event: '',
        tone: 'naughty'
      },
      {
        industry: 'hof',
        name: 'STANDING ONE',
        area: 'Suwan-dong alley pub',
        year: 'Winter 2026',
        career: 'Ingredient supplier 30 years',
        story: 'When you just want one quick glass, a standing beer — snack money only, plus a crispy bag of snacks. That’s the whole place. Not a sit-and-stay bar — a one-glass-and-go bar.',
        highlights: ['One standing glass', 'A crispy bag of snacks', 'Snack money only'],
        event: '',
        tone: 'bold'
      }
    ],
    ja: [
      {
        industry: 'hof',
        name: 'ジャムジャダ',
        area: 'スワン洞の路地裏',
        year: '2026年冬',
        career: '食材業者30年',
        story: '寝ながらビール屋でもやろうかと思いました。見てみると他の店は商売がうまくいかないからと焼酎の値を下げたりしているのに、ビアパブだけはそんなイベントをやらないんです。それで誕生しました。',
        highlights: ['手作り串12種', '毎朝漬ける自家製キムチ', '深夜2時まで'],
        event: '',
        tone: 'naughty'
      },
      {
        industry: 'hof',
        name: 'スタンディング一杯',
        area: 'スワン洞の路地裏',
        year: '2026年冬',
        career: '食材業者30年',
        story: 'ちょっと一杯だけ飲みたいとき、立って飲むビール一杯 — おつまみ代だけいただきます、とサクサクおつまみ一袋。それがこの店の全部です。座って長く飲む店ではなく、一杯飲んで立てる店です。',
        highlights: ['立ち飲み一杯', 'サクサクおつまみ一袋', 'おつまみ代だけ'],
        event: '',
        tone: 'bold'
      }
    ]
  };
  GS.SAMPLES = {
    ko: GS.SAMPLE_PRESETS.ko[0],
    en: GS.SAMPLE_PRESETS.en[0],
    ja: GS.SAMPLE_PRESETS.ja[0]
  };

  GS.getIndustry = function (key) {
    for (var i = 0; i < GS.INDUSTRIES.length; i++) {
      if (GS.INDUSTRIES[i].key === key) return GS.INDUSTRIES[i];
    }
    return GS.INDUSTRIES[0];
  };
})();
