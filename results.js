"use strict";
(() => {
  // Table 2 stores m-tIoU / F1 pairs per subset, then overall m-tIoU / P / R / F1.
  const scoreBox = $("#scores");
  const subset = $("#domain");
  const more = $("#show-all");
  const selected = ["ProVIDScope", "Gemini-4-Argon", "ProVIDCritic-9B", "Qwen3.8-Max", "Qwen3.5-9B"];
  const models = results.filter(row => row[1] !== "Human");
  const human = results.find(row => row[1] === "Human");
  const overall = name => models.find(row => row[0] === name)[15];
  const axis = values => `<span class="plot-scale" aria-hidden="true">${values.map(n => `<span>${n}</span>`).join("")}</span>`;
  let metric = "F1";

  function gainPanel(title, baseline, model) {
    const gain = overall(model) - overall(baseline);
    return `<div class="gain-panel">
      <h4>${title}<strong>+${gain.toFixed(2)} <small>F1 pts</small></strong></h4>
      ${[baseline, model].map(name => `<div class="gain-line ${name === model ? "ours" : ""}">
        <span>${name}</span><i aria-hidden="true" style="--length:${100 * overall(name) / 60}%"></i>
        <b>${overall(name).toFixed(2)}</b></div>`).join("")}</div>`;
  }

  $("#gains").innerHTML = `<h3>Overall F1 gains over the base model</h3>`
    + gainPanel("Agentic evaluation", "Qwen3.8-Max", "ProVIDScope")
    + gainPanel("9B post-training", "Qwen3.5-9B", "ProVIDCritic-9B");

  function drawScores() {
    const expanded = more.getAttribute("aria-expanded") === "true";
    const group = Number(subset.value);
    const col = group + (metric === "F1" ? (group === 12 ? 3 : 1) : 0);
    const rows = models.filter(row => expanded || selected.includes(row[0])).sort((a,b) => b[col] - a[col]);
    const domain = subset.selectedOptions[0].textContent;
    const selection = expanded ? "All 13 models" : "Selected evaluators · 5 of 13";
    const sample = group === 12 ? "180 videos · 633 issues" : group === 10 ? "495 salient issues" : "45 videos";
    $("#scope-note").textContent = selection + " · " + sample;
    scoreBox.setAttribute("aria-label", `${domain} ${metric} scores, ${selection}, and human reference`);
    scoreBox.innerHTML = `<div class="row" role="row">
      <span role="columnheader">Evaluator</span><span role="columnheader">Mode</span>
      ${axis([0,25,50,75,100])}<span role="columnheader">${metric} ↑</span></div>`
      + [...rows, human].map(row => {
        const [name, group] = row;
        const type = name.startsWith("ProVID") ? "ours" : group === "Human" ? "human" : "";
        const mode = {Closed:"Direct", Open:"Direct", Agentic:"Agentic", Human:"Reference"}[group];
        return `<div class="row ${type}" role="row">
          <span role="rowheader">${name}</span><span role="cell" class="type">${mode}</span>
          <div class="track" aria-hidden="true"><i style="width:${row[col]}%"></i></div>
          <span role="cell">${row[col].toFixed(2)}</span></div>`;
      }).join("");
    more.innerHTML = (expanded ? "Show selected models" : "Show all 13 models") + icon("down");
    $("#metric-note").textContent = (metric === "F1"
      ? "F1 measures issue detection. A match requires the same event and overlapping time intervals."
      : "Mean temporal IoU measures interval overlap across reference issues. Unmatched issues score zero.")
      + " All agentic evaluators use Qwen3.8-Max.";
  }
  subset.onchange = drawScores;
  $$("[data-metric]").forEach(button => button.onclick = () => {
    metric = button.dataset.metric;
    activate("[data-metric]", button);
    drawScores();
  });
  more.onclick = () => {
    more.setAttribute("aria-expanded", more.getAttribute("aria-expanded") !== "true");
    drawScores();
  };
  drawScores();

  $("#additional").innerHTML = `<div class="analysis-heading">
    <h3>Additional analysis</h3>
    <div class="switch" role="group" aria-label="Analysis">
      <button data-analysis="distribution" aria-pressed="true" aria-controls="analysis">Generators</button>
      <button data-analysis="glpo" aria-pressed="false" aria-controls="analysis">GLPO ablation</button>
    </div></div>
    <div id="analysis"></div>`;

  // Figure 6 uses its own print palette. All panels partition the same predictions.
  const panels = [
    {title:"(a) Issue category", style:"category", groups:[
      {code:"C", label:"Spatiotemporal consistency", short:"Consistency", color:"#5079A8"},
      {code:"P", label:"Physical plausibility", short:"Physical", color:"#559A95"},
      {code:"W", label:"World knowledge", short:"World", color:"#8E85AE"},
      {code:"T", label:"Text quality", short:"Text", color:"#A6B8C6"}
    ]},
    {title:"(b) Relative issue duration", style:"duration", groups:[
      {label:"Transient", color:"#2878A6", range:"r < 1/30"},
      {label:"Intra-shot", color:"#CB7028", range:"1/30 ≤ r < 4/30"},
      {label:"Inter-shot", color:"#87559E", range:"r ≥ 4/30"}
    ]},
    {title:"(c) Production domain", style:"domain", groups:[
      {label:"Film", color:"#B76B45", from:"#ECD9CF", to:"#CD997F"},
      {label:"Advertising", short:"Adver.", color:"#D0A13C", from:"#F2E7CD", to:"#DEBE79"},
      {label:"Education", short:"Edu.", color:"#A94F70", from:"#E8D2DA", to:"#C4869D"},
      {label:"Animation & Game", short:"Ani./game", color:"#8C6852", from:"#E1D8D3", to:"#B09788"}
    ]}
  ];
  const generators = generatorCounts.map(([model, ...counts]) => ({
    name: model === "Kling 3.0" ? "Kling-v3" : model.replace(" ", "-"),
    counts, total: counts[0].reduce((a,b) => a + b, 0)
  }));

  // Match the paper's nearest-even rounding exactly, including 14.5% and 18.5%.
  function share(count, total) {
    const scaled = 100 * count;
    const lower = Math.floor(scaled / total);
    if ((scaled % total) * 2 === total) return lower + lower % 2;
    return Math.round(scaled / total);
  }

  function segmentButton(group, count, name, total) {
    const {label, color, code, range, from, to} = group;
    const detail = `${label} · ${count} of ${total} (${(100*count/total).toFixed(1)}%)`;
    const proxy = range ? `Duration proxy · ${range}` : "";
    const definition = range ? "r = issue duration / video duration" : "";
    const gradient = from ? `--from:${from};--to:${to};` : "";
    return `<button class="segment${count < 30 ? " compact" : ""}" ${code ? `data-code="${code}"` : ""} data-count="${count}"
      aria-label="${name}, ${detail} ${proxy} ${definition}" style="--color:${color};${gradient}width:${100*count/300}%">
      <span class="share">${share(count,total)}%</span>
      <span class="segment-tip" aria-hidden="true">${detail}${proxy ? `<small>${proxy}<br>${definition}</small>` : ""}</span></button>`;
  }

  function distributionChart() {
    const charts = panels.map(({title, style, groups}, panel) => {
      const legend = groups.map(({label, short, color}) =>
        `<span><i style="--color:${color}"></i>${short || label}</span>`).join("");
      const rows = generators.map(({name, counts, total}, index) => {
        const parts = counts[panel].map((count,i) => segmentButton(groups[i], count, name, total)).join("");
        return `<div class="generator-row" data-model="${index}">
          <span class="generator-name">${name}</span>
          <div class="generator-track">${parts}<span class="generator-total">${total}</span></div></div>`;
      }).join("");
      return `<section class="generator-panel" data-panel="${style}" aria-label="${title}">
        <h5>${title}</h5>
        ${rows}
        <div class="generator-axis">${axis([0,100,200,300])}<span>#Issues</span></div>
        <div class="category-key">${legend}</div>
      </section>`;
    }).join("");
    return `<h4>Issues across video generators</h4><div class="generator-plots">${charts}</div>`;
  }

  function bindDistributions(plots) {
    const rows = plots.querySelectorAll(".generator-row");
    let current, focused;
    function highlight(target) {
      if (target === current) return;
      current = target;
      const index = target?.closest(".generator-row")?.dataset.model;
      rows.forEach(row => row.classList.toggle("highlighted", row.dataset.model === index));
      plots.querySelector(".active-segment")?.classList.remove("active-segment");
      target?.closest(".segment")?.classList.add("active-segment");
    }
    plots.onpointerover = e => {
      if (e.pointerType !== "touch") highlight(e.target);
    };
    plots.onpointerleave = () => highlight(focused);
    function dismiss() {
      focused = null;
      highlight(null);
    }
    plots.addEventListener("focusin", e => {
      focused = e.target;
      highlight(focused);
    });
    plots.addEventListener("focusout", dismiss);
    plots.onclick = e => {
      focused = e.target.closest(".segment");
      focused?.focus({preventScroll:true});
      highlight(focused);
    };
    // Escape should also dismiss a hover preview when the focus is elsewhere.
    return dismiss;
  }

  // Table 4, overall scores for the credit assignment ablation.
  const ablation = [
    ["SFT", 36.66, 22.45],
    ["Global reward only", 39.52, 25.65],
    ["Local reward only", 38.65, 26.48],
    ["GLPO (global + local)", 41.36, 27.79]
  ];
  function ablationChart() {
    const rows = ablation.map(([label, ...scores], index) => {
      const cells = scores.map(value => `<td><div>
        <i aria-hidden="true" style="--length:${2*value}%"></i>${value.toFixed(2)}</div></td>`).join("");
      return `<tr class="${index === ablation.length - 1 ? "ours" : ""}"><th scope="row">${label}</th>${cells}</tr>`;
    }).join("");
    return `<h4>Effect of global and local rewards</h4>
      <table class="glpo-table" aria-label="Overall scores on ProVIDBench">
        <thead><tr><th scope="col">Training variant</th><th scope="col">Overall F1 ↑</th><th scope="col">Overall m-tIoU ↑</th></tr></thead>
        <tbody>${rows}</tbody></table>
      <p class="analysis-note">Combining global and local rewards improves F1 by 4.70 points and m-tIoU by 5.34 points over supervised fine-tuning.</p>`;
  }

  let dismiss;
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") dismiss?.();
  });
  document.addEventListener("pointerdown", e => {
    if (!e.target.closest(".segment")) dismiss?.();
  });
  function showAnalysis(button) {
    activate("[data-analysis]", button);
    $("#analysis").innerHTML = button.dataset.analysis === "glpo" ? ablationChart() : distributionChart();
    const plots = $(".generator-plots");
    dismiss = plots ? bindDistributions(plots) : null;
  }
  $$("[data-analysis]").forEach(button => button.onclick = () => showAnalysis(button));
  showAnalysis($('[data-analysis="distribution"]'));
})();
