export const CARD_TEMPLATES = [
  "WANTED_POSTER",
  "FILE_AUTOPSY",
  "WEATHER_REPORT",
  "STOCK_TICKER",
  "HEARTBEAT_MONITOR",
  "GRAVEYARD",
  "ROAST",
  "GYM_MOTIVATION",
  "THERAPY_SESSION",
  "POLICE_REPORT",
  "BANTER",
  "PHILOSOPHER",
  "NONCHALANT_SHRUG",
  "BREAKING_NEWS",
  "FORTUNE_COOKIE",
  "EMPLOYEE_REVIEW",
] as const

export const Card_Templates_Info = [
  {
    id: "WANTED_POSTER",
    vibe: "accusatory western",
    best_when: "late night hotfix, pusher committed directly to main",
  },
  {
    id: "FILE_AUTOPSY",
    vibe: "clinical deadpan",
    best_when: "files exist in all 3 states: added, modified and removed",
  },
  {
    id: "WEATHER_REPORT",
    vibe: "meteorological chaos",
    best_when: "mixed commit types across the day (feat + fix + chore etc)",
  },
  {
    id: "STOCK_TICKER",
    vibe: "CNBC for git",
    best_when: "dramatic crash and recovery arc, fix or hotfix after a breaking change",
  },
  {
    id: "HEARTBEAT_MONITOR",
    vibe: "ICU but code",
    best_when: "commits are spread across many hours of the day",
  },
  {
    id: "GRAVEYARD",
    vibe: "gothic RIP",
    best_when: "removed[] has files, something was deleted today",
  },
  {
    id: "ROAST",
    vibe: "open mic insults",
    best_when: "2am hotfixes, console.log in prod, pushed directly to main",
  },
  {
    id: "GYM_MOTIVATION",
    vibe: "NO DAYS OFF",
    best_when: "big feat day, lots of files added, high energy shipping",
  },
  {
    id: "THERAPY_SESSION",
    vibe: "dev confession couch",
    best_when: "crash followed by fix, emotional rollercoaster of a day",
  },
  {
    id: "POLICE_REPORT",
    vibe: "incident documentation",
    best_when: "prod incident, hotfix, anything that reads like a crime",
  },
  {
    id: "BANTER",
    vibe: "pure trash talk",
    best_when: "any commit, universally applicable",
  },
  {
    id: "PHILOSOPHER",
    vibe: "fake profound wisdom",
    best_when: "long refactor day, lots of modified files, deep changes",
  },
  {
    id: "NONCHALANT_SHRUG",
    vibe: "couldn't care less",
    best_when: "chore or docs commits, low drama low stakes day",
  },
  {
    id: "BREAKING_NEWS",
    vibe: "CNN but for commits",
    best_when: "major feat shipped or hotfix that saved prod",
  },
  {
    id: "FORTUNE_COOKIE",
    vibe: "cryptic wisdom",
    best_when: "any commit, works as a wildcard fallback",
  },
  {
    id: "EMPLOYEE_REVIEW",
    vibe: "HR is watching",
    best_when: "end of week summary, many commits by same pusher",
  },
]





const CARD_HTML:Record<string, { css: string; html: string }>= {

  WANTED_POSTER: {
    css: `
      .wanted { background:#1a1208; border:3px solid #8b6914; border-radius:4px; display:flex; }
      .wanted::before { content:''; position:absolute; inset:0; background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(139,105,20,0.03) 2px,rgba(139,105,20,0.03) 3px),repeating-linear-gradient(90deg,transparent,transparent 2px,rgba(139,105,20,0.03) 2px,rgba(139,105,20,0.03) 3px); pointer-events:none; }
      .w-left { width:190px; flex-shrink:0; border-right:2px solid #3a2a08; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; padding:20px 14px; }
      .w-badge { font-family:'Bebas Neue',sans-serif; font-size:10px; color:#8b6914; letter-spacing:4px; border:1px solid #3a2a08; padding:3px 8px; }
      .w-photo { width:90px; height:90px; background:#0d0a04; border:2px solid #3a2a08; display:flex; align-items:center; justify-content:center; font-size:46px; }
      .w-name { font-family:'Bebas Neue',sans-serif; font-size:24px; color:#c8a03c; letter-spacing:3px; text-align:center; margin-top:8px; }
      .w-right { flex:1; padding:18px 22px; display:flex; flex-direction:column; }
      .w-title { font-family:'Bebas Neue',sans-serif; font-size:50px; color:#c8a03c; letter-spacing:6px; line-height:1; border-bottom:1px solid #3a2a08; padding-bottom:6px; }
      .w-sub { font-family:'Bebas Neue',sans-serif; font-size:13px; color:#5a4010; letter-spacing:4px; margin-top:3px; }
      .w-charges { margin-top:10px; display:flex; flex-direction:column; gap:4px; flex:1; }
      .w-charge { font-family:'Courier Prime',monospace; font-size:11.5px; color:#9a7c30; display:flex; gap:7px; }
      .w-bullet { color:#3a2a08; }
      .w-footer { border-top:1px solid #3a2a08; padding-top:8px; display:flex; justify-content:space-between; align-items:flex-end; }
      .w-reward-label { font-family:'Bebas Neue',sans-serif; font-size:9px; color:#3a2a08; letter-spacing:3px; }
      .w-reward-val { font-family:'Bebas Neue',sans-serif; font-size:18px; color:#c8a03c; letter-spacing:1px; }
      .w-repo { font-family:'Courier Prime',monospace; font-size:9px; color:#3a2a08; font-style:italic; }
    `,
    html: `
      <div class="card wanted">
        <div class="w-left">
          <div class="w-badge">DIFFCAST PD</div>
          <div class="w-photo">{{pusher_emoji}}</div>
          <div class="w-name">{{pusher_name}}</div>
        </div>
        <div class="w-right">
          <div class="w-title">WANTED</div>
          <div class="w-sub">dead or deployed</div>
          <div class="w-charges">
            <div class="w-charge"><span class="w-bullet">§</span><span>{{charge_1}}</span></div>
            <div class="w-charge"><span class="w-bullet">§</span><span>{{charge_2}}</span></div>
            <div class="w-charge"><span class="w-bullet">§</span><span>{{charge_3}}</span></div>
            <div class="w-charge"><span class="w-bullet">§</span><span>{{charge_4}}</span></div>
            <div class="w-charge"><span class="w-bullet">§</span><span>{{charge_5}}</span></div>
          </div>
          <div class="w-footer">
            <div>
              <div class="w-reward-label">reward</div>
              <div class="w-reward-val">{{reward_text}}</div>
            </div>
            <div class="w-repo">{{repo_note}}</div>
          </div>
        </div>
      </div>
    `,
  },

  FILE_AUTOPSY: {
    css: `
      .autopsy { background:#f5f0e8; border:1px solid #d4c9b0; border-radius:2px; display:flex; flex-direction:column; }
      .ap-header { background:#2c2c2c; padding:10px 24px; display:flex; justify-content:space-between; align-items:center; }
      .ap-title { font-family:'Courier Prime',monospace; font-size:13px; font-weight:700; color:#f5f0e8; letter-spacing:2px; text-transform:uppercase; }
      .ap-stamp { font-family:'Courier Prime',monospace; font-size:10px; color:#666; }
      .ap-body { flex:1; display:flex; }
      .ap-col { flex:1; padding:14px 18px; border-right:1px dashed #c4b99a; display:flex; flex-direction:column; gap:7px; }
      .ap-col:last-child { border-right:none; }
      .ap-col-h { font-family:'Courier Prime',monospace; font-size:9px; font-weight:700; letter-spacing:2px; text-transform:uppercase; padding-bottom:5px; border-bottom:1px solid #c4b99a; display:flex; align-items:center; gap:5px; }
      .ap-col-h.ah { color:#1a5c2a; } .ap-col-h.mh { color:#7a4a00; } .ap-col-h.rh { color:#7a1a1a; }
      .ap-dot { width:6px; height:6px; border-radius:50%; flex-shrink:0; }
      .ah .ap-dot { background:#1a5c2a; } .mh .ap-dot { background:#7a4a00; } .rh .ap-dot { background:#7a1a1a; }
      .ap-file { font-family:'Courier Prime',monospace; font-size:11px; display:flex; flex-direction:column; gap:1px; }
      .ap-fname { font-weight:700; color:#2c2c2c; }
      .ap-cond { font-size:9px; font-style:italic; }
      .ap-cond.cs { color:#1a5c2a; } .ap-cond.cx { color:#7a4a00; } .ap-cond.cr { color:#7a1a1a; text-decoration:line-through; }
      .ap-footer { background:#2c2c2c; padding:8px 24px; display:flex; justify-content:space-between; }
      .ap-verdict { font-family:'Courier Prime',monospace; font-size:11px; color:#aaa; font-style:italic; }
      .ap-sig { font-family:'Courier Prime',monospace; font-size:10px; color:#555; }
    `,
    html: `
      <div class="card autopsy">
        <div class="ap-header">
          <div class="ap-title">⚕ file autopsy report</div>
          <div class="ap-stamp">{{stamp}}</div>
        </div>
        <div class="ap-body">
          <div class="ap-col">
            <div class="ap-col-h ah"><div class="ap-dot"></div>admitted</div>
            <div class="ap-file"><div class="ap-fname">{{added_1_name}}</div><div class="ap-cond cs">{{added_1_cond}}</div></div>
            <div class="ap-file"><div class="ap-fname">{{added_2_name}}</div><div class="ap-cond cs">{{added_2_cond}}</div></div>
            <div class="ap-file"><div class="ap-fname">{{added_3_name}}</div><div class="ap-cond cs">{{added_3_cond}}</div></div>
          </div>
          <div class="ap-col">
            <div class="ap-col-h mh"><div class="ap-dot"></div>in surgery</div>
            <div class="ap-file"><div class="ap-fname">{{mod_1_name}}</div><div class="ap-cond cx">{{mod_1_cond}}</div></div>
            <div class="ap-file"><div class="ap-fname">{{mod_2_name}}</div><div class="ap-cond cx">{{mod_2_cond}}</div></div>
            <div class="ap-file"><div class="ap-fname">{{mod_3_name}}</div><div class="ap-cond cx">{{mod_3_cond}}</div></div>
          </div>
          <div class="ap-col">
            <div class="ap-col-h rh"><div class="ap-dot"></div>did not make it</div>
            <div class="ap-file"><div class="ap-fname">{{rem_1_name}}</div><div class="ap-cond cr">{{rem_1_years}}</div></div>
            <div class="ap-file"><div class="ap-fname">{{rem_2_name}}</div><div class="ap-cond cr">{{rem_2_years}}</div></div>
            <div class="ap-file"><div class="ap-fname">{{rem_3_name}}</div><div class="ap-cond cr">{{rem_3_years}}</div></div>
          </div>
        </div>
        <div class="ap-footer">
          <div class="ap-verdict">{{verdict}}</div>
          <div class="ap-sig">{{sig}}</div>
        </div>
      </div>
    `,
  },

  WEATHER_REPORT: {
    css: `
      .weather { background:#0a1628; border:1px solid #0f2a4a; display:flex; flex-direction:column; }
      .weather::before { content:''; position:absolute; inset:0; background:radial-gradient(ellipse at 70% 30%,rgba(251,191,36,0.08) 0%,transparent 50%),radial-gradient(ellipse at 20% 70%,rgba(59,130,246,0.1) 0%,transparent 50%); pointer-events:none; }
      .wx-top { display:flex; justify-content:space-between; padding:18px 28px 0; position:relative; z-index:1; }
      .wx-loc { font-family:'JetBrains Mono',monospace; font-size:11px; color:#1e3a5f; letter-spacing:2px; text-transform:uppercase; }
      .wx-date { font-family:'JetBrains Mono',monospace; font-size:11px; color:#1e3a5f; }
      .wx-main { flex:1; display:flex; align-items:center; padding:0 28px; gap:20px; position:relative; z-index:1; }
      .wx-icon { font-size:68px; line-height:1; }
      .wx-temp-block { display:flex; flex-direction:column; gap:3px; }
      .wx-temp { font-family:'Bebas Neue',sans-serif; font-size:64px; color:#e2e8f0; line-height:1; letter-spacing:-2px; }
      .wx-cond { font-family:'Syne',sans-serif; font-size:15px; font-weight:800; color:#93c5fd; }
      .wx-feels { font-family:'JetBrains Mono',monospace; font-size:11px; color:#1e3a5f; }
      .wx-stats { margin-left:auto; display:flex; flex-direction:column; gap:7px; }
      .wx-stat { display:flex; flex-direction:column; gap:1px; align-items:flex-end; }
      .wx-stat-v { font-family:'JetBrains Mono',monospace; font-size:12px; font-weight:800; color:#475569; }
      .wx-stat-l { font-family:'JetBrains Mono',monospace; font-size:9px; color:#1e3a5f; letter-spacing:1px; }
      .wx-forecast { display:flex; border-top:1px solid #0f2a4a; position:relative; z-index:1; }
      .wx-day { flex:1; padding:9px 0; display:flex; flex-direction:column; align-items:center; gap:3px; border-right:1px solid #0f2a4a; }
      .wx-day:last-child { border-right:none; }
      .wx-day-type { font-family:'JetBrains Mono',monospace; font-size:9px; color:#1e3a5f; letter-spacing:1px; }
      .wx-day-icon { font-size:17px; }
      .wx-day-label { font-family:'JetBrains Mono',monospace; font-size:9px; color:#334155; }
    `,
    html: `
      <div class="card weather">
        <div class="wx-top">
          <div class="wx-loc">{{location}}</div>
          <div class="wx-date">{{date}}</div>
        </div>
        <div class="wx-main">
          <div class="wx-icon">{{main_icon}}</div>
          <div class="wx-temp-block">
            <div class="wx-temp">{{temp_word}}</div>
            <div class="wx-cond">{{condition}}</div>
            <div class="wx-feels">{{feels_like}}</div>
          </div>
          <div class="wx-stats">
            <div class="wx-stat"><div class="wx-stat-v">{{stat_1_val}}</div><div class="wx-stat-l">{{stat_1_label}}</div></div>
            <div class="wx-stat"><div class="wx-stat-v">{{stat_2_val}}</div><div class="wx-stat-l">{{stat_2_label}}</div></div>
            <div class="wx-stat"><div class="wx-stat-v">{{stat_3_val}}</div><div class="wx-stat-l">{{stat_3_label}}</div></div>
          </div>
        </div>
        <div class="wx-forecast">
          <div class="wx-day"><div class="wx-day-type">{{fc_1_type}}</div><div class="wx-day-icon">{{fc_1_icon}}</div><div class="wx-day-label">{{fc_1_label}}</div></div>
          <div class="wx-day"><div class="wx-day-type">{{fc_2_type}}</div><div class="wx-day-icon">{{fc_2_icon}}</div><div class="wx-day-label">{{fc_2_label}}</div></div>
          <div class="wx-day"><div class="wx-day-type">{{fc_3_type}}</div><div class="wx-day-icon">{{fc_3_icon}}</div><div class="wx-day-label">{{fc_3_label}}</div></div>
          <div class="wx-day"><div class="wx-day-type">{{fc_4_type}}</div><div class="wx-day-icon">{{fc_4_icon}}</div><div class="wx-day-label">{{fc_4_label}}</div></div>
          <div class="wx-day"><div class="wx-day-type">{{fc_5_type}}</div><div class="wx-day-icon">{{fc_5_icon}}</div><div class="wx-day-label">{{fc_5_label}}</div></div>
        </div>
      </div>
    `,
  },

  STOCK_TICKER: {
    css: `
      .ticker { background:#020b02; border:1px solid #0a1f0a; border-radius:4px; display:flex; flex-direction:column; }
      .tk-scanlines { position:absolute; inset:0; background:repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,255,0,0.02) 3px,rgba(0,255,0,0.02) 4px); pointer-events:none; z-index:0; }
      .tk-header { background:#000; padding:8px 20px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #0a1f0a; position:relative; z-index:1; }
      .tk-brand { font-family:'JetBrains Mono',monospace; font-size:11px; font-weight:800; color:#00ff41; letter-spacing:3px; }
      .tk-time { font-family:'JetBrains Mono',monospace; font-size:10px; color:#0a4a0a; }
      .tk-blink { width:6px; height:6px; background:#00ff41; border-radius:50%; }
      .tk-main { flex:1; display:flex; padding:14px 20px; gap:14px; position:relative; z-index:1; }
      .tk-sym-block { display:flex; flex-direction:column; gap:3px; flex-shrink:0; width:130px; }
      .tk-symbol { font-family:'JetBrains Mono',monospace; font-size:26px; font-weight:800; color:#00ff41; letter-spacing:2px; }
      .tk-fullname { font-family:'JetBrains Mono',monospace; font-size:10px; color:#0a4a0a; }
      .tk-price-block { display:flex; flex-direction:column; gap:2px; }
      .tk-price { font-family:'JetBrains Mono',monospace; font-size:38px; font-weight:800; color:#00ff41; line-height:1; }
      .tk-change { font-family:'JetBrains Mono',monospace; font-size:13px; font-weight:700; }
      .tk-up { color:#00ff41; } .tk-down { color:#ff4141; }
      .tk-note { font-family:'JetBrains Mono',monospace; font-size:10px; color:#0a4a0a; margin-top:4px; }
      .tk-chart { margin-left:auto; width:190px; height:80px; }
      .tk-chart svg { width:100%; height:100%; }
      .tk-stats { display:flex; border-top:1px solid #0a1f0a; position:relative; z-index:1; }
      .tk-stat { flex:1; padding:7px 14px; border-right:1px solid #0a1f0a; display:flex; flex-direction:column; gap:2px; }
      .tk-stat:last-child { border-right:none; }
      .tk-stat-l { font-family:'JetBrains Mono',monospace; font-size:8px; color:#0a4a0a; letter-spacing:1px; text-transform:uppercase; }
      .tk-stat-v { font-family:'JetBrains Mono',monospace; font-size:11px; font-weight:700; color:#00a82a; }
      .tk-crawl { background:#00ff41; padding:3px 0; overflow:hidden; white-space:nowrap; position:relative; z-index:1; }
      .tk-crawl-inner { font-family:'JetBrains Mono',monospace; font-size:10px; font-weight:700; color:#000; letter-spacing:1px; }
    `,
    html: `
      <div class="card ticker">
        <div class="tk-scanlines"></div>
        <div class="tk-header">
          <div class="tk-brand">DIFFCAST EXCHANGE</div>
          <div style="display:flex;align-items:center;gap:8px">
            <div class="tk-blink"></div>
            <div class="tk-time">{{time}}</div>
          </div>
        </div>
        <div class="tk-main">
          <div class="tk-sym-block">
            <div class="tk-symbol">{{symbol}}</div>
            <div class="tk-fullname">{{fullname}}</div>
          </div>
          <div class="tk-price-block">
            <div class="tk-note">{{price_label}}</div>
            <div class="tk-price">{{price_change}}</div>
            <div class="tk-change">{{change_dir}}</div>
            <div class="tk-note">{{after_hours_note}}</div>
          </div>
          <div class="tk-chart">
            <svg viewBox="0 0 200 80" preserveAspectRatio="none">
              <polyline points="0,20 30,22 50,60 65,70 75,65 90,40 110,35 130,25 155,18 180,12 200,8" fill="none" stroke="#ff4141" stroke-width="1.5" opacity="0.3"/>
              <polyline points="90,40 110,35 130,25 155,18 180,12 200,8" fill="none" stroke="#00ff41" stroke-width="2"/>
              <circle cx="65" cy="70" r="3" fill="#ff4141" opacity="0.8"/>
              <circle cx="200" cy="8" r="3" fill="#00ff41"/>
            </svg>
          </div>
        </div>
        <div class="tk-stats">
          <div class="tk-stat"><div class="tk-stat-l">open</div><div class="tk-stat-v">{{stat_open}}</div></div>
          <div class="tk-stat"><div class="tk-stat-l">volume</div><div class="tk-stat-v">{{stat_volume}}</div></div>
          <div class="tk-stat"><div class="tk-stat-l">52w low</div><div class="tk-stat-v">{{stat_low}}</div></div>
          <div class="tk-stat"><div class="tk-stat-l">analyst</div><div class="tk-stat-v">{{stat_analyst}}</div></div>
        </div>
        <div class="tk-crawl"><span class="tk-crawl-inner">{{crawl_text}}</span></div>
      </div>
    `,
  },

  HEARTBEAT_MONITOR: {
    css: `
      .heartbeat { background:#000; border:1px solid #0a2a0a; display:flex; flex-direction:column; }
      .hb-scanlines { position:absolute; inset:0; background:repeating-linear-gradient(0deg,transparent,transparent 4px,rgba(0,255,100,0.015) 4px,rgba(0,255,100,0.015) 5px); pointer-events:none; z-index:0; }
      .hb-header { display:flex; justify-content:space-between; align-items:center; padding:13px 24px; border-bottom:1px solid #0a2a0a; position:relative; z-index:1; }
      .hb-title { font-family:'JetBrains Mono',monospace; font-size:11px; color:#0a4a1a; letter-spacing:3px; text-transform:uppercase; }
      .hb-patient { font-family:'JetBrains Mono',monospace; font-size:11px; color:#0a4a1a; }
      .hb-status { display:flex; align-items:center; gap:6px; font-family:'JetBrains Mono',monospace; font-size:10px; color:#00ff64; }
      .hb-dot { width:6px; height:6px; background:#00ff64; border-radius:50%; }
      .hb-chart { flex:1; position:relative; z-index:1; padding:0 24px; display:flex; align-items:center; }
      .hb-chart svg { width:100%; height:95px; overflow:visible; }
      .hb-line { fill:none; stroke:#00ff64; stroke-width:2; stroke-linecap:round; filter:drop-shadow(0 0 4px #00ff64); }
      .hb-cdot { fill:#00ff64; filter:drop-shadow(0 0 6px #00ff64); }
      .hb-clabel { font-family:'JetBrains Mono',monospace; font-size:8px; fill:#0a4a1a; }
      .hb-footer { display:flex; border-top:1px solid #0a2a0a; position:relative; z-index:1; }
      .hb-stat { flex:1; padding:9px 18px; border-right:1px solid #0a2a0a; display:flex; flex-direction:column; gap:2px; }
      .hb-stat:last-child { border-right:none; }
      .hb-stat-v { font-family:'JetBrains Mono',monospace; font-size:17px; font-weight:800; color:#00ff64; }
      .hb-stat-l { font-family:'JetBrains Mono',monospace; font-size:9px; color:#0a4a1a; letter-spacing:1px; text-transform:uppercase; }
    `,
    html: `
      <div class="card heartbeat">
        <div class="hb-scanlines"></div>
        <div class="hb-header">
          <div class="hb-title">vital signs monitor</div>
          <div class="hb-patient">{{patient}}</div>
          <div class="hb-status"><div class="hb-dot"></div><span>{{status_text}}</span></div>
        </div>
        <div class="hb-chart">
          <svg viewBox="0 0 552 100" preserveAspectRatio="none">
            <polyline class="hb-line" points="0,50 20,50 30,15 35,80 40,50 60,50 80,50 85,20 90,75 95,50 110,50 130,50 135,10 140,85 145,50 160,50 180,50 185,25 190,70 195,50 210,50 230,50 235,18 240,78 245,50 260,50 280,50 285,22 290,72 295,50 310,50 552,50"/>
            <circle class="hb-cdot" cx="30" cy="15" r="3"/><text class="hb-clabel" x="24" y="10">{{commit_1}}</text>
            <circle class="hb-cdot" cx="85" cy="20" r="3"/><text class="hb-clabel" x="79" y="15">{{commit_2}}</text>
            <circle class="hb-cdot" cx="135" cy="10" r="3"/><text class="hb-clabel" x="128" y="7">{{commit_3}}</text>
            <circle class="hb-cdot" cx="185" cy="25" r="3"/><text class="hb-clabel" x="177" y="20">{{commit_4}}</text>
            <circle class="hb-cdot" cx="235" cy="18" r="3"/><text class="hb-clabel" x="230" y="13">{{commit_5}}</text>
            <circle class="hb-cdot" cx="285" cy="22" r="3"/><text class="hb-clabel" x="279" y="17">{{commit_6}}</text>
          </svg>
        </div>
        <div class="hb-footer">
          <div class="hb-stat"><div class="hb-stat-v">{{stat_commits}}</div><div class="hb-stat-l">pulse events</div></div>
          <div class="hb-stat"><div class="hb-stat-v">{{stat_peak}}</div><div class="hb-stat-l">peak spike</div></div>
          <div class="hb-stat"><div class="hb-stat-v">{{stat_window}}</div><div class="hb-stat-l">active window</div></div>
          <div class="hb-stat"><div class="hb-stat-v">{{stat_final}}</div><div class="hb-stat-l">final status</div></div>
        </div>
      </div>
    `,
  },

  GRAVEYARD: {
    css: `
      .graveyard { background:#080810; border:1px solid #14142a; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:0; }
      .gy-moon { position:absolute; top:18px; right:38px; font-size:30px; opacity:0.6; }
      .gy-title { font-family:'Syne',sans-serif; font-size:11px; font-weight:700; color:#1e1e3a; letter-spacing:4px; text-transform:uppercase; margin-bottom:18px; position:relative; z-index:1; }
      .gy-stones { display:flex; gap:18px; align-items:flex-end; position:relative; z-index:1; }
      .gy-stone { display:flex; flex-direction:column; align-items:center; }
      .gy-body { width:78px; background:#0f0f20; border:1px solid #1e1e3a; border-radius:38px 38px 4px 4px; padding:13px 7px 11px; display:flex; flex-direction:column; align-items:center; gap:3px; }
      .gy-rip { font-family:'Courier Prime',monospace; font-size:9px; font-weight:700; color:#2a2a4a; letter-spacing:3px; }
      .gy-fname { font-family:'JetBrains Mono',monospace; font-size:8.5px; color:#3a3a6a; text-align:center; word-break:break-all; line-height:1.3; }
      .gy-years { font-family:'Courier Prime',monospace; font-size:8px; color:#1e1e3a; font-style:italic; margin-top:1px; }
      .gy-base { width:88px; height:7px; background:#0f0f20; border:1px solid #1e1e3a; border-radius:2px; }
      .gy-ground { width:108px; height:4px; background:#0a0a18; border-radius:2px; }
      .gy-epitaph { font-family:'Courier Prime',monospace; font-size:12px; font-style:italic; color:#1e1e3a; margin-top:18px; position:relative; z-index:1; text-align:center; }
      .gy-footer { position:absolute; bottom:14px; left:22px; right:22px; display:flex; justify-content:space-between; z-index:1; }
      .gy-tag { font-family:'JetBrains Mono',monospace; font-size:10px; color:#2a2a4a; background:#0f0f20; border:1px solid #1e1e3a; padding:3px 10px; border-radius:20px; }
      .gy-repo { font-family:'JetBrains Mono',monospace; font-size:10px; color:#14142a; }
    `,
    html: `
      <div class="card graveyard">
        <div class="gy-moon">🌕</div>
        <div class="gy-title">in memoriam</div>
        <div class="gy-stones">
          <div class="gy-stone"><div class="gy-body"><div class="gy-rip">RIP</div><div class="gy-fname">{{rem_1}}</div><div class="gy-years">{{years_1}}</div></div><div class="gy-base"></div><div class="gy-ground"></div></div>
          <div class="gy-stone"><div class="gy-body"><div class="gy-rip">RIP</div><div class="gy-fname">{{rem_2}}</div><div class="gy-years">{{years_2}}</div></div><div class="gy-base"></div><div class="gy-ground"></div></div>
          <div class="gy-stone"><div class="gy-body"><div class="gy-rip">RIP</div><div class="gy-fname">{{rem_3}}</div><div class="gy-years">{{years_3}}</div></div><div class="gy-base"></div><div class="gy-ground"></div></div>
        </div>
        <div class="gy-epitaph">{{epitaph}}</div>
        <div class="gy-footer">
          <span class="gy-tag">{{tag_text}}</span>
          <span class="gy-repo">{{repo_date}}</span>
        </div>
      </div>
    `,
  },

  ROAST: {
    css: `
      .roast { background:#0a0000; border:1px solid #1f0000; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:14px; }
      .roast::before { content:''; position:absolute; inset:0; background:radial-gradient(ellipse at 50% 50%,rgba(239,68,68,0.08) 0%,transparent 60%); pointer-events:none; }
      .roast-stage { font-family:'Bebas Neue',sans-serif; font-size:11px; color:#3f0a0a; letter-spacing:4px; position:relative; z-index:1; }
      .roast-mic { font-size:48px; position:relative; z-index:1; }
      .roast-line1 { font-family:'Syne',sans-serif; font-size:13px; font-weight:700; color:#7f1d1d; text-align:center; max-width:480px; position:relative; z-index:1; }
      .roast-main { font-family:'Syne',sans-serif; font-size:22px; font-weight:800; color:#fca5a5; text-align:center; max-width:500px; line-height:1.2; position:relative; z-index:1; }
      .roast-burn { font-family:'JetBrains Mono',monospace; font-size:12px; color:#7f1d1d; font-style:italic; text-align:center; position:relative; z-index:1; }
      .roast-footer { position:absolute; bottom:16px; left:22px; right:22px; display:flex; justify-content:space-between; z-index:1; }
      .roast-tag { font-family:'JetBrains Mono',monospace; font-size:10px; background:#991b1b; color:#fca5a5; padding:3px 10px; border-radius:20px; font-weight:700; }
      .roast-repo { font-family:'JetBrains Mono',monospace; font-size:10px; color:#3f0a0a; }
    `,
    html: `
      <div class="card roast">
        <div class="roast-stage">🎤 open mic · diffcast roast night</div>
        <div class="roast-mic">🎤</div>
        <div class="roast-line1">{{setup_line}}</div>
        <div class="roast-main">{{main_roast}}</div>
        <div class="roast-burn">{{burn_line}}</div>
        <div class="roast-footer">
          <span class="roast-tag">{{tag_text}}</span>
          <span class="roast-repo">{{repo_note}}</span>
        </div>
      </div>
    `,
  },

  GYM_MOTIVATION: {
    css: `
      .gym { background:#0a0500; border:1px solid #1f1000; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:10px; }
      .gym::before { content:''; position:absolute; inset:0; background:radial-gradient(ellipse at 50% 0%,rgba(251,191,36,0.12) 0%,transparent 55%); pointer-events:none; }
      .gym-badge { font-family:'Bebas Neue',sans-serif; font-size:10px; color:#3a2000; letter-spacing:4px; border:1px solid #3a2000; padding:2px 10px; position:relative; z-index:1; }
      .gym-emoji { font-size:48px; position:relative; z-index:1; }
      .gym-headline { font-family:'Bebas Neue',sans-serif; font-size:38px; color:#fbbf24; letter-spacing:3px; text-align:center; line-height:1; position:relative; z-index:1; }
      .gym-sub { font-family:'JetBrains Mono',monospace; font-size:12px; color:#78350f; text-align:center; position:relative; z-index:1; }
      .gym-sub span { color:#f59e0b; }
      .gym-stat-row { display:flex; gap:20px; position:relative; z-index:1; margin-top:4px; }
      .gym-stat { display:flex; flex-direction:column; align-items:center; gap:1px; }
      .gym-stat-v { font-family:'JetBrains Mono',monospace; font-size:18px; font-weight:800; color:#fbbf24; }
      .gym-stat-l { font-family:'JetBrains Mono',monospace; font-size:8px; color:#3a2000; letter-spacing:1px; text-transform:uppercase; }
      .gym-footer { position:absolute; bottom:16px; left:22px; right:22px; display:flex; justify-content:space-between; z-index:1; }
      .gym-tag { font-family:'JetBrains Mono',monospace; font-size:10px; background:#d97706; color:#fff; padding:3px 10px; border-radius:20px; font-weight:700; }
      .gym-repo { font-family:'JetBrains Mono',monospace; font-size:10px; color:#3a2000; }
    `,
    html: `
      <div class="card gym">
        <div class="gym-badge">NO DAYS OFF · DIFFCAST</div>
        <div class="gym-emoji">{{gym_emoji}}</div>
        <div class="gym-headline">{{headline}}</div>
        <div class="gym-sub">{{sub_text}} <span>{{accent_word}}</span></div>
        <div class="gym-stat-row">
          <div class="gym-stat"><div class="gym-stat-v">{{g_stat_1_v}}</div><div class="gym-stat-l">{{g_stat_1_l}}</div></div>
          <div class="gym-stat"><div class="gym-stat-v">{{g_stat_2_v}}</div><div class="gym-stat-l">{{g_stat_2_l}}</div></div>
          <div class="gym-stat"><div class="gym-stat-v">{{g_stat_3_v}}</div><div class="gym-stat-l">{{g_stat_3_l}}</div></div>
        </div>
        <div class="gym-footer">
          <span class="gym-tag">{{gym_tag}}</span>
          <span class="gym-repo">{{gym_repo}}</span>
        </div>
      </div>
    `,
  },

  THERAPY_SESSION: {
    css: `
      .therapy { background:#f8f4ef; border:1px solid #e8ddd0; border-radius:2px; display:flex; flex-direction:column; }
      .th-header { background:#2c2420; padding:10px 24px; display:flex; justify-content:space-between; align-items:center; }
      .th-title { font-family:'Courier Prime',monospace; font-size:12px; font-weight:700; color:#f8f4ef; letter-spacing:2px; text-transform:uppercase; }
      .th-session { font-family:'Courier Prime',monospace; font-size:10px; color:#6b5a50; }
      .th-body { flex:1; padding:20px 28px; display:flex; flex-direction:column; gap:10px; }
      .th-question { font-family:'Courier Prime',monospace; font-size:11px; color:#8b7355; font-style:italic; }
      .th-answer { font-family:'Syne',sans-serif; font-size:16px; font-weight:700; color:#2c2420; line-height:1.4; }
      .th-therapist-note { font-family:'Courier Prime',monospace; font-size:10px; color:#8b7355; font-style:italic; border-left:2px solid #d4c4b0; padding-left:10px; }
      .th-footer { background:#2c2420; padding:8px 24px; display:flex; justify-content:space-between; }
      .th-verdict { font-family:'Courier Prime',monospace; font-size:11px; color:#a89070; font-style:italic; }
      .th-sig { font-family:'Courier Prime',monospace; font-size:10px; color:#6b5a50; }
    `,
    html: `
      <div class="card therapy">
        <div class="th-header">
          <div class="th-title">🛋 developer therapy</div>
          <div class="th-session">{{session_id}}</div>
        </div>
        <div class="th-body">
          <div class="th-question">{{question}}</div>
          <div class="th-answer">{{dev_answer}}</div>
          <div class="th-therapist-note">{{therapist_note}}</div>
        </div>
        <div class="th-footer">
          <div class="th-verdict">{{verdict}}</div>
          <div class="th-sig">{{sig}}</div>
        </div>
      </div>
    `,
  },

  POLICE_REPORT: {
    css: `
      .police { background:#f0f4f8; border:2px solid #2d3748; border-radius:2px; display:flex; flex-direction:column; }
      .po-header { background:#1a202c; padding:10px 20px; display:flex; justify-content:space-between; align-items:center; }
      .po-badge { display:flex; align-items:center; gap:10px; }
      .po-badge-icon { font-size:20px; }
      .po-title { font-family:'Courier Prime',monospace; font-size:13px; font-weight:700; color:#e2e8f0; letter-spacing:2px; text-transform:uppercase; }
      .po-case { font-family:'Courier Prime',monospace; font-size:10px; color:#4a5568; }
      .po-body { flex:1; padding:14px 20px; display:flex; gap:20px; }
      .po-col { flex:1; display:flex; flex-direction:column; gap:8px; }
      .po-field { display:flex; flex-direction:column; gap:2px; }
      .po-field-label { font-family:'Courier Prime',monospace; font-size:9px; color:#718096; letter-spacing:1px; text-transform:uppercase; }
      .po-field-val { font-family:'Courier Prime',monospace; font-size:12px; color:#2d3748; font-weight:700; }
      .po-field-val.sus { color:#c53030; }
      .po-narrative-label { font-family:'Courier Prime',monospace; font-size:9px; color:#718096; letter-spacing:1px; text-transform:uppercase; border-bottom:1px solid #e2e8f0; padding-bottom:4px; margin-bottom:6px; }
      .po-narrative-text { font-family:'Courier Prime',monospace; font-size:11px; color:#4a5568; line-height:1.6; }
      .po-footer { background:#1a202c; padding:8px 20px; display:flex; justify-content:space-between; }
      .po-status { font-family:'Courier Prime',monospace; font-size:10px; color:#68d391; letter-spacing:1px; }
      .po-officer { font-family:'Courier Prime',monospace; font-size:10px; color:#4a5568; }
    `,
    html: `
      <div class="card police">
        <div class="po-header">
          <div class="po-badge"><div class="po-badge-icon">🚔</div><div class="po-title">incident report</div></div>
          <div class="po-case">{{case_no}}</div>
        </div>
        <div class="po-body">
          <div class="po-col">
            <div class="po-field"><div class="po-field-label">suspect</div><div class="po-field-val sus">{{suspect}}</div></div>
            <div class="po-field"><div class="po-field-label">time of incident</div><div class="po-field-val">{{incident_time}}</div></div>
            <div class="po-field"><div class="po-field-label">location</div><div class="po-field-val">{{location}}</div></div>
            <div class="po-field"><div class="po-field-label">offense</div><div class="po-field-val sus">{{offense}}</div></div>
          </div>
          <div class="po-col">
            <div class="po-narrative-label">officer's narrative</div>
            <div class="po-narrative-text">{{narrative}}</div>
          </div>
        </div>
        <div class="po-footer">
          <div class="po-status">{{case_status}}</div>
          <div class="po-officer">{{officer}}</div>
        </div>
      </div>
    `,
  },

  BANTER: {
    css: `
      .banter { background:#050010; border:1px solid #140030; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:12px; }
      .banter::before { content:''; position:absolute; inset:0; background:radial-gradient(ellipse at 50% 50%,rgba(139,92,246,0.1) 0%,transparent 60%); pointer-events:none; }
      .banter-icon { font-size:44px; position:relative; z-index:1; }
      .banter-setup { font-family:'JetBrains Mono',monospace; font-size:12px; color:#4c1d95; text-align:center; position:relative; z-index:1; }
      .banter-punchline { font-family:'Syne',sans-serif; font-size:20px; font-weight:800; color:#ddd6fe; text-align:center; max-width:500px; line-height:1.2; position:relative; z-index:1; }
      .banter-comeback { font-family:'JetBrains Mono',monospace; font-size:12px; color:#6d28d9; font-style:italic; text-align:center; position:relative; z-index:1; }
      .banter-footer { position:absolute; bottom:16px; left:22px; right:22px; display:flex; justify-content:space-between; z-index:1; }
      .banter-tag { font-family:'JetBrains Mono',monospace; font-size:10px; background:#6d28d9; color:#ede9fe; padding:3px 10px; border-radius:20px; font-weight:700; }
      .banter-repo { font-family:'JetBrains Mono',monospace; font-size:10px; color:#2e1065; }
    `,
    html: `
      <div class="card banter">
        <div class="banter-icon">{{banter_icon}}</div>
        <div class="banter-setup">{{setup}}</div>
        <div class="banter-punchline">{{punchline}}</div>
        <div class="banter-comeback">{{comeback}}</div>
        <div class="banter-footer">
          <span class="banter-tag">{{banter_tag}}</span>
          <span class="banter-repo">{{banter_repo}}</span>
        </div>
      </div>
    `,
  },

  PHILOSOPHER: {
    css: `
      .philosophy { background:#0a0a08; border:1px solid #1c1c18; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:12px; }
      .ph-quote-mark { font-family:'Georgia',serif; font-size:120px; color:#1c1c18; position:absolute; top:-20px; left:20px; line-height:1; pointer-events:none; }
      .ph-icon { font-size:36px; position:relative; z-index:1; opacity:0.8; }
      .ph-quote { font-family:'Courier Prime',monospace; font-size:17px; font-style:italic; color:#d4c9a8; text-align:center; max-width:480px; line-height:1.6; position:relative; z-index:1; }
      .ph-attr { font-family:'JetBrains Mono',monospace; font-size:10px; color:#3a3a2a; letter-spacing:2px; text-transform:uppercase; position:relative; z-index:1; }
      .ph-sub { font-family:'JetBrains Mono',monospace; font-size:11px; color:#2a2a1a; text-align:center; position:relative; z-index:1; }
      .ph-sub span { color:#8a8a6a; }
      .ph-footer { position:absolute; bottom:16px; left:22px; right:22px; display:flex; justify-content:space-between; z-index:1; }
      .ph-tag { font-family:'JetBrains Mono',monospace; font-size:10px; background:#2a2a1a; color:#8a8a6a; padding:3px 10px; border-radius:20px; font-weight:700; }
      .ph-repo { font-family:'JetBrains Mono',monospace; font-size:10px; color:#1c1c18; }
    `,
    html: `
      <div class="card philosophy">
        <div class="ph-quote-mark">"</div>
        <div class="ph-icon">{{ph_icon}}</div>
        <div class="ph-quote">{{quote}}</div>
        <div class="ph-attr">{{attribution}}</div>
        <div class="ph-sub">{{ph_sub}} <span>{{ph_accent}}</span></div>
        <div class="ph-footer">
          <span class="ph-tag">{{ph_tag}}</span>
          <span class="ph-repo">{{ph_repo}}</span>
        </div>
      </div>
    `,
  },

  NONCHALANT_SHRUG: {
    css: `
      .shrug { background:#0d0d0d; border:1px solid #1a1a1a; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:14px; }
      .shrug::before { content:''; position:absolute; inset:0; background:repeating-linear-gradient(-45deg,transparent,transparent 40px,rgba(255,255,255,0.008) 40px,rgba(255,255,255,0.008) 41px); pointer-events:none; }
      .shrug-emoji { font-size:56px; position:relative; z-index:1; }
      .shrug-main { font-family:'Syne',sans-serif; font-size:24px; font-weight:800; color:#334155; text-align:center; position:relative; z-index:1; }
      .shrug-sub { font-family:'JetBrains Mono',monospace; font-size:12px; color:#1e293b; text-align:center; position:relative; z-index:1; }
      .shrug-sub span { color:#334155; }
      .shrug-footer { position:absolute; bottom:16px; left:22px; right:22px; display:flex; justify-content:space-between; z-index:1; }
      .shrug-tag { font-family:'JetBrains Mono',monospace; font-size:10px; background:#1e293b; color:#475569; padding:3px 10px; border-radius:20px; font-weight:700; }
      .shrug-repo { font-family:'JetBrains Mono',monospace; font-size:10px; color:#0f172a; }
    `,
    html: `
      <div class="card shrug">
        <div class="shrug-emoji">{{shrug_emoji}}</div>
        <div class="shrug-main">{{shrug_main}}</div>
        <div class="shrug-sub">{{shrug_sub}} <span>{{shrug_accent}}</span></div>
        <div class="shrug-footer">
          <span class="shrug-tag">{{shrug_tag}}</span>
          <span class="shrug-repo">{{shrug_repo}}</span>
        </div>
      </div>
    `,
  },

  BREAKING_NEWS: {
    css: `
      .news { background:#0a0008; border:1px solid #1a0018; display:flex; flex-direction:column; }
      .news::before { content:''; position:absolute; inset:0; background:radial-gradient(ellipse at 50% 30%,rgba(220,38,38,0.08) 0%,transparent 55%); pointer-events:none; }
      .news-ticker-top { background:#cc0000; padding:5px 20px; display:flex; align-items:center; gap:12px; position:relative; z-index:1; }
      .news-breaking { font-family:'Bebas Neue',sans-serif; font-size:13px; color:#fff; letter-spacing:3px; background:#ff0000; padding:2px 8px; flex-shrink:0; }
      .news-ticker-text { font-family:'JetBrains Mono',monospace; font-size:11px; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
      .news-main { flex:1; padding:16px 24px; display:flex; gap:20px; position:relative; z-index:1; }
      .news-icon { font-size:60px; flex-shrink:0; }
      .news-content { display:flex; flex-direction:column; gap:6px; }
      .news-headline { font-family:'Bebas Neue',sans-serif; font-size:28px; color:#f8e8ff; letter-spacing:1px; line-height:1.1; }
      .news-subhead { font-family:'Courier Prime',monospace; font-size:12px; color:#6b21a8; line-height:1.5; }
      .news-byline { font-family:'JetBrains Mono',monospace; font-size:10px; color:#3b0764; margin-top:auto; }
      .news-crawl { background:#1a0030; border-top:2px solid #6d28d9; padding:5px 0; overflow:hidden; position:relative; z-index:1; }
      .news-crawl-inner { font-family:'JetBrains Mono',monospace; font-size:10px; color:#a855f7; letter-spacing:1px; }
    `,
    html: `
      <div class="card news">
        <div class="news-ticker-top">
          <div class="news-breaking">BREAKING</div>
          <div class="news-ticker-text">{{ticker_text}}</div>
        </div>
        <div class="news-main">
          <div class="news-icon">{{news_icon}}</div>
          <div class="news-content">
            <div class="news-headline">{{news_headline}}</div>
            <div class="news-subhead">{{news_subhead}}</div>
            <div class="news-byline">{{news_byline}}</div>
          </div>
        </div>
        <div class="news-crawl"><span class="news-crawl-inner">{{news_crawl}}</span></div>
      </div>
    `,
  },

  FORTUNE_COOKIE: {
    css: `
      .fortune { background:#0c0800; border:1px solid #2a1f00; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:14px; }
      .fortune::before { content:''; position:absolute; inset:0; background:radial-gradient(ellipse at 50% 50%,rgba(234,179,8,0.08) 0%,transparent 60%); pointer-events:none; }
      .fortune-cookie { font-size:56px; position:relative; z-index:1; }
      .fortune-paper { background:#fef9c3; border:1px solid #fde68a; border-radius:2px; padding:12px 24px; max-width:420px; text-align:center; position:relative; z-index:1; transform:rotate(-1deg); }
      .fortune-text { font-family:'Courier Prime',monospace; font-size:14px; color:#1c1917; font-style:italic; line-height:1.5; }
      .fortune-numbers { font-family:'JetBrains Mono',monospace; font-size:9px; color:#a16207; margin-top:6px; letter-spacing:3px; }
      .fortune-sub { font-family:'JetBrains Mono',monospace; font-size:11px; color:#3a2500; text-align:center; position:relative; z-index:1; }
      .fortune-footer { position:absolute; bottom:16px; left:22px; right:22px; display:flex; justify-content:space-between; z-index:1; }
      .fortune-tag { font-family:'JetBrains Mono',monospace; font-size:10px; background:#a16207; color:#fef9c3; padding:3px 10px; border-radius:20px; font-weight:700; }
      .fortune-repo { font-family:'JetBrains Mono',monospace; font-size:10px; color:#2a1f00; }
    `,
    html: `
      <div class="card fortune">
        <div class="fortune-cookie">🥠</div>
        <div class="fortune-paper">
          <div class="fortune-text">{{fortune_text}}</div>
          <div class="fortune-numbers">{{lucky_numbers}}</div>
        </div>
        <div class="fortune-sub">{{fortune_sub}}</div>
        <div class="fortune-footer">
          <span class="fortune-tag">{{fortune_tag}}</span>
          <span class="fortune-repo">{{fortune_repo}}</span>
        </div>
      </div>
    `,
  },

  EMPLOYEE_REVIEW: {
    css: `
      .review { background:#f9fafb; border:1px solid #e5e7eb; border-radius:2px; display:flex; flex-direction:column; }
      .rv-header { background:#111827; padding:10px 22px; display:flex; justify-content:space-between; }
      .rv-title { font-family:'Courier Prime',monospace; font-size:12px; font-weight:700; color:#f9fafb; letter-spacing:2px; text-transform:uppercase; }
      .rv-period { font-family:'Courier Prime',monospace; font-size:10px; color:#6b7280; }
      .rv-body { flex:1; padding:16px 22px; display:flex; gap:20px; }
      .rv-left { width:160px; flex-shrink:0; display:flex; flex-direction:column; gap:10px; }
      .rv-employee { font-family:'Courier Prime',monospace; font-size:11px; color:#374151; }
      .rv-employee strong { display:block; font-size:14px; color:#111827; margin-bottom:2px; }
      .rv-ratings { display:flex; flex-direction:column; gap:5px; }
      .rv-rating-row { display:flex; justify-content:space-between; align-items:center; gap:8px; }
      .rv-rating-label { font-family:'Courier Prime',monospace; font-size:9px; color:#9ca3af; flex-shrink:0; }
      .rv-right { flex:1; display:flex; flex-direction:column; gap:8px; }
      .rv-section-label { font-family:'Courier Prime',monospace; font-size:9px; color:#9ca3af; letter-spacing:1px; text-transform:uppercase; border-bottom:1px solid #e5e7eb; padding-bottom:3px; }
      .rv-comment { font-family:'Courier Prime',monospace; font-size:11px; color:#4b5563; line-height:1.5; }
      .rv-needs-improvement { font-family:'Courier Prime',monospace; font-size:11px; color:#dc2626; line-height:1.5; }
      .rv-footer { background:#111827; padding:8px 22px; display:flex; justify-content:space-between; }
      .rv-final { font-family:'Courier Prime',monospace; font-size:10px; color:#6b7280; }
      .rv-sign { font-family:'Courier Prime',monospace; font-size:10px; color:#6b7280; font-style:italic; }
    `,
    html: `
      <div class="card review">
        <div class="rv-header">
          <div class="rv-title">📋 performance review</div>
          <div class="rv-period">{{rv_period}}</div>
        </div>
        <div class="rv-body">
          <div class="rv-left">
            <div class="rv-employee"><strong>{{rv_employee}}</strong><span>{{rv_role}}</span></div>
            <div class="rv-ratings">
              <div class="rv-rating-row"><span class="rv-rating-label">{{r1_label}}</span><span>{{r1_stars}}</span></div>
              <div class="rv-rating-row"><span class="rv-rating-label">{{r2_label}}</span><span>{{r2_stars}}</span></div>
              <div class="rv-rating-row"><span class="rv-rating-label">{{r3_label}}</span><span>{{r3_stars}}</span></div>
              <div class="rv-rating-row"><span class="rv-rating-label">{{r4_label}}</span><span>{{r4_stars}}</span></div>
            </div>
          </div>
          <div class="rv-right">
            <div class="rv-section-label">strengths</div>
            <div class="rv-comment">{{strengths}}</div>
            <div class="rv-section-label">areas for improvement</div>
            <div class="rv-needs-improvement">{{needs_improvement}}</div>
          </div>
        </div>
        <div class="rv-footer">
          <div class="rv-final">{{rv_final}}</div>
          <div class="rv-sign">{{rv_sign}}</div>
        </div>
      </div>
    `,
  },

}

export const Base_Css=`
  * { margin:0; padding:0; box-sizing:border-box; }
  body { background:#0a0a0a; display:flex; align-items:center; justify-content:center; width:600px; height:340px; }
  .card { width:600px; height:340px; position:relative; overflow:hidden; border-radius:16px; }
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700;800&family=Syne:wght@400;700;800&family=Bebas+Neue&family=Courier+Prime:ital,wght@0,400;0,700;1,400&display=swap')
`

export function mainHtml(templatecss:string,filledhtml:string):string{

return (`<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <style>
       * { margin:0; padding:0; box-sizing:border-box; }
  body { background:#0a0a0a; display:flex; align-items:center; justify-content:center; width:600px; height:340px; }
  .card { width:600px; height:340px; position:relative; overflow:hidden; border-radius:16px; }
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700;800&family=Syne:wght@400;700;800&family=Bebas+Neue&family=Courier+Prime:ital,wght@0,400;0,700;1,400&display=swap')
      ${templatecss}
    </style>
  </head>
  <body>
    ${filledhtml}
  </body>
</html>
`)
}


export function renderCard(cardType:string):{html:string,css:string}{

    const template = CARD_HTML[cardType]
      if (!template) throw new Error(`Unknown template: ${cardType}`)
        return template
}
