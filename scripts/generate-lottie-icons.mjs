import { mkdirSync, writeFileSync } from "node:fs";

const output = new URL("../src/components/LottieIcon/animations/", import.meta.url);
mkdirSync(output, { recursive: true });

const fixed = (value) => ({ a: 0, k: value });
const ease = { i: { x: 0.67, y: 1 }, o: { x: 0.33, y: 0 } };
const moving = (start, middle, end) => ({
  a: 1,
  k: [
    { t: 0, s: [start], e: [middle], ...ease },
    { t: 45, s: [middle], e: [end], ...ease },
    { t: 90, s: [end] },
  ],
});
const color = (hex) => [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255).concat(1);
const stroke = (hex, width = 2.4) => ({ ty: "st", c: fixed(color(hex)), o: fixed(100), w: fixed(width), lc: 2, lj: 2, ml: 4, bm: 0 });
const fill = (hex) => ({ ty: "fl", c: fixed(color(hex)), o: fixed(100), r: 1, bm: 0 });
const rect = (x, y, width, height, radius = 2) => ({ ty: "rc", d: 1, p: fixed([x, y]), s: fixed([width, height]), r: fixed(radius) });
const ellipse = (x, y, width, height) => ({ ty: "el", d: 1, p: fixed([x, y]), s: fixed([width, height]) });
const path = (vertices, closed = false) => ({
  ty: "sh", d: 1,
  ks: fixed({ v: vertices, i: vertices.map(() => [0, 0]), o: vertices.map(() => [0, 0]), c: closed }),
});
const group = (name, shapes) => ({
  ty: "gr", nm: name,
  it: [...shapes, { ty: "tr", p: fixed([0, 0]), a: fixed([0, 0]), s: fixed([100, 100]), r: fixed(0), o: fixed(100), sk: fixed(0), sa: fixed(0) }],
});
const layer = (name, shapes, { opacity = fixed(100), rotation = fixed(0), position = [0, 0], anchor = [0, 0] } = {}) => ({
  ddd: 0, ind: 1, ty: 4, nm: name, sr: 1,
  ks: { o: opacity, r: rotation, p: fixed([...position, 0]), a: fixed([...anchor, 0]), s: fixed([100, 100, 100]) },
  ao: 0, shapes, ip: 0, op: 90, st: 0, bm: 0,
});
const animation = (name, layers) => ({ v: "5.13.0", fr: 30, ip: 0, op: 90, w: 64, h: 64, nm: name, ddd: 0, assets: [], layers: layers.map((item, index) => ({ ...item, ind: index + 1 })) });

const demo = animation("Presentation icon", [
  layer("Screen and stand", [
    group("Screen", [rect(32, 29, 48, 35, 5), stroke("#ffffff", 2.5)]),
    group("Stand", [path([[32, 47], [32, 56]]), path([[21, 56], [43, 56]]), stroke("#ffffff", 2.5)]),
  ]),
  layer("Play symbol", [group("Play", [path([[27, 22], [41, 29], [27, 37]], true), fill("#f3d291")])], { opacity: moving(70, 100, 70) }),
  layer("Orbiting light", [group("Light", [ellipse(32, 7, 5, 5), fill("#f3d291")])], { rotation: moving(0, 180, 360), position: [32, 32], anchor: [32, 32] }),
]);

const dashboard = animation("Dashboard icon", [
  layer("Dashboard frame", [
    group("Window", [rect(32, 32, 50, 46, 5), stroke("#ffffff", 2.5)]),
    group("Navigation", [path([[7, 21], [57, 21]]), path([[23, 21], [23, 55]]), stroke("#ffffff", 2)]),
    group("Cards", [rect(15, 31, 9, 8, 1.5), rect(15, 44, 9, 8, 1.5), rect(38, 32, 20, 10, 2), rect(38, 47, 20, 10, 2), stroke("#f3d291", 1.7)]),
  ]),
  layer("Active card", [group("Highlight", [rect(38, 32, 16, 6, 1), fill("#f3d291")])], { opacity: moving(30, 100, 30) }),
]);

const intro = animation("CTA introduction", [
  layer("Outer ring and shield", [
    group("Ring", [ellipse(32, 32, 51, 51), stroke("#f3d291", 1.8)]),
    group("Shield", [path([[32, 13], [45, 19], [44, 36], [38, 45], [32, 50], [26, 45], [20, 36], [19, 19]], true), stroke("#ffffff", 2.7)]),
  ]),
  layer("Trust check", [group("Check", [path([[26, 31], [30, 35], [39, 26]]), stroke("#f3d291", 3.5)])], { opacity: moving(45, 100, 45) }),
  layer("Orbiting light", [group("Light", [ellipse(32, 6, 7, 7), fill("#f3d291")])], { rotation: moving(0, 180, 360), position: [32, 32], anchor: [32, 32] }),
]);

const outline = (name, base, accent, light = false) => animation(name, [
  layer(`${name} outline`, [group("Outline", [...base, stroke(light ? "#ffffff" : "#086054", 3)])]),
  layer(`${name} accent`, [group("Accent", [...accent, stroke("#d4a34e", 3)])], { opacity: moving(50, 100, 50) }),
]);

const icons = {
  demo,
  dashboard,
  intro,
  governance: outline("Governance", [path([[32,5],[52,13],[50,36],[42,49],[32,57],[22,49],[14,36],[12,13]], true)], [path([[22,31],[29,38],[43,24]])]),
  content: outline("Content", [rect(32,32,39,49,4), path([[23,21],[42,21]]), path([[23,29],[42,29]])], [path([[23,39],[37,39]])]),
  programs: outline("Programs", [path([[8,17],[26,17],[31,23],[55,23],[55,49],[8,49]], true)], [path([[21,36],[42,36]]), path([[31,29],[31,43]])]),
  services: outline("Services", [rect(32,28,50,37,4), path([[32,47],[32,55]]), path([[22,55],[42,55]])], [path([[26,29],[31,34],[41,23]])]),
  engagement: outline("Engagement", [path([[14,15],[50,15],[56,21],[56,42],[49,48],[29,48],[16,56],[18,46],[8,41],[8,22]], true)], [ellipse(23,32,3,3), ellipse(32,32,3,3), ellipse(41,32,3,3)]),
  reports: outline("Reports", [path([[11,10],[11,53],[54,53]]), path([[21,44],[21,33]]), path([[33,44],[33,22]]), path([[45,44],[45,28]])], [path([[17,26],[29,15],[39,20],[50,10]])]),
  target: outline("Target", [ellipse(32,32,47,47), ellipse(32,32,25,25)], [path([[32,12],[32,32],[47,22]])]),
  layers: outline("Layers", [path([[32,10],[55,24],[32,38],[9,24]], true), path([[9,34],[32,48],[55,34]])], [path([[9,43],[32,57],[55,43]])]),
  growth: outline("Growth", [path([[10,52],[10,13]]), path([[10,52],[54,52]]), path([[19,44],[19,36]]), path([[32,44],[32,27]]), path([[45,44],[45,19]])], [path([[17,31],[31,17],[40,23],[52,10]])]),
  shieldLight: outline("Trust shield", [path([[32,5],[52,13],[50,36],[42,49],[32,57],[22,49],[14,36],[12,13]], true)], [path([[22,31],[29,38],[43,24]])], true),
  brand: outline("Brand mark", [path([[32,5],[54,18],[54,46],[32,59],[10,46],[10,18]], true), path([[32,15],[45,23],[45,41],[32,49],[19,41],[19,23]], true)], [path([[23,32],[32,26],[41,32],[32,38]], true)], true),
  chevron: outline("Chevron", [path([[19,25],[32,38],[45,25]])], [path([[29,34],[32,38],[35,34]])]),
  check: outline("Check", [path([[13,32],[26,45],[51,19]])], [path([[28,41],[51,19]])], true),
  arrow: outline("Arrow", [path([[51,32],[13,32]]), path([[28,17],[13,32],[28,47]])], [path([[20,32],[13,32]])], true),
  play: outline("Play", [path([[21,14],[49,32],[21,50]], true)], [path([[22,15],[49,32]])]),
  pause: outline("Pause", [rect(22,32,8,34,2), rect(42,32,8,34,2)], [path([[17,8],[47,8]])]),
  up: outline("Scroll up", [path([[32,52],[32,12]]), path([[17,27],[32,12],[47,27]])], [path([[32,12],[47,27]])], true),
};

for (const [name, data] of Object.entries(icons)) {
  writeFileSync(new URL(`${name}.json`, output), JSON.stringify(data));
}
