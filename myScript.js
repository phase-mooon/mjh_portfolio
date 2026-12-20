/* =============================================================
   MOON JIHYEON Portfolio — myScript.js

   목차
   1. 작품 목록 (WORKS)  ← 작품 추가/수정은 여기서만 하면 됩니다
   2. 화면 요소 가져오기
   3. Work 카드 그리드 만들기
   4. 작품 상세 팝업 열기/닫기
   5. 페이지 이동 (Work / Contact / 작품 상세)
   6. 시작
   ============================================================= */


/* =============================================================
   1. 작품 목록 (WORKS)

   ▶ 새 작품 추가하는 법
     1) images 폴더에 썸네일(400×500)과 상세 이미지를 넣는다
        (상세 이미지는 가로 1680px 이하 JPG 권장 — 웹에서 빨리 뜸.
         원본 큰 파일은 images/원본 폴더에 보관)
     2) 아래 목록에서 { ... } 한 덩어리를 복사해 붙여넣고 내용을 바꾼다
     3) 저장 후 새로고침 → 카드와 상세 팝업이 자동으로 생김
        (목록 순서 = 화면에 보이는 카드 순서)

   ▶ 항목 설명
     id          : 주소에 쓰이는 이름 (영문 소문자, 띄어쓰기 대신 -)
     title       : 작품 제목
     date        : 카드에 보이는 날짜
     thumb       : 썸네일 이미지 경로 (400×500)
     category    : 제목 아래 한 줄 (예: A3 포스터  /  개인작업)
     info        : 설명 칸의 정보 줄들 (기간, 역할, 툴 순서로)
     description : 설명 글. 빈 줄을 넣으면 문단이 나뉨
     linkTo      : (선택) 상세 내용이 아직 없을 때, 대신 열어줄 작품의 id
     media       : 상세 팝업의 사진/영상 (위에서부터 순서대로)
                   - 사진   { src: 'images/파일이름' }
                   - 작게   { src: 'images/파일이름', size: 490 }
                             → 피그마 사진 칸(840) 기준 폭(px), 가운데 정렬
                   - 자르기 { src: 'images/파일이름', height: 653 }
                             → 피그마 사진 칸(840) 기준 높이(px)
                               그 비율에 맞게 사진 가운데 부분만 보여줌
                   - 유튜브 { youtube: '영상ID', thumb: 'images/썸네일' }
                             → 영상ID = youtu.be/ 뒤의 글자 (예: Kfgiraol3rw)
                             → thumb = 재생 전에 보여줄 이미지 (16:9)
                             → 누르면: 웹사이트에서는 그 자리에서 재생,
                                       파일로 열었을 때는 유튜브 새 탭으로 열림
   ============================================================= */
const WORKS = [
  {
    id: 'daondang',
    title: '다온당',
    date: '2026. 12.',
    thumb: 'images/tn_04.png',
    category: '패키지  /  개인작업',
    info: ['2026. 12.', '패키지디자인', 'Procreate, Photoshop, Illustrator, Indesign'],
    description: `타지에서의 일정을 마치고 집으로 돌아오던 날, 늦은 시간이라 대부분의 가게가 문을 닫은 상황에서 우연히 아직 영업 중인 닭강정 가게를 발견했다.
지치고 허기진 상태에서 익숙한 이름의 가게를 마주한 순간, 반가움과 안도감이 들었다. 따뜻한 닭강정은 매콤달콤한 소스와 부드러운 닭고기, 쫄깃한 떡이 어우러져 허기를 든든하게 채워주었고, 타지에서 돌아온 나에게 익숙하고 편안한 음식으로 다가왔다.이 경험에서 '돌아온 나를 반겨주는 작은 집'이라는 브랜드 이미지를 생각했다. 누구나 지친 하루를 마치고 돌아왔을 때 따뜻하게 맞아주는 곳이 있기를 바라며, 닭강정을 통해 집에 돌아온 듯한 반가움과 위로, 든든함을 전달하고자 한다.`,
    media: [
      { src: 'images/in_04-1.jpg' },
      { src: 'images/in_04-1-2.jpg' },
      { src: 'images/in_04-2.jpg' },
      { src: 'images/in_04-3.jpg' },
      { src: 'images/in_04-4.jpg' },
      { src: 'images/in_04-5.jpg' },
    ],
  },

  {
    id: 'time-travel-seoul',
    title: 'Time Travel Seoul',
    date: '2025. 10.',
    thumb: 'images/tn_01.png',
    category: 'A3 포스터  /  개인작업',
    info: ['2025. 10.', '일러스트, 편집 디자인', 'Illustrator'],
    description: `서울의 과거와 현재가 공존하는 매력을 주제로 작업한 그래픽 포스터 'Time Travel SEOUL'입니다. 서울은 우리나라의 수도로서 오랜 역사의 흔적들을 가지고 있을 뿐만 아니라 빠르게 변화하는 현대의 모습까지 동시에 볼 수 있는 도시라는 점이 매력적이라고 생각하여 '시간 여행(Time Travel)'이라는 키워드를 선정했습니다.

중앙으로 흐르는 큰 곡선을 기준으로 위쪽에는 현대 서울의 랜드마크(남산타워, 롯데타워, DDP), 아래에는 과거 서울을 상징하는 랜드마크(숭례문, 63빌딩, 평화의 문, 세종대왕 동상)을 배치하여 시간의 흐름이 공존하는 도시라는 것을 표현했습니다.

또한 한강, 쇼핑백, 해태상, 태극무늬 등 한국과 서울 상징하는 요소들을 아이콘화하여 서울이라는 도시의 특징을 더했습니다. 색상은 강렬한 인상을 주기 위해 보색 계열인 붉은색과 파란색을 중심으로 조합하고, 그라데이션을 사용하여 부드러움과 역동성, 깊이감을 담았습니다.`,
    media: [
      { src: 'images/in_01.jpg', height: 653 },   // 피그마처럼 840×653 비율로 가운데만 보여줌
    ],
  },

  {
    id: 'sunkiss',
    title: 'Sunkiss',
    date: '2026. 11.',
    thumb: 'images/tn_05.png',
    category: 'LP 커버  /  개인작업',
    info: ['2026. 11.', 'LP 커버 디자인', 'Photoshop, Illustrator, Indesign'],
    description: `웬디의 솔로 3집 앨범의 타이틀곡 'Sunkiss'를 주제로 LP커버를 디자인 했습니다.

음악을 감각적으로 테이스팅 후 작업하였으며, 새로운 도전을 향해 수면 위로 올라간 순간 하늘과 바다가 뒤바뀌고 태양을 향해 뻗어나가는 게 아닌, 빠져드는 장면을 표현했습니다. 가사의 리듬감을 살린 타이포를 앞 뒷면에 넣었습니다.

<Tasting>
어두운 바닷속을 부유하고 있다.
보이는 것도, 목적도 없다. 막막하고 먹먹한 상태로 둥둥 떠다닐 뿐이다. 그렇게 한참을 지내던 중, 빛 한줄기가 내 앞을 지나 떨어졌다.
찰나의 순간이 모든 것을 자극했다. 왠지 모를 강한 이끌림, 의지가 생기기 시작한다. 그냥, 위로 올라가야만 할 것 같은 느낌. 궁금하지도 않았던 다른 곳은 어떨까, 빛이 떨어진 곳은 어떤 모습일까, 갑자기 호기심이 끓어올랐다. 흐릿하고 단조로운 이곳을 떠나면 어떤 풍경이 펼쳐질까.
위로 올라가기 시작한다. 올라갈수록 빛줄기가 많아지고 선명해진다. 헤엄으로 만들어진 파동, 숨이 벅차 뿜어낸 공기방울이 시야를 흐린다.
앞이 밝아질수록 떨리고 무서운데, 그만큼 설레고 심장이 뛰었다. 멈출 수 없이 나는 이 길을 가야만 했던 사람이란 걸 느낀다. 어두침침한 푸른색이던 내 세상이 점점 난색과 섞인다.
날카로운 빛들 너머로 찰랑이고 반짝거리는 수면이 보인다. 가까워질수록 속도가 빨라져 내가 올라가는 게 아니라, 이젠 내가 끌어올려지는 것 같다.
그렇게 수면에 닿은 순간, 나의 바다와 하늘이 뒤집어진다. 수면 위로 올라가던 나는 더이상 올라가는 것이 아니다. 빛이 쏟아지는 곳으로 떨어지고 있다. 머리 위의 수평선은 여전히 찰랑이고, 나는 반짝이는 물방울들과 함께 퍼져나간다.

찬란하게 번져 푸른빛의 수평선, 미치도록 낯설지만 널 기다려왔어.`,
    media: [
      { src: 'images/in_05-1.jpg' },
      { src: 'images/in_05-2.jpg' },
      { src: 'images/in_05-3.jpg' },
      { src: 'images/in_05-6.jpg' },
      { src: 'images/in_05-5.jpg' },
      { src: 'images/in_05-4.jpg' },
    ],
  },

  {
    id: 'jaljaja',
    title: '잘 자자',
    date: '2025. 11.',
    thumb: 'images/tn_02.png',
    category: 'A4 소책자  /  개인작업',
    info: ['2025. 10.', '일러스트, 편집 디자인', 'Illustrator, Indesign'],
    description: `잠을 주제로 하는 책자 디자인입니다. 유튜브 '세바시 강연' 채널의 잠바시 1화, '특히 한국인에게 잘 발견되는 성격 유형! 잠만 잘자도 성격 좋아진다'의 김경일 교수 강연을 기반으로 한 리디자인/큐레이션 작업입니다. 원본 영상 내용 일부를 요약 및 재해석하였으며, 디자인 레이아웃 및 그래픽은 직접 제작하였습니다.

잠을 등한시하는 우리 사회의 문화와 특징을 시작으로 잠에 대한 중요성을 강조하는 내용이 공감되었고, 모두가 잘 자는 사회가 되길 바라는 마음으로 제목을 '잘 자자'로 설정하여 제작하게 되었습니다. 컨텐츠의 내용을 한눈에 바로 찾을 수 있고 읽을 수 있는 것이 인쇄물의 강점이기에, 영상의 내용과 구성을 바로 파악할 수 있도록 정리하였습니다.

밤과 조명을 상징으로 하는 남색과 노란색을 메인 컬러로 잡았습니다. 잠이 모자라는 우리 사회에 대한 내용이므로, 날서고 각져있는 딱딱한 느낌의 일러스트들을 글 내용에 맞게 넣었습니다. 특히 제목의 세 음절 모두 'ㅈ'가 들어가기 때문에, 잠을 상징하는 알파벳 'ZZZ'가 연상될 수 있도록 'ㅈ'의 모양을 적절히 변형시키고 'ㄹ'은 'Z'을 넣어 타이포 디자인을 하였습니다.`,
    media: [
      { src: 'images/in_02-1.jpg' },
      { src: 'images/in_02-3.png' },
      { src: 'images/in_02-2.png' },
    ],
  },

  {
    id: 'balance',
    title: 'Balance',
    date: '2026. 10.~2026.12.',
    thumb: 'images/tn_03.jpg',
    category: 'AI 영상  /  개인작업',
    info: ['2026. 10.~2026. 12.', 'AI, 영상, 애니메이션', 'ChatGPT, Runway, Antigravity...'],
    description: `삶의 균형을 찾아가는 이야기.

안정적이고 싶은 욕구에서 출발한 내용입니다. 불안 요소를 극복하기 위해 애썼던 경험도 있고, 이러한 경험들이 현재 삶의 태도에도 영향을 줬기 때문에 '균형'이라는 소재로 영상을 제작했습니다.

주어진 환경의 불균형을 처음부터 기울어진 시소 방 세계관을 세팅하고 이야기를 전개했습니다. 기울어진 환경을 극복하기 위해 애쓰는 주인공. 결국 그토록 원하던 편안한 삶을 이룹니다. 그 이후엔 어떻게 될까요?
강제적으로 갖게된 불균형을 애써서 없앤 후 맹목적인 그 목표가 사라진 삶은 편안을 넘어 공허에 가깝다고 생각했습니다. 완벽한 온전함만 남은 인생은 별로 재미가 없을 것 같았습니다.
1차적인 목표를 이뤘다면, 이제는 스스로 하고싶은 것을 찾아 움직여야할 때입니다.`,
    media: [
      { youtube: 'Kfgiraol3rw', thumb: 'images/yt_03.jpg' },
      { src: 'images/in_03-1.jpg', size: 490 },
      { src: 'images/in_03-2.jpg', size: 550 },
      { src: 'images/in_03-3.jpg', size: 550 },
      { src: 'images/in_03-4.jpg' },
      { src: 'images/in_03-5.jpg' },
      { src: 'images/in_03-6.jpg' },
      { src: 'images/in_03-7.jpg' },
    ],
  },
];

// 상세 팝업 사진 칸의 기준 폭 (피그마 840px) — size 값을 비율로 바꿀 때 사용
const MEDIA_BASE_WIDTH = 840;

// ▶ 임시 설정: Work 화면에 최소 몇 칸을 보여줄지
//   작품이 이 숫자보다 적으면 GRID_FILL_WITH 작품 카드로 빈칸을 채움
//   작품이 다 모이면 GRID_MIN_CARDS 를 0 으로 바꾸면 실제 작품만 보임
const GRID_MIN_CARDS = 9;
const GRID_FILL_WITH = 'time-travel-seoul';   // 빈칸을 채울 작품의 id


/* =============================================================
   2. 화면 요소 가져오기
   ============================================================= */
const $ = (sel) => document.querySelector(sel);

const el = {
  pages: {
    work: $('#page-work'),
    contact: $('#page-contact'),
  },
  navLinks: document.querySelectorAll('.nav-link'),
  grid: $('#work-grid'),

  detail: $('#detail'),
  detailMedia: $('#detail-media'),
  detailInfo: $('.detail-info'),
  detailBody: $('.detail-body'),
  detailTitle: $('#detail-title'),
  detailCategory: $('#detail-category'),
  detailMeta: $('#detail-meta'),
  detailDesc: $('#detail-desc'),
  detailWindow: $('.detail-window'),
  detailMore: $('#detail-more'),
};

// 태그 만들기 도우미: make('p', 'class', '글자')
function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}


/* =============================================================
   3. Work 카드 그리드 만들기
   WORKS 목록을 돌면서 카드 하나씩 생성
   ============================================================= */
function renderGrid() {
  el.grid.innerHTML = '';

  // 화면에 보여줄 카드 목록 (모자라면 GRID_FILL_WITH 작품으로 채움)
  const cards = [...WORKS];
  const filler = WORKS.find((w) => w.id === GRID_FILL_WITH) || WORKS[0];
  while (cards.length < GRID_MIN_CARDS && filler) cards.push(filler);

  cards.forEach((work) => {
    const li = make('li');

    // 카드 전체가 링크 → 누르면 #/work/작품id 로 이동 → 상세 팝업 열림
    // 누르면 열릴 상세 페이지
    //  - linkTo 가 있으면 그 작품의 상세 (상세 내용 준비 중인 작품)
    //  - 없으면 자기 자신의 상세
    const target = work.linkTo || work.id;
    const card = make('a', 'work-card');
    card.href = `#/work/${target}`;

    const thumb = make('div', 'work-thumb');
    const img = make('img');
    img.src = work.thumb;
    img.alt = `${work.title} 썸네일`;
    img.loading = 'lazy';
    img.width = 400;
    img.height = 500;
    thumb.appendChild(img);

    const caption = make('div', 'work-caption');
    caption.appendChild(make('h3', 'work-title', work.title));
    caption.appendChild(make('p', 'work-date', work.date));

    card.append(thumb, caption);
    li.appendChild(card);
    el.grid.appendChild(li);
  });
}


/* =============================================================
   4. 작품 상세 팝업 열기/닫기
   ============================================================= */
let lastFocus = null;   // 팝업을 닫은 뒤 원래 위치로 포커스를 돌려주기 위함

function openDetail(work) {
  // --- 제목 / 정보 ---
  el.detailTitle.textContent = work.title;
  el.detailCategory.textContent = work.category || '';

  el.detailMeta.innerHTML = '';
  (work.info || []).forEach((line) => el.detailMeta.appendChild(make('li', '', line)));

  // --- 설명 글: 빈 줄 = 문단, 줄바꿈 = 줄바꿈 ---
  el.detailDesc.innerHTML = '';
  (work.description || '').trim().split(/\n\s*\n/).forEach((para) => {
    const p = make('p');
    para.split('\n').forEach((line, i) => {
      if (i > 0) p.appendChild(document.createElement('br'));
      p.appendChild(document.createTextNode(line.trim()));
    });
    el.detailDesc.appendChild(p);
  });

  // 모바일 '더보기' 초기화: 접힌 상태로 시작, 설명이 짧으면 버튼 숨김
  el.detailDesc.classList.remove('is-open');
  el.detailMore.textContent = '더보기 +';
  el.detailMore.setAttribute('aria-expanded', 'false');
  el.detailMore.hidden = false;

  // --- 사진 / 영상 ---
  el.detailMedia.innerHTML = '';
  (work.media || []).forEach((item, i) => {
    if (item.youtube) {
      el.detailMedia.appendChild(makeVideo(item, work.title));
      return;
    }

    const img = make('img');
    img.src = item.src;
    img.alt = `${work.title} 이미지 ${i + 1}`;
    img.loading = i < 2 ? 'eager' : 'lazy';
    img.onerror = () => img.remove();   // 파일이 아직 없으면 깨진 아이콘 대신 그냥 건너뜀
    if (item.size) {
      img.classList.add('is-sized');
      img.style.width = `${(item.size / MEDIA_BASE_WIDTH) * 100}%`;
    }
    if (item.height) {
      // 보여줄 비율 = 폭 840 : 높이 height (사진은 가운데 기준으로 잘림)
      img.classList.add('is-cropped');
      const w = item.size || MEDIA_BASE_WIDTH;
      img.style.aspectRatio = `${w} / ${item.height}`;
    }
    el.detailMedia.appendChild(img);
  });

  // --- 스크롤을 맨 위로 (팝업 층 전체가 스크롤됨) ---
  el.detail.scrollTop = 0;

  // --- 열기 ---
  if (el.detail.hidden) lastFocus = document.activeElement;
  el.detail.hidden = false;
  document.body.classList.add('is-locked');
  document.title = `${work.title} — MJH Portfolio`;   // 상세 팝업이 열렸을 때 탭 이름
  el.detailWindow.focus({ preventScroll: true });   // 키보드 사용자를 팝업 안으로

  // 화면에 보인 뒤 설명 높이를 재서, 접을 필요가 없으면 '더보기' 숨김
  requestAnimationFrame(() => {
    if (el.detailDesc.scrollHeight <= el.detailDesc.clientHeight + 2) el.detailMore.hidden = true;
  });
}

// '더보기' / '접기' (모바일)
el.detailMore.addEventListener('click', () => {
  const open = el.detailDesc.classList.toggle('is-open');
  el.detailMore.textContent = open ? '접기 −' : '더보기 +';
  el.detailMore.setAttribute('aria-expanded', String(open));
});

// 유튜브 칸: 썸네일 + 빨간 재생 버튼 → 누르면 재생
function makeVideo(item, title) {
  const watchUrl = `https://www.youtube.com/watch?v=${item.youtube}`;
  const box = make('button', 'detail-video');
  box.type = 'button';
  box.setAttribute('aria-label', `${title} 영상 재생`);

  const img = make('img');
  img.src = item.thumb || `https://img.youtube.com/vi/${item.youtube}/maxresdefault.jpg`;
  img.alt = '';
  box.appendChild(img);

  // 빨간 재생 버튼 (피그마와 동일)
  box.insertAdjacentHTML('beforeend',
    '<span class="detail-video-play" aria-hidden="true">' +
    '<svg viewBox="0 0 96 68"><rect width="96" height="68" rx="16" fill="#FF0000"/>' +
    '<path d="M38 20 L64 34 L38 48 Z" fill="#FFFFFF"/></svg></span>');

  box.addEventListener('click', () => {
    // 파일로 열었을 때(file://)는 유튜브가 재생을 막아서 → 새 탭으로 열기
    if (!location.protocol.startsWith('http')) {
      window.open(watchUrl, '_blank', 'noopener');
      return;
    }
    // 웹사이트에서는 그 자리에서 바로 재생
    const frame = make('div', 'detail-video is-playing');
    const iframe = make('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${item.youtube}?autoplay=1&rel=0`;
    iframe.title = `${title} 영상`;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    frame.appendChild(iframe);
    box.replaceWith(frame);
  });
  return box;
}

function closeDetail() {
  if (el.detail.hidden) return;
  el.detail.hidden = true;
  el.detailMedia.innerHTML = '';            // 유튜브 재생 중이면 멈추도록 비움
  document.body.classList.remove('is-locked');
  document.title = 'MJH Portfolio';                   // 기본 탭 이름
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

// X 버튼 / 바깥 배경을 누르면 → Work 목록 주소로 (팝업 닫힘)
el.detail.addEventListener('click', (e) => {
  if (e.target.closest('[data-close]')) {
    e.preventDefault();
    goTo('#/work');
  }
});

// ESC 키로 닫기
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !el.detail.hidden) goTo('#/work');
});


/* =============================================================
   5. 페이지 이동
   주소(#) 기준으로 화면을 바꿈 → 뒤로가기 / 링크 공유 가능
     #/work              Work 목록
     #/work/작품id        Work 목록 + 상세 팝업
     #/jihyeon           JiHyeon (프로필)
   ============================================================= */
function goTo(hash) {
  if (location.hash === hash) router();
  else location.hash = hash;
}

function showPage(name) {
  Object.entries(el.pages).forEach(([key, page]) => { page.hidden = key !== name; });
  el.navLinks.forEach((link) => link.classList.toggle('is-active', link.dataset.page === name));
}

function router() {
  const parts = location.hash.replace(/^#\/?/, '').split('/');   // 예: ['work', 'balance']
  const page = (parts[0] === 'jihyeon' || parts[0] === 'contact') ? 'contact' : 'work';   // JiHyeon 화면 (#/contact 옛 주소도 됨)
  const wasOnPage = !el.pages[page].hidden;

  showPage(page);

  const found = page === 'work' && parts[1] ? WORKS.find((w) => w.id === parts[1]) : null;
  const work = found && found.media && found.media.length ? found : null;   // 상세 내용이 있는 작품만 열기
  if (work) {
    openDetail(work);
  } else {
    closeDetail();
    if (!wasOnPage) window.scrollTo(0, 0);   // 다른 페이지로 넘어갈 때만 맨 위로
  }
}


/* =============================================================
   6. 시작
   ============================================================= */
document.getElementById('year').textContent = new Date().getFullYear();

// 상세 팝업 아래에도 푸터 보이게: 페이지 푸터를 복사해서 팝업 맨 아래에 붙임
// (푸터 내용은 index.html의 [4] FOOTER 한 곳만 고치면 둘 다 바뀜)
const detailFooter = document.querySelector('.site-footer').cloneNode(true);
detailFooter.classList.add('detail-footer');
detailFooter.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
el.detail.appendChild(detailFooter);

renderGrid();
window.addEventListener('hashchange', router);
router();
