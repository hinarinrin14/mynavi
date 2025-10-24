// JavaScript Document

// ===== 診断ロジック（ES5） =====
(function () {
  // 要素参照
  var form = document.getElementById('diagnosisForm');
  var resultDiv = document.getElementById('result');
  var resultType = document.getElementById('resultType');
  var resultDescription = document.getElementById('resultDescription');

  // タイプ定義（tips は省略でもOK）
  var typeDescriptions = {
    '冒険者': {
      description: 'あなたは好奇心旺盛な冒険者タイプ！\n直感を大切にし、まずは行動してみる積極性が魅力です。',
      strategy: '直感重視の自由回遊スタイル',
      mapTitle: '冒険者専用 フリー探索マップ'
    },
    '探究者': {
      description: 'あなたは慎重な探究者タイプ！\n情報収集と分析が得意で、納得のいく選択をしたいという気持ちが強いです。',
      strategy: '業界比較・分析特化スタイル',
      mapTitle: '探究者専用 業界分析マップ'
    },
    '挑戦者': {
      description: 'あなたは成長志向の挑戦者タイプ！\n自分の成長を最優先に考え、学べる環境を重視します。',
      strategy: '成長環境重視の戦略的スタイル',
      mapTitle: '挑戦者専用 成長戦略マップ'
    }
  };

  // 表示用<img>のID（HTMLと対応）
  var imgIdMap = {
    '冒険者': 'img-adventure',
    '探究者': 'img-explore',
    '挑戦者': 'img-grow'
  };

  // 固定の画像パス（HTMLからの相対パス）
  var filePathMap = {
    '冒険者': 'img/ni01sozai04.png',
    '探究者': 'img/ni01sozai05.png',
    '挑戦者': 'img/ni01sozai06.png'
  };

  // フォーム送信
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var answers = [];
      for (var i = 1; i <= 4; i++) {
        var picked = getCheckedValue('q' + i);
        if (!picked) {
          alert('Q' + i + 'の質問にお答えください。');
          return;
        }
        answers.push(picked); // '冒険' / '探究' / '挑戦'
      }

      var result = calculateResult(answers);
      displayResult(result);
    });
  }

  function getCheckedValue(name) {
    var nodes = document.getElementsByName(name);
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].checked) return nodes[i].value;
    }
    return null;
  }

  // タイは Q1 を優先して 3タイプのどれかに決める
  function calculateResult(answers) {
    var counts = { '冒険': 0, '探究': 0, '挑戦': 0 };
    for (var i = 0; i < answers.length; i++) counts[answers[i]]++;

    var max = Math.max(counts['冒険'], counts['探究'], counts['挑戦']);
    var tops = [];
    for (var k in counts) if (counts[k] === max) tops.push(k);

    // タイなら Q1 の回答を優先、なければ先頭
    var base = tops.length > 1 ? (tops.indexOf(answers[0]) !== -1 ? answers[0] : tops[0]) : tops[0];

    return base + '者'; // '冒険者' など
  }

  function displayResult(type) {
    var typeInfo = typeDescriptions[type];
    if (!typeInfo) return; // 念のためガード

    // テキスト系
    resultType.textContent = 'あなたのタイプは「' + type + '」です';
    resultDescription.textContent = typeInfo.description || '';
    var st = document.getElementById('strategyTitle');
    var mt = document.getElementById('mapTitle');
    if (st) st.textContent = typeInfo.strategy || '';
    if (mt) mt.textContent = typeInfo.mapTitle || '';

    // Tips（無ければ非表示）
    var tipsList = document.getElementById('tipsList');
    if (tipsList) {
      tipsList.innerHTML = '';
      if (typeInfo.tips && typeInfo.tips.length) {
        for (var i = 0; i < typeInfo.tips.length; i++) {
          var tipDiv = document.createElement('div');
          tipDiv.textContent = typeInfo.tips[i];
          tipsList.appendChild(tipDiv);
        }
        tipsList.style.display = '';
      } else {
        tipsList.style.display = 'none';
      }
    }

    // 画像の表示切替
    var allMaps = document.querySelectorAll('.map-image-group img');
    for (var j = 0; j < allMaps.length; j++) allMaps[j].style.display = 'none';

    var imgId = imgIdMap[type];
    var imgEl = imgId ? document.getElementById(imgId) : null;
    if (imgEl) {
      if (filePathMap[type]) imgEl.src = filePathMap[type];
      imgEl.style.display = 'block';
    }

    // ダウンロードリンク
    var link = document.getElementById('mapDownloadLink');
    if (link) {
      if (filePathMap[type]) {
        link.href = filePathMap[type];
        link.setAttribute('download', filePathMap[type].split('/').pop());
        link.className = 'download-btn';
        link.textContent = '📥 マップをダウンロード';
      } else {
        link.href = '#';
        link.removeAttribute('download');
        link.className = 'download-btn disabled';
        link.textContent = '（準備中）マップをダウンロード';
      }
    }

    // 表示切替
    form.style.display = 'none';
    resultDiv.classList.add('show');

    // スクロール（対応していればスムース）
    if (resultDiv && typeof resultDiv.scrollIntoView === 'function') {
      resultDiv.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function resetForm() {
    form.reset();
    form.style.display = 'block';
    resultDiv.classList.remove('show');

    var imgs = document.querySelectorAll('.map-image-group img');
    for (var j = 0; j < imgs.length; j++) imgs[j].style.display = 'none';

    if (typeof window.scrollTo === 'function') {
      window.scrollTo(0, 0);
    } else {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }

  // HTMLのonclickから使えるように公開
  window.resetForm = resetForm;
})();
