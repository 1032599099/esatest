// 实时更新当前时间，验证 JavaScript 正常运行
function updateClock() {
  var el = document.getElementById("clock");
  if (!el) return;
  var now = new Date();
  el.textContent = now.toLocaleString("zh-CN", { hour12: false });
}

updateClock();
setInterval(updateClock, 1000);

// 展示浏览器 User-Agent
var uaEl = document.getElementById("ua");
if (uaEl) {
  uaEl.textContent = navigator.userAgent;
}

// 点击计数，验证页面交互能力
var count = 0;
var btn = document.getElementById("count-btn");
if (btn) {
  btn.addEventListener("click", function () {
    count += 1;
    btn.textContent = "已点击 " + count + " 次";
  });
}
