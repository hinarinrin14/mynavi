document.addEventListener('DOMContentLoaded', function () {
  var questItems = document.querySelectorAll('.quest-item');
  var progressText = document.getElementById('progressText');
  var progressFill = document.getElementById('progressFill');

  // 進捗バー更新関数
  function updateProgressBar() {
    var total = questItems.length;
    var completed = document.querySelectorAll('.quest-item.completed').length;
    var percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    if (progressText) {
      progressText.textContent = percent + '% (' + completed + '/' + total + ')';
    }

    if (progressFill) {
      // 描画後に実行（トランジション反映を確実に）
      setTimeout(function () {
        progressFill.style.width = percent + '%';
      }, 0);
    }
  }

  // クエストクリック処理
  for (var i = 0; i < questItems.length; i++) {
    (function (item) {
      item.addEventListener('click', function () {
        var checkbox = item.querySelector('.quest-checkbox');
        var titleNode = item.querySelector('.quest-title');
        /* eslint-disable no-unused-vars */
        var questTitle = titleNode ? titleNode.textContent : '';
        /* eslint-enable no-unused-vars */

        var expAttr = item.getAttribute('data-exp');
        var exp = parseInt(expAttr, 10);
        if (isNaN(exp)) exp = 100;

        if (item.classList.contains('completed')) {
          item.classList.remove('completed');
          if (checkbox) checkbox.classList.remove('checked');
        } else {
          item.classList.add('completed');
          if (checkbox) checkbox.classList.add('checked');
          // showAchievement(questTitle, exp); // 使う場合は関数を定義して有効化
        }

        updateProgressBar();
      });
    })(questItems[i]);
  }

  // ページ読み込み直後に初期化
  updateProgressBar();
});




// ===== Hamburger Menu =====
(function () {
  function hasClass(el, cls) {
    return (' ' + el.className + ' ').indexOf(' ' + cls + ' ') > -1;
  }
  function addClass(el, cls) {
    if (!hasClass(el, cls)) el.className += (el.className ? ' ' : '') + cls;
  }
  function removeClass(el, cls) {
    el.className = el.className.replace(new RegExp('(^|\\s)'+cls+'(\\s|$)', 'g'), ' ').replace(/\s+/g,' ').replace(/^\s+|\s+$/g, '');
  }
  function toggleHidden(el) {
    if (hasClass(el, 'hidden')) removeClass(el, 'hidden'); else addClass(el, 'hidden');
  }

  function initHamburger() {
    var btn = document.getElementById('menu-toggle');
    var nav = document.getElementById('nav-list');
    if (!btn || !nav) return;

    // アクセシビリティ属性
    btn.setAttribute('role', 'button');
    btn.setAttribute('tabindex', '0');
    btn.setAttribute('aria-expanded', 'false');

    // クリックで開閉
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleHidden(nav);
      var opened = !hasClass(nav, 'hidden');
      btn.setAttribute('aria-expanded', opened ? 'true' : 'false');
    });

    // キーボード操作(Enter/Space)
    btn.addEventListener('keydown', function (e) {
      var key = e.key || e.keyCode;
      if (key === 'Enter' || key === ' ' || key === 13 || key === 32) {
        e.preventDefault();
        btn.click();
      }
    });

    // 外側クリックで閉じる
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && e.target !== btn && !hasClass(nav, 'hidden')) {
        addClass(nav, 'hidden');
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    // リンククリックで閉じる
    var links = nav.getElementsByTagName('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        addClass(nav, 'hidden');
        btn.setAttribute('aria-expanded', 'false');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHamburger);
  } else {
    initHamburger();
  }

  // 必要なら手動で開閉できるよう公開
  window.toggleNavMenu = function (open) {
    var nav = document.getElementById('nav-list');
    if (!nav) return;
    if (typeof open === 'boolean') {
      if (open) removeClass(nav, 'hidden'); else addClass(nav, 'hidden');
    } else {
      toggleHidden(nav);
    }
  };
})();




