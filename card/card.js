/* 명함형 포트폴리오: 영상 모달 + 연락처(vCard) 저장. 일반·블라인드 공용 */
(() => {
  const vm = document.getElementById("vm"), v = document.getElementById("vmVideo"), cap = document.getElementById("vmCap");
  let last = null;
  const open = (b) => {
    last = b;
    v.poster = b.dataset.poster || "";
    v.src = b.dataset.play;
    cap.textContent = b.dataset.cap || "";
    vm.hidden = false;
    document.body.classList.add("lock");
    v.play().catch(() => {});
    document.getElementById("vmClose").focus();
  };
  const close = () => {
    v.pause(); v.removeAttribute("src"); v.load();
    vm.hidden = true;
    document.body.classList.remove("lock");
    last?.focus();
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-play]");
    if (b) { e.preventDefault(); open(b); }
  });
  document.getElementById("vmClose").addEventListener("click", close);
  vm.addEventListener("click", (e) => { if (e.target === vm) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !vm.hidden) close(); });

  /* vCard — 전화번호는 웹용에 넣지 않음. URL은 지금 보고 있는 이 페이지 주소 */
  const a = document.getElementById("vcf");
  if (!a || !/^https?:/.test(location.protocol)) return;
  const ig = document.body.dataset.ig !== "off";
  const url = location.href.split("#")[0].split("?")[0];
  const lines = [
    "BEGIN:VCARD", "VERSION:3.0",
    "N:이;성원;;;", "FN:이성원 (SUNGWON LEE)",
    "TITLE:Motion Graphic Designer",
    "EMAIL;TYPE=INTERNET:sungwonlee0114@gmail.com",
    "URL:" + url,
    ig ? "X-SOCIALPROFILE;TYPE=instagram:https://www.instagram.com/popo_3978/" : "",
    "NOTE:모션 그래픽 디자이너 · 포트폴리오 " + url,
    "END:VCARD"
  ].filter(Boolean).join("\r\n");
  a.href = URL.createObjectURL(new Blob([lines + "\r\n"], { type: "text/vcard;charset=utf-8" }));
})();
