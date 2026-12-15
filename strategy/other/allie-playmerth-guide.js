// Playmerth Guide for Allie: a guided tour on top of the real Playmerth (index.html?guide).
// It goes through every game card in order. Each stop shows: description, a Tutorial button,
// my rating (out of 10) and how I think Allie will like it.
(function () {
  // ---------- what the guide says about each game (keyed by the game's name on Playmerth) ----------
  // rating: out of 10, allie: out of 10 (or text). null = not filled in yet.
  // desc: leave out to use the card's own description.
  const GUIDE = {
    'Fortress Fury': { rating: 5, allie: 5.5, tutorial: [
      ['🛤️', 'The goal', 'Enemies walk along the path. Stop them before they reach the end, or you lose lives.'],
      ['🏹', 'Build towers', 'Click a tower, then click a grass tile to place it. Towers shoot enemies that walk by.'],
      ['🪙', 'Spend and upgrade', 'Kill enemies for coins and boss waves for gems. Use them for more and better towers.'],
      ['🌊', 'Survive', 'Waves get harder and harder. See how many you can survive!'] ] },
    'Bullet Storm': { rating: 4, allie: 3, tutorial: [
      ['⬆️', 'Move', 'Use the arrow keys to move around the arena.'],
      ['🔫', 'Fight', 'Shoot the enemies coming at you from every side.'],
      ['🌊', 'Survive', 'Last through the waves and buy upgrades to get stronger.'] ] },
    'Cosmic Blitz': { rating: 3, allie: 4, tutorial: [
      ['🚀', 'Fly', 'WASD or the arrow keys move your ship. It shoots by itself!'],
      ['💣', 'Mega Bomb', 'Press B for a Mega Bomb when it gets crowded.'],
      ['🛒', 'Armory', 'Between waves, press Tab to shop for weapons, upgrades, allies and skins.'],
      ['⏸', 'Pause', 'P or Esc pauses.'] ] },
    'Sky Vaulter': { rating: 7, allie: 8, tutorial: [
      ['⏱️', 'Timing', 'Your runner keeps going. Press the jump key at just the right moment to clear each obstacle.'],
      ['⛰️', 'Climb', 'Keep timing your jumps to reach the top!'] ] },
    'Platformer Adventure': { rating: 8, allie: 8, tutorial: [
      ['⬅️', 'Move', 'Arrow keys or WASD to move.'],
      ['⬆️', 'Jump', 'Space to jump.'],
      ['🪙', 'Explore', 'Collect coins, find water to heal, and stay away from lava!'] ] },
    'Shadow Dash': { skip: true, rating: null, allie: null, tutorial: [   // not in the guide
      ['⬅️', 'Move', 'Arrow keys or WASD to move, and Space to jump.'],
      ['🗣️', 'Speak', 'Practice speech patterns as you play.'],
      ['🪙', 'Explore', 'Collect coins, find water to heal, and stay away from lava!'] ] },
    'Language Creator': { rating: 7, allie: 4, tutorial: [
      ['✏️', 'Make an alphabet', 'Click any box to draw a symbol for that letter, and type how it sounds underneath.'],
      ['🔁', 'Translate', 'Type English to see it in your language, or the other way around.'],
      ['💾', 'Keep it', 'Save your language, check the cheat sheet, or export it.'] ] },
    'Hackers': { rating: 5.5, allie: 6, tutorial: [
      ['👥', 'Pass and play', 'Pick 2 to 4 players and a game length. Everyone takes turns on the same computer.'],
      ['🔒', 'Password', 'Set a secret number password and lock it. Don\'t let anyone see!'],
      ['💻', 'Hack', 'Pay coins to try to crack the other players\' passwords and steal their coins.'],
      ['🛒', 'Shop', 'Buy tools that help you hack. Most coins at the end wins!'] ] },
    'Mystic Forge': { rating: 6, allie: 5, tutorial: [
      ['🧪', 'Combine', 'Pick two ingredients on the workbench and combine them to make something new.'],
      ['⚙️', 'Machines', 'Run ingredients through machines, and mix extracts in test tubes.'],
      ['📖', 'Discover', 'Try everything and fill up your list of discoveries!'] ] },
    'Lemon Tycoon': { rating: 7, allie: 4, tutorial: [
      ['🛒', 'Buy supplies', 'Lemons, sugar, ice and cups. Ice melts overnight, so don\'t buy too much!'],
      ['🍋', 'Recipe and price', 'Adjust your recipe and set a price that brings customers in.'],
      ['☀️', 'Weather', 'Hot days mean thirsty people. Check the forecast.'],
      ['📈', 'Grow', 'Unlock new ingredients and drinks, and make as much money as you can.'] ] },
    'Sushi Surge': { rating: 4, allie: 4, tutorial: [
      ['🍚', 'Prep', 'Click rice to cook it and click fillings to chop them.'],
      ['🍣', 'Build', 'Click seaweed, then the rice and fillings, then press Roll.'],
      ['📋', 'Serve', 'Drag the roll onto a matching order before it runs out, and earn coins.'],
      ['🛒', 'Upgrade', 'Spend coins on upgrades and helpers to work faster.'] ] },
    'Nitro Blaze': { rating: 8.5, allie: 7, tutorial: [
      ['🏎️', 'Drive', 'WASD or the arrow keys to drive.'],
      ['🔥', 'Nitro', 'Space for a burst of nitro.'],
      ['⭐', 'Power-ups', 'E uses a power-up. Play against a friend in split-screen 2-player mode!'] ] },
    'Auxotopia: Rise of Empires': { rating: null, allie: null, tutorial: [
      ['🗺️', 'Look around', 'Drag or use WASD to move around the islands.'],
      ['🏠', 'Build', 'Pick a building, then click a tile to place it. Buildings make resources by themselves.'],
      ['🔬', 'Grow', 'Research technology and build bridges across the sea to new islands.'] ] },
    'Slice Storm': { rating: null, allie: null, tutorial: [
      ['🗡️', 'Slice', 'Swipe the mouse across the flying fruit to slice it.'],
      ['❤️', 'Don\'t miss', 'You only have 3 lives, so don\'t let the fruit fall!'],
      ['🏹', 'Unlocks', 'Score high enough to unlock archery and then the sword.'] ] },
    'Number Showdown': { rating: null, allie: null, tutorial: [
      ['👥', 'Players', 'Pick 2 to 5 players.'],
      ['🧮', 'Answer', 'Choose a question from the game-show board and solve the math problem to win points.'],
      ['🎨', 'Design', 'You can design your own game by picking the math types and how hard they are.'] ] },
    'Sushi Sensei': { rating: null, allie: null, tutorial: [
      ['🧮', 'Solve', 'Answer the math problems correctly.'],
      ['🍣', 'Stack', 'Each right answer stacks another sushi. Climb as high as you can!'] ] },
    'Brain Breaker': { rating: null, allie: null, tutorial: [
      ['📅', 'Every day', 'There\'s a brand-new brain-teaser every day.'],
      ['⏰', 'Beat the clock', 'Solve it before time runs out!'] ] },
    'Tag Frenzy': { rating: null, allie: null, tutorial: [
      ['🏃', 'Move', 'WASD to move, W to jump.'],
      ['⚡', 'Boost', 'Space to boost and Left Shift to fire.'],
      ['🏷️', 'Don\'t be IT', 'Dodge and dash so you don\'t get tagged!'] ] },
  };
  // Playmerth 2.0 comes next (Brainstack's tutorial is ready for it):
  // ['🟰','Inequal','Switch the green numbers until both sides are equal.'], ['⚽','Rebound','Bounce the ball off the platforms into the hole.'],
  // ['⚖️','Counterweight','Drag the bags until every scale balances.'], ['📦','Tip Top','Press Space to drop items and stack up to the star.']

  // ---------- look ----------
  const css = document.createElement('style');
  css.textContent = `
    #pg-block { position: fixed; inset: 0; z-index: 10000; }
    #pg-spot { position: fixed; z-index: 10001; border-radius: 18px; pointer-events: none;
      box-shadow: 0 0 0 4px #fff, 0 0 30px 8px #a78bfa, 0 0 0 9999px rgba(20, 12, 70, .62); }
    #pg-block.dim { background: rgba(20, 12, 70, .62); }
    .pg-bubble { position: fixed; z-index: 10002; width: 380px; max-width: calc(100vw - 24px);
      font-family: "Trebuchet MS", "Segoe UI", system-ui, sans-serif; color: #fff;
      background: linear-gradient(150deg, #3a7bfd, #6a4df0 55%, #b44fe0); border: 2px solid rgba(255,255,255,.45);
      border-radius: 24px; padding: 20px 22px; box-shadow: 0 16px 50px rgba(10,5,60,.55); }
    .pg-bubble .count { font-size: .8rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; opacity: .8; }
    .pg-bubble h2 { font-size: 1.7rem; font-weight: 900; margin: 4px 0 8px; }
    .pg-bubble .desc { line-height: 1.45; margin-bottom: 12px; }
    .pg-boxes { display: flex; gap: 10px; margin-bottom: 14px; }
    .pg-box { flex: 1; background: rgba(255,255,255,.16); border-radius: 14px; padding: 8px 12px; }
    .pg-box .l { font-size: .72rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; opacity: .8; }
    .pg-box .v { font-size: 1.25rem; font-weight: 900; margin-top: 2px; }
    .pg-box .v.todo { font-size: .95rem; font-style: italic; opacity: .6; }
    .pg-btns { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
    .pg-btn { font-family: inherit; font-weight: 800; font-size: 1rem; color: #6a3fe0; background: #fff; border: 0; border-radius: 999px;
      padding: 9px 18px; cursor: pointer; box-shadow: 0 4px 0 rgba(70,40,160,.45); }
    .pg-btn:active { transform: translateY(2px); box-shadow: 0 2px 0 rgba(70,40,160,.45); }
    .pg-btn.ghost { background: rgba(255,255,255,.2); color: #fff; box-shadow: none; }
    .pg-btn:disabled { opacity: .4; cursor: default; }
    .pg-grow { flex: 1; }
    .pg-x { position: absolute; top: 10px; right: 12px; background: none; border: 0; color: #fff; font-size: 1.2rem; cursor: pointer; opacity: .75; }
    .pg-center { left: 50% !important; top: 50% !important; transform: translate(-50%, -50%); width: 520px; text-align: center; }
    .pg-center h2 { font-size: 2.4rem; }
    .pg-center .pg-btns { justify-content: center; }
    #pg-tut { position: fixed; inset: 0; z-index: 10005; background: rgba(20,12,70,.55); display: flex; align-items: center; justify-content: center; padding: 20px; }
    #pg-tut .pg-bubble { position: relative; width: 560px; max-height: 86vh; overflow-y: auto; }
    .pg-step { display: flex; gap: 12px; background: rgba(255,255,255,.14); border-radius: 14px; padding: 10px 14px; margin-bottom: 10px; }
    .pg-step .n { font-size: 1.6rem; }
    .pg-step p { margin-top: 2px; line-height: 1.4; opacity: .95; }`;
  document.head.appendChild(css);

  // ---------- the tour ----------
  const block = document.createElement('div'); block.id = 'pg-block';
  const spot = document.createElement('div'); spot.id = 'pg-spot';
  const bub = document.createElement('div'); bub.className = 'pg-bubble';
  document.body.append(block, spot, bub);

  // always show every game, in the site's order
  if (typeof filterGames === 'function') filterGames('All');
  const order = games.filter(g => !(GUIDE[g.name] || {}).skip);   // skip: true = left out of the guide
  let i = -1;   // -1 = welcome, order.length = the end

  const exit = () => { location.href = 'strategy/other/allie.html#menu'; };
  const cardEl = n => document.getElementById('games-grid').children[games.indexOf(order[n])];

  function place() {
    const c = cardEl(i);
    if (!c || i < 0 || i >= order.length) return;
    const r = c.getBoundingClientRect(), pad = 8;
    Object.assign(spot.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px', opacity: 1 });
    const bw = bub.offsetWidth, bh = bub.offsetHeight, gap = 26, W = innerWidth, H = innerHeight;
    let x, y;
    if (r.right + gap + bw < W - 12) x = r.right + gap;           // to the right of the card
    else if (r.left - gap - bw > 12) x = r.left - gap - bw;       // or the left
    else x = (W - bw) / 2;                                        // or under / over it
    if (x === (W - bw) / 2) y = r.bottom + gap + bh < H - 12 ? r.bottom + gap : Math.max(12, r.top - gap - bh);
    else y = r.top + r.height / 2 - bh / 2;
    bub.style.left = Math.round(x) + 'px';
    bub.style.top = Math.round(Math.min(H - bh - 12, Math.max(12, y))) + 'px';
  }

  function show(n) {
    i = Math.max(-1, Math.min(order.length, n));
    bub.classList.remove('pg-center');
    if (i === -1 || i === order.length) {
      spot.style.opacity = 0; block.classList.add('dim');
      bub.classList.add('pg-center');
      bub.style.left = bub.style.top = '';
      bub.innerHTML = i === -1
        ? `<button class="pg-x" title="Leave the guide">✕</button>
           <div class="count">Playmerth Guide</div>
           <h2>🎮 Welcome to Playmerth!</h2>
           <p class="desc">This is my games website, where I put all the games I make. Let's go through every game, one by one, so you know which ones are good.</p>
           <div class="pg-btns"><button class="pg-btn" data-a="next">Let's go ▶</button></div>`
        : `<button class="pg-x" title="Leave the guide">✕</button>
           <div class="count">Playmerth Guide</div>
           <h2>🎉 That's every game!</h2>
           <p class="desc">Now you know all ${order.length} games on Playmerth. Go try the ones you liked best!</p>
           <div class="pg-btns"><button class="pg-btn ghost" data-a="prev">◀ Back</button>
             <button class="pg-btn" data-a="exit">Finish</button></div>`;
      hook(); return;
    }
    block.classList.remove('dim');
    const g = order[i], info = GUIDE[g.name] || {};
    bub.innerHTML = `<button class="pg-x" title="Leave the guide">✕</button>
      <div class="count">Game ${i + 1} of ${order.length}</div>
      <h2>${g.icon} ${g.name}</h2>
      <p class="desc">${info.desc || g.desc}</p>
      <div class="pg-boxes">
        <div class="pg-box"><div class="l">My rating</div>${info.rating == null ? '<div class="v todo">coming soon</div>' : `<div class="v">${info.rating} / 10</div>`}</div>
        <div class="pg-box"><div class="l">How I think you'll like it</div>${info.allie == null ? '<div class="v todo">coming soon</div>' : `<div class="v">${typeof info.allie === 'number' ? info.allie + ' / 10' : info.allie}</div>`}</div>
      </div>
      <div class="pg-btns">
        <button class="pg-btn" data-a="tut" ${info.tutorial ? '' : 'disabled'}>📖 Tutorial</button>
        <span class="pg-grow"></span>
        <button class="pg-btn ghost" data-a="prev">◀</button>
        <button class="pg-btn" data-a="next">${i === order.length - 1 ? 'Finish ▶' : 'Next ▶'}</button>
      </div>`;
    hook();
    cardEl(i).scrollIntoView({ behavior: 'smooth', block: 'center' });
    place();
  }

  function tutorial() {
    const g = order[i], info = GUIDE[g.name];
    if (!info || !info.tutorial) return;
    const t = document.createElement('div'); t.id = 'pg-tut';
    t.innerHTML = `<div class="pg-bubble"><h2 style="text-align:center">${g.icon} How to play ${g.name}</h2>
      ${info.tutorial.map(([n, h, p]) => `<div class="pg-step"><span class="n">${n}</span><div><b>${h}</b><p>${p}</p></div></div>`).join('')}
      <div class="pg-btns" style="justify-content:center"><button class="pg-btn">Got it!</button></div></div>`;
    document.body.appendChild(t);
    const close = () => t.remove();
    t.querySelector('.pg-btn').onclick = close;
    t.onclick = e => { if (e.target === t) close(); };
  }

  function hook() {
    bub.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const a = b.dataset.a;
      if (a === 'next') show(i + 1); else if (a === 'prev') show(i - 1);
      else if (a === 'tut') tutorial(); else if (a === 'exit') exit();
    });
    const x = bub.querySelector('.pg-x'); if (x) x.onclick = exit;
  }

  // keys: → / Enter next, ← back, T tutorial, Esc closes the tutorial. The site's own shortcuts are off during the tour.
  document.addEventListener('keydown', e => {
    const tut = document.getElementById('pg-tut');
    if (tut) { if (e.key === 'Escape' || e.key === 'Enter') tut.remove(); }
    else if (e.key === 'ArrowRight' || e.key === 'Enter') show(i + 1);
    else if (e.key === 'ArrowLeft') show(i - 1);
    else if (e.key.toLowerCase() === 't' && i >= 0 && i < order.length) tutorial();
    else return;
    e.preventDefault(); e.stopImmediatePropagation();
  }, true);

  // keep the spotlight on the card while it scrolls / the window changes size
  (function follow() { place(); requestAnimationFrame(follow); })();
  show(-1);
})();
