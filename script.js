document.addEventListener("DOMContentLoaded", () => {
  const ADMIN_ID = "Manjeet.singh2004@@";
  const ADMIN_PASS = "Manjeet882479@@##";

  const WORK_KEY = "manjeet_work_v2";
  const EDU_KEY = "manjeet_edu_v2";
  const SKILLS_KEY = "manjeet_skills_v1";
  const RESUME_KEY = "manjeet_resume_url_v2";

  const DEFAULT_RESUME =
    "https://drive.google.com/file/d/19dNV-xo3D64BUtiq0p8yw1OJuioX2m_6/view?usp=drivesdk";

  const DEFAULT_WORK = [
    {
      id: "w-default-1",
      company: "W3ERA",
      role: "On-Page SEO Executive",
      period: "June - 2026",
      points: [
        "Perform on-page SEO optimization to improve website visibility and search rankings.",
        "Conduct keyword research, keyword mapping, and search intent analysis.",
        "Optimize meta titles, meta descriptions, H1-H3 headings, URLs, and image ALT text.",
        "Manage internal linking, competitor analysis, Google Search Console, Google Analytics, and basic HTML/CSS."
      ]
    }
  ];

  const DEFAULT_EDU = [
    {
      id: "e-default-1",
      degree: "Bachelor of Arts (B.A.)",
      institute: "MSBU University",
      meta: "Completed: 2025 • Bharatpur"
    }
  ];

  const DEFAULT_SKILLS = {
    core: [
      "On-Page SEO",
      "Keyword Research",
      "Keyword Mapping",
      "Search Intent Analysis",
      "Meta Title & Description",
      "Heading Tag Optimization",
      "URL Optimization",
      "Internal Linking",
      "Image SEO & ALT Text",
      "Competitor Analysis",
      "Google Search Console",
      "Google Analytics",
      "HTML (Basic)",
      "CSS (Basic)",
      "Off-Page SEO (Basic)"
    ],
    tool: [
      "SEMrush",
      "Google Keyword Planner",
      "Google Search Console",
      "Google Analytics",
      "Screaming Frog",
      "SE Ranking"
    ]
  };

  let editingWorkIdx = null;
  let editingEduIdx = null;

  const preloader = document.getElementById("preloader");
  const heroImage = document.getElementById("heroImage");
  const header = document.querySelector(".site-header");
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navMenu");
  const year = document.getElementById("year");
  const toast = document.getElementById("toast");
  const homeLinks = document.querySelectorAll(".go-home");

  const workingList = document.getElementById("workingList");
  const educationList = document.getElementById("educationList");
  const manageWorkList = document.getElementById("manageWorkList");
  const manageEduList = document.getElementById("manageEduList");

  const coreSkillsWrap = document.getElementById("coreSkillsWrap");
  const toolSkillsWrap = document.getElementById("toolSkillsWrap");
  const manageCoreSkillsList = document.getElementById("manageCoreSkillsList");
  const manageToolSkillsList = document.getElementById("manageToolSkillsList");

  const openAdminBtn = document.getElementById("openAdminBtn");
  const closeAdminBtn = document.getElementById("closeAdminBtn");
  const adminModal = document.getElementById("adminModal");
  const adminLoginView = document.getElementById("adminLoginView");
  const adminPanelView = document.getElementById("adminPanelView");
  const adminLoginForm = document.getElementById("adminLoginForm");
  const logoutAdminBtn = document.getElementById("logoutAdminBtn");
  const loginError = document.getElementById("loginError");

  const addWorkForm = document.getElementById("addWorkForm");
  const workSubmitBtn = document.getElementById("workSubmitBtn");
  const cancelWorkEditBtn = document.getElementById("cancelWorkEditBtn");
  const resetWorkBtn = document.getElementById("resetWorkBtn");

  const addEduForm = document.getElementById("addEduForm");
  const eduSubmitBtn = document.getElementById("eduSubmitBtn");
  const cancelEduEditBtn = document.getElementById("cancelEduEditBtn");
  const resetEduBtn = document.getElementById("resetEduBtn");

  const addSkillForm = document.getElementById("addSkillForm");
  const resetSkillsBtn = document.getElementById("resetSkillsBtn");
  const updateResumeForm = document.getElementById("updateResumeForm");
  const resumeUrlInput = document.getElementById("resumeUrlInput");

  if (year) year.textContent = new Date().getFullYear();

  // Fast preloader reveal so large images never block initial UI
  let siteRevealed = false;
  const revealSite = () => {
    if (siteRevealed) return;
    siteRevealed = true;
    document.body.classList.remove("is-loading");
    if (preloader) {
      preloader.classList.add("done");
      setTimeout(() => preloader.remove(), 500);
    }
  };
  setTimeout(revealSite, 250);
  window.addEventListener("load", revealSite);
  if (heroImage) {
    heroImage.addEventListener("load", revealSite);
    heroImage.addEventListener("error", revealSite);
  }
  setTimeout(revealSite, 1200);

  let toastTimer;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  homeLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (nav && toggle) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  window.addEventListener("scroll", () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 16);
  }, { passive: true });

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a:not(.go-home)").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const loadList = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback.slice();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback.slice();
    } catch {
      return fallback.slice();
    }
  };
  const saveList = (key, data) => localStorage.setItem(key, JSON.stringify(data));

  const loadSkills = () => {
    try {
      const raw = localStorage.getItem(SKILLS_KEY);
      if (!raw) return { core: DEFAULT_SKILLS.core.slice(), tool: DEFAULT_SKILLS.tool.slice() };
      const parsed = JSON.parse(raw);
      return {
        core: Array.isArray(parsed.core) ? parsed.core : DEFAULT_SKILLS.core.slice(),
        tool: Array.isArray(parsed.tool) ? parsed.tool : DEFAULT_SKILLS.tool.slice()
      };
    } catch {
      return { core: DEFAULT_SKILLS.core.slice(), tool: DEFAULT_SKILLS.tool.slice() };
    }
  };
  const saveSkills = (skills) => localStorage.setItem(SKILLS_KEY, JSON.stringify(skills));

  const resetWorkFormMode = () => {
    editingWorkIdx = null;
    if (addWorkForm) addWorkForm.reset();
    if (workSubmitBtn) workSubmitBtn.textContent = "Add Company (Below Latest)";
    if (cancelWorkEditBtn) cancelWorkEditBtn.hidden = true;
  };

  const resetEduFormMode = () => {
    editingEduIdx = null;
    if (addEduForm) addEduForm.reset();
    if (eduSubmitBtn) eduSubmitBtn.textContent = "Add Education";
    if (cancelEduEditBtn) cancelEduEditBtn.hidden = true;
  };

  const extractDriveId = (url) => {
    const m1 = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (m1) return m1[1];
    const m2 = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    return m2 ? m2[1] : null;
  };

  const applyResumeLinks = (viewUrl) => {
    const cleanUrl = (viewUrl || DEFAULT_RESUME).trim();
    const id = extractDriveId(cleanUrl);
    const dlUrl = id
      ? `https://drive.google.com/uc?export=download&id=${id}`
      : cleanUrl;

    document.querySelectorAll("[data-resume-view]").forEach((a) => a.setAttribute("href", cleanUrl));
    document.querySelectorAll("[data-resume-download]").forEach((a) => {
      a.setAttribute("href", dlUrl);
      a.setAttribute("download", "Manjeet_Singh_Resume.pdf");
      a.onclick = () => showToast("Downloading Manjeet Singh's Resume...");
    });
    if (resumeUrlInput) resumeUrlInput.value = cleanUrl;
  };

  const renderWorking = () => {
    const list = loadList(WORK_KEY, DEFAULT_WORK);
    if (workingList) {
      workingList.innerHTML = "";
      list.forEach((item, idx) => {
        const isLatest = idx === list.length - 1;
        const art = document.createElement("article");
        art.className = "card working-item";

        const top = document.createElement("div");
        top.className = "working-top";

        const info = document.createElement("div");
        const meta = document.createElement("div");
        meta.className = "card-meta";
        meta.textContent = item.period;
        const role = document.createElement("h3");
        role.textContent = item.role;
        const comp = document.createElement("p");
        comp.className = "company-name";
        comp.textContent = item.company;
        info.append(meta, role, comp);
        top.appendChild(info);

        if (isLatest) {
          const badge = document.createElement("span");
          badge.className = "badge-gold";
          badge.textContent = "Current";
          top.appendChild(badge);
        }
        art.appendChild(top);

        if (Array.isArray(item.points) && item.points.length) {
          const ul = document.createElement("ul");
          ul.className = "bullet-list";
          item.points.forEach((p) => {
            const li = document.createElement("li");
            li.textContent = p;
            ul.appendChild(li);
          });
          art.appendChild(ul);
        }
        workingList.appendChild(art);
      });
    }

    if (manageWorkList) {
      manageWorkList.innerHTML = "";
      list.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "manage-item";

        const span = document.createElement("span");
        span.textContent = `${item.company} — ${item.role}`;

        const actions = document.createElement("div");
        actions.className = "manage-actions";

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "btn-remove";
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", () => {
          const updated = loadList(WORK_KEY, DEFAULT_WORK).filter((_, i) => i !== idx);
          saveList(WORK_KEY, updated);
          if (editingWorkIdx === idx) resetWorkFormMode();
          renderWorking();
          showToast("Company removed");
        });

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn-edit";
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => {
          editingWorkIdx = idx;
          document.getElementById("workCompany").value = item.company;
          document.getElementById("workRole").value = item.role;
          document.getElementById("workPeriod").value = item.period;
          document.getElementById("workPoints").value = Array.isArray(item.points)
            ? item.points.join("\n")
            : "";
          if (workSubmitBtn) workSubmitBtn.textContent = "Save Changes";
          if (cancelWorkEditBtn) cancelWorkEditBtn.hidden = false;
          document.getElementById("workCompany").focus();
        });

        actions.append(removeBtn, editBtn);
        row.append(span, actions);
        manageWorkList.appendChild(row);
      });
    }
  };

  const renderEducation = () => {
    const list = loadList(EDU_KEY, DEFAULT_EDU);
    if (educationList) {
      educationList.innerHTML = "";
      list.forEach((item) => {
        const art = document.createElement("article");
        art.className = "card";
        const meta = document.createElement("div");
        meta.className = "card-meta";
        meta.textContent = item.meta;
        const deg = document.createElement("h3");
        deg.textContent = item.degree;
        const inst = document.createElement("p");
        inst.className = "company-name";
        inst.textContent = item.institute;
        art.append(meta, deg, inst);
        educationList.appendChild(art);
      });
    }

    if (manageEduList) {
      manageEduList.innerHTML = "";
      list.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "manage-item";

        const span = document.createElement("span");
        span.textContent = `${item.degree} — ${item.institute}`;

        const actions = document.createElement("div");
        actions.className = "manage-actions";

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "btn-remove";
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", () => {
          const updated = loadList(EDU_KEY, DEFAULT_EDU).filter((_, i) => i !== idx);
          saveList(EDU_KEY, updated);
          if (editingEduIdx === idx) resetEduFormMode();
          renderEducation();
          showToast("Education removed");
        });

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn-edit";
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => {
          editingEduIdx = idx;
          document.getElementById("eduDegree").value = item.degree;
          document.getElementById("eduInstitute").value = item.institute;
          document.getElementById("eduMeta").value = item.meta;
          if (eduSubmitBtn) eduSubmitBtn.textContent = "Save Changes";
          if (cancelEduEditBtn) cancelEduEditBtn.hidden = false;
          document.getElementById("eduDegree").focus();
        });

        actions.append(removeBtn, editBtn);
        row.append(span, actions);
        manageEduList.appendChild(row);
      });
    }
  };

  const renderSkills = () => {
    const skills = loadSkills();

    if (coreSkillsWrap) {
      coreSkillsWrap.innerHTML = "";
      skills.core.forEach((name) => {
        const span = document.createElement("span");
        span.className = "pill";
        span.textContent = name;
        coreSkillsWrap.appendChild(span);
      });
    }

    if (toolSkillsWrap) {
      toolSkillsWrap.innerHTML = "";
      skills.tool.forEach((name) => {
        const span = document.createElement("span");
        span.className = "pill pill-gold";
        span.textContent = name;
        toolSkillsWrap.appendChild(span);
      });
    }

    const fillManage = (container, category) => {
      if (!container) return;
      container.innerHTML = "";
      skills[category].forEach((name, idx) => {
        const row = document.createElement("div");
        row.className = "manage-item";

        const label = document.createElement("span");
        label.textContent = name;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-remove";
        btn.textContent = "Remove";
        btn.addEventListener("click", () => {
          const updated = loadSkills();
          updated[category] = updated[category].filter((_, i) => i !== idx);
          saveSkills(updated);
          renderSkills();
          showToast("Skill removed");
        });

        row.append(label, btn);
        container.appendChild(row);
      });
    };

    fillManage(manageCoreSkillsList, "core");
    fillManage(manageToolSkillsList, "tool");
  };

  applyResumeLinks(localStorage.getItem(RESUME_KEY) || DEFAULT_RESUME);
  renderWorking();
  renderEducation();
  renderSkills();

  const openModal = () => {
    if (!adminModal) return;
    adminModal.classList.add("open");
    adminModal.setAttribute("aria-hidden", "false");
    if (loginError) loginError.textContent = "";
  };
  const closeModal = () => {
    if (!adminModal) return;
    adminModal.classList.remove("open");
    adminModal.setAttribute("aria-hidden", "true");
    resetWorkFormMode();
    resetEduFormMode();
  };

  if (openAdminBtn) openAdminBtn.addEventListener("click", openModal);
  if (closeAdminBtn) closeAdminBtn.addEventListener("click", closeModal);
  if (adminModal) adminModal.addEventListener("click", (e) => { if (e.target === adminModal) closeModal(); });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById(btn.dataset.tab);
      if (target) target.classList.add("active");
    });
  });

  if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("adminIdInput").value.trim();
      const pass = document.getElementById("adminPassInput").value;
      if (id === ADMIN_ID && pass === ADMIN_PASS) {
        adminLoginView.hidden = true;
        adminPanelView.hidden = false;
        loginError.textContent = "";
        showToast("Admin Login Successful");
      } else {
        loginError.textContent = "Invalid Admin ID or Password.";
      }
    });
  }

  if (logoutAdminBtn) {
    logoutAdminBtn.addEventListener("click", () => {
      adminPanelView.hidden = true;
      adminLoginView.hidden = false;
      adminLoginForm.reset();
      resetWorkFormMode();
      resetEduFormMode();
      showToast("Logged out");
    });
  }

  if (cancelWorkEditBtn) cancelWorkEditBtn.addEventListener("click", resetWorkFormMode);
  if (cancelEduEditBtn) cancelEduEditBtn.addEventListener("click", resetEduFormMode);

  if (addWorkForm) {
    addWorkForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const company = document.getElementById("workCompany").value.trim();
      const role = document.getElementById("workRole").value.trim();
      const period = document.getElementById("workPeriod").value.trim();
      const points = document.getElementById("workPoints").value
        .split("\n").map((s) => s.trim()).filter(Boolean);
      if (!company || !role || !period) return;

      const list = loadList(WORK_KEY, DEFAULT_WORK);
      if (editingWorkIdx !== null && list[editingWorkIdx]) {
        list[editingWorkIdx] = { ...list[editingWorkIdx], company, role, period, points };
        saveList(WORK_KEY, list);
        renderWorking();
        resetWorkFormMode();
        showToast("Company updated!");
      } else {
        list.push({ id: `w-${Date.now()}`, company, role, period, points });
        saveList(WORK_KEY, list);
        renderWorking();
        addWorkForm.reset();
        showToast("Company added below & Current badge updated!");
      }
    });
  }

  if (resetWorkBtn) {
    resetWorkBtn.addEventListener("click", () => {
      saveList(WORK_KEY, DEFAULT_WORK.slice());
      resetWorkFormMode();
      renderWorking();
      showToast("Default working history restored");
    });
  }

  if (addEduForm) {
    addEduForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const degree = document.getElementById("eduDegree").value.trim();
      const institute = document.getElementById("eduInstitute").value.trim();
      const meta = document.getElementById("eduMeta").value.trim();
      if (!degree || !institute || !meta) return;

      const list = loadList(EDU_KEY, DEFAULT_EDU);
      if (editingEduIdx !== null && list[editingEduIdx]) {
        list[editingEduIdx] = { ...list[editingEduIdx], degree, institute, meta };
        saveList(EDU_KEY, list);
        renderEducation();
        resetEduFormMode();
        showToast("Education updated!");
      } else {
        list.push({ id: `e-${Date.now()}`, degree, institute, meta });
        saveList(EDU_KEY, list);
        renderEducation();
        addEduForm.reset();
        showToast("Education added!");
      }
    });
  }

  if (resetEduBtn) {
    resetEduBtn.addEventListener("click", () => {
      saveList(EDU_KEY, DEFAULT_EDU.slice());
      resetEduFormMode();
      renderEducation();
      showToast("Default education restored");
    });
  }

  if (addSkillForm) {
    addSkillForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const category = document.getElementById("skillCategory").value;
      const name = document.getElementById("skillName").value.trim();
      if (!name || !["core", "tool"].includes(category)) return;

      const skills = loadSkills();
      skills[category].push(name);
      saveSkills(skills);
      renderSkills();
      addSkillForm.reset();
      showToast("Skill added!");
    });
  }

  if (resetSkillsBtn) {
    resetSkillsBtn.addEventListener("click", () => {
      saveSkills({ core: DEFAULT_SKILLS.core.slice(), tool: DEFAULT_SKILLS.tool.slice() });
      renderSkills();
      showToast("Default skills restored");
    });
  }

  if (updateResumeForm) {
    updateResumeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const url = resumeUrlInput.value.trim();
      if (!url) return;
      localStorage.setItem(RESUME_KEY, url);
      applyResumeLinks(url);
      showToast("Resume updated across header, hero & footer!");
    });
  }
});
