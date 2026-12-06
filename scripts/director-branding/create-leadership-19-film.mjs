import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg';
const ffprobe = process.env.FFPROBE_PATH || 'ffprobe';
const width = 1280;
const height = 720;
const fps = 25;
const videoDir = path.join(root, 'public', 'videos', 'director-branding');
const imageDir = path.join(root, 'public', 'images', 'director-branding');
const productionDir = path.join(root, 'docs', 'director-branding', 'production');
const tempDir = path.join(process.env.TEMP || process.env.TMP || root, 'saman-leadership-19-film');
const audioPath = path.join(productionDir, 'leadership-team-19-manzar.mp3');
const mp4Path = path.join(videoDir, 'leadership-team-19-manzar.mp4');
const vttPath = path.join(videoDir, 'leadership-team-19-manzar-hi.vtt');
const posterPath = path.join(imageDir, 'leadership-team-19-manzar-poster.jpg');

const people = [
  {
    name: 'Md Monazir Alam',
    role: 'First Director',
    detail: 'SAMAN POS India Pvt. Ltd.',
    group: '01 / DIRECTORS',
    responsibility: 'Company leadership and overall direction',
    image: 'director-md-monazir-alam-960x1200-portrait.webp',
    spoken: 'Md Monazir Alam, First Director. Woh company ki overall leadership aur modular project direction ko guide karte hain.',
  },
  {
    name: 'Gulnaz Shaikh',
    role: 'Second Director',
    detail: 'SAMAN POS India Pvt. Ltd.',
    group: '01 / DIRECTORS',
    responsibility: 'Director-level leadership at the company',
    image: 'director-gulnaz-shaikh-960x1200-portrait.webp',
    spoken: 'Gulnaz Shaikh, Second Director. Woh company leadership mein apni director-level zimmedari nibhati hain.',
  },
  {
    name: 'Md Manzar Alam',
    role: 'Business Development Consultant',
    detail: 'SAMAN POS India Pvt. Ltd.',
    group: '02 / BUSINESS DEVELOPMENT',
    responsibility: 'Client requirements and modular-space discussions',
    image: 'team-md-manzar-alam-960x1200-portrait.webp',
    spoken: 'Main, Md Manzar Alam, Business Development Consultant. Client ki requirements samajhna aur portable offices, cabins aur PEB solutions par baatcheet ko aage badhana meri zimmedari hai.',
  },
  {
    name: 'Aman Pratab Singh',
    role: 'Senior Manager',
    detail: 'Greater Noida Branch',
    group: '03 / COMPANY TEAM',
    responsibility: 'Branch operations and project coordination',
    image: 'team-aman-pratab-singh-960x1200-portrait.webp',
    spoken: 'Greater Noida branch ke Senior Manager, Aman Pratab Singh, branch operations aur project coordination sambhalte hain.',
  },
  {
    name: 'Shreesail Bennali',
    role: 'Senior Manager',
    detail: 'Bangalore Branch',
    group: '03 / COMPANY TEAM',
    responsibility: 'Branch activity and team coordination',
    image: 'team-shreesail-bennali-960x1200-portrait.webp',
    spoken: 'Bangalore team mein Senior Manager Shreesail Bennali, branch ke kaam aur teams ke beech coordination par dhyan dete hain.',
  },
  {
    name: 'Prabhakaran Swamy',
    role: 'Manager',
    detail: 'Bangalore Branch',
    group: '03 / COMPANY TEAM',
    responsibility: 'Branch coordination and day-to-day project follow-up',
    image: 'team-prabhakaran-swamy-960x1200-portrait.webp',
    spoken: 'Prabhakaran Swamy, Bangalore Branch Manager. Day-to-day branch coordination aur project follow-up unke role ka hissa hai.',
  },
  {
    name: 'Ufyan Alam',
    role: 'Manager',
    detail: 'Greater Noida Branch',
    group: '03 / COMPANY TEAM',
    responsibility: 'Branch activity and project coordination',
    image: 'team-ufyan-alam-960x1200-portrait.webp',
    spoken: 'Greater Noida mein Manager Ufyan Alam, branch activity aur client project coordination ko sambhalte hain.',
  },
  {
    name: 'Galib Alam',
    role: 'Account Manager',
    detail: 'Bangalore · Greater Noida',
    group: '03 / COMPANY TEAM',
    responsibility: 'Account communication across both branches',
    image: 'team-galib-alam-960x1200-portrait.webp',
    spoken: 'Galib Alam, Account Manager, Bangalore aur Greater Noida mein account communication aur client coordination ko support karte hain.',
  },
  {
    name: 'Muntazim Alam',
    role: 'Procurement Specialist',
    detail: 'Bangalore',
    group: '03 / COMPANY TEAM',
    responsibility: 'Material sourcing and purchase coordination',
    image: 'team-muntazim-alam-960x1200-portrait.webp',
    spoken: 'Bangalore se Muntazim Alam, Procurement Specialist, project materials ki sourcing aur purchase coordination par kaam karte hain.',
  },
  {
    name: 'Sufyan Alam',
    role: 'Procurement Specialist',
    detail: 'Greater Noida',
    group: '03 / COMPANY TEAM',
    responsibility: 'Material availability and procurement coordination',
    image: 'team-sufyan-alam-960x1200-portrait.webp',
    spoken: 'Greater Noida team mein Sufyan Alam Procurement Specialist hain. Unka focus materials availability aur procurement coordination par hai.',
  },
  {
    name: 'Dablu Akram',
    role: 'Painting Contractor',
    detail: 'Bangalore',
    group: '04 / CONTRACTOR PARTNERS',
    responsibility: 'Surface preparation and paint finishing',
    image: 'contractors/contractor-dablu-akram-960x1200-portrait.webp',
    spoken: 'Ab milte hain hamare contractor partners se. Bangalore mein Painting Contractor Dablu Akram, cabins aur site units ke surface preparation aur paint finish par kaam karte hain.',
  },
  {
    name: 'Imran Alam',
    role: 'Welding Contractor',
    detail: 'Bangalore',
    group: '04 / CONTRACTOR PARTNERS',
    responsibility: 'Metal fabrication and structural joining',
    image: 'contractors/contractor-imran-alam-960x1200-portrait.webp',
    spoken: 'Welding Contractor Imran Alam, Bangalore mein metal fabrication aur structural joining ke kaam ko support karte hain.',
  },
  {
    name: 'Masso Alam',
    role: 'Painting Contractor',
    detail: 'Greater Noida',
    group: '04 / CONTRACTOR PARTNERS',
    responsibility: 'Project surface preparation and finishing',
    image: 'contractors/contractor-masso-alam-960x1200-portrait.webp',
    spoken: 'Greater Noida ke Painting Contractor Masso Alam, project surfaces ke preparation aur finishing mein yogdan dete hain.',
  },
  {
    name: 'Md Mohit',
    role: 'Welding Contractor',
    detail: 'Bangalore',
    group: '04 / CONTRACTOR PARTNERS',
    responsibility: 'Fabrication and assembly welding',
    image: 'contractors/contractor-md-mohit-960x1200-portrait.webp',
    spoken: 'Bangalore se Welding Contractor Md Mohit, fabrication aur assembly ke liye welding work sambhalte hain.',
  },
  {
    name: 'Munazir Khan',
    role: 'Welding Contractor',
    detail: 'Bangalore',
    group: '04 / CONTRACTOR PARTNERS',
    responsibility: 'Metal component fabrication and joining',
    image: 'contractors/contractor-munazir-khan-960x1200-portrait.webp',
    spoken: 'Munazir Khan, Bangalore ke Welding Contractor, metal components ki fabrication aur joining par kaam karte hain.',
  },
  {
    name: 'Perwej Alam',
    role: 'Welding Contractor',
    detail: 'Bangalore',
    group: '04 / CONTRACTOR PARTNERS',
    responsibility: 'Structural-part joining support',
    image: 'contractors/contractor-perwej-alam-960x1200-portrait.webp',
    spoken: 'Perwej Alam bhi Bangalore mein Welding Contractor hain; unka kaam project ke structural parts ko jodne mein sahayata karta hai.',
  },
  {
    name: 'Shahnwaz',
    role: 'Painting Contractor',
    detail: 'Bangalore',
    group: '04 / CONTRACTOR PARTNERS',
    responsibility: 'Cabin and site paint finishing',
    image: 'contractors/contractor-shahnwaz-960x1200-portrait.webp',
    spoken: 'Painting Contractor Shahnwaz, Bangalore mein cabin aur site finishing ke paint work par dhyan dete hain.',
  },
  {
    name: 'Tabib Alam',
    role: 'Welding Contractor',
    detail: 'Bangalore',
    group: '04 / CONTRACTOR PARTNERS',
    responsibility: 'Fabrication and installation-related welding',
    image: 'contractors/contractor-tabib-alam-960x1200-portrait.webp',
    spoken: 'Bangalore ke Welding Contractor Tabib Alam, fabrication aur installation se jude welding tasks mein sahayog karte hain.',
  },
  {
    name: 'Zulfkar Ahmed',
    role: 'Welding Contractor',
    detail: 'Greater Noida',
    group: '04 / CONTRACTOR PARTNERS',
    responsibility: 'Structural fabrication and assembly support',
    image: 'contractors/contractor-zulfkar-ahmed-960x1200-portrait.webp',
    spoken: 'Greater Noida mein Welding Contractor Zulfkar Ahmed, structural fabrication aur assembly ke liye welding support dete hain.',
  },
];

const intro = {
  type: 'intro',
  group: 'SAMAN POS INDIA · PEOPLE AND ROLES',
  title: '19 PEOPLE,\nSHARED DIRECTION',
  detail: 'Leadership  ·  Company team  ·  Contractor partners',
  spoken: 'Namaste. Main Md Manzar Alam hoon. Is film mein hum SAMAN POS India ki leadership, office team aur contractor partners se mil rahe hain. Har chehra ek alag zimmedari ko represent karta hai.',
};

const outro = {
  type: 'outro',
  group: 'PORTABLE CABINS · CONTAINER OFFICES · PEB',
  title: 'Different roles.\nShared project focus.',
  detail: 'Leadership · Procurement · Branch teams · Trade partners',
  spoken: 'Leadership se procurement tak, aur workshop se site finishing tak, har zimmedari project ke apne charan ko sambhalti hai. Yeh hain SAMAN POS India se jude 19 log—ek team jo portable offices, cabins aur pre-engineered building projects ke liye milkar kaam karti hai. Thank you.',
};

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: 'inherit', windowsHide: true, ...options });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} failed with exit code ${result.status}`);
}

function probeDuration(file) {
  const result = spawnSync(ffprobe, [
    '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', file,
  ], { encoding: 'utf8', windowsHide: true });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`Could not inspect media: ${file}`);
  const duration = Number(result.stdout.trim());
  if (!Number.isFinite(duration) || duration <= 0) throw new Error(`Invalid media duration: ${file}`);
  return duration;
}

function escapeText(value) {
  return String(value)
    .replaceAll('\\', '\\\\')
    .replaceAll(':', '\\:')
    .replaceAll("'", "\\'")
    .replaceAll('%', '\\%')
    .replaceAll(',', '\\,')
    .replaceAll('\n', '\\n');
}

const fontRegular = 'C\\:/Windows/Fonts/segoeui.ttf';
const fontBold = 'C\\:/Windows/Fonts/segoeuib.ttf';

function drawText(text, { font = fontRegular, size, color = 'white', x, y } = {}) {
  return `drawtext=fontfile='${font}':text='${escapeText(text)}':fontsize=${size}:fontcolor=${color}:x=${x}:y=${y}:line_spacing=5:shadowcolor=black@0.38:shadowx=1:shadowy=2:fix_bounds=1`;
}

function wrap(text, maxChars = 112) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines.join('\n');
}

function addCaption(filters, baseLabel, spoken) {
  filters.push(`[${baseLabel}]drawbox=x=36:y=615:w=1208:h=82:color=0x061610@0.88:t=fill[caption-bg]`);
  let previous = 'caption-bg';
  wrap(spoken, 100).split('\n').forEach((line, index) => {
    const next = `caption-line-${index}`;
    filters.push(`[${previous}]${drawText(line, { size: 18, color: '0xf4f7f4', x: 58, y: 628 + index * 24 })}[${next}]`);
    previous = next;
  });
  return previous;
}

function addPersonCard(filters, previous, person, inputIndex, layout, id, active) {
  const { x, y, w, h, photoW, photoH, nameSize = 18, roleSize = 14, detailSize = 13, compact = false } = layout;
  const cardBg = active ? '0x164932' : '0x102c22';
  const border = active ? '0xa4e5a6' : '0x315945';
  const card = `card-${id}`;
  const photo = `photo-${id}`;
  const composite = `composite-${id}`;
  const framed = `framed-${id}`;
  filters.push(`[${previous}]drawbox=x=${x}:y=${y}:w=${w}:h=${h}:color=${cardBg}@1:t=fill[${card}]`);
  filters.push(`[${inputIndex}:v]scale=${photoW}:${photoH}:force_original_aspect_ratio=increase,crop=${photoW}:${photoH},setsar=1[${photo}]`);
  filters.push(`[${card}][${photo}]overlay=x=${x + 12}:y=${y + Math.round((h - photoH) / 2)}[${composite}]`);
  filters.push(`[${composite}]drawbox=x=${x}:y=${y}:w=${w}:h=${h}:color=${border}@0.94:t=${active ? 3 : 1}[${framed}]`);

  const textX = x + photoW + 28;
  const textY = y + (compact ? 32 : 48);
  const color = active ? '0xffffff' : '0xe3eee7';
  let current = framed;
  const textRows = [
    { value: person.name, font: fontBold, size: nameSize, color, offset: 0 },
    { value: person.role, font: fontRegular, size: roleSize, color: active ? '0xa6dcae' : '0xd2e0d6', offset: compact ? 31 : 43 },
    { value: person.detail, font: fontRegular, size: detailSize, color: '0x99b5a0', offset: compact ? 56 : 70 },
  ].filter((row) => row.value && row.size > 0);
  textRows.forEach((row, lineIndex) => {
    const next = `label-${id}-${lineIndex}`;
    filters.push(`[${current}]${drawText(row.value, { font: row.font, size: row.size, color: row.color, x: textX, y: textY + row.offset })}[${next}]`);
    current = next;
  });
  if (active) {
    const badge = `now-${id}`;
    const badgeText = `now-text-${id}`;
    const badgeX = x + w - 73;
    filters.push(`[${current}]drawbox=x=${badgeX}:y=${y + 12}:w=58:h=22:color=0x78c789@0.95:t=fill[${badge}]`);
    filters.push(`[${badge}]${drawText('NOW', { font: fontBold, size: 10, color: '0x0b2119', x: badgeX + 16, y: y + 17 })}[${badgeText}]`);
    current = badgeText;
  }
  return current;
}

function renderBoard({ members, activeIndex, title, eyebrow, subtitle, layouts, connectors = [], labels = [], destination }) {
  const args = ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', `color=c=0x0b2119:s=${width}x${height}:d=1:r=1`];
  for (const person of members) {
    const portraitPath = path.join(imageDir, person.image);
    if (!fs.existsSync(portraitPath)) throw new Error(`Missing portrait for ${person.name}: ${portraitPath}`);
    args.push('-i', portraitPath);
  }
  const filters = [
    '[0:v]drawbox=x=0:y=0:w=iw:h=ih:color=0x0b2119:t=fill[base]',
    '[base]drawbox=x=62:y=48:w=4:h=110:color=0x79c78a@0.95:t=fill[accent]',
    `[accent]${drawText(eyebrow, { font: fontBold, size: 14, color: '0xa6dcae', x: 88, y: 70 })}[eyebrow]`,
    `[eyebrow]${drawText(title, { font: fontBold, size: 32, color: 'white', x: 88, y: 113 })}[title]`,
    `[title]${drawText(subtitle, { font: fontRegular, size: 16, color: '0xc2d4c7', x: 90, y: 158 })}[subtitle]`,
  ];
  let current = 'subtitle';
  connectors.forEach((line, index) => {
    const next = `connector-${index}`;
    filters.push(`[${current}]drawbox=x=${line.x}:y=${line.y}:w=${line.w}:h=${line.h}:color=${line.color || '0x558665@0.85'}:t=fill[${next}]`);
    current = next;
  });
  labels.forEach((label, index) => {
    const next = `board-label-${index}`;
    filters.push(`[${current}]${drawText(label.text, { font: fontBold, size: label.size || 12, color: '0xa6dcae', x: label.x, y: label.y })}[${next}]`);
    current = next;
  });
  members.forEach((person, index) => {
    current = addPersonCard(filters, current, person, index + 1, layouts[index], index, index === activeIndex);
  });
  const captionLabel = addCaption(filters, current, members[activeIndex].spoken);
  args.push('-filter_complex', `${filters.join(';')};[${captionLabel}]format=rgb24[out]`, '-map', '[out]', '-frames:v', '1', destination);
  run(ffmpeg, args);
}

function renderDirectorsBoard(activeIndex, destination) {
  const members = people.slice(0, 2);
  renderBoard({
    members,
    activeIndex,
    eyebrow: '01 / COMPANY LEADERSHIP',
    title: 'Two directors. One company.',
    subtitle: 'The leadership layer presented by SAMAN POS India Pvt. Ltd.',
    connectors: [{ x: 628, y: 184, w: 2, h: 28 }, { x: 335, y: 210, w: 612, h: 2 }],
    layouts: [0, 1].map((i) => ({ x: 54 + i * 612, y: 230, w: 574, h: 355, photoW: 184, photoH: 250, nameSize: 26, roleSize: 20, detailSize: 15 })),
    destination,
  });
}

function renderConsultantBoard(destination) {
  const members = [people[0], people[1], people[2]];
  renderBoard({
    members,
    activeIndex: 2,
    eyebrow: '02 / BUSINESS DEVELOPMENT',
    title: 'A clear path from brief to proposal',
    subtitle: 'Directors · Business Development Consultant · client conversation',
    connectors: [{ x: 634, y: 220, w: 2, h: 20 }, { x: 275, y: 238, w: 730, h: 2 }, { x: 634, y: 238, w: 2, h: 52 }],
    layouts: [
      { x: 82, y: 190, w: 390, h: 104, photoW: 66, photoH: 82, nameSize: 17, roleSize: 13, detailSize: 0, compact: true },
      { x: 808, y: 190, w: 390, h: 104, photoW: 66, photoH: 82, nameSize: 17, roleSize: 13, detailSize: 0, compact: true },
      { x: 350, y: 336, w: 580, h: 253, photoW: 168, photoH: 212, nameSize: 25, roleSize: 18, detailSize: 15 },
    ],
    destination,
  });
}

function renderTeamBoard(activePerson, destination) {
  const members = [people[4], people[5], people[8], people[7], people[3], people[6], people[9]];
  const activeIndex = members.findIndex((person) => person.name === activePerson.name);
  const layouts = members.map((_, index) => {
    const row = index < 4 ? 0 : 1;
    const col = index < 4 ? index : index - 4;
    const rowOffset = row === 0 ? 0 : 1;
    const x = row === 0 ? 45 + col * 302 : 196 + col * 302;
    return { x, y: 222 + rowOffset * 184, w: 286, h: 156, photoW: 76, photoH: 108, nameSize: 17, roleSize: 13, detailSize: 12, compact: true };
  });
  renderBoard({
    members,
    activeIndex,
    eyebrow: '03 / COMPANY TEAM',
    title: 'Management, accounts and procurement',
    subtitle: 'Branch and function roles across Bangalore and Greater Noida',
    labels: [
      { text: 'BANGALORE + SHARED ACCOUNTS', x: 45, y: 198 },
      { text: 'GREATER NOIDA', x: 196, y: 389 },
    ],
    layouts,
    destination,
  });
}

function renderContractorBoard(activePerson, destination) {
  const members = [
    ...people.slice(10).filter((person) => person.role.startsWith('Painting')),
    ...people.slice(10).filter((person) => person.role.startsWith('Welding')),
  ];
  const activeIndex = members.findIndex((person) => person.name === activePerson.name);
  const layouts = members.map((_, index) => {
    const col = index < 3 ? 0 : index < 6 ? 1 : 2;
    const row = index < 3 ? index : index < 6 ? index - 3 : index - 6;
    return { x: 40 + col * 403, y: 222 + row * 129, w: 384, h: 120, photoW: 80, photoH: 100, nameSize: 17, roleSize: 13, detailSize: 12, compact: true };
  });
  const filtersConnectors = [
    { x: 236, y: 193, w: 210, h: 2, color: '0x8ccf8e@0.95' },
    { x: 641, y: 193, w: 580, h: 2, color: '0x56846a@0.95' },
  ];
  renderBoard({
    members,
    activeIndex,
    eyebrow: '04 / CONTRACTOR PARTNERS',
    title: 'Specialist trades supporting project delivery',
    subtitle: 'Bangalore · Greater Noida',
    connectors: filtersConnectors,
    labels: [
      { text: 'PAINTING', x: 40, y: 197 },
      { text: 'WELDING', x: 443, y: 197 },
    ],
    layouts,
    destination,
  });
}

function renderPersonStill(person, index, destination) {
  if (index < 2) return renderDirectorsBoard(index, destination);
  if (index === 2) return renderConsultantBoard(destination);
  if (index < 10) return renderTeamBoard(person, destination);
  return renderContractorBoard(person, destination);
}

function renderIntroStill(destination) {
  const portraitPaths = people.map((person) => path.join(imageDir, person.image));
  for (const portraitPath of portraitPaths) {
    if (!fs.existsSync(portraitPath)) throw new Error(`Missing intro portrait: ${portraitPath}`);
  }
  const args = ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', `color=c=0x0b2119:s=${width}x${height}:d=1:r=1`];
  for (const portraitPath of portraitPaths) args.push('-i', portraitPath);
  const filters = [
    '[0:v]drawbox=x=0:y=0:w=iw:h=ih:color=0x0b2119:t=fill[bg0]',
    '[bg0]drawbox=x=790:y=44:w=2:h=556:color=0x7cc48c@0.6:t=fill[grid-rule]',
    `[grid-rule]${drawText('SAMAN POS INDIA  /  PEOPLE AND ROLES', { font: fontBold, size: 15, color: '0xa6dcae', x: 72, y: 168, maxWidth: 680 })}[kicker]`,
    `[kicker]${drawText('19 PEOPLE,', { font: fontBold, size: 47, color: 'white', x: 72, y: 236 })}[title-line-1]`,
    `[title-line-1]${drawText('SHARED DIRECTION', { font: fontBold, size: 47, color: 'white', x: 72, y: 296 })}[title-line-2]`,
    `[title-line-2]${drawText(intro.detail, { font: fontRegular, size: 19, color: '0xe4eee7', x: 74, y: 377 })}[detail]`,
    `[detail]${drawText('02 DIRECTORS     01 CONSULTANT     07 TEAM     09 PARTNERS', { font: fontBold, size: 15, color: '0x9bd6a4', x: 74, y: 470, maxWidth: 680 })}[stats]`,
  ];
  let current = 'stats';
  people.forEach((_, index) => {
    const inputIndex = index + 1;
    const tileLabel = `tile-${index}`;
    const nextLabel = `grid-${index}`;
    const col = index % 4;
    const row = Math.floor(index / 4);
    const x = 814 + col * 105;
    const y = 50 + row * 112;
    filters.push(`[${inputIndex}:v]scale=96:104:force_original_aspect_ratio=increase,crop=96:104,setsar=1[${tileLabel}]`);
    filters.push(`[${current}][${tileLabel}]overlay=x=${x}:y=${y}[${nextLabel}]`);
    current = nextLabel;
  });
  const captionLabel = addCaption(filters, current, intro.spoken);
  args.push(
    '-filter_complex', `${filters.join(';')};[${captionLabel}]format=rgb24[out]`,
    '-map', '[out]', '-frames:v', '1', destination,
  );
  run(ffmpeg, args);
}

function renderOutroStill(destination) {
  const filters = [
    '[0:v]drawbox=x=0:y=0:w=iw:h=ih:color=0x0b2119:t=fill[base]',
    '[base]drawbox=x=74:y=104:w=5:h=455:color=0x7cc48c@0.95:t=fill[accent]',
    `[accent]${drawText('SAMAN POS INDIA  /  OUR PEOPLE', { font: fontBold, size: 15, color: '0xa6dcae', x: 110, y: 144 })}[kicker]`,
    `[kicker]${drawText('Different roles.', { font: fontBold, size: 45, color: 'white', x: 110, y: 236 })}[title-line-1]`,
    `[title-line-1]${drawText('Shared project focus.', { font: fontBold, size: 45, color: 'white', x: 110, y: 294 })}[title-line-2]`,
    `[title-line-2]${drawText(outro.detail, { font: fontRegular, size: 20, color: '0xe4eee7', x: 114, y: 394 })}[detail]`,
    `[detail]${drawText('19 PEOPLE', { font: fontBold, size: 64, color: '0x345e46', x: 846, y: 300 })}[count]`,
  ];
  const captionLabel = addCaption(filters, 'count', outro.spoken);
  run(ffmpeg, [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-f', 'lavfi', '-i', `color=c=0x0b2119:s=${width}x${height}:d=1:r=1`,
    '-filter_complex', `${filters.join(';')};[${captionLabel}]format=rgb24[out]`,
    '-map', '[out]', '-frames:v', '1', destination,
  ]);
}

function timestamp(seconds) {
  const ms = Math.max(0, Math.round(seconds * 1000));
  const h = Math.floor(ms / 3_600_000);
  const m = Math.floor((ms % 3_600_000) / 60_000);
  const s = Math.floor((ms % 60_000) / 1000);
  const rest = ms % 1000;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(rest).padStart(3, '0')}`;
}

function allocateScenes(duration) {
  const scenes = [intro, ...people, outro];
  const weights = scenes.map((scene) => scene.spoken.trim().split(/\s+/).length);
  const totalWeight = weights.reduce((sum, value) => sum + value, 0);
  const totalFrames = Math.round(duration * fps);
  let startFrame = 0;
  return scenes.map((scene, index) => {
    const frames = index === scenes.length - 1
      ? totalFrames - startFrame
      : Math.max(1, Math.round(totalFrames * weights[index] / totalWeight));
    const entry = { ...scene, frames, start: startFrame / fps, end: (startFrame + frames) / fps };
    startFrame += frames;
    return entry;
  });
}

function writeVtt(scenes, audioDuration) {
  const lines = ['WEBVTT', ''];
  for (const scene of scenes) {
    const end = Math.min(scene.end, audioDuration);
    if (end <= scene.start) continue;
    lines.push(`${timestamp(scene.start)} --> ${timestamp(end)}`, scene.spoken, '');
  }
  fs.writeFileSync(vttPath, `${lines.join('\n')}\n`, 'utf8');
}

function renderClip(stillPath, scene, filename) {
  const output = path.join(tempDir, filename);
  const duration = scene.frames / fps;
  run(ffmpeg, [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-loop', '1', '-framerate', String(fps), '-i', stillPath,
    '-vf', `zoompan=z='min(zoom+0.000045,1.012)':d=1:s=${width}x${height}:fps=${fps},format=yuv420p`,
    '-frames:v', String(scene.frames), '-an', '-r', String(fps), '-g', '50',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-profile:v', 'baseline', '-level:v', '3.1', '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart', output,
  ]);
  console.log(`Rendered ${filename} (${duration.toFixed(2)}s)`);
  return output;
}

fs.mkdirSync(videoDir, { recursive: true });
fs.mkdirSync(productionDir, { recursive: true });
fs.mkdirSync(tempDir, { recursive: true });
if (!fs.existsSync(audioPath)) throw new Error(`Missing ElevenLabs narration: ${audioPath}`);

const audioDuration = probeDuration(audioPath);
const scenes = allocateScenes(audioDuration);
const stillFiles = [];
const introStill = path.join(tempDir, 'leadership-19-intro.png');
renderIntroStill(introStill);
stillFiles.push(introStill);

people.forEach((person, index) => {
  const still = path.join(tempDir, `leadership-19-person-${String(index + 1).padStart(2, '0')}.png`);
  renderPersonStill(person, index, still);
  stillFiles.push(still);
});

const outroStill = path.join(tempDir, 'leadership-19-outro.png');
renderOutroStill(outroStill);
stillFiles.push(outroStill);
run(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-i', introStill, '-frames:v', '1', '-q:v', '3', posterPath]);

const clips = scenes.map((scene, index) => renderClip(
  stillFiles[index], scene, `leadership-19-scene-${String(index + 1).padStart(2, '0')}.mp4`,
));
const concatFile = path.join(tempDir, 'leadership-19-concat.txt');
fs.writeFileSync(concatFile, clips.map((clip) => `file '${clip.replaceAll('\\', '/').replaceAll("'", "'\\''")}'`).join('\n'), 'utf8');
const silentVideo = path.join(tempDir, 'leadership-team-19-silent.mp4');
run(ffmpeg, [
  '-hide_banner', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', concatFile,
  '-c', 'copy', '-movflags', '+faststart', silentVideo,
]);
run(ffmpeg, [
  '-hide_banner', '-loglevel', 'error', '-y', '-i', silentVideo, '-i', audioPath,
  '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k',
  '-shortest', '-movflags', '+faststart', mp4Path,
]);
writeVtt(scenes, audioDuration);

const finalDuration = probeDuration(mp4Path);
const sizeMiB = (fs.statSync(mp4Path).size / (1024 * 1024)).toFixed(2);
console.log(`Created ${mp4Path}`);
console.log(`Duration: ${finalDuration.toFixed(2)}s; roster: ${people.length} people; audio: Manzar Alam; captions: ${vttPath}; size: ${sizeMiB} MiB`);
