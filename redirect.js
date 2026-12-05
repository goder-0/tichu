(() => {
  const target = new URL('https://script.google.com/macros/s/AKfycbzbYGS27f6F11jxhSLvWO5v7LbCLxtx4vhGVwV9aavPPTGqmZ__jLA7RnB4L4gkjaJO/exec');
  if (new URLSearchParams(location.search).get('view') === 'tv') target.searchParams.set('view', 'tv');
  document.getElementById('enter').href = target.href;
  try { location.replace(target.href); } catch { document.getElementById('status').textContent = '아래 버튼으로 입장해 주세요.'; }
})();
