// Scroll-reveal animation (respects prefers-reduced-motion via CSS)
(function () {
  var els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || !els.length) {
    els.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();

// Agent diagnosis quiz
(function () {
  var body = document.getElementById('quiz-body');
  if (!body) return;
  var steps = [
    { q: '今の働き方に一番近いのは？', opts: ['客先常駐・SES', '社内SE・自社開発', 'その他・未経験'] },
    { q: '転職で優先したいのは？', opts: ['働き方を変えたい', '年収を上げたい', '手厚いサポートがほしい', 'AI領域に挑戦したい'] },
    { q: 'エンジニアとしての経験は？', opts: ['未経験〜1年', '2〜4年', '5年以上'] }
  ];
  var results = {
    shanai: {
      name: '社内SE転職ナビ',
      reason: '社内SEへの転職に特化したエージェントです。客先常駐を離れ、ひとつの会社のシステムに腰を据えて関わりたい方に向いています。',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BIHVI+7T0N2Y+3IZO+HV7V6',
      detail: 'agent-shanai-se.html',
      bhref: 'https://px.a8.net/svt/ejp?a8mat=4BIHVI+7T0N2Y+3IZO+I3SI9',
      bimg: 'https://www22.a8.net/svt/bgt?aid=261203454472&wid=002&eno=01&mid=s00000016458003041000&mc=1',
      bpixel: 'https://www17.a8.net/0.gif?a8mat=4BIHVI+7T0N2Y+3IZO+I3SI9'
    },
    techgo: {
      name: 'TechGo（テックゴー）',
      reason: 'ITエンジニア・ITコンサル転職に特化したエージェントです。ハイクラス求人を扱い、年収の天井を上げたい経験者に向いています。',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BIHVI+6ZUEFU+5B0Y+HV7V6',
      detail: 'agent-techgo.html',
      bhref: 'https://px.a8.net/svt/ejp?a8mat=4BIHVI+6ZUEFU+5B0Y+I0KRL',
      bimg: 'https://www22.a8.net/svt/bgt?aid=261203454423&wid=002&eno=01&mid=s00000024757003026000&mc=1',
      bpixel: 'https://www17.a8.net/0.gif?a8mat=4BIHVI+6ZUEFU+5B0Y+I0KRL'
    },
    techclips: {
      name: 'TechClipsエージェント',
      reason: 'ITエンジニアの転職に特化したエージェントです。これまでの開発経験を活かして、年収アップやキャリアアップを目指す方に向いています。',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BIHVI+76ZLP6+3SWM+5YJRM',
      detail: 'agent-techclips.html',
      bhref: 'https://px.a8.net/svt/ejp?a8mat=4BIHVI+76ZLP6+3SWM+601S1',
      bimg: 'https://www21.a8.net/svt/bgt?aid=261203454435&wid=002&eno=01&mid=s00000017743001008000&mc=1',
      bpixel: 'https://www11.a8.net/0.gif?a8mat=4BIHVI+76ZLP6+3SWM+601S1'
    },
    aidea: {
      name: 'AIdea Career',
      reason: 'AI・ITの転職に特化したエージェントです。AI関連職種へのキャリアチェンジや、AI領域の求人動向を知りたい方に向いています。',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BIHVI+7EQ8KA+4VYG+NTJWY',
      detail: 'agent-aidea.html',
      bhref: 'https://px.a8.net/svt/ejp?a8mat=4BIHVI+7EQ8KA+4VYG+NU729',
      bimg: 'https://www29.a8.net/svt/bgt?aid=261203454448&wid=002&eno=01&mid=s00000022804004004000&mc=1',
      bpixel: 'https://www14.a8.net/0.gif?a8mat=4BIHVI+7EQ8KA+4VYG+NU729'
    },
    pro: {
      name: 'IT転職エージェント＠PRO人',
      reason: 'IT専門の転職エージェントです。未経験向けと経験者向けの窓口があり、キャリア相談から手厚く始めたい方に向いています。',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BIHVI+7JHPEI+4GWI+BWVTE',
      detail: 'agent-pro.html',
      bhref: 'https://px.a8.net/svt/ejp?a8mat=4BIHVI+7JHPEI+4GWI+BZVU9',
      bimg: 'https://www27.a8.net/svt/bgt?aid=261203454456&wid=002&eno=01&mid=s00000020853002015000&mc=1',
      bpixel: 'https://www12.a8.net/0.gif?a8mat=4BIHVI+7JHPEI+4GWI+BZVU9'
    }
  };
  var answers = [];
  function progressHtml(pct) {
    return '<div class="quiz-progress"><div class="quiz-progress-fill" style="width:' + pct + '%"></div></div>';
  }
  function renderStep(i) {
    var s = steps[i];
    var html = '<div class="quiz-anim"><span class="quiz-tag">30秒で診断</span>' +
      progressHtml(Math.round((i / steps.length) * 100)) +
      '<p class="quiz-step-label">質問 ' + (i + 1) + ' / ' + steps.length + '</p>' +
      '<p class="quiz-q">' + s.q + '</p><div class="quiz-opts">';
    s.opts.forEach(function (o, idx) {
      html += '<button type="button" class="quiz-opt" data-i="' + idx + '">' + o + '</button>';
    });
    html += '</div></div>';
    body.innerHTML = html;
    body.querySelectorAll('.quiz-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        answers.push(parseInt(b.getAttribute('data-i'), 10));
        if (answers.length < steps.length) renderStep(answers.length);
        else renderResult();
      });
    });
  }
  function renderResult() {
    var key;
    if (answers[1] === 3) key = 'aidea';
    else if (answers[1] === 1 && answers[2] === 2) key = 'techgo';
    else if (answers[0] === 0 || answers[1] === 0) key = 'shanai';
    else if (answers[2] === 0 || answers[1] === 2) key = 'pro';
    else key = 'techclips';
    var r = results[key];
    body.innerHTML = '<div class="quiz-result show quiz-anim">' +
      '<span class="quiz-tag">診断完了</span>' +
      progressHtml(100) +
      '<p class="quiz-rec">あなたにおすすめのエージェントは</p>' +
      '<h3>' + r.name + '</h3>' +
      '<p>' + r.reason + '</p>' +
      '<div class="quiz-banner"><a href="' + r.bhref + '" rel="nofollow"><img border="0" width="300" height="250" alt="" src="' + r.bimg + '"></a><img border="0" width="1" height="1" src="' + r.bpixel + '" alt=""></div>' +
      '<div class="agent-actions" style="margin-top:14px;">' +
      '<a class="detail-link" href="' + r.detail + '">特徴を詳しく見る →</a>' +
      '<button type="button" class="quiz-retry" id="quiz-retry">もう一度診断する</button>' +
      '</div>' +
      '<p class="source" style="margin-top:12px;color:#8FA9C0;">※ 診断は目安です。複数登録して比較することも一般的です。</p>' +
      '</div>';
    document.getElementById('quiz-retry').addEventListener('click', function () {
      answers = [];
      renderStep(0);
    });
  }
  renderStep(0);
})();

// Affiliate click measurement (GA4)
(function () {
  document.addEventListener('click', function (e) {
    var t = e.target;
    var a = t && t.closest ? t.closest('a[href*="px.a8.net"]') : null;
    if (!a || typeof gtag !== 'function') return;
    var href = a.getAttribute('href') || '';
    var m = href.match(/a8mat=([A-Z0-9+]+)/i);
    var label = (a.textContent || '').trim().slice(0, 40);
    gtag('event', 'affiliate_click', {
      a8mat: m ? m[1] : '',
      page_path: location.pathname,
      link_type: label ? 'text' : 'banner'
    });
  });
})();
