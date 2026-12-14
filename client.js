window.__ModuleLoader__.load({
  id: '@handsye/railway-holiday-countdown',
  factory(require) {
    const React = require('react');
    const { createRoot } = require('react-dom/client');
    const h = React.createElement;
    const PACKAGE_NAME = '@handsye/railway-holiday-countdown';
    const VERSION = '1.4.2';
    const LOCALE_NS = 'railway-holiday-countdown';
    const STORAGE_KEY = 'dsh-12306-countdown:settings:v1';
    const POSITION_KEY = 'dsh-12306-countdown:position:v1';
    const VISIBLE_STORAGE_KEY = 'dsh-12306-countdown:visible:v1';
    const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;
    const STATION_URL = 'https://kyfw.12306.cn/otn/resources/js/framework/station_name.js';
    const SALE_TIMES_URL = 'https://www.12306.cn/index/otn/index12306/queryAllCacheSaleTime';
    const HOLIDAY_URL = 'https://timor.tech/api/holiday/year/';
    const HOLIDAY_VERIFY_URL = 'https://cdn.jsdelivr.net/gh/NateScarlet/holiday-cn@master/';
    const DEFAULT_SETTINGS = Object.freeze({ from: '北京', to: '上海', saleTime: '08:00', returnSaleTime: '08:00', outboundDaysBefore: 0, returnDaysBefore: 0, holidaysText: '', disabledHolidays: [], remoteHolidaysText: '', saleTimeUpdatedAt: '', saleTimeFrom: '', saleTimeTo: '' });
    const text = {
      title: '假期抢票倒计时', outbound: '去程', returning: '返程', onSale: '已起售', saleAt: '起售', travelAt: '乘车',
      settings: '设置', from: '始发站', to: '到达站', route: '行程', saleTime: '车站起售时间', holidays: '假期安排', outboundDaysBefore: '去程提前天数', returnDaysBefore: '返程提前天数', update: '联网更新', updating: '更新中…', manualName: '手动添加假期', add: '添加',
      holidaysHelp: '勾选需要抢票的假期；取消后不显示去程和返程倒计时，联网更新会保留选择。点击 × 可删除假期。', ticketEnabled: '抢票', ticketDisabled: '不抢票', remove: '删除', emptyHolidayList: '暂无假期，请在下方手动添加。',
      save: '保存', cancel: '取消', saved: '设置已保存', saveFailed: '已生效，但无法持久保存', updated: '车站、起售时间和假期已更新', updateFailed: '联网更新失败，已保留原设置', stationInvalid: '请填写始发站和到达站。',
      invalid: '请检查时间和假期格式，结束日期不能早于开始日期。', holidayConflict: '两个假期来源不一致，已保留原设置，请按官方公告手动核对。',
      official: '预售期按 15 天（含乘车日）计算；起售时间来自 12306；第三方假期双来源交叉校验，最终以国务院公告为准。', empty: '暂无可用假期，请打开设置手动添加或等待联网更新。', emptyDisabled: '当前假期均无需抢票，可在设置中重新开启。', stationUnknown: '请选择车站列表中存在的始发站和到达站。', updatePartial: '部分数据已更新，其余来源暂不可用；已保留可用数据。',
      drag: '拖动卡片，或聚焦后使用方向键移动', days: '天',
    };
    const styles = `
      [data-rtc-overlay]{position:fixed;top:0;left:0;width:0;height:0;overflow:visible;z-index:1000;pointer-events:none}
      .rtc-card{pointer-events:auto;box-sizing:border-box;position:fixed;z-index:1000;width:min(400px,calc(100vw - 16px));max-height:calc(100dvh - 16px);overflow:auto;padding:14px;border:1px solid var(--dsw-alias-border-l2);border-radius:16px;background:var(--dsw-alias-bg-layer-1);box-shadow:var(--dsw-elevation-prominent);color:var(--dsw-alias-label-primary);font-family:inherit;cursor:grab}
      [data-rtc-overlay][data-rtc-visible="false"] > .rtc-card{display:none}
      .rtc-page{box-sizing:border-box;width:min(400px,100%);max-height:calc(100dvh - 100px);overflow:auto;padding:14px;border:1px solid var(--dsw-alias-border-l2);border-radius:16px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-family:inherit}
      .rtc-ticket-button{box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:36px;min-width:36px;max-width:36px;flex:0 0 36px;height:36px;padding:0;border:0;border-radius:8px;background:transparent;color:#e5484d;font:inherit;font-size:16px;line-height:1;cursor:pointer}.rtc-ticket-button:hover{background:var(--dsw-alias-interactive-bg-hover)}.rtc-ticket-button:focus-visible{outline:2px solid var(--dsw-focus-ring-color);outline-offset:2px}
      .rtc-page-icon{color:#e5484d;font-size:16px;font-weight:400;line-height:1}
      [data-slot="sidebar.footer.action"] [aria-haspopup="dialog"][aria-label="远程控制"],[data-slot="sidebar.footer.action"] [aria-haspopup="dialog"][aria-label="Remote Control"]{display:none!important}
      [data-slot="sidebar.footer.action"] span:has(>[aria-haspopup="dialog"][aria-label="远程控制"]),[data-slot="sidebar.footer.action"] span:has(>[aria-haspopup="dialog"][aria-label="Remote Control"]){display:none!important}
      .rtc-more-item{box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;min-height:36px;padding:8px 12px;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;text-align:left;cursor:pointer}.rtc-more-item:hover{background:var(--dsw-alias-interactive-bg-hover)}.rtc-more-item:focus-visible{outline:2px solid var(--dsw-focus-ring-color);outline-offset:-2px}
      .rtc-card:active{cursor:grabbing}.rtc-card:focus-visible{outline:2px solid var(--dsw-focus-ring-color);outline-offset:2px}
      .rtc-head{display:flex;align-items:center;gap:10px;user-select:none;touch-action:none}.rtc-logo{display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:#e5484d;color:#fff;font-size:18px;flex:none}
      .rtc-heading{min-width:0;flex:1}.rtc-title{font-size:14px;font-weight:650}.rtc-subtitle{font-size:11px;color:var(--dsw-alias-label-secondary);margin-top:3px;white-space:normal;line-height:1.5}
      .rtc-button,.rtc-input,.rtc-textarea{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit}
      .rtc-button{padding:5px 10px;font-size:12px;cursor:pointer}.rtc-button:hover{background:var(--dsw-alias-interactive-bg-hover)}.rtc-button:focus-visible,.rtc-input:focus-visible,.rtc-textarea:focus-visible{outline:2px solid var(--dsw-focus-ring-color);outline-offset:2px}
      .rtc-primary{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-button-primary-fill);color:var(--dsw-alias-label-primary-foreground)}
      .rtc-list{display:grid;gap:8px;margin-top:13px}.rtc-trip{padding:11px 12px;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-layer-2)}
      .rtc-trip-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.rtc-kind{font-size:12px;font-weight:600}.rtc-date{font-size:11px;color:var(--dsw-alias-label-secondary)}
      .rtc-count{margin-top:7px;color:#e5484d;font-size:23px;font-weight:700;line-height:1.2;font-variant-numeric:tabular-nums;letter-spacing:.02em}.rtc-count small{font-size:inherit;font-weight:700;margin-right:4px}
      .rtc-sale{margin-top:6px;font-size:11px;color:var(--dsw-alias-label-secondary)}.rtc-onsale{color:var(--dsw-alias-state-success-primary);font-size:18px}
      .rtc-foot{margin-top:10px;font-size:10px;line-height:1.5;color:var(--dsw-alias-label-secondary)}
      .rtc-editor{margin-top:12px;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1);cursor:default}.rtc-label{display:block;margin:9px 0 5px;font-size:12px;color:var(--dsw-alias-label-secondary)}
      .rtc-input{padding:6px 8px;font-size:12px;min-width:0}.rtc-stations{display:grid;grid-template-columns:1fr 1fr;gap:10px}.rtc-stations .rtc-input{width:100%}.rtc-manual{display:grid;grid-template-columns:1fr 110px 110px auto;gap:6px;align-items:end}.rtc-manual .rtc-input{width:100%}.rtc-button:disabled{opacity:.6;cursor:wait}.rtc-textarea{display:block;width:100%;min-height:96px;resize:vertical;padding:8px;font-size:12px;line-height:1.6}
      .rtc-help{font-size:10px;color:var(--dsw-alias-label-secondary);line-height:1.5;margin-top:5px}.rtc-foot a{color:inherit}.rtc-empty{font-size:13px;line-height:1.7;margin-top:14px}.rtc-holiday+.rtc-holiday{margin-top:12px}.rtc-meta{font-size:10px;color:var(--dsw-alias-label-secondary);margin-top:8px;line-height:1.5}.rtc-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}.rtc-notice{font-size:11px;color:var(--dsw-alias-state-success-primary);margin-top:8px}.rtc-error{color:var(--dsw-alias-state-error-primary)}
      .rtc-holiday-options{display:grid;gap:6px;max-height:180px;overflow:auto}.rtc-holiday-option{display:flex;align-items:center;gap:7px;padding:7px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-2);font-size:12px}.rtc-holiday-remove{flex:none;width:22px;height:22px;padding:0;border:0;border-radius:5px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:16px;line-height:1;cursor:pointer}.rtc-holiday-remove:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-state-error-primary)}.rtc-holiday-option input{margin:0;accent-color:#e5484d}.rtc-holiday-option-name{font-weight:600}.rtc-holiday-option-date{margin-left:auto;color:var(--dsw-alias-label-secondary);font-size:10px}.rtc-holiday-option-state{color:var(--dsw-alias-label-secondary);font-size:10px;flex:none}.rtc-holiday-option-disabled{opacity:.55}
      @media(max-width:420px){.rtc-card{padding:12px}.rtc-count{font-size:20px}}
    `;
    function pad(value) { return String(value).padStart(2, '0'); }
    function formatDate(date) { return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()); }
    function parseDate(value) {
      const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || ''); if (!match) return null;
      const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
      return formatDate(date) === value ? date : null;
    }
    function addDays(date, amount) { const next = new Date(date); next.setDate(next.getDate() + amount); return next; }
    function atSaleTime(date, saleTime) { const next = new Date(date); const parts = saleTime.split(':').map(Number); next.setHours(parts[0], parts[1], 0, 0); return next; }
    function parseHolidays(value) {
      const holidays = [];
      for (const raw of String(value || '').split(/\r?\n/)) {
        const line = raw.trim(); if (!line || line.startsWith('#')) continue;
        const fields = line.split('|').map((item) => item.trim());
        const start = parseDate(fields[1]); const end = parseDate(fields[2] || fields[1]);
        if (!fields[0] || !start || !end || end < start || fields.length > 3) return null;
        holidays.push({ name: fields[0], start, end });
      }
      return holidays;
    }
    function parseStations(source) {
      return String(source).split('@').slice(1).map((row) => row.split('|')).filter((f) => f[1] && f[2]).map((f) => ({ name: f[1], code: f[2], pinyin: f[3] || '', short: f[4] || '' }));
    }
    function selectSaleTime(data, station, now = new Date()) {
      const today = formatDate(now).replace(/-/g, '');
      const row = (data || []).find((item) => item.station_name === station && item.start_date < today && today < item.stop_date);
      return row && /^\d{4}$/.test(row.sale_time) ? row.sale_time.slice(0, 2) + ':' + row.sale_time.slice(2) : null;
    }
    function holidayGroupName(day) {
      if (/^(除夕|初一|初二|初三|初四|初五|初六|初七|初八|春节)$/.test(day.name) || day.target === '春节') return '春节';
      return day.target || day.name;
    }
    function parseHolidayPayload(payload) {
      if (payload?.code !== 0 || !payload.holiday) return [];
      const groups = new Map();
      Object.values(payload.holiday).filter((day) => day.holiday === true && parseDate(day.date)).sort((a, b) => a.date.localeCompare(b.date)).forEach((day) => {
        const name = holidayGroupName(day); const previous = groups.get(name);
        if (previous && formatDate(addDays(previous.end, 1)) === day.date) previous.end = parseDate(day.date);
        else groups.set(name, { name, start: parseDate(day.date), end: parseDate(day.date) });
      });
      return [...groups.values()];
    }
    function parseSecondaryHolidayPayload(payload) {
      if (!payload || !Array.isArray(payload.days)) return [];
      return parseHolidayPayload({ code: 0, holiday: payload.days.map((day) => ({ date: day.date, name: day.name, holiday: day.isOffDay === true })) });
    }
    function holidaySignature(holidays) {
      return holidays.map((item) => item.name + '|' + formatDate(item.start) + '|' + formatDate(item.end)).sort().join('\n');
    }
    function validateHolidaySources(primary, secondary) {
      return primary.length > 0 && holidaySignature(primary) === holidaySignature(secondary) ? primary : null;
    }
    function serializeHolidays(holidays) { return holidays.map((item) => item.name + '|' + formatDate(item.start) + '|' + formatDate(item.end)).join('\n'); }
    function holidayKey(holiday) { return serializeHolidays([holiday]); }
    function mergeHolidays(existingText, fetched, now = new Date(), previousRemoteText = '') {
      const existing = parseHolidays(existingText) || []; const previousRemote = new Set((parseHolidays(previousRemoteText) || []).map((item) => item.name + '|' + formatDate(item.start) + '|' + formatDate(item.end))); const legacy = arguments.length < 4; const years = new Set(fetched.map((item) => item.start.getFullYear()));
      const holidays = [...existing.filter((item) => { const signature = item.name + '|' + formatDate(item.start) + '|' + formatDate(item.end); return !previousRemote.has(signature) && !(legacy && fetched.some((remote) => (remote.name === item.name || (remote.name === '春节' && /^除夕|^初[一二三四五六七八]$/.test(item.name))) && years.has(item.start.getFullYear()))); }), ...fetched]
        .filter((item) => addDays(item.end, 1) > now)
        .sort((a, b) => a.start - b.start); return serializeHolidays(holidays);
    }
    async function fetchJSON(url, options = {}) {
      const controller = new AbortController(); const timer = setTimeout(() => controller.abort(), 15000);
      try { const response = await fetch(url, { ...options, signal: controller.signal }); if (!response.ok) throw new Error('HTTP ' + response.status); return await response.json(); }
      finally { clearTimeout(timer); }
    }
    function fetchStations() {
      return new Promise((resolve, reject) => {
        const script = document.createElement('script'); const timer = setTimeout(() => { script.remove(); reject(new Error('station timeout')); }, 15000);
        script.src = STATION_URL;
        script.onload = () => { clearTimeout(timer); script.remove(); const stations = parseStations(window.station_names || ''); if (stations.length) resolve(stations); else reject(new Error('station data unavailable')); };
        script.onerror = () => { clearTimeout(timer); script.remove(); reject(new Error('station request failed')); };
        document.head.appendChild(script);
      });
    }
    function normalizeSettings(value) {
      const source = value && typeof value === 'object' ? value : {};
      const saleTime = typeof source.saleTime === 'string' && TIME_PATTERN.test(source.saleTime) ? source.saleTime : DEFAULT_SETTINGS.saleTime;
      const holidaysText = typeof source.holidaysText === 'string' && !source.holidaysText.includes('（示例）') && (!source.holidaysText.trim() || parseHolidays(source.holidaysText)?.length) ? source.holidaysText : DEFAULT_SETTINGS.holidaysText;
      const returnSaleTime = typeof source.returnSaleTime === 'string' && TIME_PATTERN.test(source.returnSaleTime) ? source.returnSaleTime : saleTime;
      const from = typeof source.from === 'string' && source.from.trim() ? source.from.trim() : DEFAULT_SETTINGS.from;
      const to = typeof source.to === 'string' && source.to.trim() ? source.to.trim() : DEFAULT_SETTINGS.to;
      const outboundDaysBefore = Number.isInteger(source.outboundDaysBefore) && source.outboundDaysBefore >= 0 && source.outboundDaysBefore <= 365 ? source.outboundDaysBefore : 0;
      const returnDaysBefore = Number.isInteger(source.returnDaysBefore) && source.returnDaysBefore >= 0 && source.returnDaysBefore <= 365 ? source.returnDaysBefore : 0;
      const disabledHolidays = Array.isArray(source.disabledHolidays) ? [...new Set(source.disabledHolidays.map((item) => { const parsed = typeof item === 'string' ? parseHolidays(item) : null; return parsed?.length === 1 ? serializeHolidays(parsed) : null; }).filter(Boolean))] : [];
      return { from, to, saleTime, returnSaleTime, outboundDaysBefore, returnDaysBefore, holidaysText, disabledHolidays, remoteHolidaysText: typeof source.remoteHolidaysText === 'string' ? source.remoteHolidaysText : '', saleTimeUpdatedAt: typeof source.saleTimeUpdatedAt === 'string' ? source.saleTimeUpdatedAt : '', saleTimeFrom: typeof source.saleTimeFrom === 'string' ? source.saleTimeFrom : '', saleTimeTo: typeof source.saleTimeTo === 'string' ? source.saleTimeTo : '' };
    }
    function getSnapshots(now, settings, preview = false) {
      const disabled = new Set(settings.disabledHolidays || []);
      const holidays = (parseHolidays(settings.holidaysText) || []).filter((holiday) => !disabled.has(holidayKey(holiday))).filter((holiday) => !preview || addDays(holiday.end, 1) > now);
      const active = holidays.filter((holiday) => now >= addDays(holiday.start, -5) && now < addDays(holiday.end, 6)).sort((a, b) => a.start - b.start);
      const selected = active.length ? active : (preview ? holidays.sort((a, b) => a.start - b.start).slice(0, 1) : []);
      return selected.map((holiday) => {
        const trips = [{ kind: 'outbound', date: addDays(holiday.start, -(settings.outboundDaysBefore || 0)) }, { kind: 'returning', date: addDays(holiday.end, -(settings.returnDaysBefore || 0)) }].map((trip) => {
          const tripSaleTime = trip.kind === 'returning' ? (settings.returnSaleTime || settings.saleTime) : settings.saleTime;
          const saleAt = atSaleTime(addDays(trip.date, -14), tripSaleTime);
          return { ...trip, saleAt, saleTime: tripSaleTime, remainingMs: Math.max(0, saleAt - now), status: now < saleAt ? 'counting' : 'onSale' };
        });
        return { holiday, trips };
      });
    }
    function getSnapshot(now, settings, preview = false) { return getSnapshots(now, settings, preview)[0] || null; }
    function formatDuration(milliseconds) {
      const total = Math.max(0, Math.ceil(milliseconds / 1000)); const days = Math.floor(total / 86400);
      return { days, clock: [Math.floor((total % 86400) / 3600), Math.floor((total % 3600) / 60), total % 60].map(pad).join(':') };
    }
    function loadJSON(key) { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : null; } catch { return null; } }
    function saveJSON(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } }
    function clampPosition(position, width, height, size = {}) {
      const cardWidth = Math.min(size.width || 400, Math.max(0, width - 16)); const cardHeight = Math.min(size.height || 220, Math.max(0, height - 16));
      return { x: Math.max(8, Math.min(width - cardWidth - 8, Math.round(position.x))), y: Math.max(8, Math.min(height - cardHeight - 8, Math.round(position.y))) };
    }
    function describeAncestors(node) {
      const parts = []; let current = node.parentElement;
      while (current && current.nodeType === 1 && parts.length < 6) {
        const style = getComputedStyle(current); const rect = current.getBoundingClientRect();
        const name = current.tagName.toLowerCase() + (current.id ? '#' + current.id : '');
        parts.push(name + '[pos=' + style.position + ',tf=' + style.transform + ',r=' + Math.round(rect.top) + ']');
        current = current.parentElement;
      }
      return parts.join(' > ');
    }
    function loadPosition() {
      const saved = loadJSON(POSITION_KEY); if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) return saved;
      return clampPosition({ x: window.innerWidth - 424, y: window.innerHeight - 280 }, window.innerWidth, window.innerHeight);
    }
    // ── 卡片宿主与可见性 ────────────────────────────────────────────────────
    // 可见性只由 window 级标记和宿主的 data-rtc-visible 属性决定，不依赖 React 状态，
    // 也不会因为宿主重渲染、热替换或异常卸载而丢失；每秒还有看门狗自愈。
    const VISIBLE_KEY = '__railwayCountdownVisible';
    const HOST_SELECTOR = '[data-rtc-overlay]';
    const DIAGNOSTICS_KEY = STORAGE_KEY.replace(':settings:v1', ':diagnostics:v1');
    let cardHost = null;
    let cardRoot = null;
    let lastRenderAt = 0;
    let cardDragging = false;
    let reanchorFn = null;
    const visibilityListeners = new Set();

    function audit(message) {
      try {
        const line = '[rtc] ' + new Date().toISOString() + ' ' + message;
        const log = window.__rtcAudit || (window.__rtcAudit = []);
        log.push(line);
        if (log.length > 300) log.shift();
        try { localStorage.setItem(DIAGNOSTICS_KEY, JSON.stringify(log.slice(-100))); } catch (error) { /* 存储不可用时忽略 */ }
        console.error(line);
      } catch (error) { /* 诊断不能影响功能 */ }
    }

    function cardVisibleNow() {
      // 默认收起：只有点侧栏的“票”才显示卡片，避免它一开机就压住界面。
      if (typeof window[VISIBLE_KEY] !== 'boolean') {
        const saved = loadJSON(VISIBLE_STORAGE_KEY);
        window[VISIBLE_KEY] = saved === true;
      }
      return window[VISIBLE_KEY];
    }

    // 点“票”时用户反馈 DSH 页面会缩小放大，这里在点击前后采样那些能造成“缩放”观感的量，
    // 以便判断是真 zoom（dpr/visualViewport/zoom 变化）还是布局重排（宽度/侧栏/滚动）。
    function layoutMetrics() {
      const view = window.visualViewport;
      const root = document.getElementById('root');
      const first = root && root.firstElementChild;
      const measure = (node) => { const r = node && node.getBoundingClientRect(); return r ? [r.left, r.top, r.width, r.height].map((value) => Math.round(value)).join(',') : 'n/a'; };
      return 'viewport=' + window.innerWidth + 'x' + window.innerHeight
        + ' dpr=' + (window.devicePixelRatio || 0).toFixed(3)
        + ' vv=' + (view ? view.width.toFixed(1) + 'x' + view.height.toFixed(1) + '@' + view.scale.toFixed(3) : 'n/a')
        + ' zoomHtml=' + (document.documentElement.style.zoom || 'none')
        + ' zoomBody=' + (getComputedStyle(document.body).zoom || 'normal')
        + ' tfBody=' + getComputedStyle(document.body).transform
        + ' tfRoot=' + (root ? getComputedStyle(root).transform : 'n/a')
        + ' rootRect=' + measure(root)
        + ' appRect=' + measure(first)
        + ' scrollY=' + Math.round(window.scrollY)
        + ' docH=' + document.documentElement.scrollHeight
        + ' clientW=' + document.documentElement.clientWidth
        + ' card=' + (cardHost && cardHost.querySelector('.rtc-card') ? getComputedStyle(cardHost.querySelector('.rtc-card')).position + '/' + measure(cardHost.querySelector('.rtc-card')) : 'none')
        + ' host=' + measure(cardHost)
        + ' fontPx=' + getComputedStyle(document.documentElement).fontSize
        + ' below=' + (() => {
          const found = [];
          for (const node of document.querySelectorAll('body *')) {
            const r = node.getBoundingClientRect();
            if (r.height <= 0 || r.bottom <= window.innerHeight + 1) continue;
            const name = (node.tagName || 'node').toLowerCase() + '.' + String(node.className || '').split(' ')[0];
            found.push(name + ':' + getComputedStyle(node).position + '@' + Math.round(r.top) + '-' + Math.round(r.bottom));
            if (found.length >= 3) break;
          }
          return found.length ? found.join('|') : 'none';
        })();
    }

    function applyVisibility() {
      const flag = cardVisibleNow();
      if (cardHost && cardHost.isConnected) {
        cardHost.dataset.rtcVisible = flag ? 'true' : 'false';
        const card = cardHost.querySelector('.rtc-card');
        if (card) card.style.display = flag ? 'block' : 'none';
      }
      visibilityListeners.forEach((listener) => { try { listener(flag); } catch (error) { audit('listener failed: ' + error.message); } });
    }

    function renderCard() {
      if (!cardRoot) return;
      lastRenderAt = Date.now();
      cardRoot.render(h(ErrorBoundary, null, h(CountdownCard)));
    }

    function ensureCard() {
      if (cardHost && !cardHost.isConnected) {
        audit('host detached from body');
        if (cardRoot) { try { cardRoot.unmount(); } catch (error) { /* 已卸载 */ } }
        cardHost = null; cardRoot = null;
      }
      [...document.querySelectorAll(HOST_SELECTOR)].forEach((node) => {
        if (node !== cardHost) { audit('removing stray host'); node.remove(); }
      });
      if (!cardHost) {
        cardHost = document.createElement('div');
        cardHost.dataset.rtcOverlay = '';
        document.body.appendChild(cardHost);
        audit('host created (body children=' + document.body.children.length + ')');
      }
      if (!cardRoot) { cardRoot = createRoot(cardHost); audit('react root created'); renderCard(); }
      else if (!cardHost.childElementCount && Date.now() - lastRenderAt > 2000) { audit('card tree empty, re-render'); renderCard(); }
      applyVisibility();
      return cardHost;
    }
    function toggleCard() {
      const next = !cardVisibleNow();
      window[VISIBLE_KEY] = next;
      saveJSON(VISIBLE_STORAGE_KEY, next);
      audit('toggle -> ' + next);
      ensureCard();
      applyVisibility();
    }
    class ErrorBoundary extends React.Component {
      constructor(props) { super(props); this.state = { error: null }; this.retries = 0; }
      static getDerivedStateFromError(error) { return { error }; }
      componentDidCatch(error, info) {
        audit('render crashed: ' + String((error && error.message) || error) + ' ' + String((info && info.componentStack) || '').slice(0, 600));
        if (this.retries < 3) { this.retries += 1; setTimeout(() => { try { this.setState({ error: null }); } catch (error) { /* 已卸载 */ } }, 2000); }
      }
      render() {
        if (!this.state.error) return this.props.children;
        return h('section', { className: 'rtc-card', style: { left: 12, top: 12 } },
          h('div', { className: 'rtc-logo' }, '票'),
          h('div', { className: 'rtc-title' }, text.title),
          h('div', { className: 'rtc-subtitle' }, '卡片渲染出错，已写入诊断日志，稍后自动重试。'));
      }
    }
    function CountdownCard() {
      const [settings, setSettings] = React.useState(() => normalizeSettings(loadJSON(STORAGE_KEY)));
      const [draft, setDraft] = React.useState(settings); const [now, setNow] = React.useState(() => new Date());
      const [visible, setVisible] = React.useState(cardVisibleNow);
      const [editing, setEditing] = React.useState(false); const [notice, setNotice] = React.useState(''); const [position, setPosition] = React.useState(loadPosition);
      const [stations, setStations] = React.useState([]); const [updating, setUpdating] = React.useState(false);
      const [manual, setManual] = React.useState({ name: '', start: '', end: '' });
      React.useEffect(() => { let alive = true; fetchStations().then((list) => { if (alive) setStations(list); }).catch(() => {}); return () => { alive = false; }; }, []);
      const cardRef = React.useRef(null); const dragRef = React.useRef(null); const positionRef = React.useRef(position); const initialOnlineRef = React.useRef(false); const saleRequestRef = React.useRef(0); const onlineRequestRef = React.useRef(0); const draftRef = React.useRef(draft); positionRef.current = position; draftRef.current = draft;
      React.useEffect(() => { const update = (flag) => setVisible(typeof flag === 'boolean' ? flag : cardVisibleNow()); visibilityListeners.add(update); return () => visibilityListeners.delete(update); }, []);
      React.useEffect(() => { const timer = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(timer); }, []);
      React.useLayoutEffect(() => { const card = cardRef.current; if (card) card.style.display = visible ? 'block' : 'none'; }, [visible]);
      React.useEffect(() => { if (!['saved', 'updated'].includes(notice)) return; const timer = setTimeout(() => setNotice(''), 1000); return () => clearTimeout(timer); }, [notice]);
      // 用实测 rect 把卡片校正回视口内。不按窗口尺寸夹取 left/top：
      // 宿主若给祖先加了 transform，position:fixed 会相对祖先，left/top 与
      // getBoundingClientRect 不在同一坐标系，按窗口夹取会把卡片推出屏幕。
      const keepVisible = React.useCallback(() => {
        if (cardDragging) return;
        const card = cardRef.current; if (!card) return;
        if (card.style.display === 'none') return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const margin = 8;
        const vw = window.innerWidth || document.documentElement.clientWidth;
        const vh = window.innerHeight || document.documentElement.clientHeight;
        let dx = 0; let dy = 0;
        if (rect.left < margin) dx = margin - rect.left;
        if (rect.top < margin) dy = margin - rect.top;
        if (rect.right > vw - margin) dx -= rect.right - (vw - margin);
        if (rect.bottom > vh - margin) dy -= rect.bottom - (vh - margin);
        if (!dx && !dy) return;
        try {
          // 以卡片自身 inline left/top 为基准叠加实测偏移：即使宿主祖先带
          // transform 让 rect 与 left/top 不在同一坐标系，偏移量也能正确抵消。
          const baseX = Number.parseFloat(card.style.left); const baseY = Number.parseFloat(card.style.top);
          const nextX = Math.round((Number.isFinite(baseX) ? baseX : positionRef.current.x) + dx); const nextY = Math.round((Number.isFinite(baseY) ? baseY : positionRef.current.y) + dy);
          audit('reanchor card by ' + Math.round(dx) + ',' + Math.round(dy) + ' rect=' + [rect.left, rect.top, rect.width, rect.height].map(Math.round).join(',') + ' style=' + Math.round(baseX) + ',' + Math.round(baseY) + ' viewport=' + vw + 'x' + vh + ' chain=' + describeAncestors(card));
          card.style.left = nextX + 'px'; card.style.top = nextY + 'px';
          const next = { x: nextX, y: nextY }; positionRef.current = next; setPosition(next); saveJSON(POSITION_KEY, next);
        } catch (error) { audit('reanchor error: ' + String((error && error.message) || error)); }
      }, []);
      React.useEffect(() => {
        window.addEventListener('resize', keepVisible);
        window.addEventListener('scroll', keepVisible, true);
        return () => { window.removeEventListener('resize', keepVisible); window.removeEventListener('scroll', keepVisible, true); };
      }, [keepVisible]);
      React.useLayoutEffect(() => {
        reanchorFn = keepVisible;
        if (visible) keepVisible();
        return () => { if (reanchorFn === keepVisible) reanchorFn = null; };
      }, [visible, editing, position, keepVisible]);
      function dragStart(event) {
        if (event.button !== 0 || event.target.closest('button,input,textarea,.rtc-editor')) return;
        const rect = cardRef.current.getBoundingClientRect(); dragRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, left: rect.left, top: rect.top };
        cardDragging = true;
        event.currentTarget.setPointerCapture(event.pointerId); event.preventDefault();
      }
      function dragMove(event) {
        const drag = dragRef.current; if (!drag || drag.id !== event.pointerId) return;
        const next = clampPosition({ x: drag.left + event.clientX - drag.x, y: drag.top + event.clientY - drag.y }, window.innerWidth, window.innerHeight, cardRef.current.getBoundingClientRect());
        positionRef.current = next; setPosition(next);
      }
      function dragEnd(event) { if (dragRef.current?.id === event.pointerId) { dragRef.current = null; cardDragging = false; saveJSON(POSITION_KEY, positionRef.current); } }
      function keyDown(event) {
        if (event.target !== event.currentTarget) return;
        const delta = { ArrowLeft: [-1,0], ArrowRight: [1,0], ArrowUp: [0,-1], ArrowDown: [0,1] }[event.key]; if (!delta) return;
        event.preventDefault(); const step = event.shiftKey ? 1 : 10;
        const next = clampPosition({ x: position.x + delta[0] * step, y: position.y + delta[1] * step }, window.innerWidth, window.innerHeight, cardRef.current.getBoundingClientRect());
        positionRef.current = next; setPosition(next); saveJSON(POSITION_KEY, next);
      }
      async function updateOnline(applyImmediately = false) {
        const input = draftRef.current; const from = input.from.trim(); const to = input.to.trim(); const request = ++onlineRequestRef.current;
        if (!from || !to) { setNotice('stationInvalid'); return; }
        setUpdating(true); setNotice('');
        const year = new Date().getFullYear();
        async function verifiedYear(value) {
          try {
            const [primaryPayload, secondaryPayload] = await Promise.all([fetchJSON(HOLIDAY_URL + value), fetchJSON(HOLIDAY_VERIFY_URL + value + '.json')]);
            const verified = validateHolidaySources(parseHolidayPayload(primaryPayload), parseSecondaryHolidayPayload(secondaryPayload));
            if (!verified) throw new Error('holiday conflict'); return verified;
          } catch (error) { return { error: error.message === 'holiday conflict' ? 'conflict' : 'failed' }; }
        }
        const [sales, ...years] = await Promise.all([fetchJSON(SALE_TIMES_URL, { method: 'POST' }).catch(() => null), verifiedYear(year), verifiedYear(year + 1)]);
        if (request !== onlineRequestRef.current) return;
        const current = draftRef.current; if (current.from.trim() !== from || current.to.trim() !== to) return;
        const saleTime = sales && selectSaleTime(sales.data, from); const returnSaleTime = sales && selectSaleTime(sales.data, to);
        const saleUpdated = Boolean(saleTime && returnSaleTime); const fetched = years.flatMap((result) => Array.isArray(result) ? result : []);
        const holidayUpdated = fetched.length > 0;
        if (!saleUpdated && !holidayUpdated) { setNotice(years.some((result) => result.error === 'conflict') ? 'holidayConflict' : 'updateFailed'); setUpdating(false); return; }
        const remoteHolidaysText = holidayUpdated ? mergeHolidays(current.remoteHolidaysText, fetched, new Date(), current.remoteHolidaysText) : current.remoteHolidaysText;
        const holidaysText = holidayUpdated ? mergeHolidays(current.holidaysText, fetched, new Date(), current.remoteHolidaysText) : current.holidaysText;
        const nextValue = { ...current, ...(saleUpdated ? { saleTime, returnSaleTime, saleTimeUpdatedAt: new Date().toISOString(), saleTimeFrom: from, saleTimeTo: to } : {}), holidaysText, remoteHolidaysText };
        setDraft(nextValue); if (applyImmediately) { setSettings(nextValue); saveJSON(STORAGE_KEY, nextValue); }
        setNotice(saleUpdated && years.every(Array.isArray) ? 'updated' : 'updatePartial'); setUpdating(false);
      }
      async function updateSaleTimes() {
        const from = draft.from.trim(); const to = draft.to.trim(); if (!from || !to) return; const request = ++saleRequestRef.current;
        try {
          const sales = await fetchJSON(SALE_TIMES_URL, { method: 'POST' });
          const saleTime = selectSaleTime(sales.data, from); const returnSaleTime = selectSaleTime(sales.data, to);
          if (!saleTime || !returnSaleTime) throw new Error('sale time unavailable');
          if (request !== saleRequestRef.current || draftRef.current.from.trim() !== from || draftRef.current.to.trim() !== to) return;
          const nextValue = { ...draftRef.current, saleTime, returnSaleTime, saleTimeUpdatedAt: new Date().toISOString(), saleTimeFrom: from, saleTimeTo: to };
          setDraft(nextValue); setNotice('');
        } catch { if (request === saleRequestRef.current) setNotice('updateFailed'); }
      }
      function toggleHoliday(holiday) {
        const key = holidayKey(holiday);
        setDraft((current) => { const disabled = new Set(current.disabledHolidays || []); if (disabled.has(key)) disabled.delete(key); else disabled.add(key); return { ...current, disabledHolidays: [...disabled] }; });
        setNotice('');
      }
      function removeHoliday(index) {
        setDraft((current) => { const holidays = parseHolidays(current.holidaysText) || []; const removed = holidays[index]; if (!removed) return current; const key = holidayKey(removed); holidays.splice(index, 1); return { ...current, holidaysText: serializeHolidays(holidays), disabledHolidays: (current.disabledHolidays || []).filter((item) => item !== key) }; });
        setNotice('');
      }
      function addManual() {
        const line = manual.name.trim() + '|' + manual.start + '|' + (manual.end || manual.start);
        if (!parseHolidays(line)?.length) { setNotice('invalid'); return; }
        setDraft((current) => ({ ...current, holidaysText: current.holidaysText.trim() + '\n' + line })); setManual({ name: '', start: '', end: '' }); setNotice('');
      }
      function submit(event) {
        event.preventDefault();
        const stationsValid = stations.length > 0
          ? stations.some((station) => station.name === draft.from.trim()) && stations.some((station) => station.name === draft.to.trim())
          : draft.from.trim() === settings.from.trim() && draft.to.trim() === settings.to.trim();
        if (!stationsValid) { setNotice('stationUnknown'); return; }
        if (!Number.isInteger(draft.returnDaysBefore) || draft.returnDaysBefore < 0 || draft.returnDaysBefore > 365 || !Number.isInteger(draft.outboundDaysBefore) || draft.outboundDaysBefore < 0 || draft.outboundDaysBefore > 365 || !TIME_PATTERN.test(draft.saleTime) || !TIME_PATTERN.test(draft.returnSaleTime) || !parseHolidays(draft.holidaysText)?.length) { setNotice('invalid'); return; }
        const next = normalizeSettings(draft); setSettings(next); setEditing(false); setNotice(saveJSON(STORAGE_KEY, next) ? 'saved' : 'saveFailed');
      }
      React.useEffect(() => {
        const initial = !initialOnlineRef.current; initialOnlineRef.current = true;
        const timer = setTimeout(() => { if (initial || !parseHolidays(settings.holidaysText)?.length) updateOnline(true); else updateSaleTimes(); }, initial ? 0 : 500);
        const refresh = setInterval(() => updateOnline(true), 6 * 60 * 60 * 1000);
        return () => { clearTimeout(timer); clearInterval(refresh); saleRequestRef.current += 1; onlineRequestRef.current += 1; };
      }, [draft.from, draft.to]);
      const snapshots = getSnapshots(now, settings, true);
      const draftHolidays = parseHolidays(draft.holidaysText) || []; const draftDisabled = new Set(draft.disabledHolidays || []);
      const futureHolidays = (parseHolidays(settings.holidaysText) || []).filter((holiday) => addDays(holiday.end, 1) > now);
      const emptyText = futureHolidays.length && futureHolidays.every((holiday) => (settings.disabledHolidays || []).includes(holidayKey(holiday))) ? text.emptyDisabled : text.empty;
      const card = h('section', {
        ref: cardRef, className: 'rtc-card', style: { left: position.x, top: position.y }, tabIndex: 0, 'aria-label': text.title + '。' + text.drag,
        onClick: (event) => event.stopPropagation(), onPointerDown: dragStart, onPointerMove: dragMove, onPointerUp: dragEnd, onPointerCancel: dragEnd, onKeyDown: keyDown,
      },
        h('div', { className: 'rtc-head' },
          h('div', { className: 'rtc-logo', 'aria-hidden': true }, '票'),
          h('div', { className: 'rtc-heading' }, h('div', { className: 'rtc-title' }, text.title), h('div', { className: 'rtc-subtitle' }, snapshots.length ? snapshots.map((item) => item.holiday.name + ' ' + formatDate(item.holiday.start) + ' 至 ' + formatDate(item.holiday.end)).join('；') : emptyText)),
          h('button', { className: 'rtc-button', type: 'button', onClick: (event) => {
            event.stopPropagation();
            setDraft(settings); setNotice(''); setEditing(!editing);
            const before = cardRef.current && cardRef.current.getBoundingClientRect();
            audit('settings click editing=' + !editing + ' rect=' + (before ? [before.left, before.top, before.height].map(Math.round).join(',') : 'no-card'));
            setTimeout(() => {
              const after = cardRef.current && cardRef.current.getBoundingClientRect();
              audit('settings settled rect=' + (after ? [after.left, after.top, after.height].map(Math.round).join(',') : 'no-card') + ' display=' + (cardRef.current ? getComputedStyle(cardRef.current).display : 'n/a') + ' flag=' + cardVisibleNow());
            }, 600);
          } }, text.settings)),
        snapshots.length ? h('div', null, snapshots.map((snapshot) => h('div', { className: 'rtc-holiday', key: snapshot.holiday.name + formatDate(snapshot.holiday.start) }, snapshots.length > 1 ? h('div', { className: 'rtc-meta' }, snapshot.holiday.name + ' · ' + formatDate(snapshot.holiday.start) + ' 至 ' + formatDate(snapshot.holiday.end)) : null, h('div', { className: 'rtc-list' }, snapshot.trips.map((trip) => {
          const duration = formatDuration(trip.remainingMs);
          return h('div', { className: 'rtc-trip', key: trip.kind },
            h('div', { className: 'rtc-trip-top' }, h('span', { className: 'rtc-kind' }, text[trip.kind] + ' · ' + (trip.kind === 'outbound' ? settings.from + ' → ' + settings.to : settings.to + ' → ' + settings.from)), h('span', { className: 'rtc-date' }, text.travelAt + ' ' + formatDate(trip.date))),
            h('div', { className: 'rtc-count' + (trip.status === 'onSale' ? ' rtc-onsale' : '') }, trip.status === 'onSale' ? text.onSale : [duration.days > 0 ? h('small', { key: 'd' }, duration.days + ' ' + text.days) : null, duration.clock]),
            h('div', { className: 'rtc-sale' }, text.saleAt + ' ' + formatDate(trip.saleAt) + ' ' + trip.saleTime));
        }))))) : h('div', { className: 'rtc-empty' }, emptyText),
        editing ? h('form', { className: 'rtc-editor', onSubmit: submit },
          h('div', { className: 'rtc-stations' }, h('label', null, h('span', { className: 'rtc-label' }, text.from), h('input', { className: 'rtc-input', list: 'rtc-station-list', value: draft.from, onChange: (e) => setDraft({ ...draft, from: e.target.value }) })), h('label', null, h('span', { className: 'rtc-label' }, text.to), h('input', { className: 'rtc-input', list: 'rtc-station-list', value: draft.to, onChange: (e) => setDraft({ ...draft, to: e.target.value }) }))),
          h('datalist', { id: 'rtc-station-list' }, stations.map((station) => h('option', { key: station.code, value: station.name }, station.pinyin))),
          h('label', { className: 'rtc-label', htmlFor: 'rtc-outbound-days-before' }, text.outboundDaysBefore),
          h('input', { id: 'rtc-outbound-days-before', className: 'rtc-input', type: 'number', min: 0, max: 365, step: 1, value: draft.outboundDaysBefore, onChange: (event) => setDraft({ ...draft, outboundDaysBefore: event.target.value === '' ? '' : Number(event.target.value) }) }),
          h('div', { className: 'rtc-help' }, '去程乘车日 = 假期首日 − 提前天数；填 0 表示假期首日。'),
          h('label', { className: 'rtc-label', htmlFor: 'rtc-return-days-before' }, text.returnDaysBefore),
          h('input', { id: 'rtc-return-days-before', className: 'rtc-input', type: 'number', min: 0, max: 365, step: 1, value: draft.returnDaysBefore, onChange: (event) => setDraft({ ...draft, returnDaysBefore: event.target.value === '' ? '' : Number(event.target.value) }) }),
          h('div', { className: 'rtc-help' }, '返程乘车日 = 假期最后一日 − 提前天数；填 0 表示假期最后一日。'),
          h('div', { className: 'rtc-label' }, text.holidays),
          h('div', { className: 'rtc-holiday-options' }, draftHolidays.length ? draftHolidays.map((holiday, index) => { const key = holidayKey(holiday); const enabled = !draftDisabled.has(key); return h('div', { className: 'rtc-holiday-option' + (enabled ? '' : ' rtc-holiday-option-disabled'), key: key + index },
            h('input', { type: 'checkbox', checked: enabled, 'aria-label': holiday.name + text.ticketEnabled, onChange: () => toggleHoliday(holiday) }),
            h('span', { className: 'rtc-holiday-option-name' }, holiday.name),
            h('span', { className: 'rtc-holiday-option-date' }, formatDate(holiday.start) + ' 至 ' + formatDate(holiday.end)),
            h('span', { className: 'rtc-holiday-option-state' }, enabled ? text.ticketEnabled : text.ticketDisabled),
            h('button', { className: 'rtc-holiday-remove', type: 'button', title: text.remove, 'aria-label': text.remove + holiday.name, onClick: () => removeHoliday(index) }, '×')); }) : h('div', { className: 'rtc-help' }, text.emptyHolidayList)),
          h('div', { className: 'rtc-help' }, text.holidaysHelp),
          h('div', { className: 'rtc-label' }, text.manualName),
          h('div', { className: 'rtc-manual' }, h('input', { className: 'rtc-input', 'aria-label': '假期名称', placeholder: '名称', value: manual.name, onChange: (e) => setManual({ ...manual, name: e.target.value }) }), h('input', { className: 'rtc-input', type: 'date', 'aria-label': '开始日期', value: manual.start, onChange: (e) => setManual({ ...manual, start: e.target.value }) }), h('input', { className: 'rtc-input', type: 'date', 'aria-label': '结束日期', value: manual.end, onChange: (e) => setManual({ ...manual, end: e.target.value }) }), h('button', { className: 'rtc-button', type: 'button', onClick: addManual }, text.add)),
          h('div', { className: 'rtc-foot' }, text.official),
          settings.saleTimeUpdatedAt ? h('div', { className: 'rtc-meta' }, '起售时间：' + settings.saleTimeFrom + ' / ' + settings.saleTimeTo + ' · 查询于 ' + new Date(settings.saleTimeUpdatedAt).toLocaleString()) : null,
          h('div', { className: 'rtc-actions' }, h('button', { className: 'rtc-button', type: 'button', onClick: () => setEditing(false) }, text.cancel), h('button', { className: 'rtc-button rtc-primary', type: 'submit' }, text.save))) : null,
        notice ? h('div', { className: 'rtc-notice' + (!['saved', 'updated'].includes(notice) ? ' rtc-error' : ''), role: !['saved', 'updated'].includes(notice) ? 'alert' : 'status' }, text[notice]) : null,
      );
      return card;
    }
    // 锁屏插件未安装时，由本插件自己在底部渲染"票"。锁屏插件出现后它会通过
    // __dshTicketToggle 接管，本按钮随之卸载，避免重复。
    function FallbackTicket() {
      const [visible, setVisible] = React.useState(cardVisibleNow);
      React.useEffect(() => { const update = (flag) => setVisible(typeof flag === 'boolean' ? flag : cardVisibleNow()); visibilityListeners.add(update); return () => visibilityListeners.delete(update); }, []);
      return h('button', { className: 'rtc-ticket-button', type: 'button', title: text.title, 'aria-label': text.title, 'aria-pressed': visible, onClick: toggleCard }, '票');
    }
    function RemoteControlMoreItem({ onDismiss }) {
      return h('button', { className: 'rtc-more-item', type: 'button', role: 'menuitem', onClick: () => {
        onDismiss();
        const trigger = document.querySelector('[data-slot="sidebar.footer.action"] [aria-haspopup="dialog"][aria-label="远程控制"], [data-slot="sidebar.footer.action"] [aria-haspopup="dialog"][aria-label="Remote Control"]');
        if (trigger) trigger.click();
      } }, h('span', { 'aria-hidden': true }, '▯'), '远程控制');
    }
    return {
      name: PACKAGE_NAME,
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(LOCALE_NS, { zh: text, en: text }), 'railway-holiday-countdown: dictionaries');
        ctx.effect(() => { const style = document.createElement('style'); style.dataset.plugin = PACKAGE_NAME; style.textContent = styles + '\n.rtc-more-item{box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;min-height:36px;padding:8px 12px;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;text-align:left;cursor:pointer}.rtc-more-item:hover{background:var(--dsw-alias-interactive-bg-hover)}'; document.head.appendChild(style); return () => style.remove(); }, 'railway-holiday-countdown: styles');
        // 卡片由插件长期 effect 持有独立 React root，不注册 shell.overlay：
        // 这样 DSH 插槽的重渲染、焦点变化或卸载都不会带走卡片。
        ctx.effect(() => {
          // 卡片默认收起，由侧栏“票”按钮控制显隐；重载后也沿用上一轮的状态。
          ensureCard();
          audit('client ' + VERSION + ' mounted visible=' + cardVisibleNow() + ' bodyChildren=' + document.body.children.length + ' bodyTransform=' + getComputedStyle(document.body).transform);
          setTimeout(() => {
            const card = cardHost && cardHost.querySelector('.rtc-card');
            const rect = card && card.getBoundingClientRect();
            audit('post-mount card=' + (rect ? [rect.left, rect.top, rect.width, rect.height].map(Math.round).join(',') : 'missing') + ' viewport=' + window.innerWidth + 'x' + window.innerHeight + ' scrollY=' + window.scrollY + ' flag=' + cardVisibleNow() + ' chain=' + (card ? describeAncestors(card) : 'n/a'));
          }, 2000);
          const watchdog = setInterval(() => {
            if (!cardHost || !cardHost.isConnected || !cardRoot) { audit('watchdog: host lost'); ensureCard(); return; }
            if (!cardHost.childElementCount && Date.now() - lastRenderAt > 2000) { audit('watchdog: card tree empty'); ensureCard(); return; }
            const want = cardVisibleNow();
            if (cardHost.dataset.rtcVisible !== String(want)) cardHost.dataset.rtcVisible = String(want);
            const card = cardHost.querySelector('.rtc-card');
            if (card && card.style.display !== (want ? 'block' : 'none')) { audit('watchdog: restored display'); card.style.display = want ? 'block' : 'none'; }
            if (want && reanchorFn) reanchorFn();
          }, 1000);
          const bodyObserver = new MutationObserver((records) => {
            for (const record of records) for (const node of record.removedNodes) if (node === cardHost) audit('card host removed from body by host');
          });
          bodyObserver.observe(document.body, { childList: true });
          const hostObserver = new MutationObserver((records) => {
            for (const record of records) {
              if (record.type !== 'attributes' || !cardHost) continue;
              if (record.attributeName === 'inert') audit('card host inert=' + cardHost.hasAttribute('inert'));
              else if (record.attributeName === 'style') audit('card host style changed to ' + cardHost.getAttribute('style'));
              else if (record.attributeName === 'class') audit('card host class changed to ' + cardHost.className);
            }
          });
          hostObserver.observe(cardHost, { attributes: true, attributeFilter: ['inert', 'style', 'class'] });
          const onTicketPointerDown = (event) => {
            const target = event.target instanceof Element ? event.target : null;
            if (!target || !target.closest('.rtc-ticket-button, [aria-label="假期抢票倒计时"], [aria-label="Railway ticket countdown"]')) return;
            audit('ticket click before ' + layoutMetrics());
            setTimeout(() => audit('ticket click +150ms ' + layoutMetrics()), 150);
            setTimeout(() => audit('ticket click +900ms ' + layoutMetrics()), 900);
          };
          document.addEventListener('pointerdown', onTicketPointerDown, true);
          const onError = (event) => audit('window error: ' + String(event.message || (event.error && event.error.message) || event.error));
          const onRejection = (event) => audit('unhandled rejection: ' + String((event.reason && event.reason.message) || event.reason));
          window.addEventListener('error', onError);
          window.addEventListener('unhandledrejection', onRejection);
          return () => {
            clearInterval(watchdog);
            bodyObserver.disconnect();
            hostObserver.disconnect();
            document.removeEventListener('pointerdown', onTicketPointerDown, true);
            window.removeEventListener('error', onError);
            window.removeEventListener('unhandledrejection', onRejection);
            if (cardRoot) { try { cardRoot.unmount(); } catch (error) { /* 已卸载 */ } }
            cardRoot = null;
            reanchorFn = null;
            cardDragging = false;
            if (cardHost) cardHost.remove();
            cardHost = null;
            audit('overlay disposed');
          };
        }, 'railway-holiday-countdown: overlay');
        // 与锁屏插件握手：它若存在则渲染"票"并调用 toggleCard；探测超时未接管时，
        // 本插件自己注册一个兜底"票"，锁屏插件随后出现则卸载兜底，避免出现两个。
        ctx.effect(() => {
          let fallbackDispose = null;
          const uninstallFallback = () => { if (fallbackDispose) { fallbackDispose(); fallbackDispose = null; } };
          const installFallback = () => { if (fallbackDispose) return; fallbackDispose = ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
            name: 'sidebar.footer.action', id: 'railway-holiday-countdown', order: 5, locale: LOCALE_NS,
          }, FallbackTicket)); };
          let lastBind = 0;
          const handshake = () => {
            if (typeof window.__dshTicketToggle !== 'function') return false;
            // 重复注册会让锁屏按钮每秒重渲染一次；按钮已经渲染出来且刚绑定过时就跳过。
            const rendered = document.querySelector('[aria-label="假期抢票倒计时"], [aria-label="Railway ticket countdown"]');
            const now = Date.now();
            if (!rendered || now - lastBind > 5000) { lastBind = now; window.__dshTicketToggle(toggleCard); }
            uninstallFallback();
            return true;
          };
          handshake();
          const timer = setInterval(() => { handshake(); }, 1000);
          const fallbackTimer = setTimeout(() => { if (!handshake()) installFallback(); }, 1500);
          // 不注销 __dshTicketToggle：否则清理瞬间“票”按钮会整块消失，点了没有任何反应。
          return () => { clearInterval(timer); clearTimeout(fallbackTimer); uninstallFallback(); };
        }, 'railway-holiday-countdown: ticket toggle');
        ctx.slots.inject('sidebar.panellist.actions', () => ctx.slots.register({
          name: 'sidebar.panellist.actions', id: 'railway-remote-control', locale: LOCALE_NS,
        }, RemoteControlMoreItem));
      },
      _test: { parseDate, parseHolidays, holidayKey, normalizeSettings, getSnapshot, getSnapshots, formatDuration, clampPosition, parseStations, selectSaleTime, parseHolidayPayload, parseSecondaryHolidayPayload, validateHolidaySources, mergeHolidays },
    };
  },
});
