// ============================================================
// main.js — PortfolioOS Template Engine
// Pure vanilla ES6+ · Reads data dynamically from resume-data.js
// ============================================================

import { RESUME } from './resume-data.js';

// ─── UTILS & CONSTANTS ──────────────────────────────────────
const getFirstName = (fullName) => {
  if (!fullName) return 'developer';
  return fullName.trim().split(' ')[0].toLowerCase();
};

const firstName = getFirstName(RESUME.name);

// ─── DYNAMIC APP CONTENT BUILDERS ────────────────────────────

const buildAboutContent = () => {
  const statsHtml = RESUME.stats.map(s => `
    <div class="about-stat">
      <span class="stat-val">${s.value}</span>
      <span class="stat-lbl">${s.label}</span>
    </div>
  `).join('');

  const eduHtml = RESUME.education.map(e => `
    <div class="edu-item">
      <h3>${e.school}</h3>
      <p><strong>${e.degree}</strong></p>
      <p>${e.years} ${e.gpa ? `· ${e.gpa}` : ''}</p>
      ${e.honors ? `<p class="text-muted">${e.honors}</p>` : ''}
    </div>
  `).join('');

  const linksHtml = Object.entries(RESUME.social)
    .filter(([_, value]) => value && value.url)
    .map(([key, value]) => `<a href="${value.url}" target="_blank" rel="noopener">${key.charAt(0).toUpperCase() + key.slice(1)}</a>`)
    .join('\n              ');

  return `
    <div class="app-about">
      <div class="about-header">
        <div class="about-avatar">${RESUME.initials || '??'}</div>
        <div class="about-info">
          <h1 class="about-name">${RESUME.name}</h1>
          <p class="about-tagline">${RESUME.tagline}</p>
          <div class="about-links">
            ${linksHtml}
          </div>
        </div>
      </div>
      <p class="about-bio">${RESUME.bio}</p>
      <div class="about-stats">
        ${statsHtml}
      </div>
      <div class="about-education">
        <h2>🎓 Education</h2>
        ${eduHtml}
      </div>
    </div>
  `;
};

const buildExperienceContent = () => {
  const expHtml = RESUME.experience.map(exp => {
    const bulletsHtml = exp.bullets.map(b => `<li>${b}</li>`).join('');
    const tagsHtml = exp.tags.map(t => `<span class="exp-tag">${t}</span>`).join('');
    return `
      <div class="exp-item">
        <div class="exp-header">
          <div>
            <span class="exp-company">${exp.company}</span>
            <span class="exp-role">${exp.role}</span>
          </div>
          <span class="exp-date">${exp.date}</span>
        </div>
        <div class="exp-location">${exp.location}</div>
        <ul class="exp-details">
          ${bulletsHtml}
        </ul>
        <div class="exp-tags">
          ${tagsHtml}
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="app-experience">
      ${expHtml || '<p>No work experience added yet.</p>'}
    </div>
  `;
};

const buildSkillsContent = () => {
  const skillsHtml = RESUME.skills.map((group, idx) => {
    // Add distinct group classes for color themes defined in CSS
    const groupClasses = ['languages', 'networking', 'tools', 'ml', 'cs-core'];
    const themeClass = groupClasses[idx % groupClasses.length];
    
    const pillsHtml = group.items.map(item => `<span class="skill-pill">${item}</span>`).join('');
    return `
      <div class="skill-group ${themeClass}">
        <div class="skill-group-header">
          <span class="skill-icon">${group.icon || '⚡'}</span>
          <h3>${group.name}</h3>
        </div>
        <div class="skill-pills">
          ${pillsHtml}
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="app-skills">
      ${skillsHtml}
    </div>
  `;
};

const buildProjectsContent = () => {
  const projHtml = RESUME.projects.map(proj => {
    const metricsHtml = proj.metrics.map(m => `
      <div class="proj-metric">
        <span class="proj-metric-val">${m.value}</span>
        <span class="proj-metric-lbl">${m.label}</span>
      </div>
    `).join('');
    
    const tagsHtml = proj.tags.map(t => `<span class="proj-tag">${t}</span>`).join('');
    
    return `
      <div class="proj-card">
        <div class="proj-header">
          <span class="proj-title">${proj.name}</span>
          ${proj.url ? `<a href="${proj.url}" target="_blank" rel="noopener" class="proj-link">↗ GitHub</a>` : ''}
        </div>
        ${proj.subtitle ? `<p class="proj-subtitle">${proj.subtitle}</p>` : ''}
        <p class="proj-desc">${proj.description}</p>
        <div class="proj-metrics">
          ${metricsHtml}
        </div>
        <div class="proj-tags">
          ${tagsHtml}
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="app-projects">
      ${projHtml || '<p>No projects added yet.</p>'}
    </div>
  `;
};

const buildPublicationsContent = () => {
  if (!RESUME.publications || RESUME.publications.length === 0) {
    return `<div class="app-publications"><p>No publications listed.</p></div>`;
  }

  const pubHtml = RESUME.publications.map(pub => {
    const statusClass = pub.status.toLowerCase() === 'published' ? 'published' : 'presented';
    return `
      <div class="pub-entry">
        <span class="pub-badge ${statusClass}">${pub.status}</span>
        <h3 class="pub-title">${pub.title}</h3>
        <p class="pub-venue">${pub.venue}</p>
        ${pub.details ? `<p class="pub-details">${pub.details}</p>` : ''}
        ${pub.url ? `<a href="${pub.url}" target="_blank" rel="noopener" class="pub-link">Read Paper ↗</a>` : ''}
      </div>
    `;
  }).join('');

  return `
    <div class="app-publications">
      ${pubHtml}
    </div>
  `;
};

const buildAchievementsContent = () => {
  const achHtml = RESUME.achievements.map(ach => `
    <div class="ach-item">
      <span class="ach-icon">${ach.icon || '🏆'}</span>
      <span>${ach.text}</span>
    </div>
  `).join('');

  return `
    <div class="app-achievements">
      ${achHtml || '<p>No achievements added yet.</p>'}
    </div>
  `;
};

const buildContactContent = () => {
  const gridItems = [];
  
  if (RESUME.email) {
    gridItems.push(`
      <div class="contact-card" onclick="window.open('mailto:${RESUME.email}')">
        <div class="contact-icon">📧</div>
        <div class="contact-label">Email</div>
        <span class="contact-value">${RESUME.email}</span>
      </div>
    `);
  }
  if (RESUME.phone) {
    gridItems.push(`
      <div class="contact-card">
        <div class="contact-icon">📱</div>
        <div class="contact-label">Phone</div>
        <span class="contact-value">${RESUME.phone}</span>
      </div>
    `);
  }
  if (RESUME.social.linkedin.url) {
    gridItems.push(`
      <div class="contact-card" onclick="window.open('${RESUME.social.linkedin.url}', '_blank')">
        <div class="contact-icon">💼</div>
        <div class="contact-label">LinkedIn</div>
        <span class="contact-value">${RESUME.social.linkedin.username || 'Connect'}</span>
      </div>
    `);
  }
  if (RESUME.social.github.url) {
    gridItems.push(`
      <div class="contact-card" onclick="window.open('${RESUME.social.github.url}', '_blank')">
        <div class="contact-icon">🐙</div>
        <div class="contact-label">GitHub</div>
        <span class="contact-value">${RESUME.social.github.username || 'Follow'}</span>
      </div>
    `);
  }

  return `
    <div class="app-contact">
      <p class="contact-intro">I'm always open to discussing new opportunities, collaborations, or just a good tech conversation. Feel free to reach out through any of the channels below!</p>
      <div class="contact-grid">
        ${gridItems.join('')}
      </div>
      ${RESUME.email ? `<a href="mailto:${RESUME.email}" class="contact-cta">✉️ Let's Connect</a>` : ''}
    </div>
  `;
};

const APP_DATA = {
  about: {
    title: 'About Me',
    icon: '👤',
    width: 650,
    get content() { return buildAboutContent(); }
  },
  experience: {
    title: 'Experience',
    icon: '💼',
    width: 700,
    get content() { return buildExperienceContent(); }
  },
  skills: {
    title: 'Skills',
    icon: '🛠',
    width: 620,
    get content() { return buildSkillsContent(); }
  },
  projects: {
    title: 'Projects',
    icon: '🚀',
    width: 720,
    get content() { return buildProjectsContent(); }
  },
  publications: {
    title: 'Publications',
    icon: '📄',
    width: 700,
    get content() { return buildPublicationsContent(); }
  },
  achievements: {
    title: 'Achievements',
    icon: '🏆',
    width: 620,
    get content() { return buildAchievementsContent(); }
  },
  contact: {
    title: 'Contact',
    icon: '📬',
    width: 600,
    get content() { return buildContactContent(); }
  },
  dino: {
    title: 'Dino Run',
    icon: '🦖',
    width: 600,
    content: `
      <div class="app-dino" style="padding: 12px; text-align: center; font-family: var(--font-system);">
        <h2 style="margin: 0 0 4px; font-size: 1.1rem; color: var(--text-primary);">Dino Run (Offline)</h2>
        <p style="margin: 0 0 16px; font-size: 0.8rem; color: var(--text-secondary);">Press SPACE or Click to Jump. Avoid the obstacles!</p>
        <div style="position: relative; background: #f7f7f7; border-radius: 8px; border: 1px solid var(--border); overflow: hidden; height: 180px; width: 100%;">
          <canvas id="dino-canvas" width="550" height="180" style="display: block; width: 100%; height: 100%;"></canvas>
          <div id="dino-gameover" style="display: none; position: absolute; inset: 0; background: rgba(0,0,0,0.7); flex-direction: column; align-items: center; justify-content: center; color: white; z-index: 1000;">
            <div style="font-size: 1.5rem; font-weight: bold; margin-bottom: 8px;">GAME OVER</div>
            <div style="font-size: 0.9rem; margin-bottom: 16px;">Score: <span id="dino-final-score">0</span></div>
            <button id="dino-restart-btn" style="background: var(--accent); color: white; padding: 6px 16px; border-radius: 4px; border: none; cursor: pointer; font-size: 0.85rem;">Restart</button>
          </div>
        </div>
        <div style="display: flex; justify-content: space-between; margin-top: 10px; font-size: 0.8rem; color: var(--text-secondary);">
          <span>Score: <span id="dino-score-val" style="font-weight: bold; color: var(--text-primary);">0</span></span>
          <span>High Score: <span id="dino-highscore-val" style="font-weight: bold; color: var(--text-primary);">0</span></span>
        </div>
      </div>
    `
  },
  terminal: {
    title: 'Terminal',
    icon: '⬛',
    width: 700,
    content: `
      <div class="app-terminal">
        <div class="terminal-body">
          <div id="terminal-output"></div>
          <div class="terminal-input-line">
            <span class="terminal-prompt">visitor@${firstName}:~$</span>
            <input type="text" id="terminal-input" autocomplete="off" spellcheck="false" />
          </div>
        </div>
      </div>
    `
  }
};

// ─── TERMINAL SYSTEM ────────────────────────────────────────

const WELCOME_ASCII = `\x1b[cyan]
  ╔═══════════════════════════════════════════════════╗
  ║                                                   ║
  ║   ██████╗  ██████╗ ██████╗ ████████╗              ║
  ║   ██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝              ║
  ║   ██████╔╝██║   ██║██████╔╝   ██║                 ║
  ║   ██╔═══╝ ██║   ██║██╔══██╗   ██║                 ║
  ║   ██║     ╚██████╔╝██║  ██║   ██║                 ║
  ║   ╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝                 ║
  ║                                                   ║
  ║     Welcome to ${RESUME.initials || 'Dev'}OS Terminal v2.0               ║
  ║     Type 'help' for available commands            ║
  ║                                                   ║
  ╚═══════════════════════════════════════════════════╝
\x1b[reset]`;

const TERMINAL_COMMANDS = {
  help: () => `\x1b[green]Available Commands:\x1b[reset]
  \x1b[yellow]about\x1b[reset]          — Who am I
  \x1b[yellow]education\x1b[reset]      — Academic background
  \x1b[yellow]skills\x1b[reset]         — Technical skills
  \x1b[yellow]experience\x1b[reset]     — Work experience
  \x1b[yellow]projects\x1b[reset]       — Featured projects
  \x1b[yellow]publications\x1b[reset]   — Research publications
  \x1b[yellow]achievements\x1b[reset]   — Awards & recognitions
  \x1b[yellow]leadership\x1b[reset]     — Leadership roles
  \x1b[yellow]contact\x1b[reset]        — Get in touch
  \x1b[yellow]social\x1b[reset]         — Social links
  \x1b[yellow]neofetch\x1b[reset]       — System info
  \x1b[yellow]history\x1b[reset]        — Command history
  \x1b[yellow]theme\x1b[reset]          — Cycle wallpaper theme
  \x1b[yellow]clear\x1b[reset]          — Clear terminal
  \x1b[yellow]exit\x1b[reset]           — Close terminal

  \x1b[dim]Easter eggs: try sudo, matrix, ls, cat, whoami, date, pwd\x1b[reset]`,

  about: () => `\x1b[cyan]━━━ About ${RESUME.name} ━━━\x1b[reset]

  Hi! I'm \x1b[green]${RESUME.name}\x1b[reset].
  ${RESUME.tagline}

  ${RESUME.bio}

  📧  ${RESUME.email}
  📱  ${RESUME.phone}
  🔗  linkedin: ${RESUME.social.linkedin.username || 'LinkedIN'}
  🐙  github: ${RESUME.social.github.username || 'GitHub'}`,

  education: () => {
    const eduStr = RESUME.education.map(e => `  🎓  \x1b[green]${e.school}\x1b[reset]
      ${e.degree}
      ${e.years} ${e.gpa ? `· \x1b[yellow]${e.gpa}\x1b[reset]` : ''}
      ${e.honors ? `· ${e.honors}` : ''}`).join('\n\n');
    return `\x1b[cyan]━━━ Education ━━━\x1b[reset]\n\n${eduStr}`;
  },

  skills: () => {
    const skillsStr = RESUME.skills.map(s => `  \x1b[green]${s.icon || '▸'} ${s.name}:\x1b[reset]    ${s.items.join(' · ')}`).join('\n');
    return `\x1b[cyan]━━━ Technical Skills ━━━\x1b[reset]\n\n${skillsStr}`;
  },

  experience: () => {
    const expStr = RESUME.experience.map(exp => {
      const bullets = exp.bullets.map(b => `    • ${b}`).join('\n');
      return `  \x1b[green]▸ ${exp.company}\x1b[reset]  ·  ${exp.role}  ·  ${exp.location}
    \x1b[dim]${exp.date}\x1b[reset]
${bullets}`;
    }).join('\n\n');
    return `\x1b[cyan]━━━ Work Experience ━━━\x1b[reset]\n\n${expStr}`;
  },

  projects: () => {
    const projStr = RESUME.projects.map(proj => {
      return `  \x1b[green]▸ ${proj.name}\x1b[reset] — ${proj.subtitle || ''}
    ${proj.description}
    ${proj.url ? `🔗  ${proj.url.replace('https://', '')}` : ''}`;
    }).join('\n\n');
    return `\x1b[cyan]━━━ Featured Projects ━━━\x1b[reset]\n\n${projStr}`;
  },

  publications: () => {
    if (!RESUME.publications || RESUME.publications.length === 0) {
      return `No research publications listed.`;
    }
    const pubStr = RESUME.publications.map(pub => {
      return `  📄  \x1b[green][${pub.status}]\x1b[reset] "${pub.title}"
      ${pub.venue} ${pub.details ? `· ${pub.details}` : ''}
      ${pub.url ? `🔗  ${pub.url.replace('https://', '')}` : ''}`;
    }).join('\n\n');
    return `\x1b[cyan]━━━ Publications ━━━\x1b[reset]\n\n${pubStr}`;
  },

  achievements: () => {
    const achStr = RESUME.achievements.map(ach => `  ${ach.icon || '🏅'}  ${ach.text.replace(/<\/?strong>/g, '')}`).join('\n');
    return `\x1b[cyan]━━━ Achievements ━━━\x1b[reset]\n\n${achStr}`;
  },

  leadership: () => {
    if (!RESUME.leadership || RESUME.leadership.length === 0) {
      return `No leadership roles listed.`;
    }
    const leadStr = RESUME.leadership.map(lead => `  ${lead.icon || '📌'}  \x1b[green]${lead.title}\x1b[reset]
      ${lead.description}`).join('\n\n');
    return `\x1b[cyan]━━━ Leadership & Activities ━━━\x1b[reset]\n\n${leadStr}`;
  },

  contact: () => `\x1b[cyan]━━━ Contact ━━━\x1b[reset]

  📧  Email:     \x1b[green]${RESUME.email}\x1b[reset]
  📱  Phone:     \x1b[green]${RESUME.phone}\x1b[reset]
  💼  LinkedIn:  \x1b[green]${RESUME.social.linkedin.url.replace('https://', '')}\x1b[reset]
  🐙  GitHub:    \x1b[green]${RESUME.social.github.url.replace('https://', '')}\x1b[reset]`,

  social: () => {
    const socialStr = Object.entries(RESUME.social)
      .filter(([_, v]) => v && v.url)
      .map(([k, v]) => `  🔗  ${k.toUpperCase()}:${' '.repeat(10 - k.length)}${v.url}`)
      .join('\n');
    return `\x1b[cyan]━━━ Social Links ━━━\x1b[reset]\n\n${socialStr}`;
  },

  neofetch: () => {
    const now = new Date();
    const uptime = Math.floor((now - window._bootTime) / 1000);
    const mins = Math.floor(uptime / 60);
    const secs = uptime % 60;
    return `\x1b[cyan]
        ██████╗ ███████╗
       ██╔═══██╗██╔════╝
       ██║   ██║███████╗
       ██║   ██║╚════██║
       ╚██████╔╝███████║
        ╚═════╝ ╚══════╝\x1b[reset]
                          \x1b[green]visitor\x1b[reset]@\x1b[green]${firstName}\x1b[reset]
                          ──────────────
                          \x1b[yellow]OS:\x1b[reset]       ${RESUME.initials || 'Dev'}OS v2.0
                          \x1b[yellow]Host:\x1b[reset]     ${RESUME.name}
                          \x1b[yellow]Kernel:\x1b[reset]   Vanilla JS + CSS
                          \x1b[yellow]Uptime:\x1b[reset]   ${mins}m ${secs}s
                          \x1b[yellow]Shell:\x1b[reset]    ${firstName}-terminal 1.0
                          \x1b[yellow]DE:\x1b[reset]       ${RESUME.initials || 'Dev'}DE (macOS-style)
                          \x1b[yellow]Theme:\x1b[reset]    Deep Space
                          \x1b[yellow]Terminal:\x1b[reset] TermWindow
                          \x1b[yellow]CPU:\x1b[reset]      Coffee-powered ☕
                          \x1b[yellow]Memory:\x1b[reset]   Unlimited curiosity`;
  },

  whoami: () => `visitor`,
  pwd: () => `/home/visitor`,
  date: () => new Date().toString(),
  ls: () => `\x1b[cyan]about.txt\x1b[reset]   \x1b[cyan]experience.txt\x1b[reset]   \x1b[cyan]skills.txt\x1b[reset]   \x1b[cyan]projects.txt\x1b[reset]   \x1b[cyan]contact.txt\x1b[reset]`,

  cat: (args) => {
    const fileMap = {
      'about.txt': () => TERMINAL_COMMANDS.about(),
      'experience.txt': () => TERMINAL_COMMANDS.experience(),
      'skills.txt': () => TERMINAL_COMMANDS.skills(),
      'projects.txt': () => TERMINAL_COMMANDS.projects(),
      'contact.txt': () => TERMINAL_COMMANDS.contact(),
    };
    if (!args || !args.trim()) return `\x1b[red]Usage: cat <filename>\x1b[reset]\nAvailable files: ${Object.keys(fileMap).join(', ')}`;
    const file = args.trim();
    if (fileMap[file]) return fileMap[file]();
    return `\x1b[red]cat: ${file}: No such file or directory\x1b[reset]`;
  },

  clear: () => '__CLEAR__',
  exit: () => '__EXIT__',
  theme: () => '__THEME__',
  history: () => '__HISTORY__',
  matrix: () => '__MATRIX__',
  [`sudo hire ${firstName}`]: () => `\x1b[green]
  ╔═══════════════════════════════════════════════╗
  ║                                               ║
  ║   ✅  HIRING APPROVED!                        ║
  ║                                               ║
  ║   ${RESUME.name} has been added to your team.  ║
  ║   Starting Date: Immediately                  ║
  ║   Role: Whatever you need 🚀                  ║
  ║                                               ║
  ║   📧  ${RESUME.email}               ║
  ║   📱  ${RESUME.phone}                           ║
  ║                                               ║
  ╚═══════════════════════════════════════════════╝
\x1b[reset]`,
};

// Add standard sudo command
TERMINAL_COMMANDS[`sudo hire ${firstName}`] = TERMINAL_COMMANDS[`sudo hire ${firstName}`] || TERMINAL_COMMANDS['sudo hire developer'];

const COMMAND_LIST = [
  'help', 'about', 'education', 'skills', 'experience',
  'projects', 'publications', 'achievements', 'leadership',
  'contact', 'social', 'neofetch', 'history', 'theme',
  'clear', 'exit', 'whoami', 'date', 'pwd', 'ls', 'cat',
  `sudo hire ${firstName}`, 'matrix'
];

// ─── TERMINAL CLASS ─────────────────────────────────────────

class Terminal {
  constructor() {
    this.history = [];
    this.historyIndex = -1;
    this.output = null;
    this.input = null;
    this.initialized = false;
  }

  init() {
    this.output = document.getElementById('terminal-output');
    this.input = document.getElementById('terminal-input');
    if (!this.output || !this.input) return;

    if (!this.initialized) {
      this.print(WELCOME_ASCII);
      this.initialized = true;
    }

    this.input.addEventListener('keydown', (e) => this.handleKey(e));
    this.input.focus();
  }

  handleKey(e) {
    if (e.key === 'Enter') {
      const cmd = this.input.value.trim();
      this.input.value = '';
      if (cmd) {
        this.history.push(cmd);
        this.historyIndex = this.history.length;
      }
      this.print(`\x1b[green]visitor@${firstName}:~$\x1b[reset] ${this.escapeHtml(cmd)}`);
      this.execute(cmd);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (this.historyIndex > 0) {
        this.historyIndex--;
        this.input.value = this.history[this.historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (this.historyIndex < this.history.length - 1) {
        this.historyIndex++;
        this.input.value = this.history[this.historyIndex];
      } else {
        this.historyIndex = this.history.length;
        this.input.value = '';
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      this.autoComplete();
    }
  }

  autoComplete() {
    const val = this.input.value.trim();
    if (!val) return;
    const matches = COMMAND_LIST.filter(c => c.startsWith(val));
    if (matches.length === 1) {
      this.input.value = matches[0];
    } else if (matches.length > 1) {
      this.print(`\x1b[green]visitor@${firstName}:~$\x1b[reset] ${this.escapeHtml(val)}`);
      this.print(matches.join('  '));
    }
  }

  execute(cmd) {
    const lower = cmd.toLowerCase().trim();

    // Special multi-word commands
    if (lower === `sudo hire ${firstName}`) {
      this.print(TERMINAL_COMMANDS[`sudo hire ${firstName}`]());
      return;
    }

    if (lower.startsWith('sudo ') && lower !== `sudo hire ${firstName}`) {
      this.print(`\x1b[red]Permission denied: with great power comes great responsibility.\x1b[reset]\nTry: \x1b[yellow]sudo hire ${firstName}\x1b[reset] 😉`);
      return;
    }

    // cat with argument
    if (lower.startsWith('cat ')) {
      this.print(TERMINAL_COMMANDS.cat(cmd.slice(4)));
      return;
    }

    // Special returns
    if (lower === 'clear') {
      this.output.innerHTML = '';
      return;
    }
    if (lower === 'exit') {
      windowManager.closeWindow('terminal');
      return;
    }
    if (lower === 'history') {
      if (this.history.length === 0) {
        this.print('\x1b[dim]No command history yet.\x1b[reset]');
      } else {
        const hist = this.history.map((c, i) => `  ${i + 1}  ${c}`).join('\n');
        this.print(hist);
      }
      return;
    }
    if (lower === 'theme') {
      cycleWallpaper();
      this.print('\x1b[green]✓ Wallpaper theme changed!\x1b[reset]');
      return;
    }
    if (lower === 'matrix') {
      this.print('\x1b[green]Initiating Matrix rain...\x1b[reset]');
      this.runMatrix();
      return;
    }

    // Standard commands
    if (TERMINAL_COMMANDS[lower]) {
      const result = TERMINAL_COMMANDS[lower]();
      if (typeof result === 'string') this.print(result);
      return;
    }

    // Unknown command
    this.print(`\x1b[red]Command not found: ${this.escapeHtml(cmd)}\x1b[reset]\nType \x1b[yellow]help\x1b[reset] for available commands.`);
  }

  print(text) {
    if (!this.output) return;
    const div = document.createElement('div');
    div.className = 'terminal-line';
    div.innerHTML = this.formatAnsi(text);
    this.output.appendChild(div);
    // scroll to bottom
    const termBody = this.output.closest('.terminal-body');
    if (termBody) termBody.scrollTop = termBody.scrollHeight;
  }

  formatAnsi(text) {
    return text
      .replace(/\x1b\[green\]/g, '<span class="t-green">')
      .replace(/\x1b\[cyan\]/g, '<span class="t-cyan">')
      .replace(/\x1b\[yellow\]/g, '<span class="t-yellow">')
      .replace(/\x1b\[red\]/g, '<span class="t-red">')
      .replace(/\x1b\[dim\]/g, '<span class="t-dim">')
      .replace(/\x1b\[reset\]/g, '</span>');
  }

  escapeHtml(str) {
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }

  runMatrix() {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;z-index:999;pointer-events:none;';
    const termBody = this.output.closest('.app-terminal');
    if (!termBody) return;
    termBody.style.position = 'relative';
    termBody.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = termBody.offsetWidth;
    canvas.height = termBody.offsetHeight;

    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = new Array(columns).fill(1);
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*サンスカル';

    let frame = 0;
    const maxFrames = 100;

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#0f0';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      frame++;
      if (frame < maxFrames) {
        requestAnimationFrame(draw);
      } else {
        canvas.remove();
        this.print('\x1b[green]Matrix rain ended. Welcome back to reality.\x1b[reset]');
      }
    };

    requestAnimationFrame(draw);
  }
}

// ─── WINDOW MANAGER ─────────────────────────────────────────

class WindowManager {
  constructor() {
    this.windows = new Map(); // appName -> DOM element
    this.zIndex = 100;
    this.cascadeOffset = 0;
    this.focusedApp = null;
    this.container = null;
    this.terminal = new Terminal();
  }

  init() {
    this.container = document.getElementById('windows-container');
  }

  openApp(appName) {
    // Single instance check
    if (this.windows.has(appName)) {
      const win = this.windows.get(appName);
      if (win.classList.contains('minimized')) {
        win.classList.remove('minimized');
      }
      this.focusWindow(appName);
      return;
    }

    const app = APP_DATA[appName];
    if (!app) return;

    const win = document.createElement('div');
    win.className = 'window';
    win.dataset.app = appName;

    // Cascading position
    this.cascadeOffset = (this.cascadeOffset + 1) % 8;
    const baseLeft = Math.max(80, (window.innerWidth - app.width) / 2);
    const baseTop = 80;
    const left = baseLeft + this.cascadeOffset * 28;
    const top = baseTop + this.cascadeOffset * 28;

    this.zIndex++;
    win.style.left = `${left}px`;
    win.style.top = `${top}px`;
    win.style.width = `${app.width}px`;
    win.style.zIndex = this.zIndex;

    win.innerHTML = `
      <div class="window-titlebar">
        <div class="window-controls">
          <button class="win-btn win-close"></button>
          <button class="win-btn win-minimize"></button>
          <button class="win-btn win-maximize"></button>
        </div>
        <span class="window-title">${app.icon} ${app.title}</span>
      </div>
      <div class="window-body">
        ${app.content}
      </div>
    `;

    this.container.appendChild(win);
    this.windows.set(appName, win);

    // Dock indicator
    const dockItem = document.querySelector(`.dock-item[data-app="${appName}"]`);
    if (dockItem) dockItem.classList.add('open');

    // Event listeners
    this.setupWindowEvents(win, appName);

    // Focus
    this.focusWindow(appName);

    // Animate in
    requestAnimationFrame(() => {
      win.classList.add('visible');
    });

    // Terminal special init
    if (appName === 'terminal') {
      setTimeout(() => this.terminal.init(), 50);
    }

    // Dino game special init
    if (appName === 'dino') {
      setTimeout(() => initDinoGame(), 50);
    }
  }

  setupWindowEvents(win, appName) {
    const titlebar = win.querySelector('.window-titlebar');
    const closeBtn = win.querySelector('.win-close');
    const minBtn = win.querySelector('.win-minimize');
    const maxBtn = win.querySelector('.win-maximize');

    // Close
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.closeWindow(appName);
    });

    // Minimize
    minBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      win.classList.add('minimized');
    });

    // Maximize
    maxBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      win.classList.toggle('maximized');
    });

    // Focus on click
    win.addEventListener('mousedown', () => {
      this.focusWindow(appName);
    });

    // Drag
    this.setupDrag(win, titlebar);
  }

  setupDrag(win, titlebar) {
    let isDragging = false;
    let startX, startY, initialLeft, initialTop;

    const onMouseDown = (e) => {
      // Don't drag when clicking buttons
      if (e.target.closest('.win-btn')) return;
      // Don't drag maximized windows
      if (win.classList.contains('maximized')) return;

      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      initialLeft = win.offsetLeft;
      initialTop = win.offsetTop;
      win.classList.add('dragging');
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
      e.preventDefault();
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      win.style.left = `${initialLeft + dx}px`;
      win.style.top = `${initialTop + dy}px`;
    };

    const onMouseUp = () => {
      isDragging = false;
      win.classList.remove('dragging');
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    titlebar.addEventListener('mousedown', onMouseDown);
  }

  focusWindow(appName) {
    const win = this.windows.get(appName);
    if (!win) return;

    // Remove focus from all
    this.windows.forEach((w) => w.classList.remove('focused'));

    // Bring to front
    this.zIndex++;
    win.style.zIndex = this.zIndex;
    win.classList.add('focused');
    this.focusedApp = appName;

    // Update status bar
    const app = APP_DATA[appName];
    const title = document.getElementById('active-window-title');
    if (title && app) {
      title.textContent = app.title;
    }

    // Focus terminal input if terminal
    if (appName === 'terminal') {
      const inp = document.getElementById('terminal-input');
      if (inp) inp.focus();
    }
  }

  closeWindow(appName) {
    const win = this.windows.get(appName);
    if (!win) return;

    win.classList.add('closing');
    setTimeout(() => {
      win.remove();
      this.windows.delete(appName);

      // Dock indicator
      const dockItem = document.querySelector(`.dock-item[data-app="${appName}"]`);
      if (dockItem) dockItem.classList.remove('open');

      // Update focused
      if (this.focusedApp === appName) {
        this.focusedApp = null;
        const title = document.getElementById('active-window-title');
        if (title) title.textContent = 'Finder';

        // Focus next top window
        let topZ = 0;
        let topApp = null;
        this.windows.forEach((w, name) => {
          const z = parseInt(w.style.zIndex) || 0;
          if (z > topZ && !w.classList.contains('minimized')) {
            topZ = z;
            topApp = name;
          }
        });
        if (topApp) this.focusWindow(topApp);
      }

      // Reset terminal state if closing terminal
      if (appName === 'terminal') {
        this.terminal.initialized = false;
      }
    }, 300);
  }

  closeAllWindows() {
    const apps = Array.from(this.windows.keys());
    apps.forEach(app => this.closeWindow(app));
  }

  getFocusedWindow() {
    if (!this.focusedApp) return null;
    return this.windows.get(this.focusedApp) || null;
  }

  openAboutOS() {
    // Remove existing about-os if any
    const existing = this.container.querySelector('.window[data-app="about-os"]');
    if (existing) {
      existing.remove();
    }

    this.zIndex++;
    const win = document.createElement('div');
    win.className = 'window visible';
    win.dataset.app = 'about-os';
    win.style.width = '420px';
    win.style.left = `${(window.innerWidth - 420) / 2}px`;
    win.style.top = '160px';
    win.style.zIndex = this.zIndex;

    win.innerHTML = `
      <div class="window-titlebar">
        <div class="window-controls">
          <button class="win-btn win-close"></button>
          <button class="win-btn win-minimize"></button>
          <button class="win-btn win-maximize"></button>
        </div>
        <span class="window-title">About ${RESUME.initials || 'Dev'}OS</span>
      </div>
      <div class="window-body">
        <div style="text-align:center;padding:32px 24px;">
          <div style="font-size:48px;margin-bottom:12px;">💻</div>
          <h2 style="margin:0 0 4px;">${RESUME.initials || 'Dev'}OS</h2>
          <p style="color:var(--text-secondary);margin:0 0 16px;">Version 2.0.0</p>
          <hr style="border:none;border-top:1px solid var(--border);margin:16px 0;">
          <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;">
            A creative macOS-style portfolio template<br/>
            customized by <strong style="color:var(--text-primary);">${RESUME.name}</strong>
          </p>
          <p style="font-size:12px;color:var(--text-tertiary);margin-top:12px;">
            Built with Vanilla JS + CSS + Vite<br/>
            No frameworks harmed in the making ✨
          </p>
          <p style="font-size:11px;color:var(--text-muted);margin-top:16px;">
            Template designed by <a href="https://www.linkedin.com/in/sanskarbansal05/" target="_blank" rel="noopener" style="color:var(--accent);font-weight:600;text-decoration:none;">Sanskar Bansal</a> 🚀
          </p>
          <div style="margin-top:20px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            ${RESUME.social.github.url ? `<a href="${RESUME.social.github.url}" target="_blank" rel="noopener" style="padding:6px 14px;border-radius:6px;background:var(--accent);color:#fff;text-decoration:none;font-size:13px;">GitHub</a>` : ''}
            ${RESUME.social.linkedin.url ? `<a href="${RESUME.social.linkedin.url}" target="_blank" rel="noopener" style="padding:6px 14px;border-radius:6px;background:var(--accent);color:#fff;text-decoration:none;font-size:13px;">LinkedIn</a>` : ''}
          </div>
        </div>
      </div>
    `;

    this.container.appendChild(win);

    // Close button
    win.querySelector('.win-close').addEventListener('click', () => {
      win.classList.add('closing');
      setTimeout(() => win.remove(), 300);
    });

    // Drag
    this.setupDrag(win, win.querySelector('.window-titlebar'));
  }
}

// ─── GLOBAL INSTANCES ───────────────────────────────────────

const windowManager = new WindowManager();
let currentWallpaper = 0;

// ─── WALLPAPER CYCLING ──────────────────────────────────────

function cycleWallpaper() {
  const wallpaper = document.getElementById('wallpaper');
  if (!wallpaper) return;
  wallpaper.classList.remove('wallpaper-1', 'wallpaper-2', 'wallpaper-3');
  currentWallpaper = (currentWallpaper % 3) + 1;
  wallpaper.classList.add(`wallpaper-${currentWallpaper}`);
}

// ─── CLOCK ──────────────────────────────────────────────────

function updateClock() {
  const el = document.getElementById('status-clock');
  if (!el) return;
  const now = new Date();
  let hours = now.getHours();
  const mins = now.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  el.textContent = `${hours}:${mins} ${ampm}`;
}

// ─── BOOT SEQUENCE ──────────────────────────────────────────

function bootSequence() {
  window._bootTime = new Date();
  
  // Set details on boot screen & status bar logo
  const bootLogo = document.getElementById('boot-logo');
  if (bootLogo) bootLogo.textContent = RESUME.initials || 'OS';
  
  const statusLogo = document.getElementById('status-logo');
  if (statusLogo) statusLogo.textContent = RESUME.initials || 'OS';
  
  // Set tab titles
  document.title = `${RESUME.initials || 'Dev'}OS — ${RESUME.name}'s Portfolio`;

  setTimeout(() => {
    document.body.classList.add('booted');

    setTimeout(() => {
      const desktop = document.getElementById('desktop');
      if (desktop) desktop.classList.remove('hidden');

      // Start clock
      updateClock();
      setInterval(updateClock, 1000);

      // Init window manager
      windowManager.init();

      // Setup all interactions
      setupDock();
      setupContextMenu();
      setupDesktopIcons();
      setupStatusBar();
      setupKeyboardShortcuts();
      setupEasterEggs();

      // Start Guided Walkthrough after 1.2s
      setTimeout(() => startWalkthrough(), 1200);
    }, 600);
  }, 2500);
}

// ─── DOCK ───────────────────────────────────────────────────

function setupDock() {
  const dock = document.getElementById('dock');
  if (!dock) return;

  const dockItems = dock.querySelectorAll('.dock-item');

  // Click → open app
  dockItems.forEach(item => {
    item.addEventListener('click', () => {
      const appName = item.dataset.app;
      if (!appName) return;

      // Bounce animation
      item.classList.add('bouncing');
      setTimeout(() => item.classList.remove('bouncing'), 600);

      windowManager.openApp(appName);
    });
  });

  // Mouse proximity magnification
  const dockContainer = dock.querySelector('.dock-container') || dock;
  const icons = dock.querySelectorAll('.dock-icon');

  dockContainer.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX;

    dockItems.forEach(item => {
      const icon = item.querySelector('.dock-icon');
      if (!icon) return;

      const itemRect = item.getBoundingClientRect();
      const itemCenter = itemRect.left + itemRect.width / 2;
      const distance = Math.abs(mouseX - itemCenter);

      const maxDist = 120;
      let scale = 1.0;

      if (distance < 30) {
        scale = 1.4;
      } else if (distance < 60) {
        scale = 1.2;
      } else if (distance < maxDist) {
        scale = 1.0 + 0.2 * (1 - (distance - 60) / (maxDist - 60));
      }

      icon.style.transform = `scale(${scale})`;
    });
  });

  dockContainer.addEventListener('mouseleave', () => {
    icons.forEach(icon => {
      icon.style.transform = 'scale(1)';
    });
  });
}

// ─── CONTEXT MENU ───────────────────────────────────────────

function setupContextMenu() {
  const menu = document.getElementById('context-menu');
  const desktop = document.getElementById('desktop');
  if (!menu || !desktop) return;

  // Set dynamic content in context menu
  const aboutOSItem = menu.querySelector('.context-item[data-action="about-os"]');
  if (aboutOSItem) aboutOSItem.textContent = `ℹ️ About ${RESUME.initials || 'Dev'}OS`;

  // Right-click on desktop background
  desktop.addEventListener('contextmenu', (e) => {
    // Only show on desktop background, not on windows or dock
    if (e.target.closest('.window') || e.target.closest('#dock') || e.target.closest('#status-bar')) {
      return;
    }
    e.preventDefault();

    menu.style.left = `${e.clientX}px`;
    menu.style.top = `${e.clientY}px`;
    menu.classList.remove('hidden');

    // Ensure menu stays within viewport
    requestAnimationFrame(() => {
      const rect = menu.getBoundingClientRect();
      if (rect.right > window.innerWidth) {
        menu.style.left = `${window.innerWidth - rect.width - 8}px`;
      }
      if (rect.bottom > window.innerHeight) {
        menu.style.top = `${window.innerHeight - rect.height - 8}px`;
      }
    });
  });

  // Left-click anywhere hides context menu
  document.addEventListener('click', () => {
    menu.classList.add('hidden');
  });

  // Context menu actions
  menu.querySelectorAll('.context-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      const action = item.dataset.action;
      menu.classList.add('hidden');

      switch (action) {
        case 'about-os':
          windowManager.openAboutOS();
          break;
        case 'wallpaper':
          cycleWallpaper();
          break;
        case 'walkthrough':
          startWalkthrough(true);
          break;
        case 'terminal':
          windowManager.openApp('terminal');
          break;
        case 'github':
          if (RESUME.social.github.url) window.open(RESUME.social.github.url, '_blank');
          break;
        case 'linkedin':
          if (RESUME.social.linkedin.url) window.open(RESUME.social.linkedin.url, '_blank');
          break;
      }
    });
  });
}

// ─── DESKTOP ICONS ──────────────────────────────────────────

function setupDesktopIcons() {
  const container = document.getElementById('desktop-icons');
  if (!container) return;

  // Build desktop icons dynamically from resume-data.js
  container.innerHTML = RESUME.desktopIcons.map(icon => `
    <div class="desktop-icon" data-url="${icon.url}" title="${icon.label}">
      <div class="desktop-icon-img">${icon.emoji}</div>
      <span class="desktop-icon-label">${icon.label}</span>
    </div>
  `).join('');

  // Bind double-click events
  container.querySelectorAll('.desktop-icon[data-url]').forEach(icon => {
    icon.addEventListener('dblclick', () => {
      const url = icon.dataset.url;
      if (url) window.open(url, '_blank');
    });
  });
}

// ─── STATUS BAR ─────────────────────────────────────────────

function setupStatusBar() {
  const aboutBtn = document.getElementById('menu-about-os');
  if (aboutBtn) {
    aboutBtn.addEventListener('click', () => {
      windowManager.openAboutOS();
    });
  }
}

// ─── NOTIFICATION ───────────────────────────────────────────

function showNotification() {
  const notif = document.getElementById('notification');
  if (!notif) return;

  // Dynamically set notification title & message
  const notifTitle = document.getElementById('notif-title');
  if (notifTitle) notifTitle.textContent = `Welcome to ${RESUME.initials || 'Dev'}OS`;

  const notifBody = notif.querySelector('.notif-body');
  if (notifBody) notifBody.textContent = `Click dock icons to explore ${RESUME.name}'s resume. Try right-clicking the desktop!`;

  notif.classList.remove('hidden');

  // Auto-hide after 6s
  const timer = setTimeout(() => {
    notif.classList.add('hidden');
  }, 6000);

  // Close button
  const closeBtn = document.getElementById('notif-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      clearTimeout(timer);
      notif.classList.add('hidden');
    }, { once: true });
  }
}

// ─── KEYBOARD SHORTCUTS ─────────────────────────────────────

function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    // Escape: close context menu, then close focused window
    if (e.key === 'Escape') {
      const menu = document.getElementById('context-menu');
      if (menu && !menu.classList.contains('hidden')) {
        menu.classList.add('hidden');
        return;
      }
      if (windowManager.focusedApp) {
        windowManager.closeWindow(windowManager.focusedApp);
      }
    }

    // Ctrl+T / Cmd+T: open terminal
    if ((e.ctrlKey || e.metaKey) && e.key === 't') {
      e.preventDefault();
      windowManager.openApp('terminal');
    }
  });
}

// ─── EASTER EGGS ────────────────────────────────────────────

function setupEasterEggs() {
  // Console greeting
  console.log(
    `%c 👋 Welcome to ${RESUME.name}'s PortfolioOS! `,
    'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-size: 16px; font-weight: bold; padding: 12px 20px; border-radius: 8px;'
  );
  console.log(
    `%c ${RESUME.name} | ${RESUME.email} | ${RESUME.social.github.url || ''} `,
    'color: #888; font-size: 12px; padding: 4px 0;'
  );
  console.log(
    '%c ⚙️ Powered by PortfolioOS Template developed by Sanskar Bansal (https://www.linkedin.com/in/sanskarbansal05/) ',
    'color: #8b83ff; font-size: 11px; padding: 4px 0;'
  );

  // Tab visibility change
  const originalTitle = document.title;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      document.title = "Come back! 👋";
    } else {
      document.title = originalTitle;
    }
  });

  // Konami code: ↑↑↓↓←→←→BA
  const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
  ];
  let konamiIndex = 0;

  document.addEventListener('keydown', (e) => {
    if (e.key === konamiSequence[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiSequence.length) {
        konamiIndex = 0;
        triggerKonamiEffect();
      }
    } else {
      konamiIndex = 0;
    }
  });
}

function triggerKonamiEffect() {
  document.body.style.transition = 'filter 0.3s ease';
  document.body.style.filter = 'hue-rotate(180deg)';
  setTimeout(() => {
    document.body.style.filter = 'hue-rotate(360deg)';
    setTimeout(() => {
      document.body.style.filter = '';
      document.body.style.transition = '';
    }, 300);
  }, 600);
}

// ─── DINO RUN GAME ──────────────────────────────────────────

function initDinoGame() {
  const canvas = document.getElementById('dino-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const gameoverPanel = document.getElementById('dino-gameover');
  const restartBtn = document.getElementById('dino-restart-btn');
  const scoreVal = document.getElementById('dino-score-val');
  const finalScore = document.getElementById('dino-final-score');
  const highscoreVal = document.getElementById('dino-highscore-val');

  let highscore = parseInt(localStorage.getItem('dino_highscore') || '0');
  if (highscoreVal) highscoreVal.textContent = highscore;

  let score = 0;
  let dino = {
    x: 40,
    y: 120,
    width: 20,
    height: 30,
    yVel: 0,
    gravity: 0.5,
    jumpStrength: -9.5,
    isJumping: false
  };

  let obstacles = [];
  let obstacleTimer = 0;
  let gameActive = true;
  let animationId = null;
  let speed = 4.5;

  function jump() {
    if (!dino.isJumping && gameActive) {
      dino.yVel = dino.jumpStrength;
      dino.isJumping = true;
    }
  }

  // Bind controls
  const handleKey = (e) => {
    if (e.key === ' ' || e.key === 'ArrowUp') {
      e.preventDefault();
      jump();
    }
  };

  const handleTouch = (e) => {
    e.preventDefault();
    jump();
  };

  window.addEventListener('keydown', handleKey);
  canvas.addEventListener('mousedown', handleTouch);
  canvas.addEventListener('touchstart', handleTouch);

  // Restart handler
  restartBtn.onclick = () => {
    resetGame();
  };

  function resetGame() {
    score = 0;
    speed = 4.5;
    dino.y = 120;
    dino.yVel = 0;
    dino.isJumping = false;
    obstacles = [];
    obstacleTimer = 0;
    gameActive = true;
    if (gameoverPanel) gameoverPanel.style.display = 'none';
    if (animationId) cancelAnimationFrame(animationId);
    loop();
  }

  function detectCollision(r1, r2) {
    return r1.x < r2.x + r2.width &&
           r1.x + r1.width > r2.x &&
           r1.y < r2.y + r2.height &&
           r1.y + r1.height > r2.y;
  }

  function loop() {
    if (!gameActive) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Ground
    ctx.strokeStyle = '#5a5a78';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 150);
    ctx.lineTo(canvas.width, 150);
    ctx.stroke();

    // Dino Physics
    dino.yVel += dino.gravity;
    dino.y += dino.yVel;

    if (dino.y >= 120) {
      dino.y = 120;
      dino.yVel = 0;
      dino.isJumping = false;
    }

    // Draw Dino (Dinosaur shape)
    ctx.fillStyle = '#6c63ff'; // Accent color
    ctx.beginPath();
    // body
    ctx.fillRect(dino.x, dino.y, dino.width, dino.height);
    // head/eye
    ctx.fillStyle = '#1e1e32';
    ctx.fillRect(dino.x + 12, dino.y + 4, 4, 4); // eye
    ctx.fillStyle = '#6c63ff';
    ctx.fillRect(dino.x + 8, dino.y - 6, 12, 8); // head
    ctx.fillRect(dino.x + 14, dino.y + 2, 8, 4);  // snout
    // tail
    ctx.fillRect(dino.x - 4, dino.y + 10, 4, 10);
    // feet animation
    if (!dino.isJumping && Math.floor(score / 5) % 2 === 0) {
      ctx.fillRect(dino.x + 2, dino.y + 30, 4, 4);
      ctx.fillRect(dino.x + 12, dino.y + 30, 4, 4);
    } else {
      ctx.fillRect(dino.x + 4, dino.y + 30, 4, 4);
      ctx.fillRect(dino.x + 14, dino.y + 30, 4, 4);
    }

    // Spawn Obstacles
    obstacleTimer++;
    if (obstacleTimer > Math.max(50, 100 - speed * 4)) {
      obstacleTimer = 0;
      const height = Math.random() > 0.5 ? 30 : 20;
      obstacles.push({
        x: canvas.width,
        y: 150 - height,
        width: 12,
        height: height
      });
    }

    // Update & Draw Obstacles
    ctx.fillStyle = '#ff6b6b'; // Red cacti
    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obs = obstacles[i];
      obs.x -= speed;

      // Draw Cactus shape
      ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
      // branches
      ctx.fillRect(obs.x - 4, obs.y + obs.height/3, obs.width + 8, 4);
      ctx.fillRect(obs.x - 4, obs.y + obs.height/3 - 4, 4, 4);
      ctx.fillRect(obs.x + obs.width, obs.y + obs.height/3 - 6, 4, 6);

      // Collision Check
      if (detectCollision(dino, obs)) {
        gameActive = false;
        if (gameoverPanel) gameoverPanel.style.display = 'flex';
        if (finalScore) finalScore.textContent = Math.floor(score);
        if (score > highscore) {
          highscore = Math.floor(score);
          localStorage.setItem('dino_highscore', highscore);
          if (highscoreVal) highscoreVal.textContent = highscore;
        }
      }

      // Remove off-screen obstacles
      if (obs.x + obs.width < 0) {
        obstacles.splice(i, 1);
        score += 1;
        if (scoreVal) scoreVal.textContent = Math.floor(score);
        speed += 0.1; // Speed ramp
      }
    }

    // Cleanup listeners when app closes
    const win = canvas.closest('.window');
    if (!win) {
      window.removeEventListener('keydown', handleKey);
      return;
    }

    animationId = requestAnimationFrame(loop);
  }

  // Start initial loop
  resetGame();
}

// ─── GUIDED WALKTHROUGH ─────────────────────────────────────

let currentTourStep = 0;
let tourOverlay = null;
let tourCard = null;

const tourSteps = [
  {
    title: "Welcome to PortfolioOS! 🖥️",
    description: "This is a premium, interactive desktop operating system portfolio. Recruiters can open my work experience, skills, and projects as separate, draggable windows!",
    target: null
  },
  {
    title: "System Status Bar 📊",
    description: "At the top is the status bar. It shows live clock, system indicators, and the About menu which displays general information about this operating system.",
    target: "#status-bar"
  },
  {
    title: "Desktop Icons 🐙",
    description: "Double-click these desktop icons to visit my live developer profiles directly (GitHub, LinkedIn, LeetCode, and Email).",
    target: "#desktop-icons"
  },
  {
    title: "macOS Dock ⬇️",
    description: "The centered dock at the bottom holds all application windows. Hover over the icons to see the fluid macOS magnification effect!",
    target: "#dock"
  },
  {
    title: "Interactive Terminal 💻",
    description: "Click the terminal app in the dock to open the CLI. Type 'help' to see all command outputs, 'neofetch' for system configurations, or 'matrix' for custom canvas rain.",
    target: "[data-app='terminal']"
  },
  {
    title: "Play Dino Run! 🦖",
    description: "Bored? Open our custom retro Dino Game from the dock to jump over obstacles and compete for high scores!",
    target: "[data-app='dino']"
  },
  {
    title: "Desktop Context Menu 🎨",
    description: "Right-click anywhere on the blank desktop background to toggle context options, including cycling between 3 wallpaper color schemes!",
    target: null
  }
];

function startWalkthrough(force = false) {
  // If already onboarded, don't show unless forced
  if (localStorage.getItem('sanskaros_onboarded') && !force) {
    return;
  }

  // Cleanup old elements
  if (tourOverlay) tourOverlay.remove();
  if (tourCard) tourCard.remove();

  // Inject Walkthrough CSS Styles
  if (!document.getElementById('tour-styles')) {
    const style = document.createElement('style');
    style.id = 'tour-styles';
    style.textContent = `
      .tour-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.4);
        backdrop-filter: blur(4px);
        -webkit-backdrop-filter: blur(4px);
        z-index: 999998;
        pointer-events: auto;
      }
      .tour-card {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(30, 30, 55, 0.88);
        backdrop-filter: blur(25px);
        -webkit-backdrop-filter: blur(25px);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 16px;
        box-shadow: 0 30px 70px rgba(0, 0, 0, 0.6);
        width: 380px;
        padding: 24px;
        color: #e8e8f0;
        z-index: 999999;
        display: flex;
        flex-direction: column;
        gap: 16px;
        transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .tour-card h3 {
        font-family: var(--font-heading);
        font-size: 1.15rem;
        margin: 0;
        color: #fff;
        font-weight: 600;
      }
      .tour-card p {
        font-size: 0.88rem;
        line-height: 1.6;
        margin: 0;
        color: #9898b0;
      }
      .tour-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 8px;
      }
      .tour-btn {
        background: transparent;
        color: #9898b0;
        border: 1px solid rgba(255, 255, 255, 0.1);
        padding: 6px 14px;
        border-radius: 6px;
        font-size: 0.8rem;
        cursor: pointer;
        font-weight: 500;
        transition: all 0.2s ease;
      }
      .tour-btn:hover {
        background: rgba(255, 255, 255, 0.05);
        color: #fff;
        border-color: rgba(255, 255, 255, 0.2);
      }
      .tour-btn.primary {
        background: var(--accent);
        color: #fff;
        border: none;
      }
      .tour-btn.primary:hover {
        background: var(--accent-light);
        box-shadow: 0 0 15px rgba(108, 99, 255, 0.4);
      }
      .tour-dots {
        display: flex;
        gap: 6px;
      }
      .tour-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.2);
        transition: all 0.2s ease;
      }
      .tour-dot.active {
        background: var(--accent);
        transform: scale(1.3);
      }
      .tour-highlight {
        position: relative;
        z-index: 9999999 !important;
        box-shadow: 0 0 0 4px var(--accent), 0 0 30px var(--accent-glow) !important;
        pointer-events: none !important;
      }
    `;
    document.head.appendChild(style);
  }

  // Create elements
  tourOverlay = document.createElement('div');
  tourOverlay.className = 'tour-overlay';
  document.body.appendChild(tourOverlay);

  tourCard = document.createElement('div');
  tourCard.className = 'tour-card';
  document.body.appendChild(tourCard);

  currentTourStep = 0;
  renderTourStep();
}

function renderTourStep() {
  const step = tourSteps[currentTourStep];
  
  // Remove existing highlight
  document.querySelectorAll('.tour-highlight').forEach(el => el.classList.remove('tour-highlight'));

  // Add highlight to current target if it exists
  let highlightedEl = null;
  if (step.target) {
    highlightedEl = document.querySelector(step.target);
    if (highlightedEl) highlightedEl.classList.add('tour-highlight');
  }

  // Adjust card position based on highlights
  if (highlightedEl) {
    const rect = highlightedEl.getBoundingClientRect();
    if (step.target === '#status-bar') {
      tourCard.style.top = `${rect.bottom + 20}px`;
      tourCard.style.left = '50%';
      tourCard.style.transform = 'translateX(-50%)';
    } else if (step.target === '#dock' || step.target.includes('data-app')) {
      tourCard.style.top = `${rect.top - 200}px`;
      tourCard.style.left = '50%';
      tourCard.style.transform = 'translateX(-50%)';
    } else if (step.target === '#desktop-icons') {
      tourCard.style.top = '120px';
      tourCard.style.left = `${rect.left - 400}px`;
      tourCard.style.transform = 'none';
    } else {
      tourCard.style.top = '50%';
      tourCard.style.left = '50%';
      tourCard.style.transform = 'translate(-50%, -50%)';
    }
  } else {
    tourCard.style.top = '50%';
    tourCard.style.left = '50%';
    tourCard.style.transform = 'translate(-50%, -50%)';
  }

  // Build dots
  const dotsHtml = tourSteps.map((_, i) => `<span class="tour-dot${i === currentTourStep ? ' active' : ''}"></span>`).join('');

  tourCard.innerHTML = `
    <h3>${step.title}</h3>
    <p>${step.description}</p>
    <div class="tour-footer">
      <button class="tour-btn" id="tour-skip-btn">Skip</button>
      <div class="tour-dots">
        ${dotsHtml}
      </div>
      <div style="display: flex; gap: 8px;">
        ${currentTourStep > 0 ? `<button class="tour-btn" id="tour-back-btn">Back</button>` : ''}
        <button class="tour-btn primary" id="tour-next-btn">${currentTourStep === tourSteps.length - 1 ? 'Finish' : 'Next'}</button>
      </div>
    </div>
  `;

  // Bind buttons
  document.getElementById('tour-skip-btn').onclick = endTour;
  
  const backBtn = document.getElementById('tour-back-btn');
  if (backBtn) {
    backBtn.onclick = () => {
      currentTourStep--;
      renderTourStep();
    };
  }

  document.getElementById('tour-next-btn').onclick = () => {
    if (currentTourStep === tourSteps.length - 1) {
      endTour();
    } else {
      currentTourStep++;
      renderTourStep();
    }
  };
}

function endTour() {
  if (tourOverlay) tourOverlay.remove();
  if (tourCard) tourCard.remove();
  document.querySelectorAll('.tour-highlight').forEach(el => el.classList.remove('tour-highlight'));
  
  localStorage.setItem('sanskaros_onboarded', 'true');
}

// ─── INITIALIZE ─────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', bootSequence);
