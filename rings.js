"use strict";

function createIssueRing(entries, issueCode, label, issueCount) {
  const ring = document.createElement("div");
  ring.className = "issue-ring";
  const total = entries.reduce((sum, [, [, count]]) => sum + count, 0);
  const initial = entries.findIndex(([code]) => code === issueCode);
  let selected = initial;
  const share = (100 * total / issueCount).toFixed(1) + "%";
  const point = (radius, angle) => [64 + radius * Math.sin(angle), 64 - radius * Math.cos(angle)];
  let offset = 0;
  const centers = [];
  const sectors = entries.map(([code, [, count]], i) => {
    const start = 2 * Math.PI * offset / total;
    offset += count;
    const end = 2 * Math.PI * offset / total;
    const large = count > total / 2 ? 1 : 0;
    centers.push(point(53, (start + end) / 2));
    const path = `M${point(64,start)} A64 64 0 ${large} 1 ${point(64,end)}
                  L${point(42,end)} A42 42 0 ${large} 0 ${point(42,start)} Z`;
    return `<path class="ring-slice" data-code="${code}" d="${path}"
              style="--shade:${[80,48,92,61,36,75,50][i]}%"/>`;
  }).join("");

  ring.innerHTML = `
    <button class="ring-control" type="button" aria-describedby="ring-detail-${issueCode} ring-keys-${issueCode}">
      <svg viewBox="0 0 128 128" aria-hidden="true">
        ${sectors}<circle class="ring-marker" r="2.3"/>
      </svg>
      <span class="ring-center"><b>${total}</b>${share}</span>
    </button>
    <span class="ring-caption" role="status" aria-atomic="true" id="ring-detail-${issueCode}">
      <span class="ring-name"></span><span class="ring-value"></span>
    </span>
    <span id="ring-keys-${issueCode}" hidden>Use arrow keys to browse subcategories. Escape returns to the example.</span>`;
  const control = ring.querySelector(".ring-control");
  control.setAttribute("aria-label", `${label}, ${total} issues, ${share} of ${issueCount}. Next subcategory`);
  const slices = [...ring.querySelectorAll(".ring-slice")];
  const marker = ring.querySelector(".ring-marker");
  function show(index) {
    const [code, [name, count]] = entries[index];
    if (ring.dataset.code === code) return;
    ring.dataset.code = code;
    slices.forEach((slice, i) => slice.classList.toggle("is-active", i === index));
    marker.setAttribute("cx", centers[index][0]);
    marker.setAttribute("cy", centers[index][1]);
    ring.querySelector(".ring-name").textContent = name;
    ring.querySelector(".ring-value").textContent = `${count} of ${total} · ${(100 * count / total).toFixed(1)}%`;
  }
  function select(index) {
    selected = (index + entries.length) % entries.length;
    show(selected);
  }

  // Hover only previews a slice. The center cycles even the narrowest slices.
  control.onpointerover = e => {
    const i = slices.indexOf(e.target);
    if (e.pointerType !== "touch") show(i < 0 ? selected : i);
  };
  control.onpointerleave = () => show(selected);
  control.onclick = e => {
    const i = slices.indexOf(e.target);
    select(i < 0 ? selected + 1 : i);
  };
  control.onkeydown = e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const keys = {ArrowLeft:selected-1, ArrowRight:selected+1, ArrowUp:selected-1,
                  ArrowDown:selected+1, Home:0, End:entries.length-1, Escape:initial};
    if (!(e.key in keys)) return;
    e.preventDefault();
    select(keys[e.key]);
  };
  control.onblur = () => select(initial);
  document.addEventListener("click", e => {
    if (!control.contains(e.target)) select(initial);
  });
  show(initial);
  return ring;
}
