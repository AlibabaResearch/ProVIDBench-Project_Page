"use strict";
const qualitative = (() => {
  const labels = {
    expert: "Expert",
    gpt: "GPT-5.6-Sol",
    claude: "Claude-Fable-5.2",
    gemini: "Gemini-4-Argon",
    scope: "ProVIDScope"
  };
  const review = $("#review");
  const frameControls = $("#review-frames");
  const stills = $$("#review-frames button");
  const picker = $$("[data-compare]");
  const noOutput = "No issues reported for this video.";
  const isPending = (item, key) => key === "claude" && item.claudePending === true;
  let current, stillTime = null, visible = false, wantsPlayback = autoplay;

  // Keep reviewed pairs together before falling back to temporal IoU.
  function predictionFor(item, key, expert) {
    if (isPending(item, key)) return;
    const rows = item[key];
    const hit = rows.find(row => row.match === expert.id);
    if (hit) return hit;
    const comparison = rows.find(row => row.differentFrom === expert.id);
    if (comparison) return comparison;
    const [a,b] = expert.frames;
    let score = 0, best;
    for (const row of rows) {
      const [c,d] = (row.reported ?? row).frames;
      const overlap = Math.min(b,d) - Math.max(a,c) + 1;
      const iou = overlap / (Math.max(b,d) - Math.min(a,c) + 1);
      if (iou > score) {
        best = row;
        score = iou;
      }
    }
    return best;
  }

  function verdict(pred, id) {
    if (!pred) return "";
    if (pred.match === id) return `<span class="verdict hit">${icon("check")}Same event</span>`;
    if (pred.partial === id) return '<span class="verdict partial">Partial match</span>';
    return `<span class="verdict">${icon("close")}Different event</span>`;
  }

  function loadReview() {
    if (!review.getAttribute("src")) review.src = "assets/previews/" + current.slug + "." + format;
  }

  function playReview() {
    if (!visible || !wantsPlayback || stillTime !== null || viewer.open || info.open || document.hidden) {
      review.pause();
      return;
    }
    loadReview();
    stills.forEach(button => button.setAttribute("aria-pressed","false"));
    review.play().catch(() => {});
  }

  // These are adjacent frames of the source video, not the 4 fps model samples.
  review.onloadedmetadata = () => {
    if (stillTime !== null) review.currentTime = stillTime;
  };
  stills.forEach((button, index) => {
    button.onclick = () => {
      const {first, before, after, fps} = current.transition;
      stillTime = ((index ? after : before) - first + .5) / fps;
      review.pause();
      review.preload = "auto";
      loadReview();
      if (review.readyState) review.currentTime = stillTime;
      else review.load();
      activate("#review-frames button", button);
    };
  });

  function openComparison(source) {
    openCase(0, [{...current, poster:review.poster, source}]);
  }

  // Frame ranges include both endpoints. Give every sample one cell so that
  // adjacent events sharing one frame also share that part of the two bars.
  function intervalRenderer(expert, rows, duration) {
    const [start, end] = expert.frames;
    const context = Math.max(5, Math.ceil((end - start + 1) / 4));
    let first = start - context;
    let last = end + context;
    // Expand either side only as needed to keep all comparisons on one scale.
    for (const [, prediction] of rows) {
      if (!prediction) continue;
      first = Math.min(first, prediction.frames[0] - 2);
      last = Math.max(last, prediction.frames[1] + 2);
    }
    first = Math.max(0, first);
    last = Math.min(Math.round(duration * 4) - 1, last);
    const scale = 100 / (last - first + 1);
    return ({frames: [lo, hi]}) =>
      `<i style="left:${(lo - first) * scale}%;width:${(hi - lo + 1) * scale}%"></i>`;
  }

  function clipTitle(row) {
    return row.reported ? `Clip · ${range(row)}\nReported · ${range(row.reported)}` : range(row);
  }

  function compare(button) {
    current = qualitativeCases.find(item => item.slug === button.dataset.compare);
    const expert = current.expert.find(issue => issue.id === current.focus);
    activate("[data-compare]", button);
    stillTime = null;
    review.pause();
    review.removeAttribute("src");
    review.preload = "none";
    review.poster = button.querySelector("img").src;
    review.setAttribute("aria-label", current.title + " · " + range(expert));
    frameControls.hidden = !current.transition;
    if (current.transition) {
      const {before, after, fps} = current.transition;
      stills.forEach((el,i) => {
        el.setAttribute("aria-pressed","false");
        el.innerHTML = `${i ? "After" : "Before"}<span>${((i ? after : before) / fps).toFixed(2)} s</span>`;
      });
    }
    review.defaultPlaybackRate = review.playbackRate = current.transition ? .5 : 1;
    $(".review").style.aspectRatio = button.dataset.ratio;
    review.load();
    playReview();

    $("#truth").innerHTML = `
      <span class="source-line"><b>Expert annotation</b>
        <span class="view-issues">All ${current.expert.length} annotations ${icon("out")}</span>
      </span>
      <span class="expert-meta"><span class="meta">${range(expert)}</span>${taxonomy[expert.code][0]}${expert.displayText ? " · Condensed" : ""}</span>
      <span class="expert-text"></span>`;
    $("#truth .expert-text").textContent = expert.displayText ?? expert.text;

    const rows = Object.keys(labels).slice(1).map(key => [key, predictionFor(current, key, expert)]);
    const bar = intervalRenderer(expert, rows, current.duration);

    const predictions = $("#predictions");
    predictions.replaceChildren();
    for (const [key, pred] of rows) {
      const row = document.createElement("button");
      row.dataset.source = key;
      predictions.append(row);
      if (isPending(current, key)) {
        row.disabled = true;
        row.innerHTML = `<span class="source-line"><b>${labels[key]}</b>
          <span class="pending">${icon("soon")}Evaluation pending</span></span>`;
        continue;
      }
      const count = current[key].length;
      const link = key === "scope" ? "Matched" : count === 1 ? "1 prediction" : `${count} predictions`;
      row.setAttribute("aria-haspopup","dialog");
      row.innerHTML = `
        <span class="source-line">
          <b>${labels[key]}</b>
          ${verdict(pred, expert.id)}
          <span class="view-issues">${link} ${icon("out")}</span>
        </span>
        <span class="prediction-text"></span>
        ${pred ? `<span class="range-line">
          <span class="meta" title="${clipTitle(pred)}">${range(pred)}</span>
          <span class="interval-pair" aria-hidden="true" title="Expert · ${range(expert)}&#10;${labels[key]} · ${clipTitle(pred)}">${bar(expert)}${bar(pred)}</span>
        </span>` : ""}`;
      row.querySelector(".prediction-text").textContent = pred ? pred.summary :
        count ? "No prediction overlaps the annotated interval." : noOutput;
      row.onclick = () => openComparison(key);
    }
  }

  // Switch sources without reloading the full video. Stay on the selected
  // expert event when possible, including after an explicit issue selection.
  function openSources(item) {
    const tabs = $("#sources [role=group]");
    const select = $("#sources select");
    const list = $("#annotations");
    let focus = item.expert.find(issue => issue.id === item.focus);

    function show(key) {
      select.value = key;
      activate("#sources button", tabs.querySelector(`[data-source="${key}"]`));
      const records = item[key];
      const expert = key === "expert";
      const scope = key === "scope" ? "Matched only" : "All predictions";
      $("#viewer .issues h3").textContent = expert ? "Expert annotations" : scope + " · Translated";
      list.replaceChildren();
      $("#issue-steps").hidden = !records.length;
      $("#loop").disabled = !records.length;
      if (!records.length) {
        list.textContent = noOutput;
        selected = null;
        $(".timeline i").style.width = 0;
        setLoop(false);
        if (player.readyState) {
          player.currentTime = 0;
          play();
        }
        return;
      }
      const initial = expert ? focus : predictionFor(item, key, focus) || records[0];
      let position;
      function choose(index, move, updateFocus = true) {
        position = (index + records.length) % records.length;
        const issue = records[position];
        selectIssue(issue, position);
        $("#issue-steps span").textContent = `${position + 1} / ${records.length}`;
        if (move) list.scrollTop = list.children[position].offsetTop;
        const id = expert ? issue.id : issue.match || issue.partial || issue.differentFrom;
        if (updateFocus && id) focus = item.expert.find(row => row.id === id);
      }
      $("#issue-steps button:first-child").onclick = () => choose(position - 1, true);
      $("#issue-steps button:last-child").onclick = () => choose(position + 1, true);
      records.forEach((record, index) => {
        const button = document.createElement("button");
        const num = item.expert.findIndex(issue => issue.id === (record.match || record.partial)) + 1;
        const match = record.differentFrom ? "Different event" :
          num ? (record.match ? "Matches" : "Partial match to") + " issue " + num : "Unmatched";
        button.innerHTML = `
          <span class="entry-head"><span class="meta" title="${clipTitle(record)}">${icon("play")}${range(record)}</span>
            <span>${expert ? "Issue " + (index+1) : match}${record.displayText ? " · Condensed" : ""}</span>
          </span>
          <b>${taxonomy[record.code][0]}</b>
          <p></p>`;
        button.querySelector("p").textContent = record.displayText ?? record.text;
        button.onclick = () => choose(index, false);
        list.append(button);
      });
      // An automatic fallback must not change the comparison event.
      choose(records.indexOf(initial), true, false);
    }
    tabs.replaceChildren();
    select.replaceChildren();
    for (const [key, name] of Object.entries(labels)) {
      const button = document.createElement("button");
      const pending = isPending(item, key);
      const detail = pending ? "Pending" : `(${item[key].length})`;
      const option = new Option(`${name} ${detail}`, key);
      button.dataset.source = key;
      button.disabled = option.disabled = pending;
      button.innerHTML = `${name} <span>${detail}</span>`;
      if (!pending) button.onclick = () => show(key);
      tabs.append(button);
      select.add(option);
    }
    select.onchange = () => show(select.value);
    $(".screen").style.setProperty("--aspect", $(".review").style.aspectRatio);
    show(item.source);
  }

  review.onplay = review.onpause = () => {
    $("#review-toggle").innerHTML = icon(review.paused ? "play" : "pause");
    $("#review-toggle").setAttribute("aria-label", review.paused ? "Play excerpt" : "Pause excerpt");
  };
  $("#review-toggle").onclick = review.onclick = () => {
    stillTime = null;
    wantsPlayback = review.paused;
    playReview();
  };
  $("#review-open").onclick = $("#truth").onclick = () => openComparison("expert");
  picker.forEach(button => button.onclick = () => {
    compare(button);
    const strip = button.parentElement;
    if (strip.scrollWidth > strip.clientWidth) {
      button.scrollIntoView({block:"nearest", inline:"nearest", behavior:reducedMotion.matches ? "instant" : "smooth"});
    }
  });
  compare(picker[0]);
  new IntersectionObserver(entries => {
    visible = entries[0].intersectionRatio >= .2;
    playReview();
  }, {threshold:.2}).observe(review);
  [info, viewer].forEach(dialog => dialog.addEventListener("close", playReview));
  document.addEventListener("visibilitychange", playReview);
  reducedMotion.addEventListener("change", () => { wantsPlayback = autoplay; playReview(); });
  return {openSources};
})();
