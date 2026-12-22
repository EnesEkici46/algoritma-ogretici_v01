(() => {
  let tema = "acik";
  try {
    const kayit = JSON.parse(localStorage.getItem("aa2:tema"));
    if (["acik", "koyu", "sistem"].includes(kayit)) tema = kayit;
  } catch {}
  const kok = document.documentElement;
  if (tema === "sistem") delete kok.dataset.tema;
  else kok.dataset.tema = tema;

  const renk = document.querySelector('meta[name="theme-color"]');
  if (!renk) return;
  const sistem = matchMedia("(prefers-color-scheme: dark)");
  const rengiYaz = () => {
    const koyu = kok.dataset.tema ? kok.dataset.tema === "koyu" : sistem.matches;
    renk.content = koyu ? "#000000" : "#f2f2f7";
  };
  new MutationObserver(rengiYaz).observe(kok, { attributeFilter: ["data-tema"] });
  sistem.addEventListener("change", rengiYaz);
  rengiYaz();
})();
