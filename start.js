// 기본은 정적 뷰어다. LIVE 바로가기를 명시한 주소에서만 해당 시험을 연다.
(() => {
  const url = new URL(location.href);
  const q = url.searchParams;
  for (const [key, value] of Object.entries({ variant: "ALT2", rev: "2026-12-14", webmcp: "0", interior: "0" })) q.set(key, value);
  if (!q.has("look")) q.set("look", "render");
  if (!q.has("quality")) q.set("quality", "medium");
  if (!q.has("props") && !q.get("hide")?.split(",").includes("vehicle")) q.set("props", "1");
  if (!q.has("show") && q.get("props") === "1" && !q.get("hide")?.split(",").includes("vehicle")) q.set("show", "vehicle");
  history.replaceState(history.state, "", url);
})();
