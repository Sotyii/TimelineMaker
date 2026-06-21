const STORAGE_KEY = 'timeline-maker-01:v1';

const relationTypes = {
  creator: '创作',
  research: '研究',
  mentor: '启发',
  ally: '关联',
  enemy: '冲突',
  other: '其他'
};

const classicStories = [
  {
    id: 'classic-agatha-poisons',
    title: '阿加莎的毒药',
    sourcePath: '00HandMade/TestFile/阿加莎的毒药.txt',
    description: '基于《阿加莎的毒药》本地文本整理的经典剧情示例：把作者、侦探、毒药知识和代表性作品组织成可浏览的时间线与人物关系网。',
    tags: ['经典剧情', '推理', '毒物学', '阿加莎·克里斯蒂'],
    createProject: createAgathaProject
  }
];

let state = loadState();
let selectedProjectId = state.projects[0]?.id;
let selectedEventId = state.projects[0]?.events[0]?.id;
let timelineMode = 'physical';
let focusedCharacterId = null;

function uid(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}-${Date.now().toString(36)}`;
}

function createAgathaProject() {
  const characters = [
    character('agatha', '阿加莎·克里斯蒂', '作者', ['推理小说女王', '药剂师']),
    character('poirot', '赫尔克里·波洛', '侦探', ['虚构人物']),
    character('marple', '马普尔小姐', '侦探', ['虚构人物']),
    character('poisons', '毒药知识', '主题', ['砒霜', '氰化物', '士的宁', '铊']),
    character('pharmacy', '医院药房', '经历', ['一战', '二战']),
    character('styles', '斯泰尔斯庄园奇案', '作品', ['士的宁']),
    character('ackroyd', '罗杰疑案', '作品', ['叙事诡计']),
    character('harkup', '凯瑟琳·哈卡普', '研究者', ['A is for Arsenic'])
  ];

  const events = [
    event('e1890', '1890-09-15', '1890年', 1, 1, '阿加莎·克里斯蒂出生', '故事从“犯罪小说女王”的人生起点开始。', ['agatha'], [
      createRel('r-agatha-poisons', 'agatha', 'poisons', 'research', '终生主题', 70),
      createRel('r-harkup-agatha', 'harkup', 'agatha', 'research', '后世研究对象', 65)
    ]),
    event('e1914', '1914-08-01', '第一次世界大战期间', 1, 2, '医院与药房经验', '阿加莎在医院工作，并接触药物配制和危险药品管理。', ['agatha', 'pharmacy', 'poisons'], [
      createRel('r-agatha-pharmacy', 'agatha', 'pharmacy', 'research', '药房实践', 80),
      createRel('r-pharmacy-poisons', 'pharmacy', 'poisons', 'mentor', '知识来源', 75)
    ]),
    event('e1917', '1917-01-01', '1917年', 1, 3, '配药师资格与第一部侦探小说构思', '药剂师训练让毒药成为她侦探小说里精确而有说服力的工具。', ['agatha', 'poisons'], [
      updateRel('r-agatha-poisons', 'agatha', 'poisons', 'research', '专业化的毒药知识', 90)
    ]),
    event('e1920', '1920-10-01', '1920年', 2, 1, '《斯泰尔斯庄园奇案》出版', '波洛登场，士的宁成为案件设计中的关键毒物。', ['agatha', 'poirot', 'styles', 'poisons'], [
      createRel('r-agatha-poirot', 'agatha', 'poirot', 'creator', '创造侦探', 95),
      createRel('r-agatha-styles', 'agatha', 'styles', 'creator', '处女作出版', 90),
      createRel('r-styles-poisons', 'styles', 'poisons', 'research', '士的宁线索', 82)
    ]),
    event('e1926', '1926-06-01', '1926年', 2, 2, '《罗杰疑案》挑战侦探规则', '阿加莎把“公平线索”和叙事误导推到极限。', ['agatha', 'ackroyd'], [
      createRel('r-agatha-ackroyd', 'agatha', 'ackroyd', 'creator', '突破性作品', 88),
      createRel('r-ackroyd-poirot', 'ackroyd', 'poirot', 'ally', '波洛案件', 70)
    ]),
    event('e1930', '1930-01-01', '黄金时代', 3, 1, '毒药成为叙事工具', '毒药不只是死因，也承担误导、线索和人物动机的结构功能。', ['agatha', 'poisons', 'poirot', 'marple'], [
      createRel('r-agatha-marple', 'agatha', 'marple', 'creator', '创造侦探', 92),
      updateRel('r-agatha-poisons', 'agatha', 'poisons', 'research', '成熟的叙事工具', 100)
    ]),
    event('e1940', '1940-01-01', '第二次世界大战期间', 3, 2, '再次回到医院药房', '二战期间的药房工作继续刷新她的药理学实践知识。', ['agatha', 'pharmacy', 'poisons'], [
      updateRel('r-agatha-pharmacy', 'agatha', 'pharmacy', 'research', '再次实践', 88),
      updateRel('r-pharmacy-poisons', 'pharmacy', 'poisons', 'mentor', '持续知识来源', 90)
    ]),
    event('e2015', '2015-01-01', '2015年', 4, 1, '《阿加莎的毒药》出版', '凯瑟琳·哈卡普系统整理克里斯蒂作品中的毒药、药理与真实案例。', ['harkup', 'agatha', 'poisons'], [
      updateRel('r-harkup-agatha', 'harkup', 'agatha', 'research', '系统研究', 92),
      createRel('r-harkup-poisons', 'harkup', 'poisons', 'research', '毒物学解读', 88)
    ])
  ];

  return {
    id: uid('story'),
    title: '阿加莎的毒药',
    kind: 'classic',
    sourcePath: '00HandMade/TestFile/阿加莎的毒药.txt',
    summary: '从本地文本《阿加莎的毒药》抽取的经典剧情示例，用来验证双时间线、事件驱动关系变化和人物关系图。',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    characters,
    events,
    layouts: {
      global: {
        agatha: { x: 330, y: 220, locked: true },
        poisons: { x: 560, y: 230, locked: true },
        pharmacy: { x: 520, y: 105, locked: true },
        poirot: { x: 215, y: 110, locked: true },
        marple: { x: 205, y: 330, locked: true },
        styles: { x: 705, y: 130, locked: true },
        ackroyd: { x: 705, y: 330, locked: true },
        harkup: { x: 430, y: 390, locked: true }
      }
    }
  };
}

function character(id, name, faction, tags = []) {
  return { id, name, faction, tags, note: '' };
}

function event(id, physicalAt, physicalLabel, chapter, section, title, description, characterIds, relationChanges) {
  return {
    id, title, description, characterIds, relationChanges,
    physicalTime: { at: physicalAt, label: physicalLabel, order: 0 },
    narrativePosition: { chapter, section, order: 0 }
  };
}

function createRel(id, sourceId, targetId, type, label, strength) {
  return { action: 'create', relation: { id, sourceId, targetId, type, directed: true, label, strength, note: '' } };
}

function updateRel(id, sourceId, targetId, type, label, strength) {
  return { action: 'update', relation: { id, sourceId, targetId, type, directed: true, label, strength, note: '' } };
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.projects)) return parsed;
    } catch {}
  }
  const initial = { schemaVersion: 1, projects: [createAgathaProject()] };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  return initial;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function currentProject() {
  return state.projects.find(project => project.id === selectedProjectId) || state.projects[0];
}

function sortedEvents(project, mode = timelineMode) {
  return [...project.events].sort((a, b) => {
    if (mode === 'physical') {
      return a.physicalTime.at.localeCompare(b.physicalTime.at)
        || a.physicalTime.order - b.physicalTime.order
        || a.title.localeCompare(b.title);
    }
    return a.narrativePosition.chapter - b.narrativePosition.chapter
      || a.narrativePosition.section - b.narrativePosition.section
      || a.narrativePosition.order - b.narrativePosition.order
      || a.title.localeCompare(b.title);
  });
}

function relationSnapshot(project, eventId) {
  const byPhysical = sortedEvents(project, 'physical');
  const selected = project.events.find(item => item.id === eventId) || byPhysical.at(-1);
  const relations = new Map();
  for (const item of byPhysical) {
    for (const change of item.relationChanges || []) {
      if (change.action === 'end') relations.delete(change.relationId);
      if ((change.action === 'create' || change.action === 'update') && change.relation) {
        relations.set(change.relation.id, { ...relations.get(change.relation.id), ...change.relation, evidenceEventId: item.id });
      }
    }
    if (item.id === selected?.id) break;
  }
  return [...relations.values()];
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
}

function render() {
  const project = currentProject();
  if (!project) return;
  const timelineScrollLeft = document.querySelector('.timeline')?.scrollLeft ?? 0;
  if (!project.events.some(item => item.id === selectedEventId)) selectedEventId = sortedEvents(project)[0]?.id;
  const selectedEvent = project.events.find(item => item.id === selectedEventId) || project.events[0];

  document.querySelector('#app').innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <div class="brand">
          <h1>Timeline Maker 01</h1>
          <span>基于时间线的剧本创作工具 · 本地原型</span>
        </div>
        <div class="top-actions">
          <button class="secondary" data-action="new-project">新建剧情</button>
          <button class="secondary" data-action="export">导出 JSON</button>
          <button class="secondary" data-action="import">导入 JSON</button>
          <button class="danger" data-action="reset">重置示例</button>
        </div>
      </header>
      <div class="workspace">
        <aside class="sidebar">
          <h2>我的剧情</h2>
          ${state.projects.map(item => `
            <button class="project-card ${item.id === project.id ? 'active' : ''}" data-project-id="${item.id}">
              <span class="badge">${item.kind === 'classic' ? '经典剧情' : '个人剧情'}</span>
              <strong>${escapeHtml(item.title)}</strong>
              <small>${escapeHtml(item.summary || '')}</small>
            </button>
          `).join('')}
          <h2>经典剧情</h2>
          ${classicStories.map(item => `
            <button class="classic-card" data-classic-id="${item.id}">
              <span class="badge">来自 TestFile</span>
              <strong>${escapeHtml(item.title)}</strong>
              <small>${escapeHtml(item.description)}</small>
              <small>${escapeHtml(item.sourcePath)}</small>
            </button>
          `).join('')}
        </aside>
        <main class="main">
          ${renderEditor(project, selectedEvent)}
        </main>
      </div>
    </div>
  `;

  bindEvents();
  const timeline = document.querySelector('.timeline');
  if (timeline) timeline.scrollLeft = timelineScrollLeft;
}

function renderEditor(project, selectedEvent) {
  const events = sortedEvents(project);
  return `
    <section class="panel">
      <div class="timeline-toolbar">
        <div>
          <h2>${escapeHtml(project.title)}</h2>
          <div class="muted">${escapeHtml(project.sourcePath || '本地创建')} · ${project.characters.length} 人物 · ${project.events.length} 事件</div>
        </div>
        <div class="tabs">
          <button class="${timelineMode === 'physical' ? 'active' : ''}" data-mode="physical">物理时间</button>
          <button class="${timelineMode === 'narrative' ? 'active' : ''}" data-mode="narrative">叙事时间</button>
        </div>
        <button data-action="add-event">添加事件</button>
      </div>
      <div class="timeline">
        ${events.map(item => `
          <article class="event-card ${item.id === selectedEvent?.id ? 'active' : ''}" data-event-id="${item.id}">
            <span class="dot"></span>
            <strong>${escapeHtml(item.title)}</strong>
            <small>${timelineMode === 'physical' ? escapeHtml(item.physicalTime.label || item.physicalTime.at) : `第${item.narrativePosition.chapter}章 · 第${item.narrativePosition.section}节`}</small>
            <p class="muted">${escapeHtml(item.description).slice(0, 58)}${item.description.length > 58 ? '…' : ''}</p>
          </article>
        `).join('')}
      </div>
    </section>
    <div class="grid" style="margin-top: 1rem;">
      <section class="panel">${renderEventForm(project, selectedEvent)}</section>
      <section class="panel graph-wrap">
        <h3>当前人物关系网</h3>
        <div class="muted">快照按物理时间回放到：${escapeHtml(selectedEvent?.physicalTime.label || '')}</div>
        ${renderGraph(project, selectedEvent)}
      </section>
      <section class="panel">${renderSidePanel(project, selectedEvent)}</section>
    </div>
  `;
}

function renderEventForm(project, eventItem) {
  if (!eventItem) return '<div class="empty">还没有事件。</div>';
  return `
    <h3>事件编辑</h3>
    <div class="form-grid">
      <label>标题 <input data-field="event.title" value="${escapeHtml(eventItem.title)}" /></label>
      <div class="two">
        <label>物理时间 <input type="date" data-field="event.physicalTime.at" value="${escapeHtml(eventItem.physicalTime.at)}" /></label>
        <label>显示标签 <input data-field="event.physicalTime.label" value="${escapeHtml(eventItem.physicalTime.label || '')}" /></label>
      </div>
      <div class="two">
        <label>叙事章 <input type="number" min="1" data-field="event.narrativePosition.chapter" value="${eventItem.narrativePosition.chapter}" /></label>
        <label>叙事节 <input type="number" min="1" data-field="event.narrativePosition.section" value="${eventItem.narrativePosition.section}" /></label>
      </div>
      <label>描述 <textarea data-field="event.description">${escapeHtml(eventItem.description)}</textarea></label>
      <div class="row">
        <button data-action="add-relation">添加关系变更</button>
        <button class="danger" data-action="delete-event">删除事件</button>
      </div>
      <div class="relation-list">
        ${(eventItem.relationChanges || []).map((change, index) => renderRelationChange(project, change, index)).join('') || '<div class="empty">这个事件还没有关系变更。</div>'}
      </div>
    </div>
  `;
}

function renderRelationChange(project, change, index) {
  const rel = change.relation;
  if (!rel) return '';
  const source = project.characters.find(item => item.id === rel.sourceId)?.name || rel.sourceId;
  const target = project.characters.find(item => item.id === rel.targetId)?.name || rel.targetId;
  return `
    <div class="relation-row">
      <strong>${escapeHtml(source)} → ${escapeHtml(target)}</strong>
      <div class="muted">${change.action === 'create' ? '建立' : '修改'} · ${relationTypes[rel.type] || rel.type} · ${escapeHtml(rel.label || '')} · 强度 ${rel.strength ?? 0}</div>
      <button class="ghost" data-remove-relation="${index}">移除</button>
    </div>
  `;
}

function renderSidePanel(project, eventItem) {
  const relations = relationSnapshot(project, eventItem?.id);
  return `
    <h3>人物与快照</h3>
    <div class="row" style="margin-bottom:.75rem;">
      <button data-action="add-character">添加人物</button>
      <button class="secondary" data-action="clear-focus" ${focusedCharacterId ? '' : 'disabled'}>取消聚焦</button>
    </div>
    <div class="character-list">
      ${project.characters.map(item => `
        <button class="character-pill ${item.id === focusedCharacterId ? 'active' : ''}" data-character-id="${item.id}">
          <span class="avatar">${escapeHtml(item.name.slice(0, 1))}</span>
          <span><strong>${escapeHtml(item.name)}</strong><br><small class="muted">${escapeHtml(item.faction || '')} · ${escapeHtml((item.tags || []).join(' / '))}</small></span>
        </button>
      `).join('')}
    </div>
    <h3 style="margin-top:1rem;">有效关系</h3>
    <div class="relation-list">
      ${relations.map(rel => `
        <div class="relation-row">
          <strong>${escapeHtml(nameOf(project, rel.sourceId))} → ${escapeHtml(nameOf(project, rel.targetId))}</strong>
          <div class="muted">${relationTypes[rel.type] || rel.type} · ${escapeHtml(rel.label || '')} · 强度 ${rel.strength ?? 0}</div>
          <button class="ghost" data-jump-event="${rel.evidenceEventId}">跳到证据事件</button>
        </div>
      `).join('') || '<div class="empty">当前事件之前还没有有效关系。</div>'}
    </div>
    <p class="footer-note">示例剧情来自本地文件 <code>00HandMade/TestFile/阿加莎的毒药.txt</code> 的结构化摘要，已加入左侧“经典剧情”。</p>
  `;
}

function renderGraph(project, eventItem) {
  const relations = relationSnapshot(project, eventItem?.id);
  const visibleIds = new Set();
  for (const rel of relations) {
    if (!focusedCharacterId || rel.sourceId === focusedCharacterId || rel.targetId === focusedCharacterId) {
      visibleIds.add(rel.sourceId);
      visibleIds.add(rel.targetId);
    }
  }
  if (!focusedCharacterId && visibleIds.size === 0) project.characters.forEach(item => visibleIds.add(item.id));
  const nodes = project.characters.filter(item => visibleIds.has(item.id));
  const layout = project.layouts?.global || {};
  const fallback = circleLayout(nodes, 420, 240, 165);
  const pos = Object.fromEntries(nodes.map((node, index) => [node.id, layout[node.id] || fallback[index]]));
  const visibleRelations = relations.filter(rel => visibleIds.has(rel.sourceId) && visibleIds.has(rel.targetId));

  return `
    <svg class="graph" viewBox="0 0 840 480" role="img" aria-label="人物关系图">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#75685b"></path>
        </marker>
      </defs>
      ${visibleRelations.map((rel, index) => {
        const a = pos[rel.sourceId]; const b = pos[rel.targetId];
        if (!a || !b) return '';
        const dx = b.x - a.x; const dy = b.y - a.y;
        const cx = (a.x + b.x) / 2 - dy * 0.14 + index * 4;
        const cy = (a.y + b.y) / 2 + dx * 0.14 - index * 3;
        return `
          <path class="edge ${escapeHtml(rel.type)}" d="M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}" marker-end="url(#arrow)"></path>
          <text class="edge-label" x="${cx}" y="${cy}">${escapeHtml(rel.label || relationTypes[rel.type] || rel.type)}</text>
        `;
      }).join('')}
      ${nodes.map(node => `
        <g class="node ${node.id === focusedCharacterId ? 'focus' : ''}" data-graph-node="${node.id}" transform="translate(${pos[node.id].x}, ${pos[node.id].y})">
          <circle r="38"></circle>
          <text y="-3">${escapeHtml(node.name.slice(0, 6))}</text>
          <text y="16" style="font-size:10px;font-weight:400;fill:#75685b;">${escapeHtml(node.faction || '')}</text>
        </g>
      `).join('')}
    </svg>
  `;
}

function circleLayout(nodes, cx, cy, radius) {
  return nodes.map((_, index) => {
    const angle = Math.PI * 2 * index / Math.max(nodes.length, 1) - Math.PI / 2;
    return { x: Math.round(cx + Math.cos(angle) * radius), y: Math.round(cy + Math.sin(angle) * radius), locked: false };
  });
}

function nameOf(project, id) {
  return project.characters.find(item => item.id === id)?.name || id;
}

function bindEvents() {
  document.querySelectorAll('[data-project-id]').forEach(el => el.addEventListener('click', () => {
    selectedProjectId = el.dataset.projectId;
    selectedEventId = sortedEvents(currentProject())[0]?.id;
    focusedCharacterId = null;
    render();
  }));
  document.querySelectorAll('[data-classic-id]').forEach(el => el.addEventListener('click', () => addClassic(el.dataset.classicId)));
  document.querySelectorAll('[data-event-id]').forEach(el => el.addEventListener('click', () => { selectedEventId = el.dataset.eventId; render(); }));
  document.querySelectorAll('[data-mode]').forEach(el => el.addEventListener('click', () => { timelineMode = el.dataset.mode; render(); }));
  document.querySelectorAll('[data-character-id], [data-graph-node]').forEach(el => el.addEventListener('click', () => { focusedCharacterId = el.dataset.characterId || el.dataset.graphNode; render(); }));
  document.querySelectorAll('[data-field]').forEach(el => el.addEventListener('change', () => updateEventField(el.dataset.field, el.value)));
  document.querySelectorAll('[data-remove-relation]').forEach(el => el.addEventListener('click', () => removeRelationChange(Number(el.dataset.removeRelation))));
  document.querySelectorAll('[data-jump-event]').forEach(el => el.addEventListener('click', () => { selectedEventId = el.dataset.jumpEvent; render(); }));
  document.querySelectorAll('[data-action]').forEach(el => el.addEventListener('click', () => actions[el.dataset.action]?.()));
}

const actions = {
  'new-project': () => {
    const title = prompt('剧情名称', '新的剧情');
    if (!title) return;
    const project = { ...createAgathaProject(), id: uid('story'), title, kind: 'personal', summary: '空白剧情，可从示例结构继续改写。', characters: [], events: [], layouts: { global: {} } };
    state.projects.unshift(project);
    selectedProjectId = project.id;
    selectedEventId = undefined;
    saveState(); render();
  },
  'add-event': () => {
    const project = currentProject();
    const item = event(uid('event'), new Date().toISOString().slice(0, 10), '新事件', 1, project.events.length + 1, '新事件', '描述这个事件发生了什么。', [], []);
    project.events.push(item);
    selectedEventId = item.id;
    touch(project);
  },
  'delete-event': () => {
    const project = currentProject();
    if (project.events.length <= 1) return alert('至少保留一个事件。');
    if (!confirm('删除当前事件？关系变更也会一起删除。')) return;
    project.events = project.events.filter(item => item.id !== selectedEventId);
    selectedEventId = sortedEvents(project)[0]?.id;
    touch(project);
  },
  'add-character': () => {
    const project = currentProject();
    const name = prompt('人物名称', '新人物');
    if (!name) return;
    const item = character(uid('char'), name, '未分组', []);
    project.characters.push(item);
    project.layouts.global[item.id] = circleLayout([item], 420, 240, 165)[0];
    focusedCharacterId = item.id;
    touch(project);
  },
  'add-relation': () => {
    const project = currentProject();
    const eventItem = project.events.find(item => item.id === selectedEventId);
    if (!eventItem || project.characters.length < 2) return alert('至少需要两个人物。');
    const source = chooseCharacter(project, '起点人物名称');
    if (!source) return;
    const target = chooseCharacter(project, '终点人物名称');
    if (!target || target.id === source.id) return alert('请选择两个不同人物。');
    const label = prompt('关系标签', '相关') || '相关';
    const type = prompt('关系类型：creator/research/mentor/ally/enemy/other', 'ally') || 'ally';
    eventItem.relationChanges.push(createRel(uid('rel'), source.id, target.id, relationTypes[type] ? type : 'other', label, 60));
    touch(project);
  },
  'clear-focus': () => { focusedCharacterId = null; render(); },
  'export': () => {
    const blob = new Blob([JSON.stringify(currentProject(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement('a'), { href: url, download: `${currentProject().title}.json` });
    a.click();
    URL.revokeObjectURL(url);
  },
  'import': () => {
    const input = Object.assign(document.createElement('input'), { type: 'file', accept: 'application/json' });
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      const project = JSON.parse(await file.text());
      if (!project.title || !Array.isArray(project.characters) || !Array.isArray(project.events)) return alert('不是有效的剧情 JSON。');
      project.id = project.id || uid('story');
      state.projects.unshift(project);
      selectedProjectId = project.id;
      selectedEventId = sortedEvents(project)[0]?.id;
      saveState(); render();
    };
    input.click();
  },
  'reset': () => {
    if (!confirm('重置会恢复默认示例，但不会删除你导出的文件。继续？')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    selectedProjectId = state.projects[0].id;
    selectedEventId = state.projects[0].events[0].id;
    focusedCharacterId = null;
    render();
  }
};

function chooseCharacter(project, title) {
  const name = prompt(`${title}\n可选：${project.characters.map(item => item.name).join(' / ')}`);
  return project.characters.find(item => item.name === name);
}

function updateEventField(path, value) {
  const project = currentProject();
  const item = project.events.find(event => event.id === selectedEventId);
  if (!item) return;
  const [, group, key] = path.split('.');
  if (group && key) item[group][key] = key === 'chapter' || key === 'section' ? Number(value) : value;
  else item.title = value;
  touch(project);
}

function removeRelationChange(index) {
  const project = currentProject();
  const item = project.events.find(event => event.id === selectedEventId);
  item?.relationChanges.splice(index, 1);
  touch(project);
}

function addClassic(id) {
  const classic = classicStories.find(item => item.id === id);
  if (!classic) return;
  const project = classic.createProject();
  state.projects.unshift(project);
  selectedProjectId = project.id;
  selectedEventId = project.events[0]?.id;
  focusedCharacterId = null;
  touch(project);
}

function touch(project) {
  project.updatedAt = new Date().toISOString();
  saveState();
  render();
}

render();
