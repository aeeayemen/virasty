document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('virasty_jwt');
  if (!token) {
    window.location.href = 'login.html';
    return;
  }

  const preloader = document.getElementById('zomia-preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('is-hidden'), 320);
  }

  const toastEl = document.getElementById('admin-toast');
  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    setTimeout(() => toastEl.classList.remove('show'), 2600);
  };

  const apiFetch = async (url, options = {}) => {
    const headers = { ...(options.headers || {}), Authorization: `Bearer ${token}` };
    if (!(options.body instanceof FormData) && !headers['Content-Type']) {
      headers['Content-Type'] = 'application/json';
    }
    const res = await fetch(url, { ...options, headers });
    if (res.status === 401) {
      localStorage.removeItem('virasty_jwt');
      window.location.href = 'login.html';
      throw new Error('Unauthorized');
    }
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Request failed');
    return data;
  };

  try {
    const adminInfo = JSON.parse(localStorage.getItem('virasty_admin') || '{}');
    if (adminInfo.name) {
      document.getElementById('admin-user-name').innerHTML = `<i class="fa-solid fa-shield-halved"></i> ${adminInfo.name}`;
    }
  } catch (_) {}

  document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('virasty_jwt');
    localStorage.removeItem('virasty_admin');
    window.location.href = 'login.html';
  });

  // Tab navigation
  const tabTitles = {
    overview: 'نظرة عامة والإحصائيات',
    links: 'إدارة المنصات وروابط التنزيل',
    screenshots: 'إدارة سلايدر استعراض التطبيق',
    translations: 'محرر اللغات والترجمات',
    settings: 'إعدادات الموقع والهوية'
  };

  document.querySelectorAll('.admin-nav-item[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      document.querySelectorAll('.admin-nav-item[data-tab]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.admin-tab-section').forEach((sec) => sec.classList.remove('is-visible'));
      document.getElementById(`tab-${target}`).classList.add('is-visible');
      document.getElementById('topbar-title').textContent = tabTitles[target] || '';
    });
  });

  // Load Stats
  const loadStats = async () => {
    const data = await apiFetch('/api/v1/admin/stats');
    document.getElementById('stat-clicks').textContent = data.total_clicks;
    document.getElementById('stat-links').textContent = `${data.active_links} / ${data.total_links}`;
    document.getElementById('stat-shots').textContent = data.total_screenshots;
    document.getElementById('stat-trans').textContent = data.total_translations;

    const tbody = document.getElementById('top-links-tbody');
    tbody.innerHTML = data.top_links.map((l) => `
      <tr>
        <td><strong>${l.platform_slug}</strong></td>
        <td>${l.store_name_key}</td>
        <td><span class="admin-pill active">${l.badge_key}</span></td>
        <td><span class="admin-pill ${l.is_disabled ? 'disabled' : 'active'}">${l.is_disabled ? 'معطل' : 'نشط'}</span></td>
        <td><strong>${l.clicks_count}</strong></td>
      </tr>
    `).join('');
  };

  // Load Links
  const loadLinks = async () => {
    const data = await apiFetch('/api/v1/admin/links');
    const cardSelect = document.getElementById('new-link-card');
    cardSelect.innerHTML = data.cards.map((c) => `
      <option value="${c.id}">${c.platform_slug} — ${c.title_key}</option>
    `).join('');

    const cardMap = {};
    data.cards.forEach((c) => { cardMap[c.id] = c; });

    const tbody = document.getElementById('all-links-tbody');
    tbody.innerHTML = data.links.map((l) => {
      const card = cardMap[l.card_id] || {};
      return `
        <tr>
          <td><strong>${card.platform_slug || ''}</strong></td>
          <td>${l.store_name_key}</td>
          <td style="max-width:220px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${l.url}</td>
          <td>${l.badge_key}</td>
          <td>
            <span class="admin-pill ${l.is_disabled ? 'disabled' : 'active'}">
              ${l.is_disabled ? 'غير متاح' : 'متاح'}
            </span>
          </td>
          <td style="display:flex; gap:8px;">
            <button type="button" class="admin-btn-secondary" data-toggle-link="${l.id}">
              ${l.is_disabled ? 'تفعيل' : 'تعطيل'}
            </button>
            <button type="button" class="admin-btn-danger" data-delete-link="${l.id}">
              <i class="fa-solid fa-trash"></i>
            </button>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('[data-toggle-link]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await apiFetch(`/api/v1/admin/links/${btn.dataset.toggleLink}/toggle`, { method: 'PATCH' });
        showToast('تم تحديث حالة الرابط');
        await Promise.all([loadLinks(), loadStats()]);
      });
    });

    tbody.querySelectorAll('[data-delete-link]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await apiFetch(`/api/v1/admin/links/${btn.dataset.deleteLink}`, { method: 'DELETE' });
        showToast('تم حذف الرابط');
        await Promise.all([loadLinks(), loadStats()]);
      });
    });
  };

  document.getElementById('add-link-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    await apiFetch('/api/v1/admin/links', {
      method: 'POST',
      body: JSON.stringify({
        card_id: Number(document.getElementById('new-link-card').value),
        store_name_key: document.getElementById('new-link-name').value.trim(),
        url: document.getElementById('new-link-url').value.trim(),
        badge_key: document.getElementById('new-link-badge').value.trim(),
        icon_class: document.getElementById('new-link-icon').value.trim(),
        button_style: document.getElementById('new-link-style').value
      })
    });
    e.target.reset();
    showToast('تمت إضافة رابط التنزيل بنجاح');
    await Promise.all([loadLinks(), loadStats()]);
  });

  // Load Screenshots
  const loadScreenshots = async () => {
    const data = await apiFetch('/api/v1/admin/screenshots');
    const tbody = document.getElementById('shots-tbody');
    tbody.innerHTML = data.screenshots.map((s, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>${s.screen_type}</td>
        <td>${s.title_key}</td>
        <td>${s.sort_order}</td>
        <td><span class="admin-pill ${s.is_active ? 'active' : 'disabled'}">${s.is_active ? 'نشط' : 'مخفي'}</span></td>
        <td>
          <button type="button" class="admin-btn-danger" data-delete-shot="${s.id}">
            <i class="fa-solid fa-trash"></i> حذف
          </button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-delete-shot]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await apiFetch(`/api/v1/admin/screenshots/${btn.dataset.deleteShot}`, { method: 'DELETE' });
        showToast('تم حذف الشريحة');
        await Promise.all([loadScreenshots(), loadStats()]);
      });
    });
  };

  document.getElementById('add-shot-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    let imagePath = null;
    const fileInput = document.getElementById('shot-image-file');
    if (fileInput.files && fileInput.files[0]) {
      const fd = new FormData();
      fd.append('file', fileInput.files[0]);
      const up = await apiFetch('/api/v1/admin/upload', { method: 'POST', body: fd });
      imagePath = up.path;
    }

    await apiFetch('/api/v1/admin/screenshots', {
      method: 'POST',
      body: JSON.stringify({
        screen_type: document.getElementById('shot-type').value,
        title_key: document.getElementById('shot-title-key').value.trim(),
        desc_key: document.getElementById('shot-desc-key').value.trim(),
        image_path: imagePath,
        is_active: true
      })
    });
    e.target.reset();
    showToast('تمت إضافة شريحة السلايدر');
    await Promise.all([loadScreenshots(), loadStats()]);
  });

  // Load Translations
  let allTranslations = [];
  const renderTranslations = (filter = '') => {
    const q = filter.trim().toLowerCase();
    const filtered = allTranslations.filter((t) =>
      !q ||
      t.t_key.toLowerCase().includes(q) ||
      t.ar.toLowerCase().includes(q) ||
      t.fa.toLowerCase().includes(q) ||
      t.en.toLowerCase().includes(q)
    );
    const tbody = document.getElementById('trans-tbody');
    tbody.innerHTML = filtered.map((t) => `
      <tr data-trans-id="${t.id}">
        <td><code style="font-size:0.78rem;">${t.t_key}</code></td>
        <td><input type="text" class="admin-input" data-lang="ar" value="${t.ar.replace(/"/g, '&quot;')}" /></td>
        <td><input type="text" class="admin-input" data-lang="fa" value="${t.fa.replace(/"/g, '&quot;')}" /></td>
        <td><input type="text" class="admin-input" data-lang="en" value="${t.en.replace(/"/g, '&quot;')}" /></td>
        <td>
          <button type="button" class="admin-btn-secondary" data-save-trans="${t.id}">
            <i class="fa-solid fa-floppy-disk"></i>
          </button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-save-trans]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.saveTrans;
        const row = tbody.querySelector(`tr[data-trans-id="${id}"]`);
        const ar = row.querySelector('[data-lang="ar"]').value;
        const fa = row.querySelector('[data-lang="fa"]').value;
        const en = row.querySelector('[data-lang="en"]').value;
        await apiFetch(`/api/v1/admin/translations/${id}`, {
          method: 'PUT',
          body: JSON.stringify({ ar, fa, en })
        });
        showToast('تم حفظ الترجمة');
      });
    });
  };

  const loadTranslations = async () => {
    const data = await apiFetch('/api/v1/admin/translations');
    allTranslations = data.translations;
    renderTranslations(document.getElementById('trans-search').value);
  };

  document.getElementById('trans-search').addEventListener('input', (e) => {
    renderTranslations(e.target.value);
  });

  // Load Settings
  const loadSettings = async () => {
    const data = await apiFetch('/api/v1/admin/settings');
    const s = data.settings;
    if (!s) return;
    document.getElementById('set-virasty-url').value = s.virasty_url;
    document.getElementById('set-logo-path').value = s.logo_path;
    document.getElementById('set-next-logo').value = s.next_logo_path;
    document.getElementById('set-favicon').value = s.favicon_path;
    document.getElementById('set-preloader').checked = Boolean(s.preloader_enabled);
  };

  document.getElementById('settings-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    let logoPath = document.getElementById('set-logo-path').value.trim();
    const logoFile = document.getElementById('set-logo-upload').files[0];
    if (logoFile) {
      const fd = new FormData();
      fd.append('file', logoFile);
      const up = await apiFetch('/api/v1/admin/upload', { method: 'POST', body: fd });
      logoPath = up.path;
      document.getElementById('set-logo-path').value = logoPath;
    }

    await apiFetch('/api/v1/admin/settings', {
      method: 'PUT',
      body: JSON.stringify({
        virasty_url: document.getElementById('set-virasty-url').value.trim(),
        logo_path: logoPath,
        next_logo_path: document.getElementById('set-next-logo').value.trim(),
        favicon_path: document.getElementById('set-favicon').value.trim(),
        preloader_enabled: document.getElementById('set-preloader').checked
      })
    });
    showToast('تم حفظ إعدادات الموقع بنجاح');
  });

  Promise.all([loadStats(), loadLinks(), loadScreenshots(), loadTranslations(), loadSettings()]).catch((err) => {
    console.error(err);
    showToast('حدث خطأ أثناء تحميل بيانات لوحة التحكم');
  });
});
