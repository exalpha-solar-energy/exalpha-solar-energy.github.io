// Exalpha Pvt Ltd — Solar Energy Website Script

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Dark / Light Theme Toggle with localStorage persistence
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("exalpha-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("exalpha-theme", next);
    });
  }

  // 3. Mobile Hamburger Menu
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll(".nav-link, .dropdown-item").forEach((link) => {
      link.addEventListener("click", () => {
        if (link.id === "solutionsNavLink" && window.innerWidth <= 720) return;
        navMenu.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Animated Hero Stats Counter
  const statNumbers = document.querySelectorAll(".stat-number");
  const animateCount = (el) => {
    const target = Number(el.dataset.target || 0);
    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      el.textContent = String(Math.floor(progress * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = String(target);
      }
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const statsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    statNumbers.forEach((el) => statsObserver.observe(el));
  } else {
    statNumbers.forEach((el) => {
      el.textContent = el.dataset.target || "0";
    });
  }

  // 5. Portfolio / Projects Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // 6. Active Navigation Highlight & Scroll-to-Top Button
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const scrollTopBtn = document.getElementById("scrollTop");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("visible", scrollY > 400);
    }

    sections.forEach((sec) => {
      const top = sec.offsetTop - 110;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 7. Contact Form Validation & Submission Feedback
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const phoneDigits = phone.replace(/\D/g, "");
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !phone || !message) {
        formFeedback.textContent = "Please fill in all required fields (*).";
        formFeedback.className = "form-feedback error";
        return;
      }

      if (phoneDigits.length < 10) {
        formFeedback.textContent = "Please enter a valid 10-digit phone number.";
        formFeedback.className = "form-feedback error";
        return;
      }

      if (email && !emailRegex.test(email)) {
        formFeedback.textContent = "Please enter a valid email address.";
        formFeedback.className = "form-feedback error";
        return;
      }

      formFeedback.textContent = `Thank you, ${name}! Exalpha Pvt Ltd will contact you shortly on ${phone}. You can also call us directly at +91 94736 04149.`;
      formFeedback.className = "form-feedback success";
      contactForm.reset();
    });
  }

  // 8. Newsletter Form Validation
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterFeedback = document.getElementById("newsletterFeedback");

  if (newsletterForm && newsletterFeedback) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("newsletterEmail");
      const email = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        newsletterFeedback.textContent = "Enter a valid email address.";
        newsletterFeedback.className = "newsletter-feedback error";
        return;
      }

      newsletterFeedback.textContent = "Subscribed! Thanks for joining Exalpha Pvt Ltd updates.";
      newsletterFeedback.className = "newsletter-feedback success";
      newsletterForm.reset();
    });
  }

  // 9. Solar O&M Maintenance Service Sheet Portal (Dynamic Dependent Checklists)
  const CORRECTIVE_FAULTS = {
    "DCDB": [
      "Connections Burned",
      "DC Fuse",
      "MCB Damaged"
    ],
    "Solar Module": [
      "Hot Spot",
      "Module Breakage",
      "Module Grounding",
      "Module Replacement / Removal"
    ],
    "Solar Inverter": [
      "Abnormal Grid Voltage",
      "Grid Frequency Fault",
      "Communication Board Failure",
      "Derating Fault",
      "Fan Failure",
      "Inverter Breakdown",
      "Isolation Fault",
      "Leakage Current",
      "New Inverter Replacement",
      "Relay Fault",
      "SPD Failure",
      "Standby Inverter Replacement"
    ],
    "ACDB": [
      "Busbar Failure",
      "Connections Burned",
      "MCCB Failure",
      "MCCB Trip",
      "Shunt Relay Failure",
      "SPD Failure"
    ],
    "Breaker": [
      "Connections Burned",
      "MCCB Failure",
      "MCCB Trip"
    ],
    "Meter": [
      "Meter Failure",
      "Meter Connections Burned",
      "Meter Replacement"
    ],
    "Earthing": [
      "Earthing Failure",
      "Earthing Connection Damaged"
    ],
    "LA": [
      "LA Damaged",
      "LA Connection Failure"
    ],
    "Remote Monitoring Device": [
      "Communication Cable Damaged",
      "Communication Issue",
      "Device Got Damaged",
      "Recharge Expired"
    ],
    "Cable and MC4 Connector": [
      "MC4 Connector Loose / Burned",
      "DC Cable Insulation Damaged",
      "AC Cable Termination Issue"
    ],
    "Mechanical Components": [
      "Module Clamps / Fasteners Loose",
      "Mounting Bracket Damaged"
    ],
    "Electrical Component": [
      "Isolator / Switchgear Fault",
      "Terminal Block Overheating"
    ],
    "Civil Components": [
      "Foundation / Pedestal Crack",
      "Waterproofing / Leakage Check"
    ],
    "Low Generation": [
      "String Voltage / Current Mismatch",
      "Shading / Soiling Loss",
      "Inverter Curtailment / Export Limit"
    ],
    "Structure": [
      "Rust or Corrosion",
      "Structure Bent or Damaged",
      "Alignment / Bolt Tightness Issue"
    ]
  };

  const PREVENTIVE_CHECKS = [
    {
      group: "INVERTER CHECK",
      items: [
        "Inverter screen functional",
        "No unusual alarms on display",
        "Event logs reviewed & recorded",
        "All connections tight",
        "Conduit pipes intact",
        "Exhaust fan operational",
        "No dust or debris inside inverter",
        "Temperature within limits"
      ]
    },
    {
      group: "MODULES CHECKS",
      items: [
        "Cleanliness of the module surface",
        "Modules edges OK",
        "Any visible cracks",
        "Any hotspots",
        "Any bird droppings / dust",
        "Cables loose or hanging"
      ]
    },
    {
      group: "STRUCTURE CHECKS",
      items: [
        "Nuts & bolts tightened",
        "Rust or corrosion",
        "Any bent or damage",
        "Structure alignment OK"
      ]
    },
    {
      group: "ACDB CHECKS",
      items: [
        "MCCB conditions OK / any burn mark",
        "MCCB spreader link connection OK"
      ]
    }
  ];

  const REWORK_ITEMS = [
    "Plant Shifting",
    "Tin Shed Replacement",
    "Cable Replacement",
    "ACDB Replacement",
    "New Module Installation"
  ];

  const QUALITY_CHECK_GROUPS = [
    {
      group: "A. General Points",
      items: [
        { text: "System commissioned by certified installer?", risk: "Standard" },
        { text: "Single-line diagram and OEM manuals available on-site?", risk: "Medium" },
        { text: "Preventive maintenance records available and up to date?", risk: "Standard" },
        { text: "Fire NOC / CEIG approval available?", risk: "High" },
        { text: "Signages: Danger, Emergency Contact, DC Isolator clearly marked?", risk: "Standard" }
      ]
    },
    {
      group: "B. Safe Access",
      items: [
        { text: "Safe rooftop access with fall protection & guardrails?", risk: "High" },
        { text: "Proper walkway between panel rows for inspection & firefighting?", risk: "High" },
        { text: "Panels and inverters installed away from combustible material?", risk: "High" },
        { text: "Provision of horizontal lifeline parallel to walkway panels?", risk: "High" },
        { text: "Fire extinguisher or suppression system accessible nearby?", risk: "High" },
        { text: "Third-party test certificates valid for lifeline / fall arrest system?", risk: "High" }
      ]
    },
    {
      group: "C. Electrical System Integrity",
      items: [
        { text: "String voltage verified as per design (e.g., ≤1000V DC)?", risk: "Standard" },
        { text: "Presence of DC fuses or string-level protection?", risk: "Standard" },
        { text: "MC4 connectors of same make & model (no mismatch)?", risk: "Standard" },
        { text: "No sign of arcing, discoloration, or burning at connectors?", risk: "High" },
        { text: "Y-connectors securely mounted (not lying on roof surface)?", risk: "Standard" },
        { text: "Polarity and torque checked at all DC terminals?", risk: "Standard" },
        { text: "Inverters installed in shaded/ventilated area, not rooftop?", risk: "High" },
        { text: "Earthing of PV structures & surge protection in place?", risk: "Standard" },
        { text: "Combiner boxes and junction boxes IP65 rated and sealed?", risk: "Standard" }
      ]
    },
    {
      group: "D. Cable Management & Routing",
      items: [
        { text: "DC/AC cables routed in UV-resistant conduits?", risk: "High" },
        { text: "No cable lying directly on rooftop sheets (thermal damage risk)?", risk: "High" },
        { text: "Proper clamping and no mechanical stress on connectors?", risk: "High" },
        { text: "All cable trays and supports in good condition?", risk: "Standard" },
        { text: "No signs of water ingress or corrosion in junction boxes?", risk: "High" }
      ]
    },
    {
      group: "E. Fire Safety Measures",
      items: [
        { text: "Firefighting access route clearly marked & unobstructed?", risk: "High" },
        { text: "Inverter equipped with Rapid Shutdown switch (if applicable)?", risk: "High" },
        { text: "Presence of Ground Fault Detection Device (GFDD / GFCI)?", risk: "Standard" },
        { text: "DC isolator switches accessible and functional?", risk: "Standard" },
        { text: "Inverter fault logs regularly monitored & documented?", risk: "Standard" },
        { text: "AFCI (Arc Fault Circuit Interrupter) available at string level?", risk: "Standard" },
        { text: "System monitoring via SCADA or Cloud for early fault detection?", risk: "Standard" },
        { text: "Alarm or SMS alert in case of inverter fault or shutdown?", risk: "Standard" },
        { text: "Ground-floor rapid power shutdown available for emergencies?", risk: "Standard" }
      ]
    },
    {
      group: "F. Earthing & Lightning Protection",
      items: [
        { text: "All metallic structures properly earthed (IS/IEC standards)?", risk: "Standard" },
        { text: "Earthing resistance below recommended level (<1 ohm)?", risk: "Standard" },
        { text: "Dedicated earthing for inverter, ACDB and LA provided?", risk: "Standard" },
        { text: "Lightning Arrestor installed and maintained?", risk: "Standard" },
        { text: "Earth pits accessible, marked, and tested periodically?", risk: "Standard" }
      ]
    },
    {
      group: "G. LT Panel Integration",
      items: [
        { text: "Interface point between solar output and LT panel clearly marked?", risk: "Standard" },
        { text: "AC cable routing free from sharp bends or damage?", risk: "Standard" },
        { text: "Dedicated incomer breaker used for solar feed-in inside LT panel?", risk: "Standard" },
        { text: "Synchronization & reverse power / islanding protection functional?", risk: "Standard" },
        { text: "Labels, SLD, and danger signs placed at LT panel connection?", risk: "Standard" }
      ]
    },
    {
      group: "H. Inverter / ACDB & Monitoring",
      items: [
        { text: "Inverter installed in weather-protected area (shed/canopy)?", risk: "Standard" },
        { text: "Protected from direct sunlight, rain, and water splash?", risk: "Standard" },
        { text: "No water logging, rust, or corrosion around inverter base?", risk: "Standard" },
        { text: "Inverter IP rating clearly marked (IP65 or better)?", risk: "Standard" },
        { text: "Cable glands and entry points sealed against water ingress?", risk: "Standard" }
      ]
    }
  ];

  const GENERAL_TASK_ITEMS = {
    "DISCOM Issue": [
      "Net Meter / Bi-directional Meter Reading Verified",
      "Grid Voltage & Frequency Profile Logged",
      "DISCOM Approval / Billing Reconciliation Checked"
    ],
    "Pre-Monsoon Activity": [
      "Roof Drainage & Water Logging Points Cleared",
      "Cable Glands, Junction Boxes & Conduits Sealed",
      "Earthing Pit & Lightning Arrestor Continuity Verified",
      "Structure Fasteners & Wind-Load Tightness Checked"
    ],
    "Generation Issue": [
      "Daily Generation vs Expected PR Compared",
      "String-wise VOC & Current Measured",
      "Inverter Fault History & Grid Outage Logs Checked",
      "Module Soiling / Shading Assessment Completed"
    ],
    "Site Visit": [
      "Visual Plant Health Inspection Completed",
      "Inverter Display & Monitoring Portal Verified",
      "Client Feedback & Pending Points Recorded"
    ]
  };

  const maintenanceForm = document.getElementById("maintenanceForm");
  const taskTypeSelect = document.getElementById("msTaskType");
  const faultTypeSelect = document.getElementById("msFaultType");
  const faultTypeWrapper = document.getElementById("faultTypeWrapper");
  const checklistTitle = document.getElementById("dynamicChecklistTitle");
  const checklistCount = document.getElementById("checklistCount");
  const checklistBody = document.getElementById("dynamicChecklistBody");
  const colRiskHeader = document.getElementById("colRiskHeader");
  const maintenanceFeedback = document.getElementById("maintenanceFeedback");
  const savedLogsBody = document.getElementById("savedLogsBody");
  const logSearchInput = document.getElementById("logSearchInput");
  const STORAGE_KEY = "exalpha-maintenance-logs-v1";

  const formatLocalDateTime = (d = new Date()) => {
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  const generateTicketId = () => {
    const d = new Date();
    const num = Math.floor(100 + Math.random() * 900);
    return `EXA-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}-${num}`;
  };

  const initSheetDefaults = () => {
    const ticketEl = document.getElementById("msTicketId");
    const dtEl = document.getElementById("msDateTime");
    if (ticketEl && !ticketEl.value) ticketEl.value = generateTicketId();
    if (dtEl && !dtEl.value) dtEl.value = formatLocalDateTime();
  };

  const populateFaultTypes = () => {
    if (!faultTypeSelect) return;
    faultTypeSelect.innerHTML = Object.keys(CORRECTIVE_FAULTS)
      .map((ft) => `<option value="${ft}">${ft}</option>`)
      .join("");
  };

  const buildStatusOptions = (mode) => {
    if (mode === "fault") {
      return `
        <option value="Checked - OK">Checked - OK</option>
        <option value="Fault Found">Fault Found</option>
        <option value="Rectified">Rectified</option>
        <option value="Pending Spare">Pending Spare</option>
        <option value="NA">NA</option>
      `;
    }
    return `
      <option value="Yes">Yes / OK</option>
      <option value="No">No / Action Needed</option>
      <option value="NA">NA</option>
    `;
  };

  const renderDynamicChecklist = () => {
    if (!taskTypeSelect || !checklistBody) return;
    const task = taskTypeSelect.value;
    const isCorrective = task === "Corrective Maintenance";
    const isQuality = task === "Quality Check";

    if (faultTypeWrapper) faultTypeWrapper.classList.toggle("hidden", !isCorrective);
    if (colRiskHeader) colRiskHeader.classList.toggle("hidden", !isQuality);

    let html = "";
    let count = 0;

    if (isCorrective) {
      const faultType = faultTypeSelect ? faultTypeSelect.value : "DCDB";
      const items = CORRECTIVE_FAULTS[faultType] || [];
      if (checklistTitle) checklistTitle.textContent = `Fault Items: ${faultType}`;
      items.forEach((item, idx) => {
        count++;
        html += `
          <tr data-item-label="${item.replace(/"/g, "&quot;")}">
            <td>${idx + 1}</td>
            <td>${item}</td>
            <td><select class="ms-item-status">${buildStatusOptions("fault")}</select></td>
            <td><input type="text" class="ms-item-note" placeholder="Remarks / reading..." /></td>
          </tr>
        `;
      });
    } else if (task === "Preventive Maintenance") {
      if (checklistTitle) checklistTitle.textContent = "Preventive Maintenance Checklist";
      let sn = 0;
      PREVENTIVE_CHECKS.forEach((grp) => {
        html += `<tr class="checklist-group-row"><td colspan="4">${grp.group}</td></tr>`;
        grp.items.forEach((item) => {
          sn++;
          count++;
          html += `
            <tr data-item-label="${grp.group}: ${item.replace(/"/g, "&quot;")}">
              <td>${sn}</td>
              <td>${item}</td>
              <td><select class="ms-item-status">${buildStatusOptions("check")}</select></td>
              <td><input type="text" class="ms-item-note" placeholder="Observation..." /></td>
            </tr>
          `;
        });
      });
    } else if (task === "Rework") {
      if (checklistTitle) checklistTitle.textContent = "Rework Activity Items";
      REWORK_ITEMS.forEach((item, idx) => {
        count++;
        html += `
          <tr data-item-label="${item.replace(/"/g, "&quot;")}">
            <td>${idx + 1}</td>
            <td>${item}</td>
            <td><select class="ms-item-status">${buildStatusOptions("fault")}</select></td>
            <td><input type="text" class="ms-item-note" placeholder="Work details..." /></td>
          </tr>
        `;
      });
    } else if (isQuality) {
      if (checklistTitle) checklistTitle.textContent = "Quality Check Points of Solar Plant";
      let sn = 0;
      QUALITY_CHECK_GROUPS.forEach((grp) => {
        html += `<tr class="checklist-group-row"><td colspan="5">${grp.group}</td></tr>`;
        grp.items.forEach((item) => {
          sn++;
          count++;
          const riskClass = item.risk === "High" ? "risk-high" : item.risk === "Medium" ? "risk-medium" : "risk-standard";
          html += `
            <tr data-item-label="${item.text.replace(/"/g, "&quot;")}">
              <td>${sn}</td>
              <td>${item.text}</td>
              <td><span class="risk-pill ${riskClass}">${item.risk}</span></td>
              <td><select class="ms-item-status">${buildStatusOptions("check")}</select></td>
              <td><input type="text" class="ms-item-note" placeholder="Observation / suggestion..." /></td>
            </tr>
          `;
        });
      });
    } else {
      const items = GENERAL_TASK_ITEMS[task] || [];
      if (checklistTitle) checklistTitle.textContent = `${task} Checklist`;
      items.forEach((item, idx) => {
        count++;
        html += `
          <tr data-item-label="${item.replace(/"/g, "&quot;")}">
            <td>${idx + 1}</td>
            <td>${item}</td>
            <td><select class="ms-item-status">${buildStatusOptions("check")}</select></td>
            <td><input type="text" class="ms-item-note" placeholder="Notes..." /></td>
          </tr>
        `;
      });
    }

    checklistBody.innerHTML = html;
    if (checklistCount) checklistCount.textContent = `${count} items`;
  };

  const getSavedLogs = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  };

  const saveLogs = (logs) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
  };

  const collectCurrentSheet = () => {
    const taskType = taskTypeSelect ? taskTypeSelect.value : "";
    const faultType = taskType === "Corrective Maintenance" && faultTypeSelect ? faultTypeSelect.value : "-";
    const items = Array.from(checklistBody.querySelectorAll("tr[data-item-label]")).map((row) => ({
      label: row.dataset.itemLabel,
      status: row.querySelector(".ms-item-status")?.value || "",
      note: row.querySelector(".ms-item-note")?.value.trim() || ""
    }));
    return {
      id: Date.now(),
      ticketId: document.getElementById("msTicketId")?.value.trim() || "",
      siteName: document.getElementById("msSiteName")?.value.trim() || "",
      capacity: document.getElementById("msCapacity")?.value.trim() || "",
      inverters: document.getElementById("msInverters")?.value.trim() || "",
      modules: document.getElementById("msModules")?.value.trim() || "",
      technician: document.getElementById("msTechnician")?.value.trim() || "",
      dateTime: document.getElementById("msDateTime")?.value || "",
      taskType,
      faultType,
      remarks: document.getElementById("msRemarks")?.value.trim() || "",
      items
    };
  };

  const renderSavedLogs = (filterText = "") => {
    if (!savedLogsBody) return;
    const logs = getSavedLogs();
    const q = filterText.trim().toLowerCase();
    const filtered = logs.filter((log) => {
      if (!q) return true;
      return `${log.ticketId} ${log.siteName} ${log.taskType} ${log.faultType} ${log.technician}`.toLowerCase().includes(q);
    });

    if (!filtered.length) {
      savedLogsBody.innerHTML = `<tr><td colspan="7" class="empty-logs">${logs.length ? "No matching records found." : "No service sheets saved yet. Fill the form above and click &ldquo;Save Service Sheet&rdquo;."}</td></tr>`;
      return;
    }

    savedLogsBody.innerHTML = filtered
      .map((log) => {
        const flagged = log.items.filter((i) => i.status === "Fault Found" || i.status === "No" || i.status === "Pending Spare").length;
        const summary = flagged ? `${flagged} issue(s) flagged` : `${log.items.length} checks OK`;
        const dateStr = log.dateTime ? log.dateTime.replace("T", " ") : "-";
        const taskDisplay = log.faultType && log.faultType !== "-" ? `${log.taskType} (${log.faultType})` : log.taskType;
        return `
          <tr>
            <td><strong>${log.ticketId}</strong></td>
            <td>${dateStr}</td>
            <td>${log.siteName}${log.capacity ? ` (${log.capacity} kWp)` : ""}</td>
            <td>${taskDisplay}</td>
            <td>${log.technician}</td>
            <td>${summary}</td>
            <td>
              <button type="button" class="log-action-btn load-log" data-id="${log.id}">Load</button>
              <button type="button" class="log-action-btn delete delete-log" data-id="${log.id}">Delete</button>
            </td>
          </tr>
        `;
      })
      .join("");
  };

  if (maintenanceForm && taskTypeSelect) {
    populateFaultTypes();
    initSheetDefaults();
    renderDynamicChecklist();
    renderSavedLogs();

    taskTypeSelect.addEventListener("change", renderDynamicChecklist);
    if (faultTypeSelect) faultTypeSelect.addEventListener("change", renderDynamicChecklist);

    maintenanceForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const record = collectCurrentSheet();
      if (!record.ticketId || !record.siteName || !record.technician) {
        maintenanceFeedback.textContent = "Please fill Ticket ID, Site Name, and Site Technician Name (*).";
        maintenanceFeedback.className = "form-feedback error";
        return;
      }

      const logs = getSavedLogs();
      logs.unshift(record);
      saveLogs(logs);
      renderSavedLogs(logSearchInput ? logSearchInput.value : "");
      maintenanceFeedback.textContent = `Service Sheet ${record.ticketId} for "${record.siteName}" saved successfully!`;
      maintenanceFeedback.className = "form-feedback success";
    });

    if (logSearchInput) {
      logSearchInput.addEventListener("input", () => renderSavedLogs(logSearchInput.value));
    }

    if (savedLogsBody) {
      savedLogsBody.addEventListener("click", (e) => {
        const target = e.target;
        if (!(target instanceof HTMLElement)) return;
        const id = Number(target.dataset.id);
        if (!id) return;

        if (target.classList.contains("delete-log")) {
          const updated = getSavedLogs().filter((l) => l.id !== id);
          saveLogs(updated);
          renderSavedLogs(logSearchInput ? logSearchInput.value : "");
        } else if (target.classList.contains("load-log")) {
          const log = getSavedLogs().find((l) => l.id === id);
          if (!log) return;
          document.getElementById("msTicketId").value = log.ticketId;
          document.getElementById("msSiteName").value = log.siteName;
          document.getElementById("msCapacity").value = log.capacity;
          document.getElementById("msInverters").value = log.inverters;
          document.getElementById("msModules").value = log.modules;
          document.getElementById("msTechnician").value = log.technician;
          document.getElementById("msDateTime").value = log.dateTime;
          document.getElementById("msRemarks").value = log.remarks;
          taskTypeSelect.value = log.taskType;
          if (log.faultType && log.faultType !== "-" && faultTypeSelect) {
            faultTypeSelect.value = log.faultType;
          }
          renderDynamicChecklist();
          const rows = checklistBody.querySelectorAll("tr[data-item-label]");
          rows.forEach((row, idx) => {
            if (log.items[idx]) {
              const sel = row.querySelector(".ms-item-status");
              const inp = row.querySelector(".ms-item-note");
              if (sel) sel.value = log.items[idx].status;
              if (inp) inp.value = log.items[idx].note;
            }
          });
          document.getElementById("serviceSheetCard")?.scrollIntoView({ behavior: "smooth" });
          maintenanceFeedback.textContent = `Loaded Service Sheet ${log.ticketId}.`;
          maintenanceFeedback.className = "form-feedback success";
        }
      });
    }

    document.getElementById("btnNewTicket")?.addEventListener("click", () => {
      maintenanceForm.reset();
      document.getElementById("msTicketId").value = generateTicketId();
      document.getElementById("msDateTime").value = formatLocalDateTime();
      renderDynamicChecklist();
      maintenanceFeedback.textContent = "";
    });

    document.getElementById("btnPrintSheet")?.addEventListener("click", () => {
      window.print();
    });

    document.getElementById("btnExportCsv")?.addEventListener("click", () => {
      const rec = collectCurrentSheet();
      const esc = (v) => `"${String(v || "").replace(/"/g, '""')}"`;
      const rows = [
        ["Exalpha Pvt Ltd - Solar O&M Service Sheet"],
        ["Ticket ID", rec.ticketId, "Site Name", rec.siteName],
        ["DC Capacity (kWp)", rec.capacity, "Inverters", rec.inverters, "Modules", rec.modules],
        ["Technician", rec.technician, "Date/Time", rec.dateTime],
        ["Task Type", rec.taskType, "Fault Type", rec.faultType],
        [],
        ["SN", "Check Point / Fault Item", "Status", "Observation / Remarks"]
      ];
      rec.items.forEach((it, i) => rows.push([i + 1, it.label, it.status, it.note]));
      if (rec.remarks) {
        rows.push([], ["Overall Remarks", rec.remarks]);
      }
      const csv = rows.map((r) => r.map(esc).join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${rec.ticketId || "exalpha-service-sheet"}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("btnCopySummary")?.addEventListener("click", async () => {
      const rec = collectCurrentSheet();
      const lines = rec.items
        .filter((i) => i.status !== "NA")
        .slice(0, 15)
        .map((i, idx) => `${idx + 1}. ${i.label}: ${i.status}${i.note ? ` (${i.note})` : ""}`)
        .join("\n");
      const summaryText = `*Exalpha Pvt Ltd - Solar Service Sheet*\nTicket: ${rec.ticketId}\nSite: ${rec.siteName || "N/A"} (${rec.capacity || "-"} kWp)\nTechnician: ${rec.technician || "N/A"}\nTask: ${rec.taskType}${rec.faultType !== "-" ? ` | Fault: ${rec.faultType}` : ""}\n\n*Checklist:*\n${lines}${rec.remarks ? `\n\n*Remarks:* ${rec.remarks}` : ""}`;
      try {
        await navigator.clipboard.writeText(summaryText);
        maintenanceFeedback.textContent = "Service summary copied! Paste it directly in WhatsApp or email.";
        maintenanceFeedback.className = "form-feedback success";
      } catch {
        maintenanceFeedback.textContent = "Could not copy automatically. Use Export CSV or Print / PDF.";
        maintenanceFeedback.className = "form-feedback error";
      }
    });
  }

  // 10. Unified Solutions Switcher (EPC & O&M) + Navbar Dropdown
  const solutionTabBtns = document.querySelectorAll(".solution-tab-btn");
  const epcPanel = document.getElementById("solution-epc");
  const omPanel = document.getElementById("solution-om");
  const solutionsDropdown = document.getElementById("solutionsDropdown");
  const solutionsNavLink = document.getElementById("solutionsNavLink");

  const activateSolutionTab = (tabName, scrollTargetId = null) => {
    const isOm = tabName === "om";
    if (epcPanel) epcPanel.classList.toggle("hidden", isOm);
    if (omPanel) omPanel.classList.toggle("hidden", !isOm);

    solutionTabBtns.forEach((btn) => {
      const active = btn.dataset.solutionPanel === (isOm ? "om" : "epc");
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (scrollTargetId) {
      const targetEl = document.getElementById(scrollTargetId);
      if (targetEl) {
        setTimeout(() => targetEl.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      }
    }
  };

  solutionTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activateSolutionTab(btn.dataset.solutionPanel);
    });
  });

  document.querySelectorAll("[data-solution-tab]").forEach((link) => {
    link.addEventListener("click", () => {
      activateSolutionTab(link.dataset.solutionTab, "solutions");
      if (solutionsDropdown) solutionsDropdown.classList.remove("open");
      if (solutionsNavLink) solutionsNavLink.setAttribute("aria-expanded", "false");
    });
  });

  if (solutionsNavLink && solutionsDropdown) {
    solutionsNavLink.addEventListener("click", (e) => {
      if (window.innerWidth <= 720) {
        e.preventDefault();
        const isOpen = solutionsDropdown.classList.toggle("open");
        solutionsNavLink.setAttribute("aria-expanded", String(isOpen));
      }
    });
  }

  // Quick-open O&M Service Sheet from O&M sub-category cards
  document.querySelectorAll("[data-open-task]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const task = btn.dataset.openTask;
      activateSolutionTab("om", "serviceSheetCard");
      if (taskTypeSelect && task) {
        taskTypeSelect.value = task;
        renderDynamicChecklist();
      }
    });
  });

  // Handle direct hash links (#maintenance or #projects)
  if (window.location.hash === "#maintenance") {
    activateSolutionTab("om", "maintenance");
  } else if (window.location.hash === "#projects") {
    activateSolutionTab("epc", "projects");
  }

  // 11. Automatic Hero Background Slideshow (EPC, O&M & Solar Plant)
  const heroSlides = document.querySelectorAll(".hero-bg-slide");
  const heroDots = document.querySelectorAll(".hero-dot");
  const heroCaption = document.getElementById("heroSlideCaption");

  if (heroSlides.length > 1) {
    let currentSlide = 0;
    let slideTimer = null;

    const showHeroSlide = (index) => {
      currentSlide = (index + heroSlides.length) % heroSlides.length;
      heroSlides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
      });
      heroDots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
      });
      if (heroCaption && heroSlides[currentSlide].dataset.caption) {
        heroCaption.textContent = heroSlides[currentSlide].dataset.caption;
      }
    };

    const startHeroSlideshow = () => {
      if (slideTimer) clearInterval(slideTimer);
      slideTimer = setInterval(() => {
        showHeroSlide(currentSlide + 1);
      }, 4500);
    };

    heroDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.dataset.slide || 0);
        showHeroSlide(idx);
        startHeroSlideshow();
      });
    });

    startHeroSlideshow();
  }
});
