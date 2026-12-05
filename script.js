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
      detail: 'agent-shanai-se.html'
    },
    techclips: {
      name: 'TechClipsエージェント',
      reason: 'ITエンジニアの転職に特化したエージェントです。これまでの開発経験を活かして、年収アップやキャリアアップを目指す方に向いています。',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BIHVI+76ZLP6+3SWM+5YJRM',
      detail: 'agent-techclips.html'
    },
    aidea: {
      name: 'AIdea Career',
      reason: 'AI・ITの転職に特化したエージェントです。AI関連職種へのキャリアチェンジや、AI領域の求人動向を知りたい方に向いています。',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BIHVI+7EQ8KA+4VYG+NTJWY',
      detail: 'agent-aidea.html'
    },
    pro: {
      name: 'IT転職エージェント＠PRO人',
      reason: 'IT専門の転職エージェントです。未経験向けと経験者向けの窓口があり、キャリア相談から手厚く始めたい方に向いています。',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BIHVI+7JHPEI+4GWI+BWVTE',
      detail: 'agent-pro.html'
    }
  };
  var answers = [];
  function renderStep(i) {
    var s = steps[i];
    var html = '<p class="quiz-step-label">質問 ' + (i + 1) + ' / ' + steps.length + '</p>' +
      '<p class="quiz-q">' + s.q + '</p><div class="quiz-opts">';
    s.opts.forEach(function (o, idx) {
      html += '<button type="button" class="quiz-opt" data-i="' + idx + '">' + o + '</button>';
    });
    html += '</div>';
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
    else if (answers[0] === 0 || answers[1] === 0) key = 'shanai';
    else if (answers[2] === 0 || answers[1] === 2) key = 'pro';
    else key = 'techclips';
    var r = results[key];
    body.innerHTML = '<div class="quiz-result show">' +
      '<p class="quiz-step-label">診断結果</p>' +
      '<h3>あなたにおすすめ：' + r.name + '</h3>' +
      '<p>' + r.reason + '</p>' +
      '<div class="agent-actions">' +
      '<a class="btn" href="' + r.url + '" target="_blank" rel="noopener sponsored">無料で相談する</a>' +
      '<a class="detail-link" href="' + r.detail + '">詳しく見る →</a>' +
      '<button type="button" class="quiz-opt" id="quiz-retry">もう一度診断する</button>' +
      '</div>' +
      '<p class="source" style="margin-top:12px;">※ 診断は目安です。複数登録して比較することも一般的です。</p>' +
      '</div>';
    document.getElementById('quiz-retry').addEventListener('click', function () {
      answers = [];
      renderStep(0);
    });
  }
  renderStep(0);
})();
