/* 가게스토리 v2 — 언어별 능청 문장 템플릿 팩 (ko / en / ja) · 톤 4종
 * `{토큰}` 은 generator.js 의 fmt() 가 치환한다. ko 전용 조사 표기: `{name:이/가}`, `{list:을/를}` 등. */
(function () {
  'use strict';
  var GS = (window.GS = window.GS || {});

  var KO = {
    defaults: { name: '우리 가게', area: '우리 동네', hl: '대표 메뉴', year: '2026년' },

    sign: {
      items: {
        naughty: [
          '{name:은/는} 별거 없습니다. 그런데 자꾸 생각납니다',
          '화려한 건 없습니다. 대신 {hl1:이/가} 있습니다',
          '오늘 문 연 {noun}, 큰소리 안 치겠습니다. {hl1} 하나로 승부합니다',
          '잘하는 게 하나 있습니다. {hl1}입니다. 그것만 하겠습니다',
          '크게 자랑할 건 없습니다. 다만 {hl1:은/는} 진심입니다',
          '문 여는 날부터 욕심부리지 않겠습니다. 오늘 손님부터 제대로'
        ],
        bold: [
          '맛없으면 제가 먹습니다',
          '한 번 오셔도 좋습니다. 대신 기억은 남기겠습니다',
          '여기서 실패하면 제가 책임집니다',
          '{hl1}, 이거 하나는 자신 있습니다',
          '오늘 오픈했습니다. 물러설 곳은 없습니다',
          '이 집 이름은 {name}. 이름값은 제가 하겠습니다'
        ],
        fact: [
          '오늘 만든 것은 오늘 다 팝니다. 다음 날은 없습니다',
          '원산지도, 만든 날짜도 숨기지 않습니다',
          '재료는 아끼지 않습니다. 아끼는 건 말뿐입니다',
          '오늘 문 연 {name}. 하지만 준비는 어제부터 했습니다',
          '{careerBadge} — 숫자는 거짓말을 못 합니다',
          '가격표에 다 적혀 있습니다. 비밀은 없습니다'
        ],
        warm: [
          '오늘 하루 수고한 당신에게 한 잔 내어드리고 싶었습니다',
          '문 열어 뒀습니다. 들어오시면 따뜻한 것부터 드릴게요',
          '화려하지 않아도 매일 같은 온도로 기다리겠습니다',
          '{area}의 늦은 저녁, 불 켜 두겠습니다',
          '처음 오셔도 됩니다. 매일 오셔도 좋습니다',
          '{name:은/는} 오늘 열었지만, 오래 열고 싶습니다'
        ]
      },
      subs: {
        naughty: ['오늘 오픈이지만, 실력은 어제 오늘 생긴 게 아닙니다', '{area}에서 제일 능청스러운 {noun}, 오늘 문 열었습니다', '큰소리 없이, 한 접시로 말하겠습니다'],
        bold: ['오늘부터 {area} {noun}의 기준은 저희가 바꾸겠습니다', '각오했습니다. {hl1} 하나로 승부합니다', '어설프게 열지 않았습니다'],
        fact: ['{year} 개업 — {hl1}부터 {list}까지, 전부 적어 두었습니다', '{area}에서 가장 정직한 {noun}입니다', '숨기는 것 없이 다 보여 드리겠습니다'],
        warm: ['{area}의 오늘 저녁, 따뜻한 한 자리 남겨 두었습니다', '당신의 하루 끝에 작은 불빛 하나 보탭니다', '오래오래, 같은 자리에서 기다리겠습니다']
      }
    },

    story: {
      titles: {
        naughty: ['{year}, {area}에 문을 연 {name}', '{year} — {name}, {noun} 하나 시작합니다', '{area}에 생긴 새 {noun}, {name}'],
        bold: ['{year}, {name} 오픈 선언', '{name}, 오늘부터 {area:은/는} 우리 무대다', '{year} — 물러설 곳 없는 {noun} {name}'],
        fact: ['{year} · {name}의 기록', '{name}, {year} {area}에 첫 장을 열다', '{year} · {area} · {name} — 사실만 적었습니다'],
        warm: ['{year}, {area}의 작은 불빛 {name}', '{area}에 자리한 단골집 {name}의 이야기', '{year}의 저녁, {name:이/가} 문을 열었습니다']
      },
      openings: {
        naughty: ['{year}, {area}에 {name:이/가} 문을 열었습니다.', '{year}. {area} 골목에 {name}이라는 {noun:이/가} 하나 생겼습니다.', '큰일은 아니고요, {year}에 {area}에 {name:이/가} 문을 열었습니다.'],
        bold: ['{year}, {area}에 {name:이/가} 문을 열었습니다 — 각오는 이미 끝냈습니다.', '{year}. {area}에 {name:이/가} 깃발을 꽂았습니다.', '오늘, {area}에 {name:이/가} 문을 열었습니다.'],
        fact: ['{year}, {area}에 {name:이/가} 문을 열었습니다.', '{year} — {name}, {area}에서 첫 영업을 시작했습니다.', '{area}, {year}. {name:이/가} 문을 열었습니다.'],
        warm: ['{year}, {area}에 {name:이/가} 조용히 문을 열었습니다.', '{year} {area}. {name:이/가} 첫 불을 켰습니다.', '{area}의 {year}, 작은 {noun} {name:이/가} 문을 열었습니다.']
      },
      noReason: {
        naughty: ['거창한 사연은 없습니다. 그냥 이 동네에 이런 {noun:이/가} 하나쯤 있으면 좋겠다 싶었습니다.', '특별한 이유? 오늘 문 열었으면 좋겠다고 생각했습니다. 그래서 열었습니다.'],
        bold: ['이유가 뭐냐고요? 하겠다고 마음먹었으면 해야 합니다. 그래서 열었습니다.', '사정이 있었습니다. 이 동네에 제대로 된 {noun:이/가} 부족했습니다.'],
        fact: ['창업 계기는 단순합니다. {area}에 {hl1:을/를} 제대로 내놓는 {noun:이/가} 없었습니다.', '이유는 하나입니다. {hl1}, 자신 있었습니다.'],
        warm: ['오래 마음에 품어 온 작은 소망 하나를 오늘 문 앞에 내놓았습니다.', '{area}에 편하게 기댈 곳 하나 만들고 싶었습니다. 그래서 문을 열었습니다.']
      },
      career: {
        naughty: ['{careerBadge} — 오늘 처음 생긴 내공은 아닙니다.', '우리 집은 오늘 오픈이지만, {career:은/는} 어제 오늘 사이에 생긴 게 아닙니다.', '가게는 새것이어도, {careerBadge:은/는} 새것이 아닙니다.'],
        bold: ['{careerBadge}. 실력은 초면이 아닙니다.', '가게는 오늘 열었지만, {career:은/는} 이미 검증됐습니다.', '오늘 오픈? 그건 겉모습이고, {careerBadge:은/는} 원래 있었습니다.'],
        fact: ['{careerBadge}. 숫자는 거짓말하지 않습니다.', '사실 한 줄: {career}입니다.', '{careerBadge} — 이번 가게가 처음이 아닙니다.'],
        warm: ['{careerBadge}의 손길이 오늘까지 이어져 여기 있습니다.', '가게는 오늘 열었지만, {careerBadge}의 손길은 오래되었습니다.', '{careerBadge} — 고맙게도 이번에도 함께해 주셨습니다.']
      },
      noCareer: {
        naughty: ['경력이 화려한 건 아닙니다. 대신 {hl1} 하나는 제대로 만듭니다.', '오늘 처음 문 열었습니다. 준비는 나름 오래 했습니다.'],
        bold: ['오늘이 시작입니다. 뒤로 물러설 생각은 없습니다.', '경력이 없으면 실력으로 채우면 됩니다.'],
        fact: ['{year} 개업, 오늘이 첫날입니다. 기록은 오늘부터 쌓습니다.', '적어 둔 것: {hl1}, {list}. 나머지는 손님께서 판단해 주십시오.'],
        warm: ['서툰 점이 있어도 편하게 봐 주세요. 하나하나 정성껏 챙기겠습니다.', '처음이라 조금 떨립니다. 그래서 더 정성껏 준비했습니다.']
      },
      closings: {
        naughty: ['잘하는 것 하나만 들고 왔습니다. {hl1}입니다.', '큰소리는 안 하겠습니다. 한 접시 드시고 판단하세요.', '어색하면 더 좋습니다. 금방 편해질 겁니다.'],
        bold: ['한 번 오시면 이유를 아시게 됩니다.', '오늘부터 {area}의 기준은 여기서 시작합니다.', '기대하셔도 좋습니다. 이미 각오는 끝났습니다.'],
        fact: ['{yearFrom}부터 쌓아 온 것을 오늘부터 보여 드립니다.', '재료와 기록, 전부 투명하게 보여 드리겠습니다.', '말보다 증거로 판단하시면 됩니다.'],
        warm: ['오늘 하루도 수고 많으셨습니다. 편하게 들러 주세요.', '문 열어 두겠습니다. 언제 오셔도 반갑습니다.', '오래오래 같은 자리에서 기다리겠습니다.']
      },
      signoff: '— {name} 사장 일동'
    },

    board: {
      wall: {
        naughty: ['잘하는 것만 팝니다. 못하는 건 안 팝니다', '{hl1}, 이거 하나는 자부합니다', '{area}에서 제일 친절한지 제일 수다스러운지', '오늘도 정상 영업. 내일도 정상 영업. 그게 전부입니다'],
        bold: ['{hl1} 하나로 승부합니다', '맛없으면 제가 먹습니다', '한 점의 타협도 없습니다', '{name} — 이름값은 제가 하겠습니다'],
        fact: ['오늘 만든 것은 오늘 다 팝니다', '{careerBadge} — 숫자는 거짓말을 못 합니다', '가격표에 숨은 숫자 없습니다', '{yearFrom}부터 {area}에서 정직하게'],
        warm: ['오늘 하루 수고했어요. 한 잔하고 가세요', '문 열어 뒀습니다. 들어와 따뜻하게 챙겨 드세요', '{area}의 늦은 저녁, 불 켜 두겠습니다', '처음 오셔도, 매일 오셔도 좋습니다']
      },
      strength: ['{hl} — {name}의 든든한 약속', '{hl} — 편하게 누려 보세요', '{hl} — {name:이/가} 지키는 규칙'],
      menuFmt: {
        naughty: ['{hl} — {why}', '{hl} — {why} · 안 먹어보고 판단은 금지', '{hl} — {why} · 별거 아닌데 자꾸 생각납니다'],
        bold: ['{hl} — {why} · 이건 꼭 드셔보세요', '{hl} — {why} · 자신 있습니다', '{hl} — {why} · 안 드시면 손해'],
        fact: ['{hl} — {why} · 재료와 방식, 다 적어 두었습니다', '{hl} — {why} · 오늘 아침에 준비했습니다', '{hl} — {why} · 숫자로 말합니다'],
        warm: ['{hl} — {why}', '{hl} — {why} · 한 입 드셔 보시면 압니다', '{hl} — {why} · 정성껏 준비했습니다']
      }
    },

    promise: {
      title: {
        naughty: ['{name:이/가} 손님과 한 약속', '우리 집 다섯 가지 약속'],
        bold: ['{name:이/가} 지키겠다고 한 것들', '약속은 크게 하겠습니다'],
        fact: ['{name:이/가} 적어 두는 약속', '말 대신 적어 두었습니다'],
        warm: ['{name:이/가} 드리는 작은 약속', '손님께 드리는 다섯 가지 약속']
      },
      items: {
        naughty: [
          '별로라고 생각하시면 표정으로 보여 주세요. 바로 바꾸겠습니다',
          '처음 오신 분도 단골처럼 대접합니다. 어색하면 더 좋습니다',
          '오늘 드신 것 중 제일 나은 걸 알려 주세요. 다음엔 그것을 더 잘하겠습니다',
          '자리는 오래 앉으셔도 됩니다. 쫓아내는 사람 없습니다',
          '다른 집보다 싸지 않습니다. 대신 빠지지 않게 드립니다',
          '사장이 직접 만집니다. 대충 나오면 그건 제 잘못입니다',
          '계산서에 숨은 항목 없습니다',
          '드시고 나서 좋았으면 옆집에도 말해 주세요. 나쁘면 저에게 말해 주세요'
        ],
        bold: [
          '맛없으면 제가 먹습니다. 말씀만 하세요',
          '오늘 정성을 다 했습니다. 그리고 내일도 똑같이 하겠습니다',
          '싸게 팔아 양 줄이는 짓은 하지 않겠습니다',
          '한 번 온 손님은 끝까지 책임집니다',
          '재료를 아끼면 제가 먼저 압니다. 아끼지 않겠습니다',
          '기대하시는 만큼은 반드시 하겠습니다',
          '이름값은 뒤로 숨지 않습니다',
          '실수하면 인정하고 고치겠습니다'
        ],
        fact: [
          '{careerBadge} — 이 손으로 만든 것은 제가 다 알고 있습니다',
          '오늘 들어온 재료는 오늘 다 씁니다',
          '가격표에 적힌 금액 그대로 받습니다',
          '원산지와 만든 날짜를 물으면 숨김없이 말합니다',
          '오래 둔 것, 다시 데운 것, 말 안 하고 내지 않습니다',
          '재료가 떨어지면 정직하게 품절합니다',
          '주문과 같은 양, 같은 그릇으로 드립니다',
          '불만이 있으면 사장에게 직접 말하시면 오늘 안으로 답합니다'
        ],
        warm: [
          '오늘 하루 수고한 당신에게 따뜻한 한 끼를 드리겠습니다',
          '바쁜 날은 잠깐 앉아 쉬어 가세요. 물 한 잔이라도 드릴게요',
          '처음 온 손님도, 매일 오는 손님도 똑같이 반갑게 맞겠습니다',
          '이름을 기억하겠습니다. 다음에 오시면 먼저 인사드릴게요',
          '아이와 어르신도 편하게 앉을 수 있게 챙기겠습니다',
          '문을 열면 매일 같은 마음, 같은 온도로 맞이하겠습니다',
          '고맙다는 말을 못 해도 괜찮습니다. 다시 오시면 그걸로 충분합니다',
          '오늘 저녁이 조금 덜 힘들게, 여기서 작은 쉼표가 되겠습니다'
        ]
      },
      greetLabel: '첫 인사'
    },

    insta: {
      intro: {
        naughty: ['{area}에 {name:이/가} 문을 열었습니다. 큰 말 없이 한 줄로 소개합니다.', '아무도 안 알려 줘서 제가 직접 씁니다. {area}에 {name} 오픈!'],
        bold: ['{year}, {area}에 {name:이/가} 문을 열었습니다. 이제 시작입니다.', '{area}의 새 기준, {name:이/가} 오늘 문을 열었습니다.'],
        fact: ['{year} {area}. {name:이/가} 문을 열었습니다. 적어 둡니다.', '{area} {name} 개업. 숫자와 사실 먼저 적어 둡니다.'],
        warm: ['{year}, {area}에 작은 {noun} {name:이/가} 문을 열었습니다.', '오늘 {area}에 {name:이/가} 첫 불을 켰습니다.']
      },
      cta: {
        naughty: ['한 번 와 보세요. 안 맞으면 얘기해 주시면 됩니다. 문 열어 두겠습니다.', '편하게 들어오세요. 어색한 건 우리 집이 더 잘합니다.'],
        bold: ['고민 말고 오세요. 오늘 저녁의 정답은 여기 있습니다.', '한 번 와 보세요. 이유는 오셔서 확인하시면 됩니다.'],
        fact: ['{area}에서 {kw1}, {kw2} 찾으신다면 {name:을/를} 기억해 주세요.', '궁금한 건 댓글이나 전화로 물어보세요. 다 답해 드립니다.'],
        warm: ['오늘 하루 수고 많으셨어요. 편하게 들러 주세요. 문 앞에서 기다릴게요.', '당신의 하루 끝에 작은 불빛 하나 보탭니다.']
      },
      kicker: { naughty: '오늘의 능청 한 줄', bold: '오늘의 큰 선언', fact: '오늘의 사실 한 줄', warm: '오늘의 한마디' }
    },

    local: {
      labels: { sig: '대표 메뉴', event: '오픈 이벤트', loc: '위치', hours: '영업시간', phone: '전화', kw: '검색 키워드', line: '한 줄 소개', story: '가게 이야기', intro: '가게 소개', close: '찾아오시는 길' },
      danggeunEvent: { naughty: '오픈 기념으로 {event:을/를} 준비했습니다. 눈치 보지 마세요.', bold: '오픈 기념! {event:을/를} 하겠습니다. 진짜입니다.', fact: '오픈 이벤트: {event}. 기간 동안 진행합니다.', warm: '오픈을 기념해 {event:을/를} 준비했습니다.' },
      danggeunNoEvent: { naughty: '이벤트는 없습니다. 대신 한 접시에 진심을 담았습니다.', bold: '특별한 이벤트는 없습니다. 매일이 이벤트입니다.', fact: '별도 이벤트는 없습니다. 가격표 그대로 받습니다.', warm: '특별한 이벤트보다 매일의 정성으로 보답하겠습니다.' },
      danggeun: {
        naughty: ['안녕하세요, {area}에 새로 문을 연 {name} 사장입니다. 😎\n{story}\n{careerLine}\n{list:을/를} 준비했습니다. {eventLine}\n{area} 이웃분들 편하게 들러 주세요.'],
        bold: ['{area} 이웃 여러분, {name:이/가} 문을 열었습니다. 🔥\n{story}\n{careerLine}\n{list}, 다 준비됐습니다! {eventLine}\n한 번 놀러 오세요!'],
        fact: ['안녕하세요. {year}, {area}에 문을 연 {name} 사장입니다.\n{story}\n{careerLine}\n· 대표 메뉴: {list}\n{eventLine}\n편하게 들러 주세요.'],
        warm: ['안녕하세요, {area}에 새로 문을 연 {name} 사장입니다. 🍶\n{story}\n{careerLine}\n{list:을/를} 정성껏 준비했습니다. {eventLine}\n{area} 이웃분들 편하게 들러 주세요.']
      },
      deliveryIntro: {
        naughty: ['{year} {area}에 문을 연 {name}입니다. {signMain} — 이 한 줄이 전부입니다.', '큰소리 없이 한 접시로 말하는 {noun}, {name}입니다.'],
        bold: ['{year}, {area}에 문을 연 {name}. {signMain} — 각오는 이미 끝냈습니다.', '오늘 문 연 {noun} {name}입니다. 자신 있는 것만 팝니다.'],
        fact: ['{year} — {area}의 {name}입니다. {careerLine}', '{area} {name}입니다. 대표 메뉴는 {list}입니다.'],
        warm: ['{year}, {area}에 작은 불을 켠 {name}입니다. 편하게 들러 주세요.', '오늘 하루 수고한 분께 따뜻한 한 끼를 드리고 싶어 문을 열었습니다.']
      },
      deliveryClose: ['{area}에서 {kw1}, {kw2} 찾으신다면 {name:을/를} 기억해 주세요.', '주문 전에 궁금한 점은 편하게 전화 주세요.'],
      deliveryTitle: '{area} {name} | {kw1}·{kw2}·{kw3}',
      hoursLine: '⏰ 영업시간: [__:__ – __:__] (휴무: [매주 __요일])',
      phoneLine: '📞 전화: [___-____-____]'
    },

    openTags: ['신규오픈', '개업', '오픈기념']
  };

  var EN = {
    defaults: { name: 'Our Shop', area: 'our neighborhood', hl: 'our signature', year: '2026' },

    sign: {
      items: {
        naughty: [
          '{name} isn’t fancy. You just keep thinking about it',
          'Nothing flashy. But we do have {hl1}',
          'New {noun} opened today. No big talk — {hl1} is our whole case',
          'We’re good at one thing. {hl1}. That’s what we’ll do',
          'Not much to brag about. Except we mean it with {hl1}',
          'Let’s not get greedy on day one. Today’s guests first'
        ],
        bold: [
          'If it’s not good, I’ll eat it myself',
          'Come once. We’ll make sure you remember it',
          'If we fail here, that’s on me',
          '{hl1} — that one, we’re sure of',
          'Opened today. No stepping back now',
          'This place is called {name}. I’ll live up to the name'
        ],
        fact: [
          'What we make today, we sell today. Nothing kept overnight',
          'Origins and dates — nothing hidden',
          'We don’t skimp on ingredients. Only on words',
          'Opened today, but the prep started yesterday',
          '{careerBadge} — numbers don’t lie',
          'It’s all on the price list. No secrets'
        ],
        warm: [
          'You worked hard today. I wanted to pour you one glass',
          'The door’s open. Come in and we’ll start you with something warm',
          'Nothing fancy — just the same warmth every day',
          'Late evenings in {area} — we’ll keep the light on',
          'First time is fine. Every day is even better',
          '{name} opened today, but we’d like to stay open a long time'
        ]
      },
      subs: {
        naughty: ['Opened today, but the skill wasn’t born yesterday', 'The cheekiest {noun} in {area} opened today', 'No shouting. One plate will do the talking'],
        bold: ['From today, we’re setting the bar for {noun} in {area}', 'We’re ready. {hl1} is our whole bet', 'We didn’t open on a whim'],
        fact: ['{year} opening — from {hl1} to {list}, all written down', 'The most honest {noun} in {area}', 'Nothing hidden — we’ll show you everything'],
        warm: ['A warm seat is saved in {area} tonight', 'One small light for the end of your day', 'Same seat, for a long time']
      }
    },

    story: {
      titles: {
        naughty: ['{year}: {name} opens in {area}', '{year} — {name}, a {noun} begins', 'A new {noun} in {area}: {name}'],
        bold: ['{year}, {name} declares open', '{name}: from today, {area} is our stage', '{year} — {name}, a {noun} with no backup plan'],
        fact: ['{year} opening — the record of {name}', '{name}: first page, {year} in {area}', '{year} · {area} · {name} — just the facts'],
        warm: ['{year}: a small light in {area} named {name}', 'The story of {name}, a neighborhood regular in {area}', 'A quiet evening in {year}, {name} opened its door']
      },
      openings: {
        naughty: ['{year}, {name} opened in {area}.', '{year}. A {noun} called {name} appeared in a corner of {area}.', 'No big deal — {name} opened in {area} in {year}.'],
        bold: ['{year}, {name} opened in {area}. The resolve was settled long ago.', '{year}. {name} planted its flag in {area}.', 'Today, {name} opened in {area}.'],
        fact: ['{year}, {name} opened in {area}.', '{year} — {name} began business in {area}.', '{area}, {year}. {name} opened its doors.'],
        warm: ['{year}, {name} quietly opened in {area}.', '{year}, {area}. {name} lit its first light.', 'A small {noun} named {name} opened in {area} in {year}.']
      },
      noReason: {
        naughty: ['No grand story. I just thought this neighborhood could use a {noun} like this.', 'A special reason? I thought it’d be nice to open today. So I did.'],
        bold: ['Why? If you say you’ll do it, you do it. So I did.', 'There was a reason: this neighborhood lacked a proper {noun}.'],
        fact: ['The reason is simple: {area} had no {noun} doing {hl1} properly.', 'One reason: {hl1}. I was sure about it.'],
        warm: ['A small wish I’d carried for a long time finally reached the doorstep today.', 'I wanted a place in {area} where people can lean back. So I opened the door.']
      },
      career: {
        naughty: ['{careerBadge} — not something that appeared today.', 'The shop opened today, but {career} didn’t happen overnight.', 'The shop is new, but {careerBadge} is not.'],
        bold: ['{careerBadge}. Not our first time at this.', 'Opened today, but {career} is already proven.', 'New shop? That’s just the outside. {careerBadge} was always there.'],
        fact: ['{careerBadge}. Numbers don’t lie.', 'One fact: {career}.', '{careerBadge} — this isn’t our first shop.'],
        warm: ['The hands behind {careerBadge} are here today.', 'The shop opened today, but {career} has been beside us for a long time.', '{careerBadge} — thankfully, with us again.']
      },
      noCareer: {
        naughty: ['Our résumé isn’t glamorous. But {hl1} — that we make properly.', 'First day open. We prepared for quite a while, though.'],
        bold: ['Today is the start. No stepping back.', 'No experience? We’ll fill it with skill.'],
        fact: ['Opened {year}. Today is day one. The record starts now.', 'Written down: {hl1}, {list}. The rest, you decide.'],
        warm: ['We may be clumsy here and there — please be kind. We’ll care for every detail.', 'A bit nervous on our first day. So we prepared with extra care.']
      },
      closings: {
        naughty: ['We brought one thing we’re good at: {hl1}.', 'No big talk. Try one plate and decide.', 'Awkward is fine. You’ll feel at home soon.'],
        bold: ['Come once — you’ll know why.', 'From today, {area}’s standard starts here.', 'Expect a lot. We’re ready.'],
        fact: ['What we’ve built since {yearFrom}, we show from today.', 'Ingredients and records — all transparent.', 'Judge by evidence, not words.'],
        warm: ['You worked hard today. Stop by whenever.', 'The door stays open. Glad to see you anytime.', 'Same seat, for a long time.']
      },
      signoff: '— {name}'
    },

    board: {
      wall: {
        naughty: ['We sell what we’re good at. Nothing else', '{hl1} — this one we stand by', 'Most friendly in {area}, or most talkative?', 'Open today. Open tomorrow. That’s it'],
        bold: ['{hl1} is our whole bet', 'If it’s not good, I’ll eat it', 'Zero compromise, slice by slice', '{name} — I’ll live up to the name'],
        fact: ['What we make today, we sell today', '{careerBadge} — numbers don’t lie', 'No hidden numbers on the menu', 'Honest in {area} since {yearFrom}'],
        warm: ['You worked hard today. One glass, then home', 'The door’s open. Come in and get warm', 'Late evenings in {area} — light stays on', 'First time or every day — welcome']
      },
      strength: ['{hl} — a solid promise from {name}', '{hl} — enjoy it comfortably', '{hl} — the house rule at {name}'],
      menuFmt: {
        naughty: ['{hl} — {why}', '{hl} — {why} · no judging before the first bite', '{hl} — {why} · you’ll keep thinking about it'],
        bold: ['{hl} — {why} · you have to try this', '{hl} — {why} · we’re sure of it', '{hl} — {why} · skip it and you lose'],
        fact: ['{hl} — {why} · ingredients and method, all written down', '{hl} — {why} · prepped this morning', '{hl} — {why} · we speak in numbers'],
        warm: ['{hl} — {why}', '{hl} — {why} · one bite and you’ll know', '{hl} — {why} · made with care']
      }
    },

    promise: {
      title: {
        naughty: ['The promises {name} made to you', 'Our five promises — well, okay, five'],
        bold: ['What {name} swore to keep', 'Big promises — we mean them'],
        fact: ['Written down by {name}', 'Not words — written on paper'],
        warm: ['Little promises from {name}', 'Five promises for our guests']
      },
      items: {
        naughty: [
          'If you think it’s meh, just make a face. We’ll swap it right away',
          'First-timers get treated like regulars. Awkward is even better',
          'Tell us the best thing you ate today. Next time we’ll make it even better',
          'Stay as long as you like. Nobody gets chased out',
          'We’re not the cheapest. But we never short-change you',
          'The owner cooks it personally. If it’s lazy, that’s on me',
          'No hidden items on the bill',
          'If you liked it, tell the neighbor. If not, tell me'
        ],
        bold: [
          'If it’s not good, I’ll eat it myself. Just say the word',
          'We put everything into today — and we’ll do the same tomorrow',
          'We won’t raise the price and shrink the plate',
          'Once you’ve come in, we’re responsible to the end',
          'If we cut corners on ingredients, I’d know first. We won’t',
          'We’ll deliver exactly what you’re expecting',
          'The name on the sign never hides in the back',
          'If we slip, we’ll admit it and fix it'
        ],
        fact: [
          '{careerBadge} — I know everything that came from these hands',
          'Ingredients that arrive today are used today',
          'The price on the menu is the price you pay',
          'Ask about origin or the date made — we’ll answer straight',
          'Nothing old, nothing reheated, nothing hidden',
          'When ingredients run out, we honestly say sold out',
          'Same portion as ordered, same bowl as promised',
          'Complaints go straight to the owner — answered the same day'
        ],
        warm: [
          'For everyone who worked hard today, a warm meal',
          'On a busy day, sit for a moment. We’ll pour you water',
          'First-timers and every-day regulars get the same welcome',
          'We’ll remember your name. Next time, we’ll say hello first',
          'We’ll make room for kids and elders alike',
          'Every day we open with the same heart and the same warmth',
          'You don’t have to say thank you. Coming back is enough',
          'Let tonight be a little easier — a small pause here'
        ]
      },
      greetLabel: 'First hello'
    },

    insta: {
      intro: {
        naughty: ['{name} opened in {area}. No big words — one line says it all.', 'Nobody told you, so I’ll write it myself. {name} is open in {area}!'],
        bold: ['{year}, {name} opened in {area}. This is the beginning.', '{area}’s new standard, {name}, opened today.'],
        fact: ['{year}, {area}. {name} opened. Noting it down.', '{area}, {name}, now open. Numbers and facts first.'],
        warm: ['{year}, a small {noun} called {name} opened in {area}.', 'Today {name} lit its first light in {area}.']
      },
      cta: {
        naughty: ['Come by once. If it’s not for you, tell us. The door stays open.', 'Walk on in. We’re even better at awkward than you.'],
        bold: ['Don’t overthink it. Tonight’s answer is here.', 'Come once. Find out why for yourself.'],
        fact: ['Looking for {kw1} or {kw2} in {area}? Remember {name}.', 'Questions? Comment or call. We answer everything.'],
        warm: ['You worked hard today. Stop by. We’ll be by the door.', 'One small light for the end of your day.']
      },
      kicker: { naughty: 'Today’s cheeky line', bold: 'Today’s big declaration', fact: 'Today’s fact', warm: 'A line for today' }
    },

    local: {
      labels: { sig: 'Signature', event: 'Opening offer', loc: 'Location', hours: 'Hours', phone: 'Phone', kw: 'Search keywords', line: 'One-liner', story: 'Our story', intro: 'About us', close: 'Find us' },
      danggeunEvent: { naughty: 'We’ve got {event} to celebrate opening. No need to be shy.', bold: 'Opening special: {event}. We mean it.', fact: 'Opening offer: {event}, for a limited time.', warm: 'To celebrate, we’ve prepared {event}.' },
      danggeunNoEvent: { naughty: 'No event. Just a plate made with heart.', bold: 'No special event. Every day is the event.', fact: 'No extra event. You pay the listed price.', warm: 'Instead of an event, we give you the same care every day.' },
      danggeun: {
        naughty: ['Hi, this is {name}, newly opened in {area}. 😎\n{story}\n{careerLine}\nWe’ve got {list}. {eventLine}\nNeighbors, come on by.'],
        bold: ['{area} neighbors, {name} is open! 🔥\n{story}\n{careerLine}\n{list} — all ready! {eventLine}\nCome say hi!'],
        fact: ['Hello, this is {name}, opened {year} in {area}.\n{story}\n{careerLine}\n· Signature: {list}\n{eventLine}\nStop by anytime.'],
        warm: ['Hello, this is {name}, newly opened in {area}. 🍶\n{story}\n{careerLine}\nWe’ve prepared {list} with care. {eventLine}\nNeighbors, come by anytime.']
      },
      deliveryIntro: {
        naughty: ['{name}, opened {year} in {area}. {signMain} — that one line says it all.', 'A {noun} that speaks with one plate: {name}.'],
        bold: ['{year}, {name} opened in {area}. {signMain} — we’re ready.', 'New {noun} {name}. We only sell what we’re sure of.'],
        fact: ['Opened {year}, {name} in {area}. {careerLine}', '{name} in {area}. Signature: {list}.'],
        warm: ['{year}, {name} lit a small light in {area}. Stop by.', 'We opened to serve a warm meal to anyone who worked hard today.']
      },
      deliveryClose: ['Looking for {kw1} or {kw2} in {area}? Remember {name}.', 'Call us before ordering — we’re happy to answer.'],
      deliveryTitle: '{area} {name} | {kw1} · {kw2} · {kw3}',
      hoursLine: '⏰ Hours: [__:__ – __:__] (Closed: [every __])',
      phoneLine: '📞 Phone: [___-____-____]'
    },

    openTags: ['newopen', 'opening', 'grandopening']
  };

  var JA = {
    defaults: { name: '当店', area: 'この街', hl: '看板メニュー', year: '2026年' },

    sign: {
      items: {
        naughty: [
          '{name}は別にすごくありません。でも、なぜかまた思い出します',
          '派手なものはありません。その代わり{hl1}があります',
          '今日開けた{noun}、大きな声は出しません。{hl1}一本で勝負します',
          '得意なことは一つ。{hl1}です。それだけやります',
          '自慢できることは少ない。ただ{hl1}は本気です',
          '開店初日から欲張りません。今日のお客さんを大事にします'
        ],
        bold: [
          'まずかったら私が食べます',
          '一度来てくだされば十分。でも記憶には残します',
          'ここで失敗したら私の責任です',
          '{hl1}、これだけは自信があります',
          '今日オープンしました。もう後には引けません',
          '店の名前は{name}。名前の責任は私が取ります'
        ],
        fact: [
          '今日作ったものは今日全部売り切ります。翌日持ち越しはなし',
          '産地も作った日も隠しません',
          '材料は惜しみません。惜しむのは言葉だけです',
          '今日開店した{name}。でも準備は昨日から始めています',
          '{careerBadge} — 数字は嘘をつきません',
          'メニューに全部書いてあります。秘密はありません'
        ],
        warm: [
          '今日もお疲れさまでした。一杯だけ注がせてください',
          'ドアは開けてあります。温かいものからお出しします',
          '華やかじゃなくても、毎日同じ温度で待っています',
          '{area}の遅い夕方、灯りはつけておきます',
          '初めてでも大丈夫。毎日でも嬉しいです',
          '{name}は今日開きましたが、長く開いていたいです'
        ]
      },
      subs: {
        naughty: ['今日オープンですが、腕は昨日今日で身についたものではありません', '{area}で一番ふてぶてしい{noun}、今日開店しました', '大きな声は出さず、一皿で語ります'],
        bold: ['今日から{area}の{noun}の基準はうちが決めます', '覚悟しました。{hl1}一本で勝負します', 'いい加減には開けていません'],
        fact: ['{year}開業 — {hl1}から{list}まで、全部書いておきました', '{area}で一番正直な{noun}です', '隠すものはありません。全部見せます'],
        warm: ['{area}の今夜、温かい席を一つ空けてあります', '一日の終わりに小さな灯りを一つ', '長く、同じ席で待っています']
      }
    },

    story: {
      titles: {
        naughty: ['{year}、{area}に開いた{name}', '{year} — {name}、{noun}のはじまり', '{area}にできた新しい{noun}、{name}'],
        bold: ['{year}、{name}オープン宣言', '{name}、今日から{area}は私たちの舞台だ', '{year} — 後がない{noun} {name}'],
        fact: ['{year}開業 — {name}の記録', '{name}、{year}年{area}で最初のページを', '{year} · {area} · {name} — 事実だけ書きました'],
        warm: ['{year}、{area}の小さな灯り{name}', '{area}の常連店{name}の物語', '{year}の静かな夕方、{name}が開きました']
      },
      openings: {
        naughty: ['{year}、{area}に{name}が店を開けました。', '{year}。{area}の路地に{name}という{noun}ができました。', '大したことじゃありません、{year}に{area}に{name}が開きました。'],
        bold: ['{year}、{area}に{name}が開きました。覚悟はもう決めています。', '{year}。{area}に{name}が旗を立てました。', '今日、{area}に{name}が開きました。'],
        fact: ['{year}、{area}に{name}が開きました。', '{year} — {name}、{area}で営業を始めました。', '{area}、{year}。{name}が開きました。'],
        warm: ['{year}、{area}に{name}が静かに開きました。', '{year} {area}。{name}が最初の灯りをつけました。', '{area}の{year}、小さな{noun} {name}が開きました。']
      },
      noReason: {
        naughty: ['大げさな物語はありません。この街にこういう{noun}が一つあればと思っただけです。', '特別な理由？今日開けるといいなと思ったから、開きました。'],
        bold: ['理由？やると決めたらやるんです。だから開きました。', '理由はありました。この街にまともな{noun}が足りなかったのです。'],
        fact: ['開業のきっかけは単純です。{area}に{hl1}をきちんと出す{noun}がありませんでした。', '理由は一つ。{hl1}に自信があったからです。'],
        warm: ['長く胸にしまってきた小さな願いを、今日ドアの前に出しました。', '{area}に気軽にもたれかかれる場所が一つ欲しかった。だから開きました。']
      },
      career: {
        naughty: ['{careerBadge} — 今日生まれたものではありません。', '今日オープンですが、{career}は昨日今日できたものではありません。', '店は新しくても、{careerBadge}は新しくありません。'],
        bold: ['{careerBadge}。初対面ではありません。', '店は今日開けましたが、{career}はもう証明済みです。', '今日オープン？それは見た目だけ。{careerBadge}は前からありました。'],
        fact: ['{careerBadge}。数字は嘘をつきません。', '事実を一行：{career}です。', '{careerBadge} — この店が初めてではありません。'],
        warm: ['{careerBadge}の手が今日までつながってここにあります。', '店は今日開けましたが、{careerBadge}の手は昔から知っています。', '{careerBadge} — 今回も一緒にいてくれてありがとうございます。']
      },
      noCareer: {
        naughty: ['経歴が華やかなわけではありません。でも{hl1}だけはきちんと作ります。', '今日初めて開けました。準備はそれなりに長くやってきました。'],
        bold: ['今日が始まりです。後ろに下がるつもりはありません。', '経歴がないなら腕で埋めればいい。'],
        fact: ['{year}開業、今日が初日です。記録は今日から積みます。', '書いておくこと：{hl1}、{list}。あとはお客さんが判断してください。'],
        warm: ['不慣れなところもあると思います。温かく見守ってください。一つずつ丁寧にやります。', '初めてで少し緊張しています。だからこそ丁寧に準備しました。']
      },
      closings: {
        naughty: ['得意なもの一つだけ持ってきました。{hl1}です。', '大きな声は出しません。一皿食べて判断してください。', 'ぎこちなくても大歓迎。すぐに馴染みます。'],
        bold: ['一度来れば理由がわかります。', '今日から{area}の基準はここから始まります。', '期待していいですよ。覚悟はできています。'],
        fact: ['{yearFrom}から積み上げたものを今日から見せます。', '材料と記録、全部透明に見せます。', '言葉より証拠で判断してください。'],
        warm: ['今日もお疲れさまでした。気軽に寄ってください。', 'ドアは開けておきます。いつ来ても嬉しいです。', '長く同じ場所で待っています。']
      },
      signoff: '— {name} 店主一同'
    },

    board: {
      wall: {
        naughty: ['得意なものだけ売ります。苦手なものは出しません', '{hl1}、これだけは自信があります', '{area}で一番優しいのか、一番おしゃべりなのか', '今日も通常営業。明日も通常営業。それが全部です'],
        bold: ['{hl1}一本で勝負します', 'まずかったら私が食べます', '一欠片も妥協しません', '{name} — 名前の責任は私が取ります'],
        fact: ['今日作ったものは今日全部売ります', '{careerBadge} — 数字は嘘をつきません', 'メニューに隠れた数字はありません', '{yearFrom}から{area}で正直に'],
        warm: ['今日もお疲れさまでした。一杯飲んで帰ってください', 'ドアは開けてあります。入って温まってください', '{area}の遅い夜、灯りはつけておきます', '初めてでも、毎日でも嬉しいです']
      },
      strength: ['{hl} — {name}の確かな約束', '{hl} — どうぞごゆっくり', '{hl} — {name}が守る決まり'],
      menuFmt: {
        naughty: ['{hl} — {why}', '{hl} — {why} · 食べずに判断は禁止', '{hl} — {why} · 大したことないのに、なぜか思い出す'],
        bold: ['{hl} — {why} · これはぜひ食べてください', '{hl} — {why} · 自信があります', '{hl} — {why} · 食べないと損です'],
        fact: ['{hl} — {why} · 材料と作り方、全部書いてあります', '{hl} — {why} · 今朝準備しました', '{hl} — {why} · 数字で語ります'],
        warm: ['{hl} — {why}', '{hl} — {why} · 一口食べればわかります', '{hl} — {why} · 心を込めて準備しました']
      }
    },

    promise: {
      title: {
        naughty: ['{name}がお客さんと交わした約束', 'うちの約束、五つ'],
        bold: ['{name}が守ると誓ったこと', '約束は大きくいきます'],
        fact: ['{name}が書き留める約束', '言葉の代わりに書いておきました'],
        warm: ['{name}からの小さな約束', 'お客さまへの五つの約束']
      },
      items: {
        naughty: [
          'いまいちだと思ったら、顔で教えてください。すぐ替えます',
          '初めての方も常連のようにおもてなしします。ぎこちないほうが歓迎です',
          '今日食べた中で一番よかったものを教えてください。次はもっと上手く作ります',
          '席は長く座っても大丈夫。追い出す人はいません',
          'よそより安くはありません。その代わり抜かりなく出します',
          '店主が直接作ります。手抜きなら私の責任です',
          'お会計に隠れた項目はありません',
          'よかったらご近所に、悪かったら私に言ってください'
        ],
        bold: [
          'まずかったら私が食べます。一言ください',
          '今日は全力を尽くしました。明日も同じことをします',
          '安くして量を減らす真似はしません',
          '一度来てくれたお客さんは最後まで責任を持ちます',
          '材料を惜しんだら私が一番に気づきます。惜しみません',
          '期待された分は必ずやります',
          '名前の看板は後ろに隠れません',
          'ミスをしたら認めて直します'
        ],
        fact: [
          '{careerBadge} — この手から出たものは全部わかっています',
          '今日届いた材料は今日使い切ります',
          'メニューに書いた金額そのままでいただきます',
          '産地と作った日を聞かれたら、隠さず答えます',
          '長く置いたもの、温め直したものは黙って出しません',
          '材料が切れたら正直に売り切れと言います',
          '注文どおりの量、同じ器でお出しします',
          '不満は店主に直接言ってください。今日中に答えます'
        ],
        warm: [
          '今日もお疲れさまでの方に、温かい一食を出します',
          '忙しい日は少し座って休んでください。お水だけでも',
          '初めての方も毎日来る方も、同じように温かく迎えます',
          'お名前を覚えます。次に来たら先に挨拶します',
          '子どももお年寄りも気軽に座れるようにします',
          'ドアを開ければ毎日同じ気持ち、同じ温度で迎えます',
          'ありがとうと言えなくても大丈夫。また来てくだされば十分です',
          '今日の夕方が少し楽になるよう、ここで小さな休符になります'
        ]
      },
      greetLabel: '最初のごあいさつ'
    },

    insta: {
      intro: {
        naughty: ['{area}に{name}が開きました。大きな言葉なしで、一行で紹介します。', '誰も教えてくれないので自分で書きます。{area}に{name}オープン！'],
        bold: ['{year}、{area}に{name}が開きました。ここから始まります。', '{area}の新基準、{name}が今日開きました。'],
        fact: ['{year} {area}。{name}が開きました。書き留めます。', '{area} {name}開業。数字と事実から書いておきます。'],
        warm: ['{year}、{area}に小さな{noun} {name}が開きました。', '今日{area}に{name}が最初の灯りをつけました。']
      },
      cta: {
        naughty: ['一度来てみてください。合わなければ言ってくだされば大丈夫。ドアは開けてあります。', '気軽に入ってください。ぎこちなさはうちのほうが上手です。'],
        bold: ['迷わず来てください。今夜の答えはここにあります。', '一度来てください。理由は来て確かめてください。'],
        fact: ['{area}で{kw1}、{kw2}をお探しなら{name}を思い出してください。', '気になることはコメントか電話で。全部お答えします。'],
        warm: ['今日もお疲れさまでした。気軽に寄ってください。ドアの前で待っています。', '一日の終わりに小さな灯りを一つ。']
      },
      kicker: { naughty: '今日のふてぶて一言', bold: '今日の大きな宣言', fact: '今日の事実', warm: '今日のひとこと' }
    },

    local: {
      labels: { sig: '看板メニュー', event: 'オープン特典', loc: '場所', hours: '営業時間', phone: '電話', kw: '検索キーワード', line: '一言紹介', story: 'お店の物語', intro: 'お店紹介', close: 'アクセス' },
      danggeunEvent: { naughty: 'オープン記念で{event}を用意しました。遠慮しないでください。', bold: 'オープン記念！{event}をやります。本当です。', fact: 'オープン特典：{event}。期間中開催します。', warm: 'オープンを記念して{event}を用意しました。' },
      danggeunNoEvent: { naughty: 'イベントはありません。その代わり一皿に本気を込めました。', bold: '特別なイベントはありません。毎日がイベントです。', fact: '別のイベントはありません。値札どおりにいただきます。', warm: '特別なイベントより毎日の丁寧さでお返しします。' },
      danggeun: {
        naughty: ['こんにちは、{area}に新しく開いた{name}の店主です。😎\n{story}\n{careerLine}\n{list}を用意しました。{eventLine}\n{area}のご近所さん、気軽に寄ってください。'],
        bold: ['{area}のご近所さん、{name}が開きました。🔥\n{story}\n{careerLine}\n{list}、全部準備できています！{eventLine}\n遊びに来てください！'],
        fact: ['こんにちは。{year}、{area}に開いた{name}の店主です。\n{story}\n{careerLine}\n· 看板メニュー：{list}\n{eventLine}\n気軽に寄ってください。'],
        warm: ['こんにちは、{area}に新しく開いた{name}の店主です。🍶\n{story}\n{careerLine}\n{list}を丁寧に用意しました。{eventLine}\n{area}のご近所さん、気軽に寄ってください。']
      },
      deliveryIntro: {
        naughty: ['{year} {area}に開いた{name}です。{signMain} — この一言が全部です。', '大きな声なしで一皿で語る{noun}、{name}です。'],
        bold: ['{year}、{area}に開いた{name}。{signMain} — 覚悟はできています。', '今日開いた{noun} {name}です。自信のあるものだけ売ります。'],
        fact: ['{year}開業、{area}の{name}です。{careerLine}', '{area} {name}です。看板メニューは{list}です。'],
        warm: ['{year}、{area}に小さな灯りをともした{name}です。気軽に寄ってください。', '今日もお疲れさまの方に温かい一食を出したくて、店を開けました。']
      },
      deliveryClose: ['{area}で{kw1}、{kw2}をお探しなら{name}を思い出してください。', '注文前に気になる点はお気軽に電話してください。'],
      deliveryTitle: '{area} {name} | {kw1}・{kw2}・{kw3}',
      hoursLine: '⏰ 営業時間: [__:__ – __:__] (休み: [毎週 __曜])',
      phoneLine: '📞 電話: [___-____-____]'
    },

    openTags: ['新規オープン', '開店', 'オープン記念']
  };

  GS.PACKS = { ko: KO, en: EN, ja: JA };
})();
