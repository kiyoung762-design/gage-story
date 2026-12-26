/* 가게스토리 (GAGE STORY) — 업종 12종 데이터 · 샘플 · 톤 안내
 * 모든 문구는 이 앱을 위해 새로 쓴 오리지널 문장입니다. (외부 문구 인용 없음) */
(function () {
  'use strict';
  var GS = (window.GS = window.GS || {});

  GS.LANGS = ['ko', 'en', 'ja'];
  GS.LANG_LABEL = { ko: 'KO', en: 'EN', ja: 'JA' };

  GS.TONES = ['warm', 'fun', 'premium'];

  GS.TONE_META = {
    ko: {
      warm: { name: '따뜻 · 정겨운', desc: '골목 이웃처럼 다정하게', emoji: '🧡' },
      fun: { name: '유쾌 · 친근한', desc: '한 번에 웃고 가는 문구', emoji: '😆' },
      premium: { name: '프리미엄 · 감성', desc: '담백하고 격조 있게', emoji: '🕯️' }
    },
    en: {
      warm: { name: 'Warm & cozy', desc: 'Like a neighbor down the alley', emoji: '🧡' },
      fun: { name: 'Playful & friendly', desc: 'A line that makes people smile', emoji: '😆' },
      premium: { name: 'Premium & elegant', desc: 'Calm, spare and polished', emoji: '🕯️' }
    },
    ja: {
      warm: { name: '温かい・親しみ', desc: 'ご近所さんのように優しく', emoji: '🧡' },
      fun: { name: '楽しい・親近感', desc: '思わず笑顔になる言葉', emoji: '😆' },
      premium: { name: '上質・上品', desc: '静かで洗練された言葉', emoji: '🕯️' }
    }
  };

  /* 업종 12종 — 라벨·명사·분위기·키워드·해시태그·메뉴 한 줄 이유·첫 인사 */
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
      }
    },
    {
      key: 'hansik', emoji: '🍚',
      label: { ko: '한식·국밥', en: 'Korean home cooking', ja: '韓国料理・クッパ' },
      noun: { ko: '한식당', en: 'Korean kitchen', ja: '韓国食堂' },
      vibes: {
        ko: ['뚝배기 뚜껑을 여는 순간 피어오르는 김', '구수한 국물 냄새', '정성껏 차려낸 집밥 한 상'],
        en: ['steam rising as the pot lid lifts', 'the deep, savory smell of broth', 'a home-style table set with care'],
        ja: ['土鍋の蓋を開けた瞬間に立ちのぼる湯気', '香ばしいスープの匂い', '心を込めて並べた家庭の食卓']
      },
      keywords: {
        ko: ['한식', '국밥', '한식당', '가정식', '백반', '점심맛집'],
        en: ['korean food', 'gukbap', 'korean restaurant', 'homestyle', 'lunch'],
        ja: ['韓国料理', 'クッパ', '韓国食堂', '家庭料理', 'ランチ']
      },
      hashtags: {
        ko: ['한식', '국밥', '한식당', '집밥', '가정식', '든든한한끼'],
        en: ['koreanfood', 'gukbap', 'koreanrestaurant', 'homestyle', 'lunch'],
        ja: ['韓国料理', 'クッパ', '韓国食堂', '家庭料理', 'ランチ']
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
      }
    },
    {
      key: 'bunsik', emoji: '🍗',
      label: { ko: '분식·치킨', en: 'Snacks & fried chicken', ja: '粉食・チキン' },
      noun: { ko: '분식집', en: 'snack shop', ja: '粉食店' },
      vibes: {
        ko: ['바삭한 튀김옷이 부서지는 소리', '매콤한 떡볶이 김', '갓 튀겨낸 치킨의 고소한 냄새'],
        en: ['the crunch of a golden fried crust', 'the steam of spicy tteokbokki', 'the warm smell of chicken straight from the fryer'],
        ja: ['サクサクの衣がはじける音', 'ピリ辛トッポッキの湯気', '揚げたてチキンの香ばしい匂い']
      },
      keywords: {
        ko: ['분식', '치킨', '떡볶이', '튀김', '김밥', '간식'],
        en: ['korean snacks', 'fried chicken', 'tteokbokki', 'kimbap', 'takeout'],
        ja: ['粉食', 'チキン', 'トッポッキ', '天ぷら', 'キンパ']
      },
      hashtags: {
        ko: ['분식', '치킨', '떡볶이', '튀김', '김밥', '동네간식'],
        en: ['koreansnacks', 'friedchicken', 'tteokbokki', 'kimbap', 'takeout'],
        ja: ['粉食', 'チキン', 'トッポッキ', '天ぷら', 'キンパ']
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
      }
    },
    {
      key: 'bakery', emoji: '🥐',
      label: { ko: '베이커리', en: 'Bakery', ja: 'ベーカリー' },
      noun: { ko: '빵집', en: 'bakery', ja: 'パン屋' },
      vibes: {
        ko: ['이른 아침 오븐에서 갓 나온 빵 냄새', '버터 향이 가득한 진열대', '겉은 바삭 속은 촉촉한 빵'],
        en: ['bread just out of the oven in the early morning', 'butter in the air over the counter', 'crisp outside, soft inside'],
        ja: ['早朝オーブンから出たてのパンの香り', 'バターの香りが広がる棚', '外はサクッ、中はもっちり']
      },
      keywords: {
        ko: ['베이커리', '빵집', '수제빵', '크루아상', '소금빵', '동네빵집'],
        en: ['bakery', 'bread shop', 'artisan bread', 'croissant', 'salt bread', 'local bakery'],
        ja: ['ベーカリー', 'パン屋', '手作りパン', 'クロワッサン', '塩パン', '街のパン屋']
      },
      hashtags: {
        ko: ['베이커리', '빵집', '수제빵', '소금빵', '크루아상', '동네빵집'],
        en: ['bakery', 'breadshop', 'artisanbread', 'croissant', 'saltbread', 'localbakery'],
        ja: ['ベーカリー', 'パン屋', '手作りパン', '塩パン', 'クロワッサン', '街のパン屋']
      },
      whys: {
        ko: ['매일 아침 오븐에서 갓 나온', '버터 향이 살아 있는', '속까지 촉촉하게 구워낸'],
        en: ['fresh from the oven every morning', 'rich with real butter', 'baked so the inside stays soft'],
        ja: ['毎朝オーブンから出たての', 'バターの香りが生きている', '中までしっとり焼き上げた']
      },
      greeting: {
        ko: '어서 오세요, 방금 구운 빵 냄새 맡으러 오세요.',
        en: 'Welcome! Come follow the smell of bread fresh from the oven.',
        ja: 'いらっしゃいませ。焼きたてのパンの香りに誘われてどうぞ。'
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
      }
    },
    {
      key: 'craft', emoji: '💐',
      label: { ko: '공방·꽃집', en: 'Craft studio & flower shop', ja: '工房・花屋' },
      noun: { ko: '공방', en: 'studio', ja: '工房' },
      vibes: {
        ko: ['꽃 향기 가득한 작업대', '손끝에서 하나씩 태어나는 작품', '계절을 담은 꽃 한 다발'],
        en: ['a workbench full of flowers and their scent', 'pieces coming to life one by one at your fingertips', 'a bouquet holding the season'],
        ja: ['花の香りに満ちた作業台', '指先からひとつずつ生まれる作品', '季節を束ねた花束']
      },
      keywords: {
        ko: ['공방', '꽃집', '플라워', '원데이클래스', '핸드메이드', '꽃다발'],
        en: ['craft studio', 'flower shop', 'florist', 'one day class', 'handmade', 'bouquet'],
        ja: ['工房', '花屋', 'フラワー', '体験クラス', 'ハンドメイド', '花束']
      },
      hashtags: {
        ko: ['공방', '꽃집', '플라워', '원데이클래스', '핸드메이드', '꽃다발'],
        en: ['craftstudio', 'flowershop', 'florist', 'onedayclass', 'handmade', 'bouquet'],
        ja: ['工房', '花屋', 'フラワー', '体験クラス', 'ハンドメイド', '花束']
      },
      whys: {
        ko: ['손으로 만질수록 더 예뻐지는', '마음을 담아 고른 오늘의 한 점', '선물하는 사람도 기분 좋아지는'],
        en: ['that gets lovelier the more you handle it', 'picked today with care', 'that feels as good to give as to receive'],
        ja: ['手に取るほど愛しくなる', '想いを込めて選んだ今日の一点', '贈る人も嬉しくなる']
      },
      greeting: {
        ko: '어서 오세요. 오늘의 꽃 다발 골라 드릴게요.',
        en: 'Welcome. Let me help you pick today’s bouquet.',
        ja: 'いらっしゃいませ。今日の花束をお選びしますね。'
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
      }
    },
    {
      key: 'academy', emoji: '📚',
      label: { ko: '학원·교습소', en: 'Academy & tutoring', ja: '塾・教室' },
      noun: { ko: '학원', en: 'academy', ja: '教室' },
      vibes: {
        ko: ['“아, 이제 알겠어요!” 터지는 웃음', '아이 눈이 반짝이는 순간', '꼼꼼하게 채워지는 공책'],
        en: ['the “oh, now I get it!” moment', 'the sparkle in a student’s eyes', 'neatly filled-in notebooks'],
        ja: ['「あ、わかった！」と弾ける笑顔', '生徒の目が輝く瞬間', '丁寧に埋まっていくノート']
      },
      keywords: {
        ko: ['학원', '교습소', '공부방', '초등학생', '수업', '과외'],
        en: ['academy', 'tutoring', 'study room', 'elementary', 'classes', 'learning'],
        ja: ['塾', '教室', '学習塾', '小学生', '授業', '家庭教師']
      },
      hashtags: {
        ko: ['학원', '교습소', '공부방', '초등학생', '수업', '동네학원'],
        en: ['academy', 'tutoring', 'studyroom', 'elementary', 'classes', 'learning'],
        ja: ['塾', '教室', '学習塾', '小学生', '授業', '地元の塾']
      },
      whys: {
        ko: ['아이가 스스로 이해할 때까지', '한 명 한 명 챙기는', '재미있게, 제대로 가르치는'],
        en: ['until the student truly understands on their own', 'attention for every single student', 'taught properly, and with joy'],
        ja: ['子どもが自分で理解できるまで', '一人ひとりを丁寧に', '楽しく、きちんと教える']
      },
      greeting: {
        ko: '어서 오세요! 오늘 수업 준비됐지요?',
        en: 'Welcome! Ready for today’s lesson?',
        ja: 'いらっしゃいませ！今日の授業の準備はいいですか？'
      }
    },
    {
      key: 'pet', emoji: '🐾',
      label: { ko: '반려동물·기타', en: 'Pets & more', ja: 'ペット・その他' },
      noun: { ko: '가게', en: 'shop', ja: 'お店' },
      vibes: {
        ko: ['반가워 꼬리를 흔드는 순간', '포근한 털 사이 손길', '산책길에 만난 귀여운 얼굴'],
        en: ['a happy tail wagging hello', 'a hand in warm, soft fur', 'a cute face met on the evening walk'],
        ja: ['うれしそうにしっぽを振る瞬間', 'ふわふわの毛に触れる手', '散歩道で出会うかわいい顔']
      },
      keywords: {
        ko: ['애견미용', '반려동물', '펫샵', '동물병원', '유치원', '반려견'],
        en: ['pet grooming', 'pet shop', 'pet care', 'pet salon', 'dog', 'pets'],
        ja: ['トリミング', 'ペット', 'ペットショップ', 'ペットホテル', '犬', '動物']
      },
      hashtags: {
        ko: ['반려동물', '애견미용', '펫샵', '강아지', '고양이', '동네반려동물'],
        en: ['pets', 'petgrooming', 'petshop', 'dog', 'cat', 'petlover'],
        ja: ['ペット', 'トリミング', 'ペットショップ', '犬', '猫', 'ペット好き']
      },
      whys: {
        ko: ['꼬리부터 흔들게 되는', '아이도 사람도 반하게 되는', '한 마리 한 마리 정성껏 챙기는'],
        en: ['that gets tails wagging', 'that wins over pets and people alike', 'with care for every single animal'],
        ja: ['しっぽが自然に振れる', 'ペットも人も夢中になる', '一匹ずつ丁寧に']
      },
      greeting: {
        ko: '어서 오세요! 오늘도 반가워요, 꼬리 흔드는 우리 친구.',
        en: 'Welcome! Always happy to see you — and that wagging tail.',
        ja: 'いらっしゃいませ！今日も会えてうれしいです、しっぽを振るお友だち。'
      }
    }
  ];

  /* 첫 화면 샘플 — 수완동 골목호프 · 밤맥 */
  GS.SAMPLES = {
    ko: {
      industry: 'hof',
      name: '밤맥',
      area: '수완동 골목호프',
      story: '10년 직장생활을 접고, 퇴근길에 한 잔 기대는 내 집 같은 가게를 만들고 싶었습니다.',
      highlights: ['수제 꼬치 12종', '국내산 생맥주', '새벽 2시까지'],
      event: '오픈 주간 생맥주 1+1',
      tone: 'warm'
    },
    en: {
      industry: 'hof',
      name: 'BAM-MEK',
      area: 'Suwan-dong alley pub',
      story: 'After ten years at a desk, I wanted a neighborhood pub where you can lean back for one glass on the way home.',
      highlights: ['12 house-made skewers', 'Korean craft draft beer', 'Open until 2 a.m.'],
      event: 'Opening week: draft beer 1+1',
      tone: 'warm'
    },
    ja: {
      industry: 'hof',
      name: 'バムメク',
      area: 'スワン洞の路地裏',
      story: '10年の会社勤めを離れ、帰り道に一杯ひっかける「家のような店」を作りたかったのです。',
      highlights: ['手作り串12種', '国産生ビール', '深夜2時まで'],
      event: 'オープン週間 生ビール1+1',
      tone: 'warm'
    }
  };

  GS.getIndustry = function (key) {
    for (var i = 0; i < GS.INDUSTRIES.length; i++) {
      if (GS.INDUSTRIES[i].key === key) return GS.INDUSTRIES[i];
    }
    return GS.INDUSTRIES[0];
  };
})();
