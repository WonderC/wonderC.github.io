/* 一平米 — 交互脚本 */
(function () {
  'use strict';

  // 移动端菜单
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', links.classList.contains('open') ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) links.classList.remove('open');
    });
  }

  // 当前导航项高亮
  var path = location.pathname.replace(/index\.html$/, '');
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = a.getAttribute('href').replace(/index\.html$/, '');
    if (href === '/' && path === '/') a.setAttribute('aria-current', 'page');
    else if (href !== '/' && path.indexOf(href) === 0) a.setAttribute('aria-current', 'page');
  });

  // 订阅表单：静态站无后端，给出提示
  var form = document.querySelector('.subscribe-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var note = form.parentElement.querySelector('.form-note');
      if (input && input.value && note) {
        note.textContent = '感谢关注。订阅功能即将开放，届时会有精选内容送到你的邮箱。';
        input.value = '';
      }
    });
  }

  // ---------------------------------------------------------------
  // 文章卡片渲染：数据来自 assets/js/posts.js（唯一事实来源）
  // 首页「精选 / 最新」与专栏列表共用同一套渲染逻辑
  // ---------------------------------------------------------------
  var POSTS = window.YPM_POSTS || [];
  var BASE = window.YPM_BASE || './'; // 专栏页设为 '../'

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function cardHTML(p) {
    var tagCls = 'tag' + (p.tagClass ? ' ' + p.tagClass : '');
    var url = BASE + 'columns/' + p.slug + '.html';
    return '<article class="card card-hover" data-cat="' + esc(p.cat) + '">' +
      '<span class="' + tagCls + '">' + esc(p.catLabel) + '</span>' +
      '<h3 class="card-title"><a href="' + esc(url) + '">' + esc(p.title) + '</a></h3>' +
      '<p class="card-excerpt">' + esc(p.excerpt) + '</p>' +
      '<p class="card-meta">' + esc(p.read) + ' 分钟 · ' + esc(p.date) + '</p>' +
      '</article>';
  }

  function render(selector, posts) {
    var el = document.querySelector(selector);
    if (el) el.innerHTML = posts.map(cardHTML).join('');
  }

  function byDateDesc(a, b) {
    return a.date < b.date ? 1 : (a.date > b.date ? -1 : 0);
  }

  // 首页：精选 = featured 标记（最多 3 篇）；最新 = 按日期倒序取前 6 篇
  var featured = POSTS.filter(function (p) { return p.featured; }).slice(0, 3);
  var latest = POSTS.slice().sort(byDateDesc).slice(0, 6);
  render('#featured-list', featured);
  render('#latest-list', latest);

  // 专栏页：全部文章按日期倒序，并绑定分类筛选
  var list = document.querySelector('#article-list');
  if (list) {
    render('#article-list', POSTS.slice().sort(byDateDesc));

    var chips = document.querySelectorAll('.cat-chip');
    function applyFilter(cat) {
      chips.forEach(function (c) {
        c.classList.toggle('active', c.getAttribute('data-cat') === cat);
      });
      list.querySelectorAll('.card').forEach(function (card) {
        card.style.display = (cat === 'all' || card.getAttribute('data-cat') === cat) ? '' : 'none';
      });
    }
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        applyFilter(chip.getAttribute('data-cat'));
      });
    });
    // 支持从首页锚点跳转时定位分类
    if (location.hash) {
      var cat = location.hash.slice(1);
      if (cat && document.querySelector('.cat-chip[data-cat="' + cat + '"]')) applyFilter(cat);
    }
  }
})();
