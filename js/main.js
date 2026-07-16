// 画面幅に合わせて 1280px キャンバス全体を等比縮小する。
// 要素を個別に再配置せず、構図を 1 つのまとまりとして scale する。
const FIGMA_WIDTH = 1280;

function scaleStage() {
  document.querySelectorAll('.stage-outer').forEach((outer) => {
    const stage = outer.querySelector('.stage');
    stage.style.transform = 'scale(1)';
    const naturalHeight = stage.offsetHeight;
    const scale = Math.min(outer.clientWidth / FIGMA_WIDTH, 1); // 拡大はしない
    stage.style.transform = 'scale(' + scale + ')';
    // 縮小した分の余白が下にできないよう、縮小後の高さを反映する
    outer.style.height = naturalHeight * scale + 'px';
    // 中央寄せ: 縮小後の左余白を打ち消す
    stage.style.marginLeft = Math.max((outer.clientWidth - FIGMA_WIDTH * scale) / 2, 0) + 'px';
  });
}

window.addEventListener('DOMContentLoaded', scaleStage);
window.addEventListener('load', scaleStage);
window.addEventListener('resize', scaleStage);

// ハンバーガーメニューの開閉
document.addEventListener('DOMContentLoaded', () => {
  const panel = document.getElementById('navPanel');
  const openBtn = document.querySelector('.hamburger');
  const closeBtn = panel.querySelector('.nav-close');

  function setOpen(open) {
    panel.classList.toggle('open', open);
    panel.setAttribute('aria-hidden', String(!open));
    openBtn.setAttribute('aria-expanded', String(open));
  }

  openBtn.addEventListener('click', () => setOpen(!panel.classList.contains('open')));
  closeBtn.addEventListener('click', () => setOpen(false));
  panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
});
