// Gold, Käufe und Sterne entscheidet nur der Server.
const WP = { glock: 120, uzi: 250, shotgun: 450, ak: 700, awp: 1100, mini: 1600, laser: 2500 };
const UP = { hp: [40,80,140,220,320], ult: [60,120,200,300], sh: [80,180,320], slow: [70,160,280], gold: [50,120,220], err: [50,110,200], score: [60,130,220,350], combo: [90,200,350], start: [70,150,260], heal: [60,130,230], luck: [60,130,220], rune: [80,170,300], konter: [60,130,230], rez: [250,500] };

export function buy(save, id) {
  if (id === 'schwert') { save.eq = id; return true; }
  if (Object.hasOwn(WP, id)) {
    if (!save.w.includes(id)) {
      if (save.gold < WP[id]) return false;
      save.gold -= WP[id]; save.w.push(id);
    }
    save.eq = id; return true;
  }
  if (!Object.hasOwn(UP, id)) return false;
  const lv = save.up[id] || 0, cost = UP[id][lv];
  if (cost === undefined || save.gold < cost) return false;
  save.gold -= cost; save.up[id] = lv + 1; return true;
}

// sec misst der Server selbst, mehr Gold als in der Zeit möglich gibt es nicht.
export function finish(save, sec, body) {
  const max = Math.floor(80 + sec * 5 * (1 + 0.2 * (save.up.gold || 0)));
  save.gold = Math.min(1e7, save.gold + Math.max(0, Math.min(max, Math.trunc(Number(body.gold)) || 0)));
  const l = body.les;
  if (l && Number.isInteger(l.id) && l.id >= 0 && l.id < 18 && sec >= 10) {
    const n = (v, m) => Math.max(0, Math.min(m, Math.trunc(Number(v)) || 0));
    const old = save.les[l.id] || { s: 0, spm: 0, acc: 0 }, s = n(l.s, 3);
    save.gold += Math.max(0, s - old.s) * 15;
    save.les[l.id] = { s: Math.max(s, old.s), spm: Math.max(n(l.spm, 2000), old.spm), acc: Math.max(n(l.acc, 100), old.acc) };
  }
}

export function protect(next, old) {
  for (const k of ['gold', 'up', 'w', 'eq', 'les']) next[k] = old[k];
  return next;
}
