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
    id: 'classic-romeo-juliet',
    title: '罗密欧与朱丽叶',
    sourcePath: 'https://www.gutenberg.org/ebooks/1513',
    description: '基于 Project Gutenberg 公有领域文本整理的经典剧情示例：用两个家族的冲突、秘密恋爱和悲剧和解验证角色关系随事件变化。',
    tags: ['经典剧情', '戏剧', '爱情悲剧', '莎士比亚'],
    createProject: createRomeoJulietProject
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

function createRomeoJulietProject() {
  const characters = [
    character('romeo', '罗密欧', '蒙太古家族', ['主角', '蒙太古之子']),
    character('juliet', '朱丽叶', '凯普莱特家族', ['主角', '凯普莱特之女']),
    character('montague', '蒙太古', '蒙太古家族', ['家族长辈']),
    character('capulet', '凯普莱特', '凯普莱特家族', ['家族长辈']),
    character('benvolio', '班伏里奥', '蒙太古家族', ['罗密欧表亲', '调停者']),
    character('mercutio', '茂丘西奥', '亲王亲族', ['罗密欧好友']),
    character('tybalt', '提伯尔特', '凯普莱特家族', ['朱丽叶表兄', '好斗']),
    character('friar', '劳伦斯神父', '教会', ['秘密婚礼', '调停者']),
    character('nurse', '乳母', '凯普莱特家族', ['朱丽叶亲近者']),
    character('paris', '帕里斯', '贵族', ['求婚者']),
    character('prince', '维罗纳亲王', '城邦权威', ['裁决者'])
  ];

  const events = [
    event('e-feud', '1300-07-01', '第一日清晨', 1, 1, '街头冲突暴露两家世仇', '蒙太古与凯普莱特的仆从在维罗纳街头斗殴，亲王警告双方若再扰乱秩序将严惩。', ['montague', 'capulet', 'benvolio', 'tybalt', 'prince'], [
      createRel('r-montague-capulet', 'montague', 'capulet', 'enemy', '家族世仇', 95),
      createRel('r-prince-houses', 'prince', 'montague', 'other', '维持秩序', 65),
      createRel('r-prince-capulet', 'prince', 'capulet', 'other', '维持秩序', 65)
    ]),
    event('e-ball', '1300-07-01', '第一日夜晚', 1, 5, '舞会上相遇', '罗密欧潜入凯普莱特家的舞会，第一次见到朱丽叶；提伯尔特认出他并产生敌意。', ['romeo', 'juliet', 'tybalt', 'capulet'], [
      createRel('r-romeo-juliet', 'romeo', 'juliet', 'ally', '一见钟情', 70),
      createRel('r-tybalt-romeo', 'tybalt', 'romeo', 'enemy', '闯入舞会', 75)
    ]),
    event('e-balcony', '1300-07-02', '第二日凌晨', 2, 2, '阳台盟誓', '两人在凯普莱特花园互诉心意，决定越过家族仇恨秘密结合。', ['romeo', 'juliet', 'nurse'], [
      updateRel('r-romeo-juliet', 'romeo', 'juliet', 'ally', '秘密相爱', 90),
      createRel('r-nurse-juliet', 'nurse', 'juliet', 'mentor', '亲近照顾', 80)
    ]),
    event('e-marriage', '1300-07-02', '第二日白天', 2, 6, '劳伦斯神父主持秘密婚礼', '神父希望这段婚姻能让两大家族和解，于是为罗密欧与朱丽叶秘密证婚。', ['romeo', 'juliet', 'friar'], [
      updateRel('r-romeo-juliet', 'romeo', 'juliet', 'ally', '秘密成婚', 100),
      createRel('r-friar-romeo', 'friar', 'romeo', 'mentor', '秘密协助', 80),
      createRel('r-friar-juliet', 'friar', 'juliet', 'mentor', '秘密协助', 80)
    ]),
    event('e-duel', '1300-07-02', '第二日下午', 3, 1, '决斗导致放逐', '提伯尔特杀死茂丘西奥，罗密欧复仇杀死提伯尔特；亲王判罗密欧放逐。', ['romeo', 'tybalt', 'mercutio', 'prince', 'benvolio'], [
      createRel('r-mercutio-romeo', 'mercutio', 'romeo', 'ally', '好友', 85),
      updateRel('r-tybalt-romeo', 'tybalt', 'romeo', 'enemy', '致命冲突', 100),
      createRel('r-prince-romeo', 'prince', 'romeo', 'enemy', '放逐裁决', 75)
    ]),
    event('e-paris', '1300-07-03', '第三日', 3, 5, '凯普莱特安排婚约', '凯普莱特要求朱丽叶嫁给帕里斯，朱丽叶陷入家族命令与秘密婚姻之间的冲突。', ['juliet', 'capulet', 'paris', 'nurse'], [
      createRel('r-capulet-juliet', 'capulet', 'juliet', 'other', '父女压力', 82),
      createRel('r-paris-juliet', 'paris', 'juliet', 'other', '求婚安排', 70),
      updateRel('r-nurse-juliet', 'nurse', 'juliet', 'mentor', '现实劝告', 55)
    ]),
    event('e-potion', '1300-07-04', '第四日', 4, 1, '假死计划', '劳伦斯神父给朱丽叶药剂，让她假死以逃过婚约，并计划通知罗密欧。', ['juliet', 'friar'], [
      updateRel('r-friar-juliet', 'friar', 'juliet', 'mentor', '假死计划', 95),
      updateRel('r-capulet-juliet', 'capulet', 'juliet', 'other', '婚约压迫', 90)
    ]),
    event('e-tomb', '1300-07-05', '第五日', 5, 3, '墓穴悲剧', '罗密欧误以为朱丽叶已死，在墓中自尽；朱丽叶醒来后发现罗密欧已死，也随之殉情。', ['romeo', 'juliet', 'paris', 'friar'], [
      updateRel('r-romeo-juliet', 'romeo', 'juliet', 'ally', '悲剧殉情', 100),
      updateRel('r-paris-juliet', 'paris', 'juliet', 'other', '婚约终止', 0)
    ]),
    event('e-reconcile', '1300-07-05', '第五日清晨', 5, 3, '两家和解', '亲王揭示悲剧因果，蒙太古与凯普莱特在失去儿女后结束仇恨。', ['montague', 'capulet', 'prince', 'friar'], [
      updateRel('r-montague-capulet', 'montague', 'capulet', 'ally', '以悲剧和解', 65),
      updateRel('r-prince-houses', 'prince', 'montague', 'other', '悲剧裁决', 85),
      updateRel('r-prince-capulet', 'prince', 'capulet', 'other', '悲剧裁决', 85)
    ])
  ];

  return {
    id: uid('story'),
    title: '罗密欧与朱丽叶',
    kind: 'classic',
    sourcePath: 'https://www.gutenberg.org/ebooks/1513',
    summary: '参考 Project Gutenberg 公有领域文本整理的经典剧情示例，用来验证角色阵营、秘密关系、冲突升级和事件驱动的关系快照。',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    characters,
    events,
    layouts: {
      global: {
        romeo: { x: 275, y: 245, locked: true },
        juliet: { x: 565, y: 245, locked: true },
        montague: { x: 170, y: 140, locked: true },
        capulet: { x: 670, y: 140, locked: true },
        benvolio: { x: 185, y: 340, locked: true },
        mercutio: { x: 310, y: 385, locked: true },
        tybalt: { x: 655, y: 345, locked: true },
        friar: { x: 420, y: 105, locked: true },
        nurse: { x: 530, y: 365, locked: true },
        paris: { x: 735, y: 250, locked: true },
        prince: { x: 420, y: 420, locked: true }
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
  const initial = { schemaVersion: 1, projects: [createRomeoJulietProject()] };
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
  if (!project.events.some(item => item.id === selectedEventId)) selectedEventId = sortedEvents(project)[0]?.id;
  const selectedEvent = project.events.find(item => item.id === selectedEventId) || project.events[0];

  document.querySelector('#app').innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <div class="brand">
          <span class="product-kicker">Timeline Maker 01</span>
          <h1>剧情时间线工作台</h1>
        </div>
        <div class="mode-summary">
          <span>A 事件工单</span>
          <span>B 双时间轴</span>
          <span>关系随事件变化</span>
        </div>
        <div class="top-actions">
          <button class="secondary" data-action="new-project">新建剧情</button>
          <button class="secondary" data-action="import">导入</button>
          <button class="secondary" data-action="export">导出</button>
          <button class="danger" data-action="reset">重置示例</button>
        </div>
      </header>
      <div class="workspace workbench-layout">
        ${renderProjectRail(project)}
        <main class="main workbench-main">
          ${renderEditor(project, selectedEvent)}
        </main>
        ${renderSnapshotPanel(project, selectedEvent)}
      </div>
    </div>
  `;

  bindEvents();
}

function renderProjectRail(project) {
  return `
    <aside class="sidebar project-rail">
      <section class="rail-section">
        <div class="rail-heading">
          <span>当前操作模式</span>
          <strong>事件工单 + 双时间轴</strong>
        </div>
        <div class="mode-stack">
          <button class="mode-card active" type="button">
            <b>A</b>
            <span><strong>事件工单</strong><small>先写事件，再声明关系变化</small></span>
          </button>
          <button class="mode-card" type="button">
            <b>B</b>
            <span><strong>双时间轴</strong><small>同时管理发生顺序与叙事顺序</small></span>
          </button>
        </div>
      </section>

      <section class="rail-section">
        <div class="rail-title">我的剧情</div>
        ${state.projects.map(item => `
          <button class="project-card ${item.id === project.id ? 'active' : ''}" data-project-id="${item.id}">
            <span class="badge">${item.kind === 'classic' ? '经典剧情' : '个人剧情'}</span>
            <strong>${escapeHtml(item.title)}</strong>
            <small>${escapeHtml(item.summary || '')}</small>
          </button>
        `).join('')}
      </section>

      <section class="rail-section">
        <div class="rail-title">公共示例</div>
        ${classicStories.map(item => `
          <button class="classic-card" data-classic-id="${item.id}">
            <span class="badge">公共文本</span>
            <strong>${escapeHtml(item.title)}</strong>
            <small>${escapeHtml(item.description)}</small>
            <small>${escapeHtml(item.sourcePath)}</small>
          </button>
        `).join('')}
      </section>
    </aside>
  `;
}

function renderEditor(project, selectedEvent) {
  return `
    <section class="director-shell">
      <div class="section-head director-head">
        <div>
          <span class="eyebrow">双时间轴导演台</span>
          <h2>${escapeHtml(project.title)}</h2>
          <p>${project.characters.length} 个角色 · ${project.events.length} 个事件 · 当前快照：${escapeHtml(selectedEvent?.physicalTime.label || '未选择')}</p>
        </div>
        <div class="tabs compact-tabs">
          <button class="${timelineMode === 'physical' ? 'active' : ''}" data-mode="physical">物理时间</button>
          <button class="${timelineMode === 'narrative' ? 'active' : ''}" data-mode="narrative">叙事时间</button>
        </div>
      </div>
      ${renderTimeLanes(project, selectedEvent)}
    </section>

    <div class="work-order-grid">
      <section class="panel event-work-order">
        ${renderEventForm(project, selectedEvent)}
      </section>
      <section class="panel relation-work-order">
        ${renderRelationBoard(project, selectedEvent)}
      </section>
    </div>
  `;
}

function renderTimeLanes(project, selectedEvent) {
  const physicalEvents = sortedEvents(project, 'physical');
  const narrativeEvents = sortedEvents(project, 'narrative');
  return `
    <div class="time-lanes" aria-label="双时间轴">
      ${renderTimeLane('物理时间', '故事世界发生顺序', physicalEvents, selectedEvent, 'physical')}
      ${renderTimeLane('叙事时间', '读者看到的信息顺序', narrativeEvents, selectedEvent, 'narrative')}
    </div>
  `;
}

function renderTimeLane(title, subtitle, events, selectedEvent, mode) {
  return `
    <section class="time-lane ${timelineMode === mode ? 'active' : ''}">
      <div class="lane-label">
        <strong>${title}</strong>
        <span>${subtitle}</span>
      </div>
      <div class="lane-events">
        ${events.map(item => `
          <button class="lane-event ${item.id === selectedEvent?.id ? 'active' : ''}" data-event-id="${item.id}">
            <span>${mode === 'physical' ? escapeHtml(item.physicalTime.label || item.physicalTime.at) : `第${item.narrativePosition.chapter}幕 ${item.narrativePosition.section}`}</span>
            <strong>${escapeHtml(item.title)}</strong>
            <small>${relationChangeCount(item)} 关系变更</small>
          </button>
        `).join('')}
      </div>
    </section>
  `;
}

function renderEventForm(project, eventItem) {
  if (!eventItem) return '<div class="empty">还没有事件。</div>';
  return `
    <div class="section-head">
      <div>
        <span class="eyebrow">事件工单</span>
        <h3>先写清发生了什么</h3>
      </div>
      <button data-action="add-event">添加事件</button>
    </div>
    <div class="event-meta-strip">
      <span>${characterListForEvent(project, eventItem) || '未绑定角色'}</span>
      <span>${relationChangeCount(eventItem)} 条关系变更</span>
      <span>${escapeHtml(eventItem.physicalTime.label || eventItem.physicalTime.at)}</span>
    </div>
    <div class="form-grid">
      <label>事件标题 <input data-field="event.title" value="${escapeHtml(eventItem.title)}" /></label>
      <div class="two">
        <label>物理时间 <input type="date" data-field="event.physicalTime.at" value="${escapeHtml(eventItem.physicalTime.at)}" /></label>
        <label>显示标签 <input data-field="event.physicalTime.label" value="${escapeHtml(eventItem.physicalTime.label || '')}" /></label>
      </div>
      <div class="two">
        <label>叙事幕 <input type="number" min="1" data-field="event.narrativePosition.chapter" value="${eventItem.narrativePosition.chapter}" /></label>
        <label>叙事场 <input type="number" min="1" data-field="event.narrativePosition.section" value="${eventItem.narrativePosition.section}" /></label>
      </div>
      <label>事件摘要 <textarea data-field="event.description">${escapeHtml(eventItem.description)}</textarea></label>
      <div class="event-actions">
        <button data-action="add-relation">添加关系变更</button>
        <button class="danger" data-action="delete-event">删除事件</button>
      </div>
    </div>
  `;
}

function renderRelationBoard(project, eventItem) {
  if (!eventItem) return '<div class="empty">选择一个事件后编辑关系变化。</div>';
  const changes = eventItem.relationChanges || [];
  return `
    <div class="section-head">
      <div>
        <span class="eyebrow">关系变更</span>
        <h3>这个事件改变了哪些关系</h3>
      </div>
      <button class="secondary" data-action="add-relation">新增</button>
    </div>
    <div class="relation-list relation-change-list">
      ${changes.map((change, index) => renderRelationChange(project, change, index)).join('') || '<div class="empty">这个事件还没有关系变更。</div>'}
    </div>
    <div class="rule-note">
      <strong>操作规则</strong>
      <span>关系线必须由事件创建或更新，关系图只是当前时间点的快照，不单独承载事实。</span>
    </div>
  `;
}

function renderRelationChange(project, change, index) {
  const rel = change.relation;
  if (!rel) return '';
  const source = project.characters.find(item => item.id === rel.sourceId)?.name || rel.sourceId;
  const target = project.characters.find(item => item.id === rel.targetId)?.name || rel.targetId;
  return `
    <div class="relation-row relation-${escapeHtml(rel.type)}">
      <div>
        <strong>${escapeHtml(source)} → ${escapeHtml(target)}</strong>
        <div class="muted">${change.action === 'create' ? '建立' : '修改'} · ${relationTypes[rel.type] || rel.type} · ${escapeHtml(rel.label || '')} · 强度 ${rel.strength ?? 0}</div>
      </div>
      <button class="ghost" data-remove-relation="${index}">移除</button>
    </div>
  `;
}

function renderSnapshotPanel(project, eventItem) {
  const relations = relationSnapshot(project, eventItem?.id);
  return `
    <aside class="snapshot-panel">
      <section class="panel snapshot-card">
        <div class="section-head">
          <div>
            <span class="eyebrow">当前快照</span>
            <h3>${escapeHtml(eventItem?.title || '未选择事件')}</h3>
          </div>
          <button class="secondary" data-action="clear-focus" ${focusedCharacterId ? '' : 'disabled'}>清除聚焦</button>
        </div>
        <div class="snapshot-stats">
          <span><b>${relations.length}</b> 有效关系</span>
          <span><b>${eventItem?.characterIds?.length || 0}</b> 出场角色</span>
        </div>
        ${renderGraph(project, eventItem)}
      </section>

      <section class="panel snapshot-card">
        <div class="section-head compact">
          <h3>出场角色</h3>
          <button data-action="add-character">添加角色</button>
        </div>
        <div class="character-list compact-list">
          ${project.characters.map(item => `
            <button class="character-pill ${item.id === focusedCharacterId ? 'active' : ''} ${eventItem?.characterIds?.includes(item.id) ? 'in-event' : ''}" data-character-id="${item.id}">
              <span class="avatar">${escapeHtml(item.name.slice(0, 1))}</span>
              <span><strong>${escapeHtml(item.name)}</strong><br><small class="muted">${escapeHtml(item.faction || '')}</small></span>
            </button>
          `).join('')}
        </div>
      </section>

      <section class="panel snapshot-card">
        <h3>有效关系与证据</h3>
        <div class="relation-list compact-list">
          ${relations.map(rel => `
            <div class="relation-row relation-${escapeHtml(rel.type)}">
              <div>
                <strong>${escapeHtml(nameOf(project, rel.sourceId))} → ${escapeHtml(nameOf(project, rel.targetId))}</strong>
                <div class="muted">${relationTypes[rel.type] || rel.type} · ${escapeHtml(rel.label || '')} · 强度 ${rel.strength ?? 0}</div>
              </div>
              <button class="ghost" data-jump-event="${rel.evidenceEventId}">证据</button>
            </div>
          `).join('') || '<div class="empty">当前事件之前还没有有效关系。</div>'}
        </div>
        <p class="footer-note">示例剧情参考 Project Gutenberg 公有领域文本 <code>Romeo and Juliet</code>。</p>
      </section>
    </aside>
  `;
}

function relationChangeCount(eventItem) {
  return eventItem?.relationChanges?.length || 0;
}

function characterListForEvent(project, eventItem) {
  return (eventItem?.characterIds || [])
    .map(id => project.characters.find(item => item.id === id)?.name)
    .filter(Boolean)
    .join(' / ');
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
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#657071"></path>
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
        <g class="node ${node.id === focusedCharacterId ? 'focus' : ''} ${eventItem?.characterIds?.includes(node.id) ? 'in-event' : ''}" data-graph-node="${node.id}" transform="translate(${pos[node.id].x}, ${pos[node.id].y})">
          <circle r="38"></circle>
          <text y="-3">${escapeHtml(node.name.slice(0, 6))}</text>
          <text y="16" class="node-subtitle">${escapeHtml(node.faction || '')}</text>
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
    const project = { ...createRomeoJulietProject(), id: uid('story'), title, kind: 'personal', summary: '空白剧情，可从示例结构继续改写。', characters: [], events: [], layouts: { global: {} } };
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
