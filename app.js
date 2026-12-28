"use strict";
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const icon = name => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const number = n => String(n).padStart(2, "0");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const info = $("#info");
const viewer = $("#viewer");
const gallery = $("#examples");

function setMenu(open) {
  $("header").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
  $("#menu").innerHTML = icon(open ? "close" : "menu");
}
$("#menu").onclick = () => setMenu(!$("header").classList.contains("open"));
document.addEventListener("click", event => {
  if (!event.composedPath().includes($("#menu")) && $("header").classList.contains("open")) setMenu(false);
});
const links = $$("nav a");
function updateNavigation() {
  const scrolled = gallery.getBoundingClientRect().top < 0;
  $("header").classList.toggle("shown", scrolled);
  if (!scrolled && $("header").classList.contains("open")) setMenu(false);
  const active = links.filter(link => $(link.dataset.start || link.hash).getBoundingClientRect().top < 136).pop();
  links.forEach(link => {
    if (link === active && $("#citation").getBoundingClientRect().top > 150) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
addEventListener("scroll", updateNavigation, {passive: true});
updateNavigation();

$$("dialog").forEach(dialog => {
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.addEventListener("click", e => {
    if (e.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener("close", refreshPreviews);
});
function showInfo(title, content, figure = false) {
  info.classList.toggle("figure", figure);
  $("#info-title").textContent = title;
  $("#info-content").innerHTML = content;
  info.showModal();
  info.scrollTop = 0;
  refreshPreviews();
}
const resourceDetails = {
  github: ["Code", "GitHub", "The code for ProVIDBench evaluation and video diagnosis is planned for release on GitHub.", "method", "Explore the method"],
  dataset: ["ProVIDBench", "Hugging Face", "The benchmark will include 60 multi-shot prompts, 180 videos and 633 human-annotated issues across four production domains.", "examples", "Browse annotated examples"],
  weights: ["ProVIDCritic-9B", "Hugging Face", "We plan to release the weights of our 9B video critic, trained on ProVID-Train with supervised fine-tuning and GLPO.", "results", "See model results"]
};
const paperURL = release.arxiv || release.pdf;
if (paperURL) {
  const paper = $("#paper");
  paper.href = paperURL;
  paper.target = "_blank";
  paper.rel = "noopener";
  paper.removeAttribute("aria-disabled");
  if (release.arxiv) paper.querySelector("span").textContent = "arXiv";
}
$$("[data-resource]").forEach(button => {
  const key = button.dataset.resource;
  const [title, platform, text, anchor, action] = resourceDetails[key];
  if (release[key]) {
    const link = document.createElement("a");
    link.href = release[key];
    link.className = button.className;
    link.innerHTML = button.innerHTML + icon("out");
    link.lastChild.classList.add("end");
    link.target = "_blank";
    link.rel = "noopener";
    button.replaceWith(link);
  } else {

    button.setAttribute("aria-haspopup", "dialog");
    button.title = `${platform} · Coming soon`;
    button.setAttribute("aria-label", `${button.textContent} on ${platform}, coming soon`);
    button.onclick = () => {
      showInfo(title, `<div class="status">${icon("soon")} ${platform} · Coming soon</div><p>${text}</p><a class="text-link" href="#${anchor}">${action}${icon("right")}</a>`);
      $("#info-content a").onclick = () => info.close();
    };
  }
});

// The HTML supplies the covers and both preview formats. Play only visible clips.
const strip = $(".strip");
const format = document.createElement("video").canPlayType('video/mp4; codecs="avc1.64001F"') ? "mp4" : "webm";

let autoplay = !reducedMotion.matches && !navigator.connection?.saveData;

function refreshPreviews() {
  if (viewer.open || info.open || document.hidden) { $("#chase").pause(); $("#review").pause(); }
  const canPlay = autoplay && !document.hidden && !viewer.open && !info.open;
  $$(".frame video").forEach(video => {
    if (!canPlay || video.dataset.visible !== "true") {
      video.pause();
      return;
    }
    video.muted = true;
    video.play().catch(() => {}); // Leave the cover visible if autoplay is blocked.
  });
}
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    entry.target.dataset.visible = String(entry.isIntersecting);
  }
  refreshPreviews();
});
const sets = [[...strip.children], [...$("#more-examples").content.children]];
const frames = sets.flat();
const reel = frames.map(frame => cases.find(c => c.slug === frame.dataset.slug));
frames.forEach((frame, index) => {
  const {domain, title} = reel[index];
  frame.setAttribute("aria-label", domain + " · " + title + " · View annotations");
  frame.insertAdjacentHTML("beforeend", `<span class="open">${icon("expand")}</span>`);
  frame.onclick = () => openCase(index, reel);

  const video = frame.querySelector("video");
  const reveal = () => video.classList.add("ready");
  video.onplaying = () => {
    if (video.classList.contains("ready")) return;
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(reveal);
    else reveal();
  };
  video.onerror = () => video.classList.remove("ready");
});
let page = 0;
function step(direction) {
  const focus = $$(".frame").indexOf(document.activeElement);
  if (direction) {
    page = (page + direction + sets.length) % sets.length;
    observer.disconnect();
    for (const video of $$(".frame video")) {
      video.pause();
      video.classList.remove("ready");
      delete video.dataset.visible;
    }
    strip.replaceChildren(...sets[page]);
  }
  for (const video of $$(".frame video")) observer.observe(video);
  $("#set-index").textContent = (page + 1) + " / " + sets.length;
  if (focus !== -1) $$(".frame")[focus].focus({preventScroll:true});
}
step(0);
function updateMotionControl() {
  const label = autoplay ? "Pause previews" : "Play previews";
  $(".motion").innerHTML = icon(autoplay ? "pause" : "play");
  $(".motion").title = label;
  $(".motion").setAttribute("aria-label", label);
  refreshPreviews();
}
updateMotionControl();
$(".motion").onclick = () => {
  autoplay = !autoplay;
  updateMotionControl();
};
reducedMotion.addEventListener("change", event => {
  autoplay = !event.matches && !navigator.connection?.saveData;
  updateMotionControl();
});
document.addEventListener("visibilitychange", refreshPreviews);
$("#examples .back").onclick = () => step(-1);
$("#examples .next").onclick = () => step(1);
// Localized playback. The loop includes context before and after the labelled interval.
const player = $("#player");
const seek = $(".timeline input");
let collection = cases;
let activeCase, selected, looping, frameHandle, speed = 1;
const rates = [1, .5, .25];
function play() {
  player.play().catch(updatePlayButton);
}
function updatePlayButton() {
  const paused = player.paused;
  $(".big-play").hidden = !paused;
  $("#play").setAttribute("aria-label", paused ? "Play video" : "Pause video");
  $("#play").innerHTML = icon(paused ? "play" : "pause");
}
function togglePlay() {
  if (player.paused) play();
  else player.pause();
}
function setLoop(on) {
  looping = on;
  $("#loop").setAttribute("aria-pressed", on);
  $("#entire").setAttribute("aria-pressed", !on);
}
function startLoop() {
  if (!selected) return;
  setLoop(true);
  if (!player.readyState) return;
  const duration = player.duration;
  const highlight = $(".timeline i");
  highlight.style.left = selected.start / duration * 100 + "%";
  highlight.style.width = (selected.end - selected.start) / duration * 100 + "%";
  player.currentTime = Math.max(0, selected.start - .65);
  play();
}
function selectIssue(issue, index) {
  selected = issue;
  $$("#annotations button").forEach((button, i) => {
    button.setAttribute("aria-pressed", i === index);
    button.querySelector("p").hidden = !viewer.classList.contains("comparison-view") && i !== index;
  });
  startLoop();
}
function tick() {
  if (looping && player.currentTime > selected.end + .65) player.currentTime = Math.max(0, selected.start - .65);
  seek.value = player.currentTime;
  $("#time").textContent = player.currentTime.toFixed(2) + " s";
  seek.style.setProperty("--progress", player.currentTime / Number(seek.max) * 100 + "%");
  if (!player.paused) frameHandle = requestAnimationFrame(tick);
}
function openCase(index, items = cases, issueIndex = 0, full = false) {
  collection = items;
  activeCase = (index + items.length) % items.length;
  const item = items[activeCase];
  viewer.classList.toggle("comparison-view", !!item.source);
  $("#sources").hidden = !item.source;
  $("#issue-steps").hidden = true;
  $("#loop").disabled = false;
  $(".viewer-foot").hidden = items.length === 1;
  if (!viewer.open) viewer.showModal();
  viewer.scrollTop = 0;
  refreshPreviews();
  $("#case-id").textContent = `${item.domain}  /  ${item.model}`;
  $("#case-title").textContent = item.title;
  $(".viewer-foot span").textContent = `${number(activeCase+1)} / ${number(collection.length)}`;
  player.pause();
  player.poster = item.poster || `assets/previews/${item.slug}.webp`;
  player.src = `assets/video/${item.video || item.slug}.${format}`;
  player.load();
  player.playbackRate = speed;
  $(".timeline i").style.width = 0;
  seek.value = 0;
  seek.style.setProperty("--progress", "0%");
  $("#time").textContent = "0.00 s";
  $("#annotations").replaceChildren();
  if (item.source) {
    qualitative.openSources(item);
    return;
  }
  $("#viewer .issues h3").textContent = item.issues.length === 1 ? "Human annotation" : "Selected human annotations";
  item.issues.forEach((issue, i) => {
    const {title, code, text} = issue;
    const button = document.createElement("button");
    button.innerHTML = `<span class="meta">${range(issue)}</span><b>${title}</b>
      <span class="category">${taxonomy[code][0]}</span><p>${text}</p>`;
    button.onclick = () => selectIssue(issue, i);
    $("#annotations").append(button);
  });
  selectIssue(item.issues[issueIndex], issueIndex);
  if (full) setLoop(false);
}
player.onloadedmetadata = () => {
  if (!viewer.open) return;
  seek.max = player.duration;
  player.playbackRate = speed;
  if (looping) startLoop();
  else play();
};
player.onplay = () => {
  updatePlayButton();
  cancelAnimationFrame(frameHandle);
  tick();
};
player.onpause = () => {
  cancelAnimationFrame(frameHandle);
  updatePlayButton();
};
player.onended = () => { if (looping) startLoop(); };
player.onseeked = () => { if (player.paused) tick(); };
viewer.addEventListener("close", () => {
  player.pause();
  cancelAnimationFrame(frameHandle);
  selected = null;
  looping = false;
  player.removeAttribute("src");
  player.load();
});
$("#play").onclick = player.onclick = $(".big-play").onclick = togglePlay;
seek.oninput = () => {
  setLoop(false);
  player.currentTime = Number(seek.value);
};
$("#rate").onclick = () => {
  speed = rates[(rates.indexOf(speed)+1) % rates.length];
  player.playbackRate = speed;
  $("#rate").textContent = speed + "×";
};
$("#full").onclick = async () => {
  if (player.requestFullscreen) {
    player.controls = true;
    try { await player.requestFullscreen(); } catch { player.controls = false; }
  } else player.webkitEnterFullscreen?.();
};
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) player.controls = false;
});
$("#loop").onclick = startLoop;
$("#entire").onclick = () => { setLoop(false); player.currentTime = 0; play(); };
$("#viewer .next").onclick = () => openCase(activeCase + 1, collection);
$("#viewer .back").onclick = () => openCase(activeCase - 1, collection);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") setMenu(false);
  if (info.open) return;
  if (e.target.matches("input,select") || e.altKey || e.ctrlKey || e.metaKey || document.fullscreenElement) return;
  if (viewer.open && e.key === " " && !e.target.closest("button")) {
    e.preventDefault();
    togglePlay();
  }
  if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
  const dir = e.key === "ArrowRight" ? 1 : -1;
  if (viewer.open && collection.length > 1) openCase(activeCase + dir, collection);
  else if (gallery.contains(e.target)) step(dir);
});

// Taxonomy totals come from the reviewed annotations, not a rounded figure.
const families = [
  ["C","Spatiotemporal consistency","#476F99"],
  ["P","Physical plausibility","#559A95"],
  ["T","Text quality","#A6B8C6"],
  ["W","World knowledge","#8E85AE"]
];
function activate(group, selectedButton) {
  $$(group).forEach(b => b.setAttribute("aria-pressed", b === selectedButton));
}
$$("[data-figure]").forEach(button => button.onclick = () => {
  const name = button.dataset.figure;
  const title = {pipeline:"ProVIDBench & ProVIDScope", scope:"ProVIDScope"}[name];
  showInfo(title, `<div class="zoom"><img alt="${title}" src="assets/figures/${name}.png"></div>
    <a class="text-link" href="assets/figures/${name}.png" target="_blank" rel="noopener">Open full resolution ${icon("out")}</a>`, true);
});

if (release.bibtex) $("#bibtex").textContent = release.bibtex;
let resetCopy;
$("#copy").onclick = async () => {
  let done = false;
  const citation = $("#bibtex");
  try {
    await navigator.clipboard.writeText(citation.textContent);
    done = true;
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    done = document.execCommand("copy");
    if (done) selection.removeAllRanges();
  }
  $("#copy span").textContent = done ? "Copied" : "Select & copy";
  $("#copy use").setAttribute("href", done ? "#i-check" : "#i-copy");
  clearTimeout(resetCopy);
  resetCopy = setTimeout(() => {
    $("#copy span").textContent = "Copy BibTeX";
    $("#copy use").setAttribute("href", "#i-copy");
  }, 2200);
};

// Use the rendered Seedance cut times. The Fig. 1 stills can fall at the end of a shot.
const chase = $("#chase");
const nearScreen = new IntersectionObserver(entries => {
  for (const {target,isIntersecting} of entries) {
    if (!isIntersecting) continue;
    if (target.dataset.poster) target.poster = target.dataset.poster;
    else target.src = target.dataset.src;
    nearScreen.unobserve(target);
  }
}, {rootMargin:"320px"});
nearScreen.observe(chase);
const scrub = $(".cuebar input");
const shotList = [
  {slug:"wide", shot:"02", start:2.208, end:5, cue:2.25, view:"Low-angle wide",
    direction:"Whip-pan to track the two cars racing side by side."},
  {slug:"aerial", shot:"03", start:5, end:8.167, cue:5.04, view:"Aerial view",
    direction:"Tilt down and push in as the cars take separate roads."},
  {slug:"driver", shot:"05", start:12.583, end:15, cue:13.33, view:"In-car close-up",
    direction:"Cut to the driver’s face, then to his hand on the gear lever."},
  {slug:"pov", shot:"06", start:16.417, end:17.292, cue:16.92, view:"Vehicle POV",
    direction:"Cut to a windshield view as the black sedan drifts."}
];
const clock = time => "00:" + number(Math.floor(time));
const range = issue => issue.start.toFixed(2) + "–" + issue.end.toFixed(2) + " s";
const heroItem = featured[0];
function chaseSeek(time, playAfter = true) {
  if (!chase.src) chase.src = "assets/video/seaside." + format;
  chase.currentTime = time;
  if (playAfter) chase.play().catch(() => {});
}
function toggleChase() {
  if (!chase.src) chaseSeek(0);
  else if (chase.paused) chase.play().catch(() => {});
  else chase.pause();
}
function chaseState() {
  const paused = chase.paused;
  $(".cinema").classList.toggle("playing", !paused);
  $("#teaser-play").hidden = !paused;
  $("#chase-toggle").innerHTML = icon(paused ? "play" : "pause");
  $("#chase-toggle").setAttribute("aria-label",paused ? "Play chase" : "Pause chase");
}
$("#chase-toggle").onclick = $("#teaser-play").onclick = chase.onclick = toggleChase;
chase.onpause = chase.onplay = chaseState;
chase.onseeked = chase.ontimeupdate = () => {
  const time = chase.currentTime;
  scrub.value = time;
  scrub.style.setProperty("--progress", time / scrub.max * 100 + "%");
  $("#readout").textContent = clock(time);
  const active = shotList.findIndex(({start, end}) => time >= start && time < end);
  activate("#shots button", $$("#shots button")[active]);
  $$(".cuebar button").forEach((marker, i) => {
    const {start,end} = heroItem.issues[i];
    marker.classList.toggle("active", time >= start && time <= end);
  });
};
scrub.oninput = () => chaseSeek(Number(scrub.value), !chase.paused);
shotList.forEach(({slug, shot, cue, view, direction}, index) => {
  const button = document.createElement("button");
  button.innerHTML = `<img data-src="assets/stills/${slug}.jpeg" alt="">
    <span>Shot ${shot} · ${view} ${icon("play")}</span>${direction}`;
  button.setAttribute("aria-pressed", index === 0);
  button.setAttribute("aria-controls", "chase");
  button.onclick = () => {
    const rect = chase.getBoundingClientRect();
    if (rect.top < $("header").offsetHeight || rect.bottom > innerHeight) {
      $(".cinema").scrollIntoView({block:"start", behavior:"instant"});
    }
    chaseSeek(cue);
  };
  $("#shots").append(button);
  nearScreen.observe(button.querySelector("img"));
});
heroItem.issues.forEach((issue,i) => {
  const marker = document.createElement("button");
  marker.style.left = (issue.start+issue.end)/2 / scrub.max * 100 + "%";
  marker.style.width = (issue.end-issue.start) / scrub.max * 100 + "%";
  marker.title = issue.title + " · " + range(issue);
  marker.setAttribute("aria-label",marker.title);
  marker.onclick = () => openCase(0,[heroItem],i);
  $(".cuebar").append(marker);
});
$("#inspect").onclick = () => openCase(0,[heroItem],0);
$("#chase-expand").onclick = () => openCase(0,[heroItem],0,true);
$("#ad-watch").onclick = () => openCase(0,[reel[1]],0,true);
$("#ad-prompt").onclick = () => showScript("Blizzard Movie Night", adText);
$("#prompt").onclick = () => showScript("Mediterranean Summer Car Chase", scriptText);
function showScript(title, text) {
  showInfo(title, '<div class="script"></div>');
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    const el = document.createElement(line.startsWith("**") ? "h3" : "p");
    el.textContent = line.replaceAll("**","").replace(/^\* /,"• ");
    $(".script").append(el);
  }
};
const taxonomyCases = featured.slice(1,5);
const issueCount = Object.values(taxonomy).reduce((sum, [, count]) => sum + count, 0);
const examples = [
  "A sword suddenly appears in the man’s right hand.",
  "A second pump bottle floats beside the man’s hand.",
  "Only yolk falls into the flour. No egg white is visible.",
  "The gold characters are legible but form no meaningful phrase."
];
taxonomyCases.forEach(({slug, issues: [issue]}, index) => {
  const [key, label, tint] = families.find(f => f[0] === issue.code[0]);
  const entries = Object.entries(taxonomy).filter(([code]) => code.startsWith(key));
  const column = document.createElement("article");
  column.className = "issue-family";
  column.style.setProperty("--tint", tint);
  column.innerHTML = `<h3><i class="swatch"></i>${label}</h3>
    <button class="pair" aria-haspopup="dialog">
      <span class="pair-images"><img loading="lazy" src="assets/stills/${slug}-a.jpeg" alt="">
        <img loading="lazy" src="assets/stills/${slug}-b.jpeg" alt="">${icon("play")}</span>
      <span class="meta">${range(issue)}</span>
      <span>${examples[index]}</span>
    </button>`;
  column.querySelector(".pair").onclick = () => openCase(index, taxonomyCases);
  column.append(createIssueRing(entries, issue.code, label, issueCount));
  $("#evidence").append(column);
});
$(".photo").onclick = () => openCase(1,taxonomyCases);

new IntersectionObserver(entries => {
  if (!entries[0].isIntersecting) chase.pause();
}).observe(chase);
