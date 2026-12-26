/* 가게스토리 — 언어별 문장 템플릿 팩 (ko / en / ja)
 * `{토큰}` 은 generator.js 의 fmt() 가 치환한다. ko 전용 조사 표기: `{name:이/가}`, `{list:을/를}` 등. */
(function () {
  'use strict';
  var GS = (window.GS = window.GS || {});

  var KO = {
    defaults: { name: '우리 가게', area: '우리 동네', hl: '대표 메뉴' },
    story: {
      titles: {
        warm: ['{name}, {area}에 불을 켜다', '{area}의 작은 불빛, {name}'],
        fun: ['{area} 등장! {name} 개업했습니다', '드디어 문 열었습니다, {name}!', '오늘부터 {area}는 {name} 세상!'],
        premium: ['{name} — {area}에 새겨진 시간', '{area}에 자리한 {name}의 이야기']
      },
      openings: {
        warm: ['{area}에 작은 불 하나를 켰습니다. 이름은 {name}.', '{area}, 오늘 밤 처음으로 {name}의 문을 열었습니다.'],
        fun: ['짧게 말하고 크게 외칩니다! {area}에 {name}이 문을 열었습니다.', '기다리고 기다리던 {name}, 드디어 {area}에 오픈!'],
        premium: ['{area}. 오늘, {name}이 조용히 첫 문을 열었습니다.', '{name:은/는} {area}에 작은 자리를 가졌습니다.']
      },
      reasonLead: {
        warm: ['이 가게를 시작하게 된 마음은 하나입니다.', '문을 열기까지 이런 생각이 있었습니다.'],
        fun: ['왜 가게를 열었냐고요?', '우리 {name}이 가게를 연 이유, 딱 하나입니다.'],
        premium: ['{name}이 문을 열기까지의 마음은 이렇습니다.', '이 공간을 준비하며 품었던 생각 하나.']
      },
      noReason: {
        warm: ['말로 다 담지 못한 사연도 있지만, 마음은 하나입니다. 오늘 이 자리에 서기까지 정성을 다했습니다.'],
        fun: ['사연은 짧게, 맛은 길게! 말보다 직접 보여 드리겠습니다.'],
        premium: ['많은 설명보다, 직접 방문해 느껴 보시길 바랍니다. 오늘 이 자리를 정성껏 준비했습니다.']
      },
      whats: {
        warm: ['문을 열면 {vibe1:이/가} 먼저 반깁니다. {list} — 이 모든 것이 {name:이/가} 정성껏 준비한 자랑거리입니다.'],
        fun: ['들어오자마자 {vibe1:이/가} 반겨요! {list} — 다 자신 있습니다!'],
        premium: ['들어서면 {vibe1:이/가} 가장 먼저 맞이합니다. {list}, 이 모든 것이 {name:이/가} 고집하는 자랑거리입니다.']
      },
      neighbor: {
        warm: ['{area}에서 오래오래, 이웃 같은 가게로 남고 싶습니다. 화려하지 않아도 매일 같은 맛과 같은 마음으로 문을 열겠습니다.', '{area}를 오가는 분들이 편하게 들렀다 가는 곳이 되고 싶습니다. 처음 오신 분도, 매일 오시는 분도 똑같이 반갑게 맞겠습니다.'],
        fun: ['{area} 이웃 여러분, 편하게 오세요! 어색하면 더 좋고요, 금방 친해집시다.', '{area}에서 오래오래 장사하겠습니다. 한 번 오시면 단골 명단에 자동 등록입니다.'],
        premium: ['{area}의 일상을 조금 더 특별하게 만드는 공간으로 남겠습니다. 불필요한 것을 덜어내고, 본질에 집중하겠습니다.', '{area}에서 가장 정갈한 자리를 지키겠습니다. 단정하게 차린 한 상과, 오래 기억되는 시간을 약속합니다.']
      },
      eventLead: {
        warm: ['그리고 한 가지 약속이 더 있습니다.', '오픈을 기념해 작은 선물도 준비했습니다.'],
        fun: ['오픈 기념, 준비했습니다!', '잠깐, 여기서 끝이 아닙니다!'],
        premium: ['오프닝을 기념하며,', '오픈을 맞아']
      },
      eventTpl: {
        warm: ['{event:을/를} 준비했습니다. 부담 없이 들러 한 번 따뜻한 마음을 나눠 주세요.', '{event}도 하고 있습니다. 가족처럼, 이웃처럼 편하게 찾아 주세요.'],
        fun: ['{event}! 이건 못 참지요. 오시면 바로 확인하실 수 있습니다.', '{event} 하고 있습니다! 오늘 오세요, 진짜입니다!'],
        premium: ['{event:을/를} 준비했습니다. {name}의 첫인상을 경험해 보시길 권합니다.', '{event:을/를} 진행합니다. 잠시 들러 {name}의 공기를 느껴 보세요.']
      },
      noEvent: {
        warm: ['특별한 이벤트보다 매일의 정성으로 보답하겠습니다. 부담 없이 들러 주세요.'],
        fun: ['계산은 정직하게, 양은 넉넉하게! 오늘 오셔서 직접 확인하세요.'],
        premium: ['{name:은/는} 열린 문과 정갈한 상으로 손님을 맞습니다. 편안한 마음으로 방문해 주세요.']
      },
      closing: {
        warm: ['오늘보다 내일이 더 정겨운 가게가 되겠습니다. 문 앞에서 기다리겠습니다.', '한 번 오시면 단골이 되고 싶어지는 가게, {name:이/가} 되겠습니다.'],
        fun: ['{area}의 새로운 핫스팟, {name}에서 만납시다!', '오늘 한 잔, 내일 또 한 잔. {name}이 책임집니다!'],
        premium: ['{name:은/는} 오늘보다 완성된 내일을 준비합니다. 조용히 그러나 오래, 곁에 있겠습니다.', '한 번의 방문이 오래 기억되도록, {name}이 정성을 다하겠습니다.']
      },
      signoff: '— {name} 일동'
    },

    banner: {
      headlines: {
        warm: [
          '{name}, {area}에 문을 열었습니다',
          '{area}의 새 자리, {name}',
          '집처럼 편한 {noun}, {name}',
          '{hl1:이/가} 기다리는 {name}',
          '{event} — {name} 오픈',
          '오늘부터 {area:은/는} {name}',
          '매일 같은 마음으로, {name}',
          '{name}에서 첫인사를 드립니다'
        ],
        fun: [
          '{area} 등장! {name} 개업!',
          '드디어 열었습니다, {name}!',
          '한 잔하러 오세요, {name} OPEN!',
          '{hl1}?! {name}에서 드세요!',
          '{event}? 지금입니다!',
          '{area} 사람들 모여라, {name}!',
          '{name}, 오늘부터 영업 시작!',
          '일단 한 번 드셔보세요, {name}!'
        ],
        premium: [
          '{name} — {area}의 새로운 자리',
          '오늘, {area}에 {name}이 문을 열었습니다',
          '{hl1:을/를} 담은 시간, {name}',
          '{area}의 새로운 자리, {name}',
          '{name}의 첫 장을 엽니다',
          '{hl1}부터 {event}까지, {name}',
          '정성은 보이지 않아도 맛으로 드러납니다',
          '{area}에 자리한 가장 정갈한 곳, {name}'
        ]
      },
      subs: {
        warm: [
          '{area}. {hl1:과/와} {hl2:이/가} 기다리는 {noun} {name}. {event}',
          '{name:은/는} {area}에서 가장 정겨운 {noun}입니다. {list:을/를} 정성껏 준비했습니다.',
          '처음 오셔도 단골처럼. {area} {name:이/가} 문을 열었습니다.'
        ],
        fun: [
          '오늘부터 오픈! {event}! {hl1} 먹으러 오세요!',
          '{area}에 떴다, {name}! {list}, 다 준비됐습니다!',
          '고민 말고 문 여세요. 여기가 {name}입니다!'
        ],
        premium: [
          '{list}. {area}에서 가장 정성스러운 한 자리, {name}.',
          '{area}에 조용히 자리한 {noun} {name}. {event}',
          '{name}에서 오늘의 첫 인사를 드립니다.'
        ]
      }
    },

    naver: {
      title: '{area} {name} | {kw1}·{kw2}·{kw3}',
      intro: {
        warm: ['{area}에 새로 문을 연 {name:은/는} {hl1:과/와} {hl2:을/를} 대표로 하는 {noun}입니다.'],
        fun: ['{area}의 새로운 단골 예약, {name}! {hl1:과/와} {hl2:이/가} 자랑거리입니다.'],
        premium: ['{area}에 새로 자리한 {noun}, {name}. {hl1:과/와} {hl2:을/를} 정성껏 준비합니다.']
      },
      close: {
        warm: ['오늘도 정성껏 모시겠습니다.'],
        fun: ['한 번 오시면 이유를 아시게 됩니다!'],
        premium: ['정성스러운 시간을 준비하고 있습니다.']
      },
      labels: { sig: '대표 메뉴', event: '오픈 이벤트', loc: '위치', hours: '영업시간', phone: '전화', kw: '검색 키워드' },
      hoursLine: '⏰ 영업시간: [__:__ – __:__] (휴무: [매주 __요일])',
      phoneLine: '📞 전화: [___-____-____]',
      findLine: '{area}에서 {kw1}, {kw2} 찾으신다면 {name:을/를} 기억해 주세요. {closing}'
    },

    social: {
      instaIntro: {
        warm: ['{area}에 {name:이/가} 문을 열었습니다.'],
        fun: ['{area}에 {name} 등장! 바로 오늘, 문 열었습니다!'],
        premium: ['{area}, {name:이/가} 조용히 첫 문을 열었습니다.']
      },
      cta: {
        warm: ['편하게 들러 한 잔, 한 끼의 온기 챙겨 가세요. 문 앞에서 기다릴게요. 🧡'],
        fun: ['고민하지 말고 문 열고 들어오세요! 오늘도 듬뿍 채워 드립니다 😆'],
        premium: ['정성스러운 시간을 준비해 두었습니다. 편안한 마음으로 방문해 주세요.']
      },
      danggeunEvent: { warm: '오픈을 기념해 {event}도 하고 있습니다.', fun: '{event}도 진행 중입니다! 진짜입니다!', premium: '오픈을 맞아 {event}를 진행합니다.' },
      danggeunNoEvent: { warm: '특별한 이벤트보다 매일의 정성으로 보답하겠습니다.', fun: '가격은 정직하게, 양은 넉넉하게 준비했습니다!', premium: '열린 문과 정갈한 상으로 손님을 맞겠습니다.' },
      danggeun: {
        warm: ['안녕하세요, {area}에 새로 문을 연 {name} 사장입니다. 😊\n{story}\n{list:을/를} 준비했습니다. {eventLine}\n{area} 이웃분들 편하게 들러 주세요. 가족처럼 반갑게 맞겠습니다.'],
        fun: ['안녕하세요, {area} 이웃분들! 새로 문을 연 {name}입니다. 😄\n{story}\n{list}, 다 준비됐습니다! {eventLine}\n한 번 놀러 오세요, 환영합니다!'],
        premium: ['안녕하세요. {area}에 새로 문을 연 {name} 사장입니다.\n{story}\n{list:을/를} 정성껏 준비했습니다. {eventLine}\n편안한 마음으로 들러 주시길 바랍니다.']
      }
    },

    menu: {
      strength: ['{hl} — {name}의 든든한 자랑거리', '{hl} — 편하게 이용하세요', '{hl} — {name:이/가} 지키는 약속'],
      fmt: {
        warm: ['{hl} — {why}'],
        fun: ['{hl} — {why}! 이건 꼭 드셔보세요'],
        premium: ['{hl} — {why}']
      },
      greetLabels: ['첫 인사', '추천 멘트', '응대 멘트', '배웅 인사', '전화 응대'],
      greetings: {
        warm: [
          '{greet}',
          '처음 오셨다면 {hl1:을/를} 한번 드셔보세요. 후회 안 하실 거예요.',
          '필요하신 건 편하게 말씀해 주세요. 천천히 드셔도 괜찮습니다.',
          '오늘 한 번의 방문이 오래 따뜻하게 남길 바랍니다. 또 봬요!',
          '네, {name}입니다. 몇 분이세요?'
        ],
        fun: [
          '{greet}',
          '추천? 고민되시면 {hl1:을/를} 드세요. 실패 없습니다!',
          '더 필요한 거 있으시면 크게 불러 주세요! 금방 갑니다!',
          '오늘도 와 주셔서 감사합니다! 다음에도 또 오셔야 해요!',
          '네, {name}입니다! 뭐 도와드릴까요?'
        ],
        premium: [
          '{greet}',
          '처음이시라면 {hl1:을/를} 권해 드립니다.',
          '불편한 점이 있으시면 언제든 말씀해 주세요.',
          '방문해 주셔서 감사합니다. 좋은 하루 이어 가시길 바랍니다.',
          '네, {name}입니다.'
        ]
      }
    },

    openTags: ['신규오픈', '개업', '오픈기념'],
    seed: {
      text: '「{name}」 — {moment}. {scene}. {promise}. {eventLine} {closing}',
      eventLine: '오늘은 {event:을/를} 준비했습니다.',
      noEventLine: '오늘은 {hl1:이/가} 손님을 기다립니다.',
      partLabels: ['순간', '장면', '약속', '한마디'],
      moments: [
        '퇴근길에 한 잔 생각나는 날',
        '오랜만에 친구를 만나는 밤',
        '유난히 하루가 길었던 날',
        '특별할 것 없이 지치는 저녁',
        '문득 따뜻한 한 끼가 그리운 날',
        '주말이 아쉽게 끝나는 밤',
        '누군가와 이야기가 길어질 것 같은 저녁',
        '하루를 잘 마무리하고 싶은 밤',
        '약속이 반가운 날',
        '나를 위한 작은 보상이 필요한 날'
      ],
      scenes: [
        '노릇한 향이 골목까지 퍼지고',
        '따뜻한 불빛이 창밖을 물들이고',
        '잔을 기울이는 소리가 낮게 울리고',
        '문을 열면 찬 바람이 잠시 머물다 가고',
        '작은 온기가 테이블 위에 올라오고',
        '익숙한 웃음소리가 문 틈으로 새고',
        '조용히 앉아만 있어도 마음이 풀리고',
        '오늘의 이야기가 한 접시에 담겨 나오고',
        '거리의 소음이 멀게만 느껴지고',
        '한 숟갈, 한 모금의 여유가 생기고'
      ],
      promises: [
        '과하지 않게, 정직하게',
        '처음 온 사람에게도 단골처럼',
        '매일 같은 마음으로 같은 자리에서',
        '빠르게가 아니라 제대로',
        '한 사람분도 넉넉하게',
        '오늘의 재료는 오늘 다 쓰고',
        '이름값은 정직으로 하겠습니다',
        '화려한 말보다 변하지 않는 맛으로',
        '문을 여는 날마다 같은 정성으로',
        '손님의 하루를 생각하며 준비하고'
      ],
      closes: {
        warm: ['오늘 한 잔은 내일의 힘이 됩니다.', '문 앞에서 따뜻하게 기다리겠습니다.', '오늘도 당신의 하루에 작은 온기를 보탭니다.', '한 번의 만남이 오래 따뜻하길 바랍니다.', '평범한 하루의 작은 쉼표가 되고 싶습니다.'],
        fun: ['오늘 안 오면 손해입니다, 진짜로!', '한 번 오면 세 번 오게 됩니다!', '이름만 기억해 오세요, 나머지는 저희가 합니다!', '오늘 저녁의 정답은 여기입니다!', '와서 한 번 놀라 보세요!'],
        premium: ['정성은 오래 남습니다.', '본질만 남기고, 단정하게.', '오늘의 자리를 정갈하게 준비했습니다.', '한 번의 만남을 오래 기억하게.', '조용히, 그러나 오래 곁에 있겠습니다.']
      }
    }
  };

  var EN = {
    defaults: { name: 'Our Shop', area: 'our neighborhood', hl: 'our signature' },
    story: {
      titles: {
        warm: ['{name}, a new light in {area}', 'The little light called {name}'],
        fun: ['{area}, meet {name}!', 'We are open: {name}!'],
        premium: ['The Story of {name}', '{name} — a quiet opening']
      },
      openings: {
        warm: ['A small light has switched on in {area}. Its name is {name}.', '{area} — tonight {name} opens its door for the first time.'],
        fun: ['Big news for {area}: {name} is officially open!', 'You asked for it — {name} has landed in {area}!'],
        premium: ['{area}. Today, {name} quietly opened its doors.', '{name} has taken its place in {area}.']
      },
      reasonLead: {
        warm: ['There is one reason this place exists.'],
        fun: ['Why open a shop, you ask?'],
        premium: ['The thought behind {name} is simple.']
      },
      noReason: {
        warm: ['Some stories are too long to tell and better shown. We have put all our care into this little place.'],
        fun: ['Short story: we love this. Long story: come see for yourself!'],
        premium: ['Rather than many words, we invite you to come and feel the place for yourself.']
      },
      whats: {
        warm: ['Step inside and {vibe1} greets you first. {list} — made with real care.'],
        fun: ['Walk in and {vibe1} hits you right away! {list} are ready and waiting.'],
        premium: ['Inside, {vibe1} meets you first. {list} are the things {name} insists on.']
      },
      neighbor: {
        warm: ['In {area}, we hope to stay for a long time as the kind of place that feels like a neighbor. We will open the door every day with the same taste and the same heart.', 'We want to be the spot in {area} where anyone can drop in and feel at ease — first-timers and regulars welcomed the same way.'],
        fun: ['Neighbors of {area}, come right in! The more the merrier — you will feel at home in no time.', 'We are here for the long run in {area}. Come once and you are officially on the regulars list.'],
        premium: ['We aim to remain the calmest, most considered corner of {area}, keeping only what matters and leaving the rest out.', 'We will keep the most careful seat in {area}: a table set plainly, and a moment that stays with you.']
      },
      eventLead: {
        warm: ['And one more thing.', 'To celebrate opening, we have a small gift ready.'],
        fun: ['Opening special — here it is!', 'Wait, there is more!'],
        premium: ['To mark the opening,', 'For our opening,']
      },
      eventTpl: {
        warm: ['We have prepared {event}. Drop by and share a little warmth with us.', '{event} is on too. Come in like family, like a neighbor.'],
        fun: ['{event}! Do not miss it — come by and see for yourself.', '{event} is happening right now! Come today, really!'],
        premium: ['we are offering {event}. Come and experience {name} for the first time.', 'we are offering {event}. Stop by for a moment and take in {name}.']
      },
      noEvent: {
        warm: ['No big fuss — just daily care and honest food. Please come by.'],
        fun: ['Fair prices, generous portions. Come see for yourself!'],
        premium: ['{name} welcomes you with an open door and a considered table. Please visit at your ease.']
      },
      closing: {
        warm: ['We will be a shop that feels warmer tomorrow than today. We will be waiting by the door.', 'Once you visit, we hope to become your regular spot.'],
        fun: ['{name} — {area}’s new favorite spot. See you tonight!', 'One glass today, another tomorrow. {name} has got you!'],
        premium: ['{name} prepares a more complete tomorrow. Quietly, and for a long time.', 'Every visit should stay with you. {name} will give it its full care.']
      },
      signoff: '— {name}'
    },
    banner: {
      headlines: {
        warm: [
          '{name} is now open in {area}',
          'A new seat in {area}: {name}',
          'Like home: {name}',
          '{hl1} is waiting for you at {name}',
          '{event} — {name} opening',
          'From today, {area} has {name}',
          'The same heart, every day — {name}',
          'Your first hello from {name}'
        ],
        fun: [
          '{area}, {name} has arrived!',
          'We are open — {name}!',
          'Come grab a glass at {name}!',
          '{hl1}? Only at {name}!',
          '{event}? Starting today!',
          'Everyone in {area}, come on down!',
          '{name} is officially open — finally!',
          'Just try it once — {name}!'
        ],
        premium: [
          '{name} — a new place in {area}',
          'Today, {name} opens in {area}',
          'Time in a glass: {name}',
          '{hl1}, crafted at {name}',
          '{name}: the first page',
          'The most considered corner of {area}',
          '{name} — quiet, warm, crafted',
          'An unhurried table awaits at {name}'
        ]
      },
      subs: {
        warm: [
          '{area}. A cozy {noun} called {name}, with {list} ready for you.',
          'First visit or regular, you are equally welcome at {name} in {area}.',
          '{area}’s warmest corner, {name}. {list}.'
        ],
        fun: [
          'Open now! {event}! Come for {hl1}!',
          '{name} has landed in {area}! {list} — all ready!',
          'Stop thinking and open the door. This is {name}!'
        ],
        premium: [
          '{list}. The most careful table in {area}, {name}.',
          '{area}’s quiet new {noun}, {name}. {event}',
          'The first hello from {name}.'
        ]
      }
    },
    naver: {
      title: '{area} {name} | {kw1}, {kw2}',
      intro: {
        warm: ['{name} is a new {noun} in {area}, known for {hl1} and {hl2}.'],
        fun: ['{area}’s new go-to spot, {name}! Great for {hl1} and {hl2}.'],
        premium: ['{name} is a new {noun} in {area}, serving {hl1} and {hl2} with care.']
      },
      close: {
        warm: ['We will take good care of you.'],
        fun: ['One visit and you will know why!'],
        premium: ['A considered table is waiting for you.']
      },
      labels: { sig: 'Signature', event: 'Opening offer', loc: 'Location', hours: 'Hours', phone: 'Phone', kw: 'Keywords' },
      hoursLine: 'Hours: [__:__ – __:__] (Closed: [every Monday])',
      phoneLine: 'Phone: [___-____-____]',
      findLine: 'Looking for {kw1} or {kw2} in {area}? Remember {name}. {closing}'
    },
    social: {
      instaIntro: {
        warm: ['{area} has a new {noun}: {name}.'],
        fun: ['{area}! {name} is officially OPEN.'],
        premium: ['{area}. {name} quietly opens its doors today.']
      },
      cta: {
        warm: ['Drop by for a glass, a bite, and a little warmth. See you by the door.'],
        fun: ['No more thinking — just open the door! We will fill your cup to the brim.'],
        premium: ['A careful table is set. Come as you are.']
      },
      danggeunEvent: { warm: 'To celebrate, {event} is on too.', fun: '{event} is happening too! Really!', premium: 'For our opening, {event} is offered.' },
      danggeunNoEvent: { warm: 'No big fuss — just daily care and honest food.', fun: 'Fair prices, generous portions — come see!', premium: 'An open door and a considered table await you.' },
      danggeun: {
        warm: ['Hello neighbors, this is the owner of {name}, newly opened in {area}.\n{story}\nWe have prepared {list}. {eventLine}\nPlease stop by — we will welcome you like family.'],
        fun: ['Hi neighbors! {name} just opened in {area}.\n{story}\n{list} are all ready! {eventLine}\nCome say hi, we would love to meet you!'],
        premium: ['Hello, neighbors. I am the owner of {name}, newly opened in {area}.\n{story}\nWe have prepared {list}. {eventLine}\nPlease visit at your ease.']
      }
    },
    menu: {
      strength: ['{hl} — one more reason to stay at {name}', '{hl} — our promise to you', '{hl} — part of what makes {name}, {name}'],
      fmt: {
        warm: ['{hl} — {why}'],
        fun: ['{hl} — {why}! You have to try this'],
        premium: ['{hl} — {why}']
      },
      greetLabels: ['Hello', 'Recommendation', 'Service', 'Goodbye', 'Phone'],
      greetings: {
        warm: [
          '{greet}',
          'If it is your first time, try {hl1} — you will not regret it.',
          'If you need anything, just let us know. Take your time.',
          'Thank you for coming today. Hope to see you again soon!',
          'Hello, this is {name}. How many in your party?'
        ],
        fun: [
          '{greet}',
          'Not sure? Get {hl1}. Never fails!',
          'Need anything? Call out — we will be right there!',
          'Thanks for coming! Now you have to come back!',
          'Hi, {name}! How can I help?'
        ],
        premium: [
          '{greet}',
          'For your first visit, we recommend {hl1}.',
          'Please let us know if there is anything we can do.',
          'Thank you for visiting. Have a lovely day.',
          'Hello, this is {name}.'
        ]
      }
    },
    openTags: ['newopening', 'nowopen', 'grandopening'],
    seed: {
      text: '“{name}” — {moment}. {scene}. {promise}. {eventLine} {closing}',
      eventLine: 'Today we are offering {event}.',
      noEventLine: 'Today {hl1} is waiting for you.',
      partLabels: ['Moment', 'Scene', 'Promise', 'Closing'],
      moments: [
        'a day when one glass sounds just right on the way home',
        'the night you finally meet an old friend',
        'a day that felt a little too long',
        'an ordinary evening that wore you out',
        'a day you suddenly crave a warm meal',
        'the night a weekend ends too soon',
        'an evening meant for a long conversation',
        'a night to end the day properly',
        'a day when plans feel good',
        'a day you deserve a small reward'
      ],
      scenes: [
        'a golden smell drifts down the alley',
        'warm light fills the window',
        'the low sound of glasses clinking',
        'cold air lingers at the door for a moment',
        'a little warmth rises over the table',
        'familiar laughter slips through the door',
        'the heart settles just by sitting down',
        'today’s story arrives on a plate',
        'the noise of the street fades far away',
        'a little ease arrives with each bite'
      ],
      promises: [
        'honest, never overdone',
        'like a regular even on your first visit',
        'the same heart, the same seat, every day',
        'proper rather than fast',
        'generous for every single guest',
        'today’s ingredients, used today',
        'our name stands for honesty',
        'steady flavor over fancy words',
        'the same care each time we open the door',
        'prepared with your day in mind'
      ],
      closes: {
        warm: ['One glass tonight becomes strength for tomorrow.', 'We will be waiting warmly by the door.', 'A little warmth for your day.', 'May one visit stay warm for a long time.', 'A small pause in an ordinary day.'],
        fun: ['Skip it today and you will regret it — really!', 'One visit, and you will be back three times!', 'Just remember the name — we will do the rest!', 'Tonight’s right answer is right here!', 'Come and be surprised once!'],
        premium: ['Care is what lasts.', 'Only the essentials, done calmly.', 'Today’s table is set with care.', 'A single meeting, remembered long.', 'Quietly, and for a long time.']
      }
    }
  };

  var JA = {
    defaults: { name: '当店', area: 'この街', hl: '看板メニュー' },
    story: {
      titles: {
        warm: ['{name}、{area}に小さな灯りがともりました', '{area}の小さな灯り、{name}'],
        fun: ['{area}に{name}がオープン！', 'ついに開店、{name}！'],
        premium: ['{name}のはじまりの話', '{area}に静かに開いた{name}']
      },
      openings: {
        warm: ['{area}に小さな灯りがひとつともりました。名前は{name}。', '{area}、今夜はじめて{name}の扉が開きました。'],
        fun: ['{area}のみなさん、お待たせしました！{name}がオープンです！', 'ついに来ました、{name}！{area}に上陸です！'],
        premium: ['{area}。本日、{name}が静かに扉を開けました。', '{name}が{area}に小さな居場所を得ました。']
      },
      reasonLead: {
        warm: ['この店を始めた理由はひとつです。'],
        fun: ['なぜ店を始めたのかって？'],
        premium: ['{name}に込めた思いは、いたってシンプルです。']
      },
      noReason: {
        warm: ['言葉にできない物語もありますが、気持ちはひとつ。今日この場所に立つまで、丁寧に準備してきました。'],
        fun: ['物語は短く、味は長く！言葉より実際に召し上がってみてください。'],
        premium: ['多くを語るより、実際に足を運んで感じていただけたら幸いです。']
      },
      whats: {
        warm: ['扉を開けると、{vibe1}がまず迎えてくれます。{list} — どれも{name}が心を込めてご用意した自慢の一品です。'],
        fun: ['入った瞬間、{vibe1}がお出迎え！{list} — 全部自信作です！'],
        premium: ['店内では{vibe1}が静かに迎えます。{list}、どれも{name}がこだわる自慢の一品です。']
      },
      neighbor: {
        warm: ['{area}で長く、ご近所さんのような店でいたいと思っています。華やかでなくても、毎日同じ味と同じ気持ちで扉を開けます。', '{area}を行き交う方が気軽に立ち寄れる場所でありたいと思います。初めての方も常連さんも、同じように温かくお迎えします。'],
        fun: ['{area}のみなさん、気軽にどうぞ！初めてでもすぐに馴染めますよ。', '{area}で長くやっていきます。一度来たら常連名簿に自動登録です。'],
        premium: ['{area}の日常を少しだけ特別にする場所でありたいと思います。余分なものを削ぎ落とし、本質に向き合います。', '{area}でいちばん整った席を守ります。端正に整えた食卓と、長く記憶に残る時間をお約束します。']
      },
      eventLead: {
        warm: ['それともうひとつ。', 'オープンを記念して、小さなプレゼントも用意しました。'],
        fun: ['オープン記念、用意しました！', 'ちょっと待って、まだあります！'],
        premium: ['オープンを記念して、', '開店にあたり、']
      },
      eventTpl: {
        warm: ['{event}をご用意しました。お気軽にお立ち寄りください。', '{event}も実施中です。家族のように、ご近所さんのようにどうぞ。'],
        fun: ['{event}実施中です！今すぐどうぞ、本当です！', '{event}やってます！今日来てください！'],
        premium: ['{event}をご用意しました。{name}の第一印象をぜひ。', '{event}を実施します。少し立ち寄って{name}の空気を感じてみてください。']
      },
      noEvent: {
        warm: ['特別なイベントよりも、毎日の丁寧さでお応えします。お気軽にどうぞ。'],
        fun: ['良心的な価格でたっぷり！ぜひ直接確かめてください。'],
        premium: ['{name}は開かれた扉と整った食卓でお迎えします。どうぞお気軽に。']
      },
      closing: {
        warm: ['今日より明日、もっと温かい店になります。扉の前でお待ちしています。', '一度来たら常連になりたくなる店、{name}でありたいと思います。'],
        fun: ['{area}の新しい定番、{name}で会いましょう！', '今日一杯、明日また一杯。{name}にお任せください！'],
        premium: ['{name}は今日より完成した明日を用意します。静かに、そして長く。', '一度の訪問が長く記憶に残るように、{name}は心を尽くします。']
      },
      signoff: '— {name} 一同'
    },
    banner: {
      headlines: {
        warm: [
          '{name}、{area}にオープンしました',
          '{area}の新しい席、{name}',
          '家のようにくつろげる{noun}、{name}',
          '{hl1}が待つ{name}',
          '{event} — {name} オープン',
          '今日から{area}に{name}',
          '毎日同じ気持ちで、{name}',
          '{name}より最初のごあいさつ'
        ],
        fun: [
          '{area}に{name}登場！',
          'ついにオープン、{name}！',
          '一杯どうぞ、{name} OPEN！',
          '{hl1}は{name}で！',
          '{event}、今日から！',
          '{area}のみんな集まれ、{name}！',
          '{name}、本日グランドオープン！',
          'まずは一度試してみて、{name}！'
        ],
        premium: [
          '{name} — {area}の新しい場所',
          '本日、{area}に{name}が開きました',
          '{hl1}に込めた時間、{name}',
          '{area}の新しい一角、{name}',
          '{name}、最初のページ',
          '{area}でいちばん整った場所',
          '{name} — 静かで、温かく、丁寧に',
          '急がない食卓が{name}にあります'
        ]
      },
      subs: {
        warm: [
          '{area}。{list}を用意して、{name}がお待ちしています。',
          '{area}の温かい一角、{name}。{list}。',
          '初めての方も常連さんも。{area}の{name}が扉を開けました。'
        ],
        fun: [
          'オープン！{event}！{hl1}を食べに来てください！',
          '{name}が{area}に上陸！{list}、全部用意しました！',
          '迷ったら扉を開けてください。ここは{name}です！'
        ],
        premium: [
          '{list}。{area}でいちばん丁寧な席、{name}。',
          '{area}に静かに佇む{noun}、{name}。{event}',
          '{name}より、最初のごあいさつ。'
        ]
      }
    },
    naver: {
      title: '{area} {name} | {kw1}・{kw2}・{kw3}',
      intro: {
        warm: ['{area}に新しくオープンした{name}は、{hl1}と{hl2}が看板の{noun}です。'],
        fun: ['{area}の新しい行きつけ、{name}！{hl1}と{hl2}が自慢です。'],
        premium: ['{area}に静かに開いた{noun}、{name}。{hl1}と{hl2}を丁寧にご用意しています。']
      },
      close: {
        warm: ['今日も心を込めてお迎えします。'],
        fun: ['一度来れば理由がわかります！'],
        premium: ['丁寧な時間をご用意してお待ちしています。']
      },
      labels: { sig: '看板メニュー', event: 'オープン特典', loc: '場所', hours: '営業時間', phone: '電話', kw: 'キーワード' },
      hoursLine: '営業時間：[__:__ – __:__]（定休日：[毎週__曜日]）',
      phoneLine: '電話：[___-____-____]',
      findLine: '{area}で{kw1}・{kw2}をお探しなら、{name}を思い出してください。{closing}'
    },
    social: {
      instaIntro: {
        warm: ['{area}に新しい{noun}ができました。{name}です。'],
        fun: ['{area}に{name}、オープンしました！'],
        premium: ['{area}。{name}が静かに扉を開けました。']
      },
      cta: {
        warm: ['お気軽にお立ち寄りください。温かい一杯をどうぞ。'],
        fun: ['迷わず扉を開けてください！たっぷりお届けします！'],
        premium: ['丁寧な時間をご用意しました。お気軽にどうぞ。']
      },
      danggeunEvent: { warm: 'オープンを記念して{event}も実施中です。', fun: '{event}もやってます！本当です！', premium: 'オープンにあたり{event}をご用意しました。' },
      danggeunNoEvent: { warm: '特別なイベントよりも、毎日の丁寧さでお応えします。', fun: '良心的な価格でたっぷりご用意しました！', premium: '開かれた扉と整った食卓でお迎えします。' },
      danggeun: {
        warm: ['こんにちは、{area}に新しくオープンした{name}の店主です。\n{story}\n{list}をご用意しました。{eventLine}\nご近所のみなさん、どうぞお気軽にお立ち寄りください。家族のようにお迎えします。'],
        fun: ['こんにちは、{area}のみなさん！新しくオープンした{name}です。\n{story}\n{list}、全部用意しました！{eventLine}\n一度遊びに来てください、歓迎します！'],
        premium: ['こんにちは。{area}に新しくオープンした{name}の店主です。\n{story}\n{list}を丁寧にご用意しました。{eventLine}\nどうぞお気軽にお立ち寄りください。']
      }
    },
    menu: {
      strength: ['{hl} — {name}のもうひとつの自慢', '{hl} — {name}が守る約束', '{hl} — 安心してご利用ください'],
      fmt: {
        warm: ['{hl} — {why}'],
        fun: ['{hl} — {why}！まずはこれをどうぞ'],
        premium: ['{hl} — {why}']
      },
      greetLabels: ['ごあいさつ', 'おすすめ', 'ご案内', 'お見送り', 'お電話'],
      greetings: {
        warm: [
          '{greet}',
          '初めてでしたら{hl1}をどうぞ。きっと気に入っていただけます。',
          'ご必要なものがあればお気軽に声をおかけください。',
          '本日はご来店ありがとうございました。またお待ちしています！',
          'はい、{name}でございます。何名さまですか？'
        ],
        fun: [
          '{greet}',
          '迷ったら{hl1}！間違いなしです！',
          '何かあれば大きな声でどうぞ！すぐ伺います！',
          '来てくださってありがとうございます！また来てくださいね！',
          'はい、{name}です！どうされましたか？'
        ],
        premium: [
          '{greet}',
          '初めての方は{hl1}をおすすめします。',
          'お気づきの点がございましたら、いつでもお申し付けください。',
          'ご来店ありがとうございました。良い一日をお過ごしください。',
          'はい、{name}でございます。'
        ]
      }
    },
    openTags: ['新規オープン', '開店', 'オープン記念'],
    seed: {
      text: '「{name}」— {moment}。{scene}。{promise}。{eventLine}{closing}',
      eventLine: '本日は{event}もご用意しています。',
      noEventLine: '本日は{hl1}がお待ちしています。',
      partLabels: ['瞬間', '場面', '約束', 'ひとこと'],
      moments: [
        '帰り道に一杯ひっかけたくなる日',
        '久しぶりに友だちに会う夜',
        'やけに一日が長かった日',
        '特別でもないのに疲れた夕方',
        'ふと温かいごはんが恋しい日',
        '週末が名残惜しく終わる夜',
        '話が長くなりそうな夜',
        '一日をきちんと締めくくりたい夜',
        '約束がうれしい日',
        '自分に小さなご褒美をあげたい日'
      ],
      scenes: [
        '香ばしい匂いが路地まで広がり',
        '温かい灯りが窓を染め',
        'グラスの触れる音が低く響き',
        '扉を開けると冷たい風が少し立ち止まり',
        '小さな温もりがテーブルにのぼり',
        'なじみの笑い声が扉の隙間からこぼれ',
        'ただ座っているだけで心がほどけ',
        '今日の物語が一皿に盛られて届き',
        '街のざわめきが遠く感じられ',
        'ひと口、ひと啜りで余白が生まれ'
      ],
      promises: [
        '決して大げさではなく、誠実に',
        '初めての人にも常連のように',
        '毎日同じ気持ちで、同じ場所で',
        '早さより、きちんとを',
        '一人前もたっぷりと',
        '今日の食材は今日使い切る',
        '看板に恥じない誠実さで',
        '派手な言葉より変わらない味で',
        '扉を開ける日ごとに同じ丁寧さで',
        'お客さまの一日を思いながら'
      ],
      closes: {
        warm: ['今夜の一杯は、明日の力になります。', '扉の前で温かくお待ちしています。', '今日のあなたに、小さな温もりを。', '一度の出会いが長く温かく残りますように。', '何気ない一日の、小さな句読点になりたい。'],
        fun: ['今日来ないと損です、本当に！', '一度来たら三度来たくなります！', '名前だけ覚えて来てください、あとはこちらで！', '今夜の正解はここにあります！', '来てびっくりしてみてください！'],
        premium: ['丁寧さは長く残ります。', '本質だけを、端正に。', '今日の席を整えてお待ちしています。', '一度の出会いを長く記憶に。', '静かに、そして長く。']
      }
    }
  };

  GS.PACKS = { ko: KO, en: EN, ja: JA };
})();
