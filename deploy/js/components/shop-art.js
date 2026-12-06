/**
 * 🎨 SOFT-3D (2.5D) ANIMATED SVG ARTWORK ENGINE FOR 🏮 GÓC TIỆM NHỎ
 * - Volumetric gradients, soft drop-shadows, perspective wooden floor, sunbeams & glowing particles
 * - 15 distinct animated characters (breathing, blinking eyes, 4-tier rotating glowing auras, clickable voice greeting)
 * - 4 animated companion pets · 20 animated decor items
 * - Animated guests visibly walking up to the counter, waiting, holding scrolls & walking away!
 * - Interactive Dust & Cobweb overlay when learner hasn't visited for 3+ / 7+ days
 */
window.TCN = window.TCN || {};

(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* Shared Soft-3D SVG Gradients & Filters */
  function sharedDefs(uid = 'g') {
    return `
      <defs>
        <filter id="${uid}-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="3.5" flood-color="#1E2B3A" flood-opacity="0.22"/>
        </filter>
        <filter id="${uid}-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <radialGradient id="${uid}-skin" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#FFF2E6"/>
          <stop offset="68%" stop-color="#FBE2CE"/>
          <stop offset="100%" stop-color="#EBC4A8"/>
        </radialGradient>
        <radialGradient id="${uid}-white3d" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="75%" stop-color="#F6F3EC"/>
          <stop offset="100%" stop-color="#DFD7C8"/>
        </radialGradient>
        <radialGradient id="${uid}-gold3d" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#FFF4B8"/>
          <stop offset="55%" stop-color="#F2C14E"/>
          <stop offset="100%" stop-color="#B87A1E"/>
        </radialGradient>
        <linearGradient id="${uid}-wood-sign" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#563927"/>
          <stop offset="50%" stop-color="#3B261A"/>
          <stop offset="100%" stop-color="#281910"/>
        </linearGradient>
        <linearGradient id="${uid}-sunbeam" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF7DC" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#FFF7DC" stop-opacity="0"/>
        </linearGradient>
      </defs>
    `;
  }

  /* ============================================================
     1. 15 SOFT-3D ANIMATED CHARACTERS + 4-TIER GLOWING AURAS
     ============================================================ */
  function renderCharacterArt(ch, cx = 80, cy = 92, uid = 'g', sleepy = false, customAvatar = null) {
    const tier = ch.tier || 0;
    const aura = ch.aura && ch.aura !== 'none' ? ch.aura : null;
    const k = ch.kind;
    const OUTFIT_PALETTES = {
      peach: { robe: '#E58B97', trim: '#FFF5F7' },
      jade: { robe: '#5B9A7C', trim: '#EFFBF4' },
      gold: { robe: '#DFA044', trim: '#FFF9E6' },
      violet: { robe: '#8C74B8', trim: '#F6F1FF' },
      sky: { robe: '#5D92C6', trim: '#F0F7FF' }
    };
    const av = customAvatar || {};
    const pal = av.outfitColor && OUTFIT_PALETTES[av.outfitColor];
    const robe = pal ? pal.robe : (ch.robe || '#263B50');
    const trim = pal ? pal.trim : (ch.trim || '#F6F2E9');

    // Tiered animated aura layer behind character
    let auraLayer = '';
    if (tier >= 1 && aura) {
      auraLayer += `<circle cx="${cx}" cy="${cy - 18}" r="${tier >= 3 ? 68 : 55}" fill="${aura}" opacity="${tier >= 3 ? 0.25 : 0.18}" class="ts-anim-pulse"/>`;
      auraLayer += `<circle cx="${cx}" cy="${cy - 18}" r="${tier >= 3 ? 52 : 43}" fill="none" stroke="${aura}" stroke-width="${tier >= 3 ? 2.6 : 1.7}" stroke-dasharray="${tier === 4 ? '9,5' : '4,5'}" opacity="0.82" class="${tier >= 3 ? 'ts-anim-spin' : 'ts-anim-pulse'}"/>`;

      if (tier === 1) {
        auraLayer += `<g fill="${aura}" class="ts-anim-float"><circle cx="${cx - 44}" cy="${cy - 36}" r="3.4" opacity="0.92"/><circle cx="${cx + 46}" cy="${cy - 24}" r="2.8" opacity="0.88"/><circle cx="${cx - 34}" cy="${cy + 14}" r="2.6" opacity="0.78"/></g>`;
      } else if (tier === 2) {
        auraLayer += `<g fill="${aura}" class="ts-anim-float"><ellipse cx="${cx - 48}" cy="${cy - 44}" rx="5.2" ry="3" transform="rotate(-30 ${cx - 48} ${cy - 44})" opacity="0.92"/><ellipse cx="${cx + 48}" cy="${cy - 38}" rx="4.8" ry="2.6" transform="rotate(28 ${cx + 48} ${cy - 38})" opacity="0.88"/><path d="M${cx + 40} ${cy + 6} l3 -7 3 7 7 3 -7 3 -3 7 -3 -7 -7 -3z" opacity="0.92"/><path d="M${cx - 44} ${cy - 4} l2.2 -5 2.2 5 5 2.2 -5 2.2 -2.2 5 -2.2 -5 -5 -2.2z" opacity="0.88"/></g>`;
      } else if (tier === 3) {
        if (k === 'moon_rabbit') {
          auraLayer += `<circle cx="${cx}" cy="${cy - 26}" r="47" fill="#FFF7D6" opacity="0.68" class="ts-anim-pulse"/>`;
        } else {
          auraLayer += `<g stroke="#FFD86B" stroke-width="2.2" opacity="0.72" class="ts-anim-spin"><line x1="${cx}" y1="${cy - 78}" x2="${cx}" y2="${cy - 65}"/><line x1="${cx}" y1="${cy + 42}" x2="${cx}" y2="${cy + 29}"/><line x1="${cx - 60}" y1="${cy - 18}" x2="${cx - 47}" y2="${cy - 18}"/><line x1="${cx + 47}" y1="${cy - 18}" x2="${cx + 60}" y2="${cy - 18}"/></g>`;
        }
        auraLayer += `<g fill="#FFE07D" class="ts-anim-float"><path d="M${cx - 50} ${cy - 48} l3 -8 3 8 8 3 -8 3 -3 8 -3 -8 -8 -3z"/><path d="M${cx + 46} ${cy - 52} l2.5 -6 2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5z"/></g>`;
      } else if (tier === 4) {
        auraLayer += `
          <circle cx="${cx}" cy="${cy - 18}" r="63" fill="none" stroke="#FFE07D" stroke-width="2.6" stroke-dasharray="12,5" opacity="0.94" class="ts-anim-spin-rev"/>
          <circle cx="${cx}" cy="${cy - 18}" r="50" fill="none" stroke="${aura}" stroke-width="2.2" stroke-dasharray="5,6" opacity="0.9" class="ts-anim-spin"/>
          <g fill="#FFE07D" class="ts-anim-float">
            <path d="M${cx} ${cy - 86} l3.5 -9 3.5 9 9 3.5 -9 3.5 -3.5 9 -3.5 -9 -9 -3.5z"/>
            <path d="M${cx - 58} ${cy - 22} l2.5 -6 2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5z"/>
            <path d="M${cx + 56} ${cy - 28} l3 -7 3 7 7 3 -7 3 -3 7 -3 -7 -7 -3z"/>
            <circle cx="${cx - 42}" cy="${cy + 20}" r="3.6"/>
            <circle cx="${cx + 44}" cy="${cy + 16}" r="3.6"/>
          </g>
        `;
        if (k === 'qilin') {
          auraLayer += `<text x="${cx - 53}" y="${cy - 48}" fill="#2EB898" font-family="'KaiTi','Noto Serif SC',serif" font-size="19" font-weight="700" class="ts-anim-float">玉</text>`;
        }
      }
    }

    // Back Accessory (Tails / Wings / Flowing Ribbons)
    let backAccessory = '';
    if (k === 'fox') {
      backAccessory = `<g class="ts-anim-sway-slow" style="transform-origin:${cx - 10}px ${cy + 20}px"><path d="M${cx - 24} ${cy + 24} Q${cx - 58} ${cy + 4} ${cx - 46} ${cy - 16} Q${cx - 32} ${cy - 6} ${cx - 20} ${cy + 16} Z" fill="#E4844C"/><path d="M${cx - 46} ${cy - 16} Q${cx - 42} ${cy - 6} ${cx - 36} ${cy - 8} Q${cx - 40} ${cy - 14} ${cx - 46} ${cy - 16} Z" fill="#FFF5E4"/><path d="M${cx + 22} ${cy + 24} Q${cx + 56} ${cy + 10} ${cx + 48} ${cy - 12} Q${cx + 34} ${cy - 2} ${cx + 20} ${cy + 16} Z" fill="#D46E36"/></g>`;
    } else if (k === 'squirrel') {
      backAccessory = `<g class="ts-anim-sway-slow" style="transform-origin:${cx - 16}px ${cy + 26}px"><path d="M${cx - 22} ${cy + 28} C${cx - 64} ${cy + 18}, ${cx - 62} ${cy - 36}, ${cx - 28} ${cy - 30} C${cx - 18} ${cy - 26}, ${cx - 32} ${cy - 6}, ${cx - 18} ${cy + 16} Z" fill="#B86248"/><path d="M${cx - 46} ${cy - 12} Q${cx - 38} ${cy - 22} ${cx - 30} ${cy - 18}" fill="none" stroke="#F6D8BC" stroke-width="3.2" stroke-linecap="round"/></g>`;
    } else if (k === 'crane') {
      backAccessory = `<g class="ts-anim-wing"><path d="M${cx - 26} ${cy + 6} Q${cx - 58} ${cy - 16} ${cx - 48} ${cy + 18} Q${cx - 34} ${cy + 24} ${cx - 22} ${cy + 14} Z" fill="url(#${uid}-white3d)" stroke="#BBD6CE" stroke-width="1.4"/><path d="M${cx + 26} ${cy + 6} Q${cx + 58} ${cy - 16} ${cx + 48} ${cy + 18} Q${cx + 34} ${cy + 24} ${cx + 22} ${cy + 14} Z" fill="url(#${uid}-white3d)" stroke="#BBD6CE" stroke-width="1.4"/></g>`;
    } else if (k === 'phoenix') {
      backAccessory = `<g class="ts-anim-wing"><path d="M${cx - 24} ${cy + 8} Q${cx - 62} ${cy - 22} ${cx - 50} ${cy + 22} Q${cx - 34} ${cy + 26} ${cx - 20} ${cy + 16} Z" fill="#E65D45"/><path d="M${cx + 24} ${cy + 8} Q${cx + 62} ${cy - 22} ${cx + 50} ${cy + 22} Q${cx + 34} ${cy + 26} ${cx + 20} ${cy + 16} Z" fill="#E65D45"/><path d="M${cx - 48} ${cy + 8} Q${cx - 42} ${cy + 14} ${cx - 34} ${cy + 10}" fill="none" stroke="#FFD166" stroke-width="2.6" stroke-linecap="round"/><path d="M${cx + 48} ${cy + 8} Q${cx + 42} ${cy + 14} ${cx + 34} ${cy + 10}" fill="none" stroke="#FFD166" stroke-width="2.6" stroke-linecap="round"/></g>`;
    } else if (k === 'plum_girl' || k === 'envoy') {
      const sashColor = k === 'envoy' ? '#FFE07D' : '#F4A6B8';
      backAccessory = `<path d="M${cx - 44} ${cy + 18} Q${cx - 54} ${cy - 18} ${cx - 26} ${cy - 8} Q${cx} ${cy + 2} ${cx + 26} ${cy - 8} Q${cx + 54} ${cy - 18} ${cx + 44} ${cy + 18}" fill="none" stroke="${sashColor}" stroke-width="4.5" stroke-linecap="round" opacity="0.88" class="ts-anim-float"/>`;
    }

    // Held Prop with gentle hand motion
    let propSvg = '';
    if (k === 'human_m') {
      propSvg = `<path d="M${cx - 32} ${cy + 18} L${cx - 48} ${cy + 2} A22 22 0 0 1 ${cx - 18} ${cy - 2} Z" fill="url(#${uid}-white3d)" stroke="#8C6239" stroke-width="1.3"/><g class="ts-anim-sway-slow" style="transform-origin:${cx + 24}px ${cy + 22}px"><line x1="${cx + 22}" y1="${cy + 24}" x2="${cx + 35}" y2="${cy - 8}" stroke="#8C6239" stroke-width="3.2" stroke-linecap="round"/><polygon points="${cx + 33},${cy - 8} ${cx + 38},${cy - 6} ${cx + 39},${cy - 17}" fill="#1E2D3E"/></g>`;
    } else if (k === 'human_f') {
      propSvg = `<rect x="${cx + 20}" y="${cy + 10}" width="16" height="13" rx="4" fill="url(#${uid}-white3d)" stroke="#B67257" stroke-width="1.3"/><path d="M${cx + 26} ${cy + 6} q3 -5 0 -9 M${cx + 31} ${cy + 6} q3 -5 0 -9" fill="none" stroke="#D8C2B0" stroke-width="1.4" class="ts-anim-steam"/>`;
    } else if (k === 'modern') {
      propSvg = `<rect x="${cx + 16}" y="${cy + 6}" width="20" height="24" rx="3" fill="#263B50" stroke="#E5D9C7" stroke-width="1.3"/><text x="${cx + 26}" y="${cy + 22}" text-anchor="middle" fill="#FAF6EE" font-size="11" font-family="'Noto Serif SC',serif">字</text>`;
    } else if (k === 'fox') {
      propSvg = `<g class="ts-anim-sway-slow" style="transform-origin:${cx + 24}px ${cy + 18}px"><line x1="${cx + 24}" y1="${cy + 18}" x2="${cx + 36}" y2="${cy - 8}" stroke="#7A4F2B" stroke-width="2.6"/><line x1="${cx + 36}" y1="${cy - 8}" x2="${cx + 44}" y2="${cy - 4}" stroke="#7A4F2B" stroke-width="2"/><ellipse cx="${cx + 44}" cy="${cy + 7}" rx="9.5" ry="11.5" fill="url(#${uid}-gold3d)" stroke="#C8553D" stroke-width="1.4"/><circle cx="${cx + 44}" cy="${cy + 7}" r="18" fill="#FFD166" opacity="0.3" class="ts-anim-pulse"/></g>`;
    } else if (k === 'squirrel') {
      propSvg = `<ellipse cx="${cx + 22}" cy="${cy + 14}" rx="8.5" ry="10" transform="rotate(-18 ${cx + 22} ${cy + 14})" fill="#D1495B" stroke="#FFD166" stroke-width="1.5"/><circle cx="${cx + 20}" cy="${cy + 11}" r="2.2" fill="#FFF" opacity="0.65"/>`;
    } else if (k === 'envoy') {
      propSvg = `<g class="ts-anim-sway-slow" style="transform-origin:${cx + 24}px ${cy + 24}px"><line x1="${cx + 24}" y1="${cy + 26}" x2="${cx + 36}" y2="${cy - 14}" stroke="url(#${uid}-gold3d)" stroke-width="3.4" stroke-linecap="round"/><path d="M${cx + 36} ${cy - 24} l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#FFE07D"/></g>`;
    } else {
      propSvg = `<g class="ts-anim-sway-slow" style="transform-origin:${cx + 24}px ${cy + 22}px"><line x1="${cx + 22}" y1="${cy + 24}" x2="${cx + 34}" y2="${cy - 8}" stroke="#8C6239" stroke-width="3.2" stroke-linecap="round"/><polygon points="${cx + 32},${cy - 8} ${cx + 37},${cy - 6} ${cx + 38},${cy - 17}" fill="#263B50"/></g>`;
    }

    // Soft-3D Body with subtle shoulder sheen & shadow
    const bodySvg = `
      <path d="M${cx - 33} ${cy + 38} Q${cx - 30} ${cy - 4} ${cx} ${cy - 4} Q${cx + 30} ${cy - 4} ${cx + 33} ${cy + 38} Z" fill="${robe}"/>
      <path d="M${cx - 26} ${cy + 36} Q${cx - 24} ${cy} ${cx - 8} ${cy - 2} Q${cx - 14} ${cy + 16} ${cx - 12} ${cy + 36} Z" fill="#FFFFFF" opacity="0.1"/>
      <path d="M${cx + 12} ${cy + 36} Q${cx + 18} ${cy + 10} ${cx + 22} ${cy + 2} Q${cx + 29} ${cy + 16} ${cx + 31} ${cy + 38} Z" fill="#000000" opacity="0.14"/>
      ${k === 'modern'
        ? `<rect x="${cx - 16}" y="${cy - 3}" width="32" height="9" rx="4" fill="#C98268"/><rect x="${cx - 10}" y="${cy + 5}" width="8" height="19" rx="3" fill="#C98268"/><line x1="${cx - 14}" y1="${cy + 2}" x2="${cx + 14}" y2="${cy + 2}" stroke="#F6F2E9" stroke-width="1.5" stroke-dasharray="4,3"/>`
        : `<path d="M${cx - 12} ${cy - 3} L${cx} ${cy + 17} L${cx + 12} ${cy - 3}" fill="none" stroke="${trim}" stroke-width="3.4" stroke-linecap="round"/>`}
      ${k === 'cat' ? `<circle cx="${cx}" cy="${cy + 14}" r="4.8" fill="url(#${uid}-gold3d)" stroke="#A66B22" stroke-width="1"/>` : ''}
      ${k === 'champion' ? `<path d="M${cx - 14} ${cy + 22} q7 -5 14 0 q7 -5 14 0" fill="none" stroke="#FFD86B" stroke-width="2.2"/>` : ''}
      ${k === 'envoy' ? `<circle cx="${cx - 12}" cy="${cy + 22}" r="2" fill="#FFE07D"/><circle cx="${cx + 10}" cy="${cy + 26}" r="2.2" fill="#FFE07D"/><circle cx="${cx}" cy="${cy + 30}" r="1.8" fill="#9DF3E4"/>` : ''}
      ${propSvg}
    `;

    // Blinking Eyes Helper
    const renderEyes = (eyeColor) => sleepy
      ? `<path d="M${cx - 12} ${cy - 26} q3.5 3 7 0 M${cx + 5} ${cy - 26} q3.5 3 7 0" fill="none" stroke="${eyeColor}" stroke-width="2" stroke-linecap="round"/>`
      : `<g class="ts-anim-blink" style="transform-origin:${cx}px ${cy - 27}px"><circle cx="${cx - 9}" cy="${cy - 27}" r="3.2" fill="${eyeColor}"/><circle cx="${cx - 8}" cy="${cy - 28.2}" r="1.2" fill="#FFF"/><circle cx="${cx + 9}" cy="${cy - 27}" r="3.2" fill="${eyeColor}"/><circle cx="${cx + 10}" cy="${cy - 28.2}" r="1.2" fill="#FFF"/></g>`;

    let headSvg = '';
    if (k === 'cat' || k === 'fox' || k === 'squirrel') {
      const fur = k === 'cat' ? '#E9C196' : (k === 'fox' ? '#E6834B' : '#C67A50');
      const innerEar = k === 'fox' ? '#FFF1DC' : '#F4B8A4';
      const stripes = k === 'cat'
        ? `<line x1="${cx - 4}" y1="${cy - 48}" x2="${cx - 4}" y2="${cy - 41}" stroke="#9B6B46" stroke-width="2.2" stroke-linecap="round"/><line x1="${cx}" y1="${cy - 49}" x2="${cx}" y2="${cy - 40}" stroke="#9B6B46" stroke-width="2.2" stroke-linecap="round"/><line x1="${cx + 4}" y1="${cy - 48}" x2="${cx + 4}" y2="${cy - 41}" stroke="#9B6B46" stroke-width="2.2" stroke-linecap="round"/>`
        : '';
      headSvg = `
        <polygon points="${cx - 25},${cy - 38} ${cx - 17},${cy - 64} ${cx - 4},${cy - 45}" fill="${fur}"/>
        <polygon points="${cx + 25},${cy - 38} ${cx + 17},${cy - 64} ${cx + 4},${cy - 45}" fill="${fur}"/>
        <polygon points="${cx - 20},${cy - 41} ${cx - 16},${cy - 56} ${cx - 8},${cy - 45}" fill="${innerEar}"/>
        <polygon points="${cx + 20},${cy - 41} ${cx + 16},${cy - 56} ${cx + 8},${cy - 45}" fill="${innerEar}"/>
        <ellipse cx="${cx}" cy="${cy - 26}" rx="27" ry="23" fill="${fur}"/>
        <ellipse cx="${cx - 8}" cy="${cy - 36}" rx="11" ry="6" fill="#FFFFFF" opacity="0.22"/>
        ${stripes}
        <ellipse cx="${cx}" cy="${cy - 18}" rx="17" ry="12" fill="#FFF8EE"/>
        ${renderEyes('#263B50')}
        <line x1="${cx - 28}" y1="${cy - 22}" x2="${cx - 18}" y2="${cy - 21}" stroke="#8C624A" stroke-width="1.2"/>
        <line x1="${cx - 27}" y1="${cy - 17}" x2="${cx - 18}" y2="${cy - 18}" stroke="#8C624A" stroke-width="1.2"/>
        <line x1="${cx + 28}" y1="${cy - 22}" x2="${cx + 18}" y2="${cy - 21}" stroke="#8C624A" stroke-width="1.2"/>
        <line x1="${cx + 27}" y1="${cy - 17}" x2="${cx + 18}" y2="${cy - 18}" stroke="#8C624A" stroke-width="1.2"/>
        <polygon points="${cx - 3.5},${cy - 22} ${cx + 3.5},${cy - 22} ${cx},${cy - 18}" fill="#C97368"/>
        <path d="M${cx - 5} ${cy - 15} q5 4 10 0" fill="none" stroke="#263B50" stroke-width="1.6" stroke-linecap="round"/>
      `;
    } else if (k === 'panda') {
      headSvg = `
        <circle cx="${cx - 21}" cy="${cy - 46}" r="9.5" fill="#263B50"/>
        <circle cx="${cx + 21}" cy="${cy - 46}" r="9.5" fill="#263B50"/>
        <ellipse cx="${cx}" cy="${cy - 26}" rx="27" ry="23" fill="url(#${uid}-white3d)" stroke="#DCD3C6" stroke-width="1.4"/>
        <ellipse cx="${cx - 10}" cy="${cy - 27}" rx="6.8" ry="5.2" transform="rotate(-18 ${cx - 10} ${cy - 27})" fill="#263B50"/>
        <ellipse cx="${cx + 10}" cy="${cy - 27}" rx="6.8" ry="5.2" transform="rotate(18 ${cx + 10} ${cy - 27})" fill="#263B50"/>
        <g class="ts-anim-blink" style="transform-origin:${cx}px ${cy - 27}px"><circle cx="${cx - 9}" cy="${cy - 27.5}" r="2" fill="#FFFFFF"/><circle cx="${cx + 9}" cy="${cy - 27.5}" r="2" fill="#FFFFFF"/></g>
        <circle cx="${cx - 16}" cy="${cy - 19}" r="3.6" fill="#F2AEBC" opacity="0.68"/>
        <circle cx="${cx + 16}" cy="${cy - 19}" r="3.6" fill="#F2AEBC" opacity="0.68"/>
        <circle cx="${cx + 13}" cy="${cy - 14}" r="1.8" fill="#263B50"/>
        <ellipse cx="${cx}" cy="${cy - 20}" rx="3.8" ry="2.4" fill="#263B50"/>
        <path d="M${cx - 4.5} ${cy - 15} q4.5 4 9 0" fill="none" stroke="#263B50" stroke-width="1.6" stroke-linecap="round"/>
      `;
    } else if (k === 'moon_rabbit') {
      headSvg = `
        <g class="ts-anim-ears" style="transform-origin:${cx}px ${cy - 46}px">
          <ellipse cx="${cx - 11}" cy="${cy - 60}" rx="6.8" ry="20" fill="url(#${uid}-white3d)" stroke="#D8CBE8" stroke-width="1.2"/>
          <ellipse cx="${cx + 11}" cy="${cy - 60}" rx="6.8" ry="20" fill="url(#${uid}-white3d)" stroke="#D8CBE8" stroke-width="1.2"/>
          <ellipse cx="${cx - 11}" cy="${cy - 60}" rx="3.2" ry="13" fill="#F4C2CE"/>
          <ellipse cx="${cx + 11}" cy="${cy - 60}" rx="3.2" ry="13" fill="#F4C2CE"/>
        </g>
        <ellipse cx="${cx}" cy="${cy - 26}" rx="25" ry="22" fill="url(#${uid}-white3d)" stroke="#D8CBE8" stroke-width="1.2"/>
        ${renderEyes('#4B3B75')}
        <circle cx="${cx - 16}" cy="${cy - 20}" r="3.8" fill="#F6B8C6" opacity="0.72"/>
        <circle cx="${cx + 16}" cy="${cy - 20}" r="3.8" fill="#F6B8C6" opacity="0.72"/>
        <path d="M${cx - 3.5} ${cy - 17} q3.5 3.5 7 0" fill="none" stroke="#4B3B75" stroke-width="1.6" stroke-linecap="round"/>
      `;
    } else if (k === 'crane' || k === 'phoenix') {
      const feather = k === 'crane' ? `url(#${uid}-white3d)` : '#F68E5F';
      const crest = k === 'crane' ? '#D64545' : '#FFD166';
      headSvg = `
        <path d="M${cx - 12} ${cy - 45} q6 -18 12 -6 q6 -18 12 6 Z" fill="${crest}"/>
        <ellipse cx="${cx}" cy="${cy - 26}" rx="25" ry="22" fill="${feather}" stroke="#E5D9C7" stroke-width="1.3"/>
        ${renderEyes('#263B50')}
        <polygon points="${cx - 6},${cy - 21} ${cx + 6},${cy - 21} ${cx},${cy - 13}" fill="url(#${uid}-gold3d)"/>
      `;
    } else if (k === 'dragon' || k === 'qilin') {
      const skin = k === 'dragon' ? '#8AC6B8' : '#7FDCC2';
      const horn = k === 'dragon' ? `url(#${uid}-gold3d)` : '#9DF3E4';
      headSvg = `
        <path d="M${cx - 14} ${cy - 43} l-8 -18 l5 3 l4 -6 l3 16 Z" fill="${horn}"/>
        <path d="M${cx + 14} ${cy - 43} l8 -18 l-5 3 l-4 -6 l-3 16 Z" fill="${horn}"/>
        <ellipse cx="${cx}" cy="${cy - 26}" rx="26" ry="22" fill="${skin}"/>
        <ellipse cx="${cx - 7}" cy="${cy - 36}" rx="10" ry="5" fill="#FFFFFF" opacity="0.25"/>
        <ellipse cx="${cx}" cy="${cy - 18}" rx="16" ry="10" fill="#EBF9F4"/>
        ${renderEyes('#1F3548')}
        <path d="M${cx - 5} ${cy - 16} q5 4 10 0" fill="none" stroke="#1F3548" stroke-width="1.6" stroke-linecap="round"/>
      `;
    } else {
      const hair = k === 'envoy' ? '#1C2C42' : '#2D2724';
      const hStyle = av.hairStyle || 'default';
      let headwear = '';
      let backHair = '';
      if (hStyle === 'twintail') {
        headwear = `<circle cx="${cx - 21}" cy="${cy - 43}" r="8.8" fill="${hair}"/><circle cx="${cx + 21}" cy="${cy - 43}" r="8.8" fill="${hair}"/><circle cx="${cx - 21}" cy="${cy - 43}" r="3.6" fill="#F497AE"/><circle cx="${cx + 21}" cy="${cy - 43}" r="3.6" fill="#F497AE"/>`;
      } else if (hStyle === 'long') {
        backHair = `<path d="M${cx - 24} ${cy - 24} Q${cx - 29} ${cy + 6} ${cx - 22} ${cy + 20} L${cx + 22} ${cy + 20} Q${cx + 29} ${cy + 6} ${cx + 24} ${cy - 24} Z" fill="${hair}"/>`;
        headwear = `<circle cx="${cx - 16}" cy="${cy - 42}" r="4.2" fill="#F9B4C4"/><circle cx="${cx - 16}" cy="${cy - 42}" r="1.8" fill="#FFF3B0"/>`;
      } else if (hStyle === 'highbun') {
        headwear = `<circle cx="${cx}" cy="${cy - 51}" r="9" fill="${hair}"/><line x1="${cx - 16}" y1="${cy - 54}" x2="${cx + 16}" y2="${cy - 48}" stroke="#E3B254" stroke-width="2.6" stroke-linecap="round"/><circle cx="${cx - 16}" cy="${cy - 54}" r="3.2" fill="#7CD4B2"/>`;
      } else if (hStyle === 'flower') {
        headwear = `<circle cx="${cx - 19}" cy="${cy - 43}" r="8.2" fill="${hair}"/><circle cx="${cx + 19}" cy="${cy - 43}" r="8.2" fill="${hair}"/><circle cx="${cx - 11}" cy="${cy - 47}" r="3.8" fill="#F48FB1"/><circle cx="${cx}" cy="${cy - 49}" r="4.2" fill="#FFD54F"/><circle cx="${cx + 11}" cy="${cy - 47}" r="3.8" fill="#F48FB1"/>`;
      } else if (k === 'champion') {
        headwear = `<rect x="${cx - 20}" y="${cy - 56}" width="40" height="14" rx="4" fill="#9E2B3B" stroke="#FFD86B" stroke-width="1.4"/><ellipse cx="${cx - 28}" cy="${cy - 49}" rx="12" ry="3.8" fill="url(#${uid}-gold3d)"/><ellipse cx="${cx + 28}" cy="${cy - 49}" rx="12" ry="3.8" fill="url(#${uid}-gold3d)"/><circle cx="${cx}" cy="${cy - 49}" r="3.5" fill="#FFD86B"/>`;
      } else if (k === 'envoy') {
        headwear = `<polygon points="${cx - 16},${cy - 47} ${cx - 8},${cy - 62} ${cx},${cy - 52} ${cx + 8},${cy - 62} ${cx + 16},${cy - 47}" fill="url(#${uid}-gold3d)" stroke="#B67628" stroke-width="1.2"/><circle cx="${cx}" cy="${cy - 57}" r="3.5" fill="#34D399"/>`;
      } else if (k === 'human_f' || k === 'plum_girl') {
        headwear = `<circle cx="${cx - 20}" cy="${cy - 43}" r="8.5" fill="${hair}"/><circle cx="${cx + 20}" cy="${cy - 43}" r="8.5" fill="${hair}"/>${k === 'plum_girl' ? `<circle cx="${cx - 20}" cy="${cy - 43}" r="4.2" fill="#F29CB0"/><circle cx="${cx + 20}" cy="${cy - 43}" r="4.2" fill="#F29CB0"/><circle cx="${cx - 14}" cy="${cy - 48}" r="3" fill="#FFD6E0"/>` : `<line x1="${cx - 30}" y1="${cy - 45}" x2="${cx - 10}" y2="${cy - 40}" stroke="#C98268" stroke-width="2.6"/><circle cx="${cx - 30}" cy="${cy - 45}" r="3.4" fill="url(#${uid}-gold3d)"/>`}`;
      } else if (k === 'human_m') {
        headwear = `<circle cx="${cx}" cy="${cy - 50}" r="8" fill="${hair}"/><path d="M${cx + 5} ${cy - 50} q10 2 14 14" fill="none" stroke="#C98268" stroke-width="2.4" stroke-linecap="round"/>`;
      }
      const glasses = k === 'modern'
        ? `<circle cx="${cx - 8.5}" cy="${cy - 26}" r="5.8" fill="rgba(255,255,255,0.22)" stroke="#263B50" stroke-width="1.5"/><circle cx="${cx + 8.5}" cy="${cy - 26}" r="5.8" fill="rgba(255,255,255,0.22)" stroke="#263B50" stroke-width="1.5"/><line x1="${cx - 2.7}" y1="${cy - 26}" x2="${cx + 2.7}" y2="${cy - 26}" stroke="#263B50" stroke-width="1.4"/>`
        : '';
      headSvg = `
        ${backHair}
        ${headwear}
        <circle cx="${cx}" cy="${cy - 26}" r="22.5" fill="url(#${uid}-skin)"/>
        <path d="M${cx - 23} ${cy - 28} q0 -21 23 -21 q23 0 23 21 q-8 -9 -23 -9 q-15 0 -23 9z" fill="${hair}"/>
        <path d="M${cx - 12} ${cy - 43} q8 -4 16 -2" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.22"/>
        ${renderEyes('#263B50')}
        ${glasses}
        <circle cx="${cx - 14.5}" cy="${cy - 19.5}" r="3.4" fill="#E89A8C" opacity="0.68"/>
        <circle cx="${cx + 14.5}" cy="${cy - 19.5}" r="3.4" fill="#E89A8C" opacity="0.68"/>
        <path d="M${cx - 4.5} ${cy - 15.5} q4.5 4.2 9 0" fill="none" stroke="#8C4F43" stroke-width="1.7" stroke-linecap="round"/>
      `;
    }

    const sleepyZ = sleepy ? `<text x="${cx + 24}" y="${cy - 54}" fill="#8C99A8" font-size="13" font-weight="700" class="ts-anim-float">Zzz</text>` : '';

    return `
      <g class="ts-char-root" filter="url(#${uid}-shadow)">
        ${auraLayer}
        <g class="ts-anim-breathe" style="transform-origin:${cx}px ${cy + 28}px">
          ${backAccessory}
          ${bodySvg}
          ${headSvg}
          ${sleepyZ}
        </g>
      </g>
    `;
  }

  function renderCharacterCardSvg(ch) {
    const uid = 'ch_' + ch.id;
    return `<svg class="ts-card-art-svg" viewBox="0 0 160 144" aria-hidden="true">${sharedDefs(uid)}${renderCharacterArt(ch, 80, 96, uid, false)}</svg>`;
  }

  /* ============================================================
     2. 4 SOFT-3D ANIMATED PETS
     ============================================================ */
  function renderPetArt(petId, cx = 60, cy = 58, uid = 'g') {
    if (petId === 'calico_cat') {
      return `
        <g filter="url(#${uid}-shadow)" class="ts-anim-breathe" style="transform-origin:${cx}px ${cy + 16}px">
          <ellipse cx="${cx}" cy="${cy + 27}" rx="25" ry="5" fill="#1E2B3A" opacity="0.14"/>
          <path d="M${cx + 18} ${cy + 14} q14 -8 9 -22" fill="none" stroke="#D98856" stroke-width="4.2" stroke-linecap="round" class="ts-anim-sway"/>
          <ellipse cx="${cx}" cy="${cy + 14}" rx="24" ry="15" fill="url(#${uid}-white3d)" stroke="#D8C8B4" stroke-width="1.3"/>
          <ellipse cx="${cx + 8}" cy="${cy + 11}" rx="10" ry="7" fill="#D98856"/>
          <ellipse cx="${cx - 6}" cy="${cy + 16}" rx="6" ry="4" fill="#263B50"/>
          <circle cx="${cx - 11}" cy="${cy + 3}" r="13" fill="url(#${uid}-white3d)" stroke="#D8C8B4" stroke-width="1.2"/>
          <polygon points="${cx - 22},${cy - 4} ${cx - 18},${cy - 16} ${cx - 10},${cy - 7}" fill="#D98856"/>
          <polygon points="${cx},${cy - 4} ${cx - 4},${cy - 16} ${cx - 10},${cy - 7}" fill="#263B50"/>
          <path d="M${cx - 16} ${cy + 3} q2.5 -2.5 5 0 M${cx - 8} ${cy + 3} q2.5 -2.5 5 0" fill="none" stroke="#263B50" stroke-width="1.7" stroke-linecap="round"/>
          <circle cx="${cx - 11}" cy="${cy + 7}" r="1.6" fill="#D97B84"/>
          <text x="${cx + 16}" y="${cy - 14}" fill="#9B8A76" font-size="11" font-weight="700" class="ts-anim-float">Zzz</text>
        </g>
      `;
    }
    if (petId === 'jade_rabbit') {
      return `
        <g filter="url(#${uid}-shadow)" class="ts-anim-hop" style="transform-origin:${cx}px ${cy + 20}px">
          <ellipse cx="${cx}" cy="${cy + 28}" rx="20" ry="4.5" fill="#1E2B3A" opacity="0.14"/>
          <circle cx="${cx + 18}" cy="${cy + 16}" r="6" fill="url(#${uid}-white3d)" stroke="#D4DDD2" stroke-width="1.2"/>
          <ellipse cx="${cx}" cy="${cy + 14}" rx="19" ry="15" fill="url(#${uid}-white3d)" stroke="#D4DDD2" stroke-width="1.3"/>
          <g class="ts-anim-ears" style="transform-origin:${cx - 5}px ${cy - 8}px">
            <ellipse cx="${cx - 10}" cy="${cy - 22}" rx="4.2" ry="13" fill="url(#${uid}-white3d)" stroke="#D4DDD2" stroke-width="1.2"/>
            <ellipse cx="${cx - 1}" cy="${cy - 21}" rx="4.2" ry="12.5" fill="url(#${uid}-white3d)" stroke="#D4DDD2" stroke-width="1.2"/>
            <ellipse cx="${cx - 10}" cy="${cy - 22}" rx="2" ry="8" fill="#F4C2CE"/>
            <ellipse cx="${cx - 1}" cy="${cy - 21}" rx="2" ry="8" fill="#F4C2CE"/>
          </g>
          <circle cx="${cx - 5}" cy="${cy - 2}" r="13" fill="url(#${uid}-white3d)" stroke="#D4DDD2" stroke-width="1.2"/>
          <circle cx="${cx - 9}" cy="${cy - 3}" r="2.2" fill="#C97A84"/>
          <circle cx="${cx - 2}" cy="${cy - 3}" r="2.2" fill="#C97A84"/>
          <circle cx="${cx - 12}" cy="${cy + 1}" r="2.5" fill="#F4B8C6" opacity="0.72"/>
          <path d="M${cx - 7} ${cy + 2} q2 2.5 4 0" fill="none" stroke="#8C5A62" stroke-width="1.3" stroke-linecap="round"/>
        </g>
      `;
    }
    if (petId === 'mini_panda') {
      return `
        <g filter="url(#${uid}-shadow)" class="ts-anim-sway-slow" style="transform-origin:${cx}px ${cy + 24}px">
          <ellipse cx="${cx}" cy="${cy + 29}" rx="22" ry="5" fill="#1E2B3A" opacity="0.14"/>
          <ellipse cx="${cx}" cy="${cy + 14}" rx="20" ry="16" fill="url(#${uid}-white3d)" stroke="#D4CFC4" stroke-width="1.3"/>
          <ellipse cx="${cx}" cy="${cy + 12}" rx="20" ry="7" fill="#263B50"/>
          <circle cx="${cx - 13}" cy="${cy - 12}" r="5.5" fill="#263B50"/>
          <circle cx="${cx + 13}" cy="${cy - 12}" r="5.5" fill="#263B50"/>
          <circle cx="${cx}" cy="${cy - 2}" r="14.5" fill="url(#${uid}-white3d)" stroke="#D4CFC4" stroke-width="1.2"/>
          <circle cx="${cx - 5.5}" cy="${cy - 3}" r="3.8" fill="#263B50"/><circle cx="${cx - 5}" cy="${cy - 3.6}" r="1.2" fill="#FFF"/>
          <circle cx="${cx + 5.5}" cy="${cy - 3}" r="3.8" fill="#263B50"/><circle cx="${cx + 6}" cy="${cy - 3.6}" r="1.2" fill="#FFF"/>
          <circle cx="${cx - 10}" cy="${cy + 2}" r="2.6" fill="#F2AEBC" opacity="0.65"/>
          <circle cx="${cx + 10}" cy="${cy + 2}" r="2.6" fill="#F2AEBC" opacity="0.65"/>
          <line x1="${cx + 13}" y1="${cy + 18}" x2="${cx + 22}" y2="${cy - 14}" stroke="#5D8A64" stroke-width="3.6" stroke-linecap="round"/>
          <ellipse cx="${cx + 24}" cy="${cy - 8}" rx="7" ry="3" transform="rotate(-24 ${cx + 24} ${cy - 8})" fill="#7EA87B"/>
        </g>
      `;
    }
    return `
      <g filter="url(#${uid}-shadow)">
        <ellipse cx="${cx}" cy="${cy + 28}" rx="26" ry="5" fill="#1E2B3A" opacity="0.16"/>
        <ellipse cx="${cx}" cy="${cy + 14}" rx="28" ry="16" fill="#5D8C8F" stroke="#396063" stroke-width="1.6"/>
        <ellipse cx="${cx - 10}" cy="${cy + 15}" rx="8" ry="4" fill="#FFFFFF" opacity="0.22"/>
        <ellipse cx="${cx}" cy="${cy + 5}" rx="24" ry="9" fill="#BBE5E5"/>
        <ellipse cx="${cx}" cy="${cy + 5}" rx="17" ry="5.5" fill="none" stroke="#FFFFFF" stroke-width="1.2" opacity="0.78" class="ts-anim-pulse"/>
        <g class="ts-anim-spin-slow" style="transform-origin:${cx}px ${cy + 5}px">
          <path d="M${cx - 13} ${cy + 4} q7 -6 14 0 q-5 5 -14 0z" fill="#E86A42"/>
          <path d="M${cx + 2} ${cy + 6} q6 -4 11 1 q-5 4 -11 -1z" fill="#F4B942"/>
        </g>
      </g>
    `;
  }

  function renderPetCardSvg(petId) {
    const uid = 'pet_' + petId;
    return `<svg class="ts-card-art-svg" viewBox="0 0 120 96" aria-hidden="true">${sharedDefs(uid)}${renderPetArt(petId, 60, 56, uid)}</svg>`;
  }

  /* ============================================================
     3. 20 SOFT-3D ANIMATED DECOR ITEM PREVIEWS
     ============================================================ */
  function renderDecorInner(itemId, uid = 'g') {
    switch (itemId) {
      case 'light_1':
        return `<ellipse cx="60" cy="40" rx="28" ry="28" fill="#F4A261" opacity="0.24" class="ts-anim-pulse"/><ellipse cx="60" cy="83" rx="18" ry="4" fill="#1E2B3A" opacity="0.18"/><rect x="46" y="76" width="28" height="7" rx="3" fill="#8C6239"/><rect x="52" y="46" width="16" height="30" rx="3" fill="url(#${uid}-white3d)" stroke="#D9C8B2" stroke-width="1.4"/><ellipse cx="60" cy="38" rx="6" ry="10" fill="#F4A261" class="ts-anim-flicker"/><ellipse cx="60" cy="40" rx="3" ry="5.5" fill="#FFF3B0"/>`;
      case 'light_2':
        return `<g class="ts-anim-sway-slow" style="transform-origin:60px 8px" filter="url(#${uid}-shadow)"><circle cx="60" cy="48" r="36" fill="#F4A261" opacity="0.24" class="ts-anim-pulse"/><line x1="60" y1="6" x2="60" y2="22" stroke="#6E442B" stroke-width="2.2"/><ellipse cx="60" cy="46" rx="22" ry="24" fill="#D96248" stroke="#A63D2A" stroke-width="1.4"/><ellipse cx="53" cy="40" rx="8" ry="14" fill="#FFE8A3" opacity="0.28"/><rect x="50" y="21" width="20" height="5" rx="2" fill="#263B50"/><rect x="50" y="68" width="20" height="5" rx="2" fill="#263B50"/><line x1="60" y1="73" x2="60" y2="88" stroke="#E2A455" stroke-width="3"/></g>`;
      case 'light_3':
        return `<g class="ts-anim-sway-slow" style="transform-origin:60px 6px" filter="url(#${uid}-shadow)"><circle cx="60" cy="48" r="39" fill="#FFD166" opacity="0.28" class="ts-anim-pulse"/><line x1="60" y1="4" x2="60" y2="18" stroke="#D49A2A" stroke-width="2.5"/><polygon points="36,22 84,22 76,68 44,68" fill="#FDE9B0" stroke="#9B621D" stroke-width="2.8"/><line x1="60" y1="22" x2="60" y2="68" stroke="#B67628" stroke-width="1.6"/><line x1="40" y1="45" x2="80" y2="45" stroke="#B67628" stroke-width="1.6"/><line x1="60" y1="68" x2="60" y2="88" stroke="#D49A2A" stroke-width="3.2"/></g>`;
      case 'tea_1':
        return `<ellipse cx="60" cy="77" rx="26" ry="6" fill="#1E2B3A" opacity="0.16"/><rect x="44" y="48" width="32" height="27" rx="8" fill="url(#${uid}-white3d)" stroke="#A98C6C" stroke-width="1.8"/><rect x="49" y="53" width="6" height="16" rx="3" fill="#FFF" opacity="0.5"/><path d="M54 42 q5 -8 0 -16 M64 42 q5 -8 0 -16" fill="none" stroke="#C6B49E" stroke-width="2" stroke-linecap="round" class="ts-anim-steam"/>`;
      case 'tea_2':
        return `<g filter="url(#${uid}-shadow)"><ellipse cx="52" cy="60" rx="20" ry="15" fill="#8C4F3B"/><ellipse cx="46" cy="54" rx="7" ry="4" fill="#FFFFFF" opacity="0.22"/><path d="M72 56 q12 -6 9 8 q-3 7 -10 4" fill="none" stroke="#8C4F3B" stroke-width="3.6"/><path d="M32 60 l-12 -10" stroke="#8C4F3B" stroke-width="4" stroke-linecap="round"/><circle cx="52" cy="44" r="4.5" fill="#8C4F3B"/><rect x="82" y="60" width="18" height="14" rx="4" fill="url(#${uid}-white3d)" stroke="#B89B7C" stroke-width="1.4"/><path d="M50 36 q5 -9 0 -18 M60 38 q4 -8 0 -15" fill="none" stroke="#C9B7A2" stroke-width="2" stroke-linecap="round" class="ts-anim-steam"/></g>`;
      case 'tea_3':
        return `<g filter="url(#${uid}-shadow)"><rect x="14" y="70" width="92" height="10" rx="3" fill="#6E442B" stroke="#D49A2A" stroke-width="1.4"/><ellipse cx="44" cy="56" rx="18" ry="14" fill="#5D8C85" stroke="#D49A2A" stroke-width="1.5"/><ellipse cx="38" cy="51" rx="6" ry="3.5" fill="#FFF" opacity="0.28"/><rect x="68" y="56" width="15" height="13" rx="4" fill="#E6F4F1" stroke="#5D8C85" stroke-width="1.2"/><circle cx="94" cy="62" r="9" fill="url(#${uid}-gold3d)" stroke="#A66B22" stroke-width="1.4"/><path d="M44 38 q4 -8 0 -16" fill="none" stroke="#A8C7C2" stroke-width="2" class="ts-anim-steam"/><path d="M96 34 l2 -5 2 5 5 2 -5 2 -2 5 -2 -5 -5 -2z" fill="#FFE07D" class="ts-anim-pulse"/></g>`;
      case 'desk_1':
        return `<g filter="url(#${uid}-shadow)"><ellipse cx="60" cy="60" rx="34" ry="15" fill="#2A333D" stroke="#546578" stroke-width="2"/><ellipse cx="60" cy="58" rx="21" ry="8" fill="#14191F"/><rect x="76" y="42" width="10" height="26" rx="2" transform="rotate(24 76 42)" fill="#1F2730" stroke="#7A8A9C" stroke-width="1"/></g>`;
      case 'desk_2':
        return `<g filter="url(#${uid}-shadow)"><rect x="24" y="24" width="72" height="6" rx="3" fill="#6E442B"/><rect x="30" y="30" width="6" height="50" fill="#6E442B"/><rect x="84" y="30" width="6" height="50" fill="#6E442B"/><rect x="20" y="76" width="80" height="8" rx="3" fill="#52311E"/><line x1="46" y1="30" x2="46" y2="62" stroke="#C9A26B" stroke-width="3.5"/><polygon points="43,62 49,62 46,72" fill="#263B50"/><line x1="60" y1="30" x2="60" y2="65" stroke="#C9A26B" stroke-width="3.5"/><polygon points="57,65 63,65 60,75" fill="#263B50"/><line x1="74" y1="30" x2="74" y2="60" stroke="#C9A26B" stroke-width="3.5"/><polygon points="71,60 77,60 74,70" fill="#263B50"/></g>`;
      case 'desk_3':
        return `<g filter="url(#${uid}-shadow)"><rect x="16" y="54" width="46" height="24" rx="3" fill="url(#${uid}-white3d)" stroke="#C9B79E" stroke-width="1.5"/><ellipse cx="86" cy="68" rx="20" ry="9" fill="#263B50"/><rect x="24" y="22" width="52" height="5" rx="2" fill="#6E442B"/><line x1="38" y1="27" x2="38" y2="50" stroke="#C9A26B" stroke-width="3"/><line x1="56" y1="27" x2="56" y2="50" stroke="#C9A26B" stroke-width="3"/><rect x="24" y="60" width="12" height="12" rx="2" fill="#C94A3E"/></g>`;
      case 'desk_4':
        return `<g filter="url(#${uid}-shadow)"><circle cx="60" cy="54" r="36" fill="#FFE07D" opacity="0.24" class="ts-anim-pulse"/><ellipse cx="60" cy="60" rx="38" ry="17" fill="#26221F" stroke="url(#${uid}-gold3d)" stroke-width="3"/><ellipse cx="60" cy="58" rx="22" ry="9" fill="#12161C"/><path d="M30 48 q14 -14 30 -8 q16 -6 30 8" fill="none" stroke="#FFE07D" stroke-width="3" stroke-linecap="round"/><path d="M60 22 l3 -7 3 7 7 3 -7 3 -3 7 -3 -7 -7 -3z" fill="#FFE07D" class="ts-anim-pulse"/></g>`;
      case 'shelf_1':
        return `<g filter="url(#${uid}-shadow)"><rect x="24" y="14" width="72" height="72" rx="5" fill="#B78C65" stroke="#7E5636" stroke-width="2.2"/><rect x="30" y="20" width="60" height="26" fill="#FAF6EE"/><rect x="30" y="52" width="60" height="26" fill="#FAF6EE"/><rect x="36" y="26" width="10" height="20" fill="#263B50"/><rect x="48" y="28" width="10" height="18" fill="#C98268"/><rect x="60" y="24" width="10" height="22" fill="#6F8E72"/></g>`;
      case 'shelf_2':
        return `<g filter="url(#${uid}-shadow)"><rect x="20" y="10" width="80" height="78" rx="5" fill="#7D5438" stroke="#4F321E" stroke-width="2.2"/><rect x="26" y="16" width="68" height="20" fill="#EFE4D2"/><rect x="26" y="40" width="68" height="20" fill="#EFE4D2"/><rect x="26" y="64" width="68" height="18" fill="#EFE4D2"/><rect x="30" y="20" width="9" height="16" fill="#263B50"/><rect x="41" y="18" width="9" height="18" fill="#3B5B78"/><rect x="52" y="21" width="9" height="15" fill="#A94A3E"/><rect x="66" y="44" width="22" height="14" fill="#4E6F88"/><circle cx="44" cy="51" r="7" fill="#C98268"/></g>`;
      case 'shelf_3':
        return `<g filter="url(#${uid}-shadow)"><rect x="18" y="10" width="84" height="78" rx="6" fill="#5D3A24" stroke="url(#${uid}-gold3d)" stroke-width="2.4"/><rect x="24" y="16" width="72" height="22" fill="#FAF2E4"/><rect x="24" y="43" width="72" height="20" fill="#FAF2E4"/><rect x="24" y="68" width="72" height="14" fill="#FAF2E4"/><ellipse cx="42" cy="30" rx="9" ry="10" fill="#E6EEF7" stroke="#4D739B" stroke-width="2"/><rect x="62" y="20" width="8" height="18" fill="#263B50"/><rect x="72" y="22" width="8" height="16" fill="#9E2B3B"/><rect x="30" y="48" width="34" height="12" rx="4" fill="url(#${uid}-gold3d)"/><circle cx="80" cy="53" r="8" fill="#7EA89E"/></g>`;
      case 'plant_1':
        return `<g class="ts-anim-sway-slow" style="transform-origin:60px 84px" filter="url(#${uid}-shadow)"><rect x="44" y="54" width="32" height="32" rx="7" fill="url(#${uid}-white3d)" stroke="#BFCBB9" stroke-width="1.8"/><line x1="54" y1="54" x2="48" y2="16" stroke="#5D8464" stroke-width="4.2"/><line x1="64" y1="54" x2="72" y2="12" stroke="#6F9A76" stroke-width="4.2"/><ellipse cx="42" cy="30" rx="11" ry="4" transform="rotate(-24 42 30)" fill="#6F9A76"/><ellipse cx="78" cy="24" rx="11" ry="4" transform="rotate(20 78 24)" fill="#5D8464"/></g>`;
      case 'plant_2':
        return `<g class="ts-anim-sway-slow" style="transform-origin:60px 84px" filter="url(#${uid}-shadow)"><ellipse cx="60" cy="68" rx="19" ry="19" fill="#7EA89E" stroke="#4E786E" stroke-width="1.8"/><ellipse cx="54" cy="62" rx="6" ry="9" fill="#FFF" opacity="0.26"/><path d="M60 52 q-9 -24 10 -44 M56 34 l-20 -12 M64 26 l18 -10" fill="none" stroke="#644937" stroke-width="3.6" stroke-linecap="round"/><g fill="#E67A92"><circle cx="36" cy="22" r="6.5"/><circle cx="70" cy="12" r="7"/><circle cx="82" cy="18" r="6"/><circle cx="52" cy="20" r="5.5"/></g></g>`;
      case 'plant_3':
        return `<g filter="url(#${uid}-shadow)"><rect x="32" y="64" width="56" height="22" rx="5" fill="#8C593F" stroke="#5D3A24" stroke-width="1.5"/><path d="M60 64 q-16 -22 8 -42" fill="none" stroke="#5B3F2E" stroke-width="7" stroke-linecap="round"/><ellipse cx="46" cy="34" rx="20" ry="10" fill="#4E7855"/><ellipse cx="74" cy="26" rx="22" ry="11" fill="#5D8A64"/><ellipse cx="58" cy="16" rx="18" ry="9" fill="#6D9B74"/></g>`;
      case 'plant_4':
        return `<g class="ts-anim-sway-slow" style="transform-origin:60px 86px" filter="url(#${uid}-shadow)"><rect x="38" y="64" width="44" height="22" rx="6" fill="#A65E46" stroke="url(#${uid}-gold3d)" stroke-width="1.6"/><path d="M60 64 q-6 -22 4 -46 M58 46 l-22 -14 M62 38 l20 -12" fill="none" stroke="#5D3E2E" stroke-width="5.5" stroke-linecap="round"/><g fill="#F08CA2"><circle cx="36" cy="32" r="13"/><circle cx="62" cy="18" r="15"/><circle cx="84" cy="28" r="13"/><circle cx="50" cy="28" r="11"/></g><g fill="#FFE4EB"><circle cx="36" cy="32" r="4.5"/><circle cx="62" cy="18" r="5"/><circle cx="84" cy="28" r="4.5"/></g><circle cx="28" cy="54" r="3" fill="#F29CB0" class="ts-anim-float"/><circle cx="92" cy="48" r="3" fill="#F29CB0" class="ts-anim-float"/></g>`;
      case 'window_1':
        return `<g class="ts-anim-sway" style="transform-origin:60px 8px" filter="url(#${uid}-shadow)"><line x1="60" y1="6" x2="60" y2="24" stroke="#8C6239" stroke-width="2"/><rect x="44" y="24" width="32" height="7" rx="3" fill="#A9B9A1" stroke="#5D8464" stroke-width="1.2"/><line x1="50" y1="31" x2="50" y2="62" stroke="#6F9A76" stroke-width="3.5"/><line x1="60" y1="31" x2="60" y2="68" stroke="#6F9A76" stroke-width="3.5"/><line x1="70" y1="31" x2="70" y2="58" stroke="#6F9A76" stroke-width="3.5"/><rect x="55" y="68" width="10" height="16" rx="2" fill="#C98268"/></g>`;
      case 'window_2':
        return `<circle cx="60" cy="48" r="36" fill="#233652" stroke="#8C6239" stroke-width="3"/><circle cx="72" cy="42" r="15" fill="#FFF3C4" class="ts-anim-pulse"/><rect x="26" y="14" width="68" height="18" fill="#B59B72" opacity="0.82"/>`;
      case 'window_3':
        return `<circle cx="60" cy="48" r="36" fill="#142238" stroke="#D49A2A" stroke-width="3"/><circle cx="74" cy="32" r="11" fill="#FFE8A3"/><g class="ts-anim-float"><rect x="38" y="54" width="12" height="14" rx="3" fill="#F4A261"/><rect x="56" y="60" width="11" height="13" rx="3" fill="#FFD166"/><rect x="74" y="56" width="12" height="14" rx="3" fill="#F28482"/></g>`;
      default:
        return `<circle cx="60" cy="48" r="24" fill="#E5D9C7"/>`;
    }
  }

  function renderDecorCardSvg(itemId) {
    const uid = 'dec_' + itemId;
    return `<svg class="ts-card-art-svg" viewBox="0 0 120 96" aria-hidden="true">${sharedDefs(uid)}${renderDecorInner(itemId, uid)}</svg>`;
  }

  /* ============================================================
     4. ANIMATED WALKING GUEST FIGURES (ARRIVING / WAITING / LEAVING)
     ============================================================ */
  function renderGuestFigure(g, x, y, opts = {}) {
    const color = g.color || '#4E79A7';
    const hair = g.hair || '#2D2724';
    const hat = g.hat || 'cap';
    const holdingScroll = Boolean(opts.holdingScroll);
    const bubble = opts.bubble || '';

    let hatSvg = '';
    if (hat === 'cap') {
      hatSvg = `<path d="M${x - 16} ${y - 34} q16 -12 32 0 Z" fill="${color}"/><rect x="${x - 4}" y="${y - 35}" width="22" height="4" rx="2" fill="${color}"/>`;
    } else if (hat === 'bun' || hat === 'flower') {
      hatSvg = `<circle cx="${x}" cy="${y - 45}" r="7" fill="${hair}"/>${hat === 'flower' ? `<circle cx="${x + 7}" cy="${y - 43}" r="4.5" fill="#F29CB0"/>` : ''}`;
    } else if (hat === 'twintail') {
      hatSvg = `<circle cx="${x - 17}" cy="${y - 36}" r="6.5" fill="${hair}"/><circle cx="${x + 17}" cy="${y - 36}" r="6.5" fill="${hair}"/><circle cx="${x - 14}" cy="${y - 38}" r="3" fill="#E87A90"/><circle cx="${x + 14}" cy="${y - 38}" r="3" fill="#E87A90"/>`;
    } else if (hat === 'straw') {
      hatSvg = `<ellipse cx="${x}" cy="${y - 37}" rx="23" ry="5" fill="#E2C07D" stroke="#A68242" stroke-width="1.2"/><path d="M${x - 12} ${y - 38} q12 -14 24 0 Z" fill="#E2C07D"/>`;
    } else if (hat === 'scholar') {
      hatSvg = `<rect x="${x - 12}" y="${y - 48}" width="24" height="11" rx="3" fill="#263B50"/><line x1="${x - 12}" y1="${y - 40}" x2="${x + 12}" y2="${y - 40}" stroke="#E2A455" stroke-width="2"/>`;
    } else if (hat === 'beret') {
      hatSvg = `<ellipse cx="${x + 2}" cy="${y - 41}" rx="17" ry="6" fill="#6E4438"/>`;
    }

    const scrollSvg = holdingScroll
      ? `<g transform="rotate(-14 ${x + 18} ${y + 6})"><rect x="${x + 14}" y="${y - 4}" width="18" height="7" rx="3" fill="#FAF2E4" stroke="#C94A3E" stroke-width="1.4"/><line x1="${x + 23}" y1="${y - 4}" x2="${x + 23}" y2="${y + 3}" stroke="#C94A3E" stroke-width="2.5"/></g>`
      : '';

    const bubbleSvg = bubble
      ? `<g class="ts-anim-float"><rect x="${x - 24}" y="${y - 74}" width="48" height="22" rx="11" fill="#FFFFFF" stroke="#C98268" stroke-width="1.5"/><text x="${x}" y="${y - 59}" text-anchor="middle" fill="#263B50" font-size="11" font-weight="700">${esc(bubble)}</text></g>`
      : '';

    return `
      <g filter="url(#stage-shadow)">
        <ellipse cx="${x}" cy="${y + 30}" rx="17" ry="4.5" fill="#1E2B3A" opacity="0.22"/>
        <!-- Body -->
        <path d="M${x - 18} ${y + 28} Q${x - 17} ${y - 8} ${x} ${y - 8} Q${x + 17} ${y - 8} ${x + 18} ${y + 28} Z" fill="${color}"/>
        <path d="M${x - 6} ${y - 7} L${x} ${y + 7} L${x + 6} ${y - 7}" fill="none" stroke="#FAF6EE" stroke-width="2.2"/>
        ${scrollSvg}
        <!-- Head -->
        <circle cx="${x}" cy="${y - 24}" r="16" fill="url(#stage-skin)"/>
        <path d="M${x - 16} ${y - 26} q0 -15 16 -15 q16 0 16 15 q-6 -6 -16 -6 q-10 0 -16 6z" fill="${hair}"/>
        ${hatSvg}
        <circle cx="${x - 5.5}" cy="${y - 24}" r="2" fill="#263B50"/>
        <circle cx="${x + 5.5}" cy="${y - 24}" r="2" fill="#263B50"/>
        <path d="M${x - 3} ${y - 17} q3 3 6 0" fill="none" stroke="#8C4F43" stroke-width="1.4" stroke-linecap="round"/>
        ${bubbleSvg}
      </g>
    `;
  }

  /* ============================================================
     5. FULL PANORAMIC SOFT-3D GAME STAGE (960 x 484)
     ============================================================ */
  function renderShopScene(shop, h, stageState = {}) {
    const t = h.theme;
    const eq = shop.equippedItems || {};
    const lv = h.levelObj.level;
    const dustLevel = Number(stageState.dustLevel) || 0;
    const activeGuest = stageState.activeGuest || null;
    const guestPhase = stageState.guestPhase || 'idle'; // 'idle' | 'arriving' | 'leaving'
    const cfg = window.TCN.data.shopConfig;

    // 5-stage growing Plum Blossom tree by circular window
    const stage = h.passedPct >= 80 ? 5 : (h.passedPct >= 55 ? 4 : (h.passedPct >= 30 ? 3 : (h.passedPct >= 10 ? 2 : 1)));
    let windowPlant = `<rect x="720" y="274" width="48" height="26" rx="5" fill="#B67257"/><rect x="715" y="268" width="58" height="8" rx="3" fill="#C98268"/>`;
    if (stage === 1) {
      windowPlant += `<path d="M744 268 q-4 -14 -12 -18 M744 268 q5 -12 13 -16" fill="none" stroke="#6F9A6E" stroke-width="3.2" stroke-linecap="round"/>`;
    } else if (stage === 2) {
      windowPlant += `<path d="M744 268 v-34 M744 252 l-14 -12 M744 246 l14 -10" fill="none" stroke="#6E523F" stroke-width="3.8" stroke-linecap="round"/><circle cx="730" cy="238" r="7" fill="#7EA87B"/><circle cx="758" cy="234" r="7" fill="#7EA87B"/><circle cx="744" cy="230" r="8" fill="#7EA87B"/>`;
    } else if (stage === 3) {
      windowPlant += `<path d="M744 268 q-5 -28 4 -54 M743 248 l-20 -15 M746 234 l20 -14" fill="none" stroke="#6E523F" stroke-width="4.2" stroke-linecap="round"/><circle cx="722" cy="232" r="8" fill="#7EA87B"/><circle cx="766" cy="218" r="8" fill="#7EA87B"/><circle cx="748" cy="212" r="9" fill="#7EA87B"/><circle cx="736" cy="220" r="5.5" fill="#E89AA8"/>`;
    } else if (stage === 4) {
      windowPlant += `<path d="M744 268 q-7 -34 5 -66 M742 246 l-26 -18 M747 230 l25 -17 M746 216 l-18 -14" fill="none" stroke="#644937" stroke-width="4.8" stroke-linecap="round"/><g fill="#E68A9E"><circle cx="716" cy="226" r="7.5"/><circle cx="772" cy="212" r="7.5"/><circle cx="728" cy="202" r="6.5"/><circle cx="750" cy="200" r="8"/></g>`;
    } else {
      windowPlant += `<path d="M744 268 q-7 -36 6 -72 M742 244 l-30 -20 M747 230 l28 -18 M747 212 l-22 -16 M749 208 l20 -12" fill="none" stroke="#5B4030" stroke-width="5" stroke-linecap="round"/><g fill="#E67A92"><circle cx="710" cy="222" r="8.5"/><circle cx="776" cy="210" r="8.5"/><circle cx="724" cy="196" r="7.5"/><circle cx="750" cy="192" r="9"/><circle cx="768" cy="196" r="7"/></g><g fill="#FFE4EA"><circle cx="710" cy="222" r="3"/><circle cx="750" cy="192" r="3.4"/><circle cx="776" cy="210" r="3"/></g>`;
    }

    let winDecor = '';
    if (eq.window === 'window_1') {
      winDecor = `<g class="ts-anim-sway" style="transform-origin:704px 134px"><line x1="704" y1="134" x2="704" y2="156" stroke="#8C6239" stroke-width="2"/><rect x="695" y="156" width="18" height="6" rx="2" fill="#A9B9A1"/><line x1="699" y1="162" x2="699" y2="188" stroke="#7A9471" stroke-width="3"/><line x1="704" y1="162" x2="704" y2="194" stroke="#7A9471" stroke-width="3"/><line x1="709" y1="162" x2="709" y2="184" stroke="#7A9471" stroke-width="3"/><rect x="700" y="194" width="8" height="12" rx="1.5" fill="#C98268"/></g>`;
    } else if (eq.window === 'window_2') {
      winDecor = `<circle cx="772" cy="170" r="24" fill="#FFF3C4" opacity="0.92" class="ts-anim-pulse"/><rect x="664" y="122" width="160" height="24" fill="#B59B72" opacity="0.75"/>`;
    } else if (eq.window === 'window_3') {
      winDecor = `<rect x="660" y="120" width="170" height="170" fill="#15243D" opacity="0.82"/><circle cx="778" cy="162" r="18" fill="#FFE8A3" class="ts-anim-pulse"/><g class="ts-anim-float"><rect x="692" y="232" width="12" height="15" rx="3" fill="#F4A261"/><rect x="726" y="242" width="11" height="14" rx="3" fill="#FFD166"/><rect x="774" y="236" width="12" height="15" rx="3" fill="#F28482"/></g>`;
    }

    let lightLayer = '';
    if (eq.light === 'light_1') {
      lightLayer = `<g><ellipse cx="348" cy="296" rx="26" ry="26" fill="#F4A261" opacity="0.24" class="ts-anim-pulse"/><rect x="342" y="302" width="12" height="26" rx="2.5" fill="url(#stage-white3d)" stroke="#D8C8B0"/><ellipse cx="348" cy="296" rx="5.5" ry="8.5" fill="#F4A261" class="ts-anim-flicker"/></g>`;
    } else if (eq.light === 'light_2') {
      lightLayer = `
        <g class="ts-anim-sway-slow" style="transform-origin:148px 78px" filter="url(#stage-shadow)"><line x1="148" y1="78" x2="148" y2="108" stroke="#8C6239" stroke-width="2.4"/><circle cx="148" cy="132" r="48" fill="#F4A261" opacity="0.2" class="ts-anim-pulse"/><ellipse cx="148" cy="132" rx="22" ry="28" fill="#D9654A"/><ellipse cx="141" cy="126" rx="7" ry="14" fill="#FFE8A3" opacity="0.26"/><rect x="138" y="103" width="20" height="6" rx="2" fill="#263B50"/><rect x="138" y="158" width="20" height="6" rx="2" fill="#263B50"/><line x1="148" y1="164" x2="148" y2="184" stroke="#E2A455" stroke-width="3"/></g>
        <g class="ts-anim-sway-slow" style="transform-origin:818px 78px" filter="url(#stage-shadow)"><line x1="818" y1="78" x2="818" y2="108" stroke="#8C6239" stroke-width="2.4"/><circle cx="818" cy="132" r="48" fill="#F4A261" opacity="0.2" class="ts-anim-pulse"/><ellipse cx="818" cy="132" rx="22" ry="28" fill="#D9654A"/><ellipse cx="811" cy="126" rx="7" ry="14" fill="#FFE8A3" opacity="0.26"/><rect x="808" y="103" width="20" height="6" rx="2" fill="#263B50"/><rect x="808" y="158" width="20" height="6" rx="2" fill="#263B50"/><line x1="818" y1="164" x2="818" y2="184" stroke="#E2A455" stroke-width="3"/></g>
      `;
    } else if (eq.light === 'light_3') {
      lightLayer = `
        <g class="ts-anim-sway-slow" style="transform-origin:148px 78px" filter="url(#stage-shadow)"><line x1="148" y1="78" x2="148" y2="102" stroke="#D49A2A" stroke-width="3"/><circle cx="148" cy="134" r="60" fill="#FFD166" opacity="0.26" class="ts-anim-pulse"/><polygon points="124,104 172,104 164,162 132,162" fill="#FDE9B0" stroke="#A66B22" stroke-width="3"/><line x1="148" y1="162" x2="148" y2="188" stroke="#D49A2A" stroke-width="3.5"/></g>
        <g class="ts-anim-sway-slow" style="transform-origin:818px 78px" filter="url(#stage-shadow)"><line x1="818" y1="78" x2="818" y2="102" stroke="#D49A2A" stroke-width="3"/><circle cx="818" cy="134" r="60" fill="#FFD166" opacity="0.26" class="ts-anim-pulse"/><polygon points="794,104 842,104 834,162 802,162" fill="#FDE9B0" stroke="#A66B22" stroke-width="3"/><line x1="818" y1="162" x2="818" y2="188" stroke="#D49A2A" stroke-width="3.5"/></g>
      `;
    }

    const shelfLayer = eq.shelf ? `<g transform="translate(26, 178) scale(1.18)">${renderDecorInner(eq.shelf, 'stage')}</g>` : '';
    const plantLayer = eq.plant ? `<g transform="translate(814, 224) scale(1.12)">${renderDecorInner(eq.plant, 'stage')}</g>` : '';
    const deskLayer = eq.desk ? `<g transform="translate(208, 256) scale(0.9)">${renderDecorInner(eq.desk, 'stage')}</g>` : '';
    const teaLayer = eq.tea ? `<g transform="translate(566, 256) scale(0.88)">${renderDecorInner(eq.tea, 'stage')}</g>` : '';

    // Ambient Walking Guests visibly arriving & departing across the shop front!
    const strollerCount = Math.min(5, Math.max(2, Math.round(h.maxGuests / 7)));
    const strollingGuestsSvg = Array.from({ length: strollerCount }, (_, i) => {
      const g = cfg.guests[(i * 2 + lv) % cfg.guests.length];
      const dirClass = i % 2 === 0 ? 'ts-walk-lr' : 'ts-walk-rl';
      const dur = 16 + i * 3.5;
      const delay = -(i * 4.2);
      return `
        <g class="${dirClass}" style="animation-duration:${dur}s;animation-delay:${delay}s;">
          ${renderGuestFigure(g, 0, 424 + (i % 2) * 14, { holdingScroll: i % 2 === 1, bubble: i % 3 === 0 ? '好!' : '' })}
        </g>
      `;
    }).join('');

    // Featured Active Customer at Counter during Shift (walks in -> waits -> leaves holding scroll!)
    let featuredGuestSvg = '';
    if (activeGuest) {
      const cls = guestPhase === 'leaving' ? 'ts-guest-leave' : 'ts-guest-arrive';
      const bubble = guestPhase === 'leaving' ? '谢谢!' : '你好!';
      featuredGuestSvg = `
        <g class="${cls}" transform="translate(230, 310) scale(1.25) translate(-230, -310)">
          ${renderGuestFigure(activeGuest, 230, 310, { holdingScroll: guestPhase === 'leaving', bubble })}
        </g>
      `;
    }

    // Dust & Cobwebs Overlay when away 3+ or 7+ days (interactive clickable to clean!)
    let dustSvg = '';
    if (dustLevel >= 1) {
      dustSvg = `
        <g data-ts-clean-dust="1" style="cursor:pointer;" class="ts-dust-layer">
          <title>Bấm để quét bụi dọn tiệm sạch bóng!</title>
          <!-- Top-left cobweb -->
          <path d="M18 72 L96 72 M18 72 L86 112 M18 72 L62 140 M18 72 L18 148" stroke="#E8E0D5" stroke-width="1.2" opacity="0.72"/>
          <path d="M36 72 Q40 88 28 96 M56 72 Q60 98 42 114 M76 72 Q76 106 54 128" fill="none" stroke="#E8E0D5" stroke-width="1.1" opacity="0.65"/>
          <!-- Dust puffs on counter -->
          <ellipse cx="268" cy="322" rx="34" ry="9" fill="#B5AA9C" opacity="0.48"/>
          <ellipse cx="520" cy="324" rx="42" ry="10" fill="#B5AA9C" opacity="0.44"/>
          <circle cx="250" cy="316" r="5" fill="#C4B9AB" opacity="0.65" class="ts-anim-float"/>
          <circle cx="536" cy="318" r="6" fill="#C4B9AB" opacity="0.6" class="ts-anim-float"/>
          ${dustLevel >= 2 ? `
            <!-- Extra right cobweb & heavier dust -->
            <path d="M942 72 L864 72 M942 72 L874 112 M942 72 L898 140 M942 72 L942 148" stroke="#E8E0D5" stroke-width="1.3" opacity="0.78"/>
            <path d="M922 72 Q918 90 932 98 M900 72 Q896 100 916 116 M880 72 Q880 108 904 130" fill="none" stroke="#E8E0D5" stroke-width="1.2" opacity="0.7"/>
            <rect x="0" y="0" width="960" height="484" fill="#8C8073" opacity="0.1"/>
            <ellipse cx="420" cy="328" rx="48" ry="11" fill="#A69B8C" opacity="0.5"/>
          ` : ''}
        </g>
      `;
    }

    const nightStars = t.night
      ? `<g fill="#FFE8A3" class="ts-anim-pulse"><circle cx="195" cy="116" r="2.2"/><circle cx="348" cy="102" r="2.6"/><circle cx="585" cy="112" r="2.2"/><circle cx="718" cy="144" r="2.5"/></g>`
      : '';

    return `
      <svg class="ts-stage-svg" viewBox="0 0 960 484" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Khung cảnh ${esc(shop.name)}">
        ${sharedDefs('stage')}
        <defs>
          <linearGradient id="ts-wall-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${t.wallTop}"/>
            <stop offset="100%" stop-color="${t.wallBot}"/>
          </linearGradient>
          <linearGradient id="ts-counter-top-3d" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0.08"/>
          </linearGradient>
          <linearGradient id="ts-counter-body-3d" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#000000" stop-opacity="0.16"/>
            <stop offset="28%" stop-color="#000000" stop-opacity="0"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0.26"/>
          </linearGradient>
        </defs>

        <!-- Back Wall -->
        <rect x="0" y="0" width="960" height="392" fill="url(#ts-wall-bg)"/>
        ${nightStars}

        <!-- 2.5D Perspective Floor with Wood Planks -->
        <rect x="0" y="392" width="960" height="92" fill="${t.wallBot}"/>
        <rect x="0" y="392" width="960" height="92" fill="${t.roof}" opacity="0.14"/>
        <g stroke="${t.roof}" stroke-width="1" opacity="0.14">
          <line x1="0" y1="416" x2="960" y2="416"/>
          <line x1="0" y1="444" x2="960" y2="444"/>
          <line x1="160" y1="392" x2="90" y2="484"/>
          <line x1="340" y1="392" x2="310" y2="484"/>
          <line x1="480" y1="392" x2="480" y2="484"/>
          <line x1="620" y1="392" x2="650" y2="484"/>
          <line x1="800" y1="392" x2="870" y2="484"/>
        </g>

        <!-- Side Pillars with 3D edge highlight -->
        <rect x="0" y="66" width="24" height="418" fill="${t.roof}" opacity="0.9"/>
        <rect x="20" y="66" width="4" height="418" fill="#FFFFFF" opacity="0.14"/>
        <rect x="936" y="66" width="24" height="418" fill="${t.roof}" opacity="0.9"/>
        <rect x="936" y="66" width="4" height="418" fill="#FFFFFF" opacity="0.14"/>

        <!-- Traditional Curved Eaves + Soft Shadow beneath eaves -->
        <rect x="0" y="68" width="960" height="16" fill="#1E2B3A" opacity="0.1"/>
        <path d="M0 0 H960 V72 Q910 84 860 72 Q810 84 760 72 Q710 84 660 72 Q610 84 560 72 Q510 84 460 72 Q410 84 360 72 Q310 84 260 72 Q210 84 160 72 Q110 84 60 72 Q30 79 0 72 Z" fill="${t.roof}"/>
        <line x1="0" y1="70" x2="960" y2="70" stroke="${t.roofTrim}" stroke-width="3.5"/>

        <!-- 3D Beveled Wooden Signboard -->
        <g filter="url(#stage-shadow)">
          <rect x="306" y="12" width="348" height="54" rx="10" fill="url(#stage-wood-sign)" stroke="${lv >= 2 ? '#EAB308' : t.roofTrim}" stroke-width="${lv >= 2 ? 3.2 : 2.2}"/>
          <rect x="313" y="18" width="334" height="42" rx="6" fill="none" stroke="${lv >= 2 ? '#FFE07D' : '#C9A88A'}" stroke-width="1" opacity="0.72"/>
          <text x="480" y="45" text-anchor="middle" fill="#FAF4E8" font-family="'Newsreader','Be Vietnam Pro',serif" font-weight="700" font-size="22">${esc(shop.name)}</text>
        </g>

        <!-- Circular Studio Window + Growing Plum Blossom Tree -->
        <g filter="url(#stage-shadow)">
          <clipPath id="ts-win-clip-v3"><circle cx="744" cy="212" r="76"/></clipPath>
          <circle cx="744" cy="212" r="83" fill="#6E442B"/>
          <circle cx="744" cy="212" r="76" fill="${t.windowSky}"/>
          <g clip-path="url(#ts-win-clip-v3)">
            ${winDecor}
            <line x1="668" y1="212" x2="820" y2="212" stroke="#8C6239" stroke-width="2.2" opacity="0.32"/>
            <line x1="744" y1="136" x2="744" y2="288" stroke="#8C6239" stroke-width="2.2" opacity="0.32"/>
            ${windowPlant}
          </g>
          <circle cx="744" cy="212" r="76" fill="none" stroke="${lv >= 4 ? '#D49A2A' : '#8C6239'}" stroke-width="4"/>
        </g>

        <!-- Warm Sunlight Shaft streaming from Circular Window (2.5D atmosphere!) -->
        <polygon points="710,164 786,256 540,398 440,330" fill="url(#stage-sunbeam)" pointer-events="none"/>
        <g fill="#FFF5CF" opacity="0.65" class="ts-anim-float" pointer-events="none">
          <circle cx="640" cy="252" r="2.2"/><circle cx="592" cy="284" r="1.8"/><circle cx="668" cy="296" r="2"/>
        </g>

        <!-- Clickable Hanging Calligraphy Scroll -->
        <g data-ts-wall-speak="1" style="cursor:pointer;" filter="url(#stage-shadow)">
          <title>Bấm vào bức thư pháp để nghe phát âm chữ “${esc(shop.wallChar)}”</title>
          <line x1="216" y1="96" x2="268" y2="96" stroke="#6E442B" stroke-width="4.5" stroke-linecap="round"/>
          <rect x="192" y="100" width="100" height="154" rx="4" fill="#EFE4D2" stroke="#C5B39A" stroke-width="1.8"/>
          <rect x="200" y="112" width="84" height="122" fill="url(#stage-white3d)" stroke="#DDD0BC" stroke-width="1.2"/>
          <text x="242" y="182" text-anchor="middle" dominant-baseline="central" fill="#263B50" font-family="'KaiTi','STKaiti','LXGW WenKai Screen','Noto Serif SC',serif" font-size="68">${esc(shop.wallChar)}</text>
          <rect x="262" y="210" width="16" height="16" rx="2.5" fill="#C94A3E"/>
          <text x="270" y="221" text-anchor="middle" fill="#FFFFFF" font-size="8" font-family="'Noto Serif SC',serif">小字</text>
          <rect x="184" y="252" width="116" height="8" rx="4" fill="#6E442B"/>
        </g>

        <!-- Decor: Shelf, Plant, Lights -->
        ${shelfLayer}
        ${plantLayer}
        ${lightLayer}

        <!-- Clickable Animated Shopkeeper Character behind Counter (speaks with Male/Female/Cute voice!) -->
        <g data-ts-char-click="1" style="cursor:pointer;" transform="translate(384, 152) scale(1.22)">
          <title>Bấm vào ${esc(h.character.name)} để nghe lời chào &amp; cổ vũ!</title>
          <g class="ts-char-anim">
            ${renderCharacterArt(h.character, 80, 96, 'stage', dustLevel >= 2, shop && shop.customAvatar)}
          </g>
        </g>

        <!-- 2.5D Wooden Counter with Floor Contact Shadow & Bevel -->
        <ellipse cx="480" cy="428" rx="318" ry="14" fill="#1A2634" opacity="0.22"/>
        <rect x="166" y="316" width="628" height="24" rx="5" fill="${t.counterTop}" stroke="#5D3A24" stroke-width="1.8"/>
        <rect x="167" y="317" width="626" height="22" rx="4" fill="url(#ts-counter-top-3d)"/>
        <rect x="178" y="340" width="604" height="86" fill="${t.counter}"/>
        <rect x="178" y="340" width="604" height="86" fill="url(#ts-counter-body-3d)"/>
        <rect x="200" y="354" width="174" height="58" rx="4" fill="none" stroke="${t.counterTop}" stroke-width="1.8" opacity="0.58"/>
        <rect x="394" y="354" width="174" height="58" rx="4" fill="none" stroke="${t.counterTop}" stroke-width="1.8" opacity="0.58"/>
        <rect x="588" y="354" width="174" height="58" rx="4" fill="none" stroke="${t.counterTop}" stroke-width="1.8" opacity="0.58"/>

        <!-- Desk & Tea Decor on Counter -->
        ${deskLayer}
        ${teaLayer}

        <!-- Interactive Animated Companion Pet -->
        ${h.pet ? `
          <g data-ts-pet-click="1" style="cursor:pointer;" transform="translate(656, 256) scale(1.06)">
            <title>Bấm vào ${esc(h.pet.name)} để nghe cổ vũ!</title>
            <g class="ts-pet-roam">
              ${renderPetArt(h.pet.id, 60, 56, 'stage')}
            </g>
          </g>
        ` : ''}

        <!-- Walking Guests Arriving & Departing + Active Shift Guest -->
        ${strollingGuestsSvg}
        ${featuredGuestSvg}

        <!-- Interactive Dust & Cobwebs Overlay (when away 3+ / 7+ days) -->
        ${dustSvg}
      </svg>
    `;
  }

  /* ============================================================
     4b. LARGE CLEAR FRONT-FACING GUEST PORTRAIT (LIVE SALES VIEW)
     ============================================================ */
  function renderFrontGuestPortrait(g, opts = {}) {
    const color = g.color || '#4E79A7';
    const hair = g.hair || '#2D2724';
    const hat = g.hat || 'cap';
    const happy = Boolean(opts.happy);

    let hairBack = `<ellipse cx="110" cy="86" rx="44" ry="44" fill="${hair}" stroke="#263B50" stroke-width="3"/>`;
    let accessory = '';
    if (hat === 'cap') {
      accessory = `
        <path d="M68 74 C68 42 152 42 152 74 Z" fill="${color}" stroke="#263B50" stroke-width="3"/>
        <path d="M64 74 Q110 64 166 76 Q142 82 64 74 Z" fill="${color}" stroke="#263B50" stroke-width="2.6"/>
      `;
    } else if (hat === 'bun' || hat === 'flower') {
      hairBack = `<ellipse cx="110" cy="96" rx="46" ry="46" fill="${hair}" stroke="#263B50" stroke-width="3"/>`;
      accessory = `
        <circle cx="110" cy="40" r="15" fill="${hair}" stroke="#263B50" stroke-width="3"/>
        ${hat === 'flower' ? `<circle cx="125" cy="44" r="9" fill="#F29CB0" stroke="#263B50" stroke-width="2"/><circle cx="125" cy="44" r="3" fill="#FFE082"/>` : ''}
      `;
    } else if (hat === 'twintail') {
      hairBack = `
        <circle cx="66" cy="98" r="18" fill="${hair}" stroke="#263B50" stroke-width="3"/>
        <circle cx="154" cy="98" r="18" fill="${hair}" stroke="#263B50" stroke-width="3"/>
        <ellipse cx="110" cy="86" rx="42" ry="40" fill="${hair}" stroke="#263B50" stroke-width="3"/>
      `;
      accessory = `
        <circle cx="72" cy="76" r="6" fill="#E87A90" stroke="#263B50" stroke-width="2"/>
        <circle cx="148" cy="76" r="6" fill="#E87A90" stroke="#263B50" stroke-width="2"/>
      `;
    } else if (hat === 'straw') {
      accessory = `
        <ellipse cx="110" cy="64" rx="64" ry="13" fill="#E8C784" stroke="#263B50" stroke-width="2.8"/>
        <path d="M74 62 C74 36 146 36 146 62 Z" fill="#E8C784" stroke="#263B50" stroke-width="2.8"/>
        <path d="M76 58 Q110 64 144 58" fill="none" stroke="#C98268" stroke-width="4"/>
      `;
    } else if (hat === 'beret') {
      accessory = `
        <ellipse cx="114" cy="54" rx="44" ry="18" transform="rotate(-8 114 54)" fill="${color}" stroke="#263B50" stroke-width="3"/>
        <line x1="114" y1="32" x2="116" y2="38" stroke="#263B50" stroke-width="3" stroke-linecap="round"/>
      `;
    }

    const eyes = happy
      ? `<path d="M84 96 Q91 88 98 96" fill="none" stroke="#263B50" stroke-width="3.2" stroke-linecap="round"/>
         <path d="M122 96 Q129 88 136 96" fill="none" stroke="#263B50" stroke-width="3.2" stroke-linecap="round"/>`
      : `<circle cx="91" cy="95" r="5.2" fill="#263B50"/>
         <circle cx="129" cy="95" r="5.2" fill="#263B50"/>
         <circle cx="89.2" cy="93" r="1.8" fill="#FFF"/>
         <circle cx="127.2" cy="93" r="1.8" fill="#FFF"/>`;

    const mouth = happy
      ? `<path d="M98 110 Q110 122 122 110" fill="#FF8A80" stroke="#263B50" stroke-width="2.8" stroke-linecap="round"/>`
      : `<path d="M101 112 Q110 119 119 112" fill="none" stroke="#263B50" stroke-width="2.8" stroke-linecap="round"/>`;

    return `
      <svg viewBox="0 0 220 205" class="ts-front-guest-svg" aria-hidden="true">
        <!-- Thân & Áo -->
        ${hairBack}
        <path d="M52 205 C54 150 74 136 110 136 C146 136 166 150 168 205 Z" fill="${color}" stroke="#263B50" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M92 137 L110 158 L128 137" fill="#FFF8EE" stroke="#263B50" stroke-width="2.6" stroke-linejoin="round"/>
        <!-- Cổ & Tai -->
        <rect x="99" y="124" width="22" height="16" rx="6" fill="#FBE0C8" stroke="#263B50" stroke-width="2.6"/>
        <circle cx="71" cy="98" r="8" fill="#FBE0C8" stroke="#263B50" stroke-width="2.6"/>
        <circle cx="149" cy="98" r="8" fill="#FBE0C8" stroke="#263B50" stroke-width="2.6"/>
        <!-- Khuôn mặt -->
        <ellipse cx="110" cy="96" rx="38" ry="36" fill="#FFE7D1" stroke="#263B50" stroke-width="3.2"/>
        <!-- Tóc mái -->
        <path d="M72 86 C76 62 144 62 148 86 C134 74 118 76 110 82 C102 76 86 74 72 86 Z" fill="${hair}" stroke="#263B50" stroke-width="2.6"/>
        <!-- Má hồng, Mắt, Miệng -->
        <ellipse cx="83" cy="105" rx="7" ry="4" fill="#F6A1A1" opacity="0.7"/>
        <ellipse cx="137" cy="105" rx="7" ry="4" fill="#F6A1A1" opacity="0.7"/>
        ${eyes}
        ${mouth}
        ${accessory}
      </svg>
    `;
  }

  window.TCN.shopArt = {
    renderCharacterArt,
    renderCharacterCardSvg,
    renderPetArt,
    renderPetCardSvg,
    renderDecorCardSvg,
    renderShopScene,
    renderFrontGuestPortrait
  };
})();
