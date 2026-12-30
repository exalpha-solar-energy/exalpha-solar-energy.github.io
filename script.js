// Exalpha Pvt Ltd — Solar Energy Website Script

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Mobile Hamburger Menu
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

  // 7. Contact Form Validation, Netlify Forms Submission & Direct SMS/Email Alerts
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  const quoteSubmitBtn = document.getElementById("quoteSubmitBtn");
  const quoteDirectActions = document.getElementById("quoteDirectActions");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const serviceChecked = contactForm.querySelector('input[name="serviceType"]:checked');
      const subCatChecked = contactForm.querySelector('input[name="subCategory"]:checked');
      const serviceType = serviceChecked ? serviceChecked.value : "";
      const subCategory = subCatChecked ? subCatChecked.value : "";
      const phoneDigits = phone.replace(/\D/g, "");
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (quoteDirectActions) {
        quoteDirectActions.innerHTML = "";
        quoteDirectActions.classList.add("hidden");
      }

      if (!name || !phone || !serviceType || !subCategory || !message) {
        formFeedback.textContent = "Please fill in all required fields (*) and select Service & Sub-Category.";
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

      const quoteSummary = [
        "New Solar Quote Request - Exalpha Pvt Ltd",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email || "Not provided"}`,
        `Service: ${serviceType}`,
        `Sub-Category: ${subCategory}`,
        `Electricity Bill: ${message}`
      ].join("\n");

      const encodedBody = encodeURIComponent(quoteSummary);
      const WHATSAPP_BASE_URL = "https://wa.me/919473604149";
      const whatsappHref = `${WHATSAPP_BASE_URL}?text=${encodedBody}`;

      if (whatsappHref) {
        window.open(whatsappHref, "_blank", "noopener,noreferrer");
      }

      if (quoteSubmitBtn) {
        quoteSubmitBtn.textContent = "Request Free Solar Quote";
      }

      formFeedback.textContent = `Thank you, ${name}! Your ${serviceType} (${subCategory}) quote is ready on WhatsApp — tap Send to submit.`;
      formFeedback.className = "form-feedback success";

      if (quoteDirectActions && whatsappHref) {
        quoteDirectActions.innerHTML = `
          <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" class="quote-wa-btn">Send on WhatsApp (+91 94736 04149)</a>
        `;
        quoteDirectActions.classList.remove("hidden");
      }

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

  // 11. Looping Hero Background Video Sync (EPC, O&M & Solar Plant)
  const heroVideo = document.getElementById("heroBgVideo");
  const heroDots = document.querySelectorAll(".hero-dot");
  const heroCaption = document.getElementById("heroSlideCaption");

  const HERO_SCENES = [
    { start: 0, caption: "EPC • Turnkey Solar Installation" },
    { start: 4.5, caption: "O&M • Solar Plant Maintenance" },
    { start: 9.0, caption: "Utility & Commercial Solar Plants" }
  ];

  const updateHeroSceneUI = (idx) => {
    heroDots.forEach((dot, i) => dot.classList.toggle("active", i === idx));
    if (heroCaption && HERO_SCENES[idx]) {
      heroCaption.textContent = HERO_SCENES[idx].caption;
    }
  };

  if (heroVideo) {
    heroVideo.play().catch(() => {});

    heroVideo.addEventListener("timeupdate", () => {
      const t = heroVideo.currentTime || 0;
      const idx = t < 4.5 ? 0 : t < 9.0 ? 1 : 2;
      updateHeroSceneUI(idx);
    });

    heroDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.dataset.slide || 0);
        if (HERO_SCENES[idx]) {
          heroVideo.currentTime = HERO_SCENES[idx].start + 0.1;
          heroVideo.play().catch(() => {});
          updateHeroSceneUI(idx);
        }
      });
    });
  }

  // 12. Tailored Looping Motion Graphics for All 11 EPC & 12 O&M Sub-Categories
  const MOTION_SCENES = {
    "epc-01": {
      tag: "Site Survey",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="gScan" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#22c55e" stop-opacity="0"/><stop offset="50%" stop-color="#22c55e" stop-opacity="0.45"/><stop offset="100%" stop-color="#22c55e" stop-opacity="0"/></linearGradient></defs>
        <circle cx="236" cy="28" r="13" fill="#facc15" opacity="0.9" class="m-pulse"/>
        <path d="M52 94 L115 62 L215 62 L235 94 Z" fill="#163a66" stroke="#38bdf8" stroke-width="1.5"/>
        <line x1="85" y1="78" x2="225" y2="78" stroke="#38bdf8" stroke-opacity="0.4"/>
        <line x1="115" y1="62" x2="100" y2="94" stroke="#38bdf8" stroke-opacity="0.4"/>
        <line x1="165" y1="62" x2="165" y2="94" stroke="#38bdf8" stroke-opacity="0.4"/>
        <g class="m-scan-x"><rect x="35" y="40" width="28" height="65" fill="url(#gScan)"/><line x1="49" y1="40" x2="49" y2="105" stroke="#4ade80" stroke-width="2"/></g>
      </svg>`
    },
    "epc-02": {
      tag: "SLD & Design",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="50" width="46" height="32" rx="5" fill="#163a66" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="43" y="70" fill="#e2e8f0" font-size="10" font-weight="700" text-anchor="middle">PV</text>
        <rect x="112" y="50" width="54" height="32" rx="5" fill="#0f2d52" stroke="#4ade80" stroke-width="1.5"/>
        <text x="139" y="70" fill="#bbf7d0" font-size="9" font-weight="700" text-anchor="middle">INV</text>
        <rect x="210" y="50" width="50" height="32" rx="5" fill="#163a66" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="235" y="70" fill="#e2e8f0" font-size="9" font-weight="700" text-anchor="middle">GRID</text>
        <line x1="66" y1="66" x2="112" y2="66" stroke="#38bdf8" stroke-width="2.5" class="m-flow"/>
        <line x1="166" y1="66" x2="210" y2="66" stroke="#22c55e" stroke-width="2.5" class="m-flow"/>
        <path d="M139 82 L139 102 M129 102 L149 102 M133 107 L145 107" stroke="#facc15" stroke-width="1.6"/>
      </svg>`
    },
    "epc-03": {
      tag: "Logistics",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <line x1="10" y1="96" x2="270" y2="96" stroke="#38bdf8" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="10 8" class="m-flow"/>
        <g class="m-truck">
          <rect x="0" y="54" width="54" height="28" rx="4" fill="#1e4f8a" stroke="#38bdf8" stroke-width="1.5"/>
          <line x1="8" y1="62" x2="46" y2="62" stroke="#93c5fd" stroke-width="1.5"/>
          <line x1="8" y1="70" x2="46" y2="70" stroke="#93c5fd" stroke-width="1.5"/>
          <path d="M54 62 L72 62 L78 72 L78 82 L54 82 Z" fill="#16a34a" stroke="#bbf7d0" stroke-width="1.3"/>
          <circle cx="16" cy="86" r="7" fill="#070b12" stroke="#e2e8f0" stroke-width="2"/>
          <circle cx="64" cy="86" r="7" fill="#070b12" stroke="#e2e8f0" stroke-width="2"/>
        </g>
      </svg>`
    },
    "epc-04": {
      tag: "MMS Structure",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="42" y="92" width="32" height="12" rx="2" fill="#475569"/>
        <rect x="124" y="92" width="32" height="12" rx="2" fill="#475569"/>
        <rect x="206" y="92" width="32" height="12" rx="2" fill="#475569"/>
        <line x1="58" y1="92" x2="58" y2="62" stroke="#cbd5e1" stroke-width="4"/>
        <line x1="140" y1="92" x2="140" y2="54" stroke="#cbd5e1" stroke-width="4"/>
        <line x1="222" y1="92" x2="222" y2="46" stroke="#cbd5e1" stroke-width="4"/>
        <line x1="38" y1="66" x2="244" y2="42" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
        <line x1="25" y1="54" x2="255" y2="54" stroke="#22c55e" stroke-width="1.5" stroke-dasharray="6 4" class="m-flow"/>
        <circle cx="140" cy="54" r="5" fill="#22c55e" class="m-pulse"/>
      </svg>`
    },
    "epc-05": {
      tag: "PV Modules",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="gShim" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#fff" stop-opacity="0"/><stop offset="50%" stop-color="#fff" stop-opacity="0.32"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="cMod"><rect x="34" y="42" width="212" height="54" rx="5"/></clipPath></defs>
        <g clip-path="url(#cMod)">
          <rect x="34" y="42" width="212" height="54" rx="5" fill="#163a66" stroke="#38bdf8" stroke-width="2"/>
          <path d="M87 42 V96 M140 42 V96 M193 42 V96 M34 69 H246" stroke="#7dd3fc" stroke-opacity="0.55" stroke-width="1.3"/>
          <polygon points="0,35 34,35 14,105 -20,105" fill="url(#gShim)" class="m-shimmer"/>
        </g>
        <circle cx="87" cy="69" r="3" fill="#4ade80" class="m-pulse"/>
        <circle cx="193" cy="69" r="3" fill="#4ade80" class="m-pulse"/>
      </svg>`
    },
    "epc-06": {
      tag: "DC / AC Cabling",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="24" y="48" width="44" height="36" rx="4" fill="#163a66" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="46" y="70" fill="#bae6fd" font-size="9" font-weight="700" text-anchor="middle">DCDB</text>
        <rect x="116" y="42" width="48" height="48" rx="6" fill="#0f2d52" stroke="#22c55e" stroke-width="2"/>
        <path d="M138 54 L132 67 H141 L137 79 L148 64 H139 Z" fill="#4ade80" class="m-pulse"/>
        <rect x="212" y="48" width="44" height="36" rx="4" fill="#163a66" stroke="#22c55e" stroke-width="1.5"/>
        <text x="234" y="70" fill="#bbf7d0" font-size="9" font-weight="700" text-anchor="middle">ACDB</text>
        <path d="M68 58 H116 M68 74 H116" stroke="#38bdf8" stroke-width="2.2" class="m-flow"/>
        <path d="M164 66 H212" stroke="#22c55e" stroke-width="2.6" class="m-flow"/>
      </svg>`
    },
    "epc-07": {
      tag: "Grid Sync",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <line x1="20" y1="68" x2="260" y2="68" stroke="#38bdf8" stroke-opacity="0.25" stroke-width="1"/>
        <g class="m-wave">
          <path d="M0 68 Q15 34 30 68 T60 68 T90 68 T120 68 T150 68 T180 68 T210 68 T240 68 T270 68 T300 68 T330 68" fill="none" stroke="#22c55e" stroke-width="2.6"/>
          <path d="M0 68 Q15 48 30 68 T60 68 T90 68 T120 68 T150 68 T180 68 T210 68 T240 68 T270 68 T300 68 T330 68" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-opacity="0.7"/>
        </g>
        <text x="242" y="34" fill="#4ade80" font-size="9.5" font-weight="700" text-anchor="end">50.0 Hz SYNC</text>
      </svg>`
    },
    "epc-08": {
      tag: "QA / QC Check",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="64" y="40" width="152" height="58" rx="7" fill="#163a66" stroke="#38bdf8" stroke-width="1.5"/>
        <path d="M84 62 L92 70 L108 54" fill="none" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round" class="m-pulse"/>
        <line x1="120" y1="58" x2="196" y2="58" stroke="#bae6fd" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="120" y1="74" x2="178" y2="74" stroke="#7dd3fc" stroke-opacity="0.7" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="64" y1="40" x2="64" y2="98" stroke="#22c55e" stroke-width="2.5" class="m-scan-short"/>
      </svg>`
    },
    "epc-09": {
      tag: "HSE & LOTO",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="140" cy="64" r="32" fill="none" stroke="#22c55e" stroke-opacity="0.35" stroke-width="2" class="m-pulse"/>
        <path d="M140 34 L170 46 V68 C170 84 156 96 140 102 C124 96 110 84 110 68 V46 Z" fill="#0f2d52" stroke="#4ade80" stroke-width="2.2"/>
        <path d="M128 67 L137 76 L154 57" fill="none" stroke="#4ade80" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    },
    "epc-10": {
      tag: "As-Built Docs",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="90" y="34" width="100" height="72" rx="6" fill="#0f2d52" stroke="#38bdf8" stroke-width="1.6"/>
        <line x1="106" y1="52" x2="174" y2="52" stroke="#38bdf8" stroke-width="2.5" class="m-flow-slow"/>
        <line x1="106" y1="66" x2="162" y2="66" stroke="#93c5fd" stroke-width="2.5" class="m-flow-slow"/>
        <line x1="106" y1="80" x2="148" y2="80" stroke="#93c5fd" stroke-width="2.5" class="m-flow-slow"/>
        <circle cx="174" cy="86" r="12" fill="#16a34a" class="m-pulse"/>
        <path d="M169 86 L173 90 L180 82" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    },
    "epc-11": {
      tag: "O&M Handover",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="26" y="48" width="66" height="36" rx="8" fill="#1e4f8a" stroke="#38bdf8" stroke-width="1.6"/>
        <text x="59" y="70" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">EPC</text>
        <rect x="188" y="48" width="66" height="36" rx="8" fill="#16a34a" stroke="#86efac" stroke-width="1.6"/>
        <text x="221" y="70" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">O&amp;M</text>
        <path d="M96 66 H182" stroke="#4ade80" stroke-width="3" class="m-flow"/>
        <polygon points="184,66 175,60 175,72" fill="#4ade80"/>
      </svg>`
    },
    "om-01": {
      tag: "Plant Audit",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="38" y="56" width="128" height="40" rx="4" fill="#163a66" stroke="#38bdf8" stroke-width="1.5"/>
        <path d="M70 56 V96 M102 56 V96 M134 56 V96 M38 76 H166" stroke="#7dd3fc" stroke-opacity="0.45"/>
        <g class="m-float">
          <circle cx="196" cy="64" r="18" fill="#0d2542" stroke="#4ade80" stroke-width="2.5"/>
          <line x1="209" y1="77" x2="224" y2="92" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M189 64 L194 69 L204 59" fill="none" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round"/>
        </g>
      </svg>`
    },
    "om-02": {
      tag: "Live Generation",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 94 C60 94, 85 40, 140 36 C195 32, 220 94, 256 94" fill="none" stroke="#22c55e" stroke-width="3" class="m-flow-slow"/>
        <circle cx="140" cy="36" r="5" fill="#4ade80" class="m-pulse"/>
        <line x1="24" y1="94" x2="256" y2="94" stroke="#38bdf8" stroke-opacity="0.4" stroke-width="1.5"/>
        <text x="248" y="34" fill="#4ade80" font-size="9.5" font-weight="700" text-anchor="end">PR 84.6%</text>
      </svg>`
    },
    "om-03": {
      tag: "Module Cleaning",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="34" y="44" width="212" height="52" rx="5" fill="#163a66" stroke="#38bdf8" stroke-width="1.6"/>
        <path d="M87 44 V96 M140 44 V96 M193 44 V96 M34 70 H246" stroke="#7dd3fc" stroke-opacity="0.45"/>
        <g class="m-scan-x">
          <rect x="40" y="38" width="12" height="64" rx="4" fill="#38bdf8"/>
          <circle cx="36" cy="54" r="2.2" fill="#bae6fd"/>
          <circle cx="34" cy="70" r="2.2" fill="#4ade80"/>
          <circle cx="36" cy="86" r="2.2" fill="#bae6fd"/>
        </g>
      </svg>`
    },
    "om-04": {
      tag: "Fault Restore",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="44" y="46" width="56" height="44" rx="6" fill="#0f2d52" stroke="#f59e0b" stroke-width="2" class="m-blink"/>
        <path d="M72 56 L66 68 H74 L70 80 L80 65 H72 Z" fill="#f59e0b"/>
        <line x1="100" y1="68" x2="180" y2="68" stroke="#22c55e" stroke-width="2.6" class="m-flow"/>
        <rect x="180" y="46" width="56" height="44" rx="6" fill="#0f2d52" stroke="#22c55e" stroke-width="2"/>
        <path d="M198 68 L205 75 L220 59" fill="none" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
      </svg>`
    },
    "om-05": {
      tag: "Thermography",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <defs><radialGradient id="gHot"><stop offset="0%" stop-color="#f97316"/><stop offset="60%" stop-color="#eab308" stop-opacity="0.4"/><stop offset="100%" stop-color="#163a66" stop-opacity="0"/></radialGradient></defs>
        <rect x="40" y="42" width="200" height="54" rx="5" fill="#163a66" stroke="#38bdf8" stroke-width="1.5"/>
        <circle cx="164" cy="68" r="18" fill="url(#gHot)" class="m-pulse"/>
        <g class="m-scan-short">
          <rect x="52" y="46" width="52" height="46" rx="4" fill="none" stroke="#4ade80" stroke-width="2" stroke-dasharray="6 4"/>
          <line x1="78" y1="46" x2="78" y2="92" stroke="#4ade80" stroke-opacity="0.6"/>
        </g>
      </svg>`
    },
    "om-06": {
      tag: "Safety & LOTO",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="114" y="60" width="52" height="38" rx="6" fill="#163a66" stroke="#4ade80" stroke-width="2"/>
        <path d="M126 60 V48 A14 14 0 0 1 154 48 V60" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <circle cx="140" cy="78" r="5" fill="#4ade80" class="m-pulse"/>
        <circle cx="140" cy="72" r="38" fill="none" stroke="#22c55e" stroke-opacity="0.28" stroke-width="1.5" stroke-dasharray="6 6" class="m-spin"/>
      </svg>`
    },
    "om-07": {
      tag: "SCADA / RMS",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="34" y="54" width="44" height="40" rx="5" fill="#163a66" stroke="#38bdf8" stroke-width="1.6"/>
        <text x="56" y="78" fill="#bae6fd" font-size="9" font-weight="700" text-anchor="middle">RMS</text>
        <path d="M98 58 A18 18 0 0 1 98 90" fill="none" stroke="#4ade80" stroke-width="2" class="m-pulse"/>
        <path d="M110 48 A30 30 0 0 1 110 100" fill="none" stroke="#38bdf8" stroke-width="2" class="m-blink"/>
        <path d="M168 82 H234 A14 14 0 0 0 232 55 A20 20 0 0 0 194 50 A16 16 0 0 0 168 82 Z" fill="#0f2d52" stroke="#4ade80" stroke-width="1.8"/>
        <line x1="126" y1="74" x2="164" y2="74" stroke="#4ade80" stroke-width="2" class="m-flow"/>
      </svg>`
    },
    "om-08": {
      tag: "Spares & Tools",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <g class="m-spin"><circle cx="114" cy="68" r="18" fill="none" stroke="#38bdf8" stroke-width="5" stroke-dasharray="7 5"/><circle cx="114" cy="68" r="7" fill="#0d2542" stroke="#38bdf8" stroke-width="2"/></g>
        <g class="m-spin-rev"><circle cx="152" cy="54" r="13" fill="none" stroke="#4ade80" stroke-width="4.5" stroke-dasharray="6 4"/><circle cx="152" cy="54" r="5" fill="#0d2542" stroke="#4ade80" stroke-width="2"/></g>
        <rect x="196" y="52" width="46" height="8" rx="3" fill="#22c55e" class="m-pulse"/>
        <rect x="196" y="66" width="36" height="8" rx="3" fill="#38bdf8"/>
        <rect x="196" y="80" width="42" height="8" rx="3" fill="#4ade80"/>
      </svg>`
    },
    "om-09": {
      tag: "Client & OEM",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="52" cy="68" r="18" fill="#163a66" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="52" y="71" fill="#fff" font-size="8.5" font-weight="700" text-anchor="middle">CLIENT</text>
        <circle cx="140" cy="68" r="20" fill="#16a34a" stroke="#bbf7d0" stroke-width="2" class="m-pulse"/>
        <text x="140" y="71" fill="#fff" font-size="8.5" font-weight="800" text-anchor="middle">EXA</text>
        <circle cx="228" cy="68" r="18" fill="#163a66" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="228" y="71" fill="#fff" font-size="8.5" font-weight="700" text-anchor="middle">OEM</text>
        <line x1="70" y1="68" x2="120" y2="68" stroke="#4ade80" stroke-width="2.4" class="m-flow"/>
        <line x1="160" y1="68" x2="210" y2="68" stroke="#38bdf8" stroke-width="2.4" class="m-flow"/>
      </svg>`
    },
    "om-10": {
      tag: "PR / CUF Report",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="52" y="62" width="22" height="36" rx="3" fill="#38bdf8" class="m-bar"/>
        <rect x="92" y="50" width="22" height="48" rx="3" fill="#22c55e" class="m-bar" style="animation-delay:0.3s"/>
        <rect x="132" y="40" width="22" height="58" rx="3" fill="#38bdf8" class="m-bar" style="animation-delay:0.6s"/>
        <rect x="172" y="34" width="22" height="64" rx="3" fill="#4ade80" class="m-bar" style="animation-delay:0.9s"/>
        <rect x="212" y="46" width="22" height="52" rx="3" fill="#22c55e" class="m-bar" style="animation-delay:1.2s"/>
        <line x1="36" y1="98" x2="248" y2="98" stroke="#94a3b8" stroke-opacity="0.45" stroke-width="1.5"/>
      </svg>`
    },
    "om-11": {
      tag: "Quality Loop",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <g class="m-spin">
          <circle cx="140" cy="66" r="28" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="55 24"/>
          <circle cx="140" cy="66" r="20" fill="none" stroke="#4ade80" stroke-width="2.5" stroke-dasharray="36 22"/>
        </g>
        <path d="M132 66 L138 72 L150 59" fill="none" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
      </svg>`
    },
    "om-12": {
      tag: "Asset Reliability",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="140" cy="68" r="26" fill="none" stroke="#1e3a5f" stroke-width="7"/>
        <circle cx="140" cy="68" r="26" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round" transform="rotate(-90 140 68)" class="m-gauge"/>
        <text x="140" y="72" fill="#e2e8f0" font-size="11" font-weight="800" text-anchor="middle">99.8%</text>
      </svg>`
    },
    "why-01": {
      tag: "EPC + O&M Sync",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="72" cy="68" r="20" fill="#163a66" stroke="#38bdf8" stroke-width="2"/>
        <text x="72" y="72" fill="#ffffff" font-size="10" font-weight="800" text-anchor="middle">EPC</text>
        <circle cx="208" cy="68" r="20" fill="#15803d" stroke="#4ade80" stroke-width="2" class="m-pulse"/>
        <text x="208" y="72" fill="#ffffff" font-size="10" font-weight="800" text-anchor="middle">O&amp;M</text>
        <line x1="94" y1="68" x2="186" y2="68" stroke="#4ade80" stroke-width="2.6" class="m-flow"/>
        <circle cx="140" cy="68" r="8" fill="#0d2542" stroke="#38bdf8" stroke-width="2" class="m-spin"/>
      </svg>`
    },
    "why-02": {
      tag: "Tier-1 ALMM / BIS",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="44" y="42" width="110" height="58" rx="5" fill="#0f2d52" stroke="#38bdf8" stroke-width="1.8"/>
        <line x1="80" y1="42" x2="80" y2="100" stroke="#38bdf8" stroke-opacity="0.5" stroke-width="1.2"/>
        <line x1="118" y1="42" x2="118" y2="100" stroke="#38bdf8" stroke-opacity="0.5" stroke-width="1.2"/>
        <line x1="44" y1="71" x2="154" y2="71" stroke="#38bdf8" stroke-opacity="0.5" stroke-width="1.2"/>
        <path d="M206 38 L234 48 V70 C234 86 220 96 206 102 C192 96 178 86 178 70 V48 Z" fill="#15803d" stroke="#4ade80" stroke-width="2" class="m-pulse"/>
        <path d="M196 68 L203 75 L218 58" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      </svg>`
    },
    "why-03": {
      tag: "Zero-Incident HSE",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="114" y="60" width="52" height="38" rx="6" fill="#163a66" stroke="#4ade80" stroke-width="2"/>
        <path d="M126 60 V48 A14 14 0 0 1 154 48 V60" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <circle cx="140" cy="78" r="5" fill="#4ade80" class="m-pulse"/>
        <circle cx="140" cy="72" r="38" fill="none" stroke="#22c55e" stroke-opacity="0.32" stroke-width="1.6" stroke-dasharray="6 6" class="m-spin"/>
      </svg>`
    },
    "why-04": {
      tag: "SCADA &amp; PR Live",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="50" y="64" width="22" height="34" rx="3" fill="#38bdf8" class="m-bar"/>
        <rect x="86" y="50" width="22" height="48" rx="3" fill="#22c55e" class="m-bar" style="animation-delay:0.25s"/>
        <rect x="122" y="40" width="22" height="58" rx="3" fill="#38bdf8" class="m-bar" style="animation-delay:0.5s"/>
        <rect x="158" y="34" width="22" height="64" rx="3" fill="#4ade80" class="m-bar" style="animation-delay:0.75s"/>
        <polyline points="196,76 210,56 224,66 242,40" fill="none" stroke="#4ade80" stroke-width="2.5" class="m-pulse"/>
        <line x1="36" y1="98" x2="248" y2="98" stroke="#94a3b8" stroke-opacity="0.45" stroke-width="1.5"/>
      </svg>`
    },
    "sec-01": {
      tag: "Residential",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="222" cy="36" r="14" fill="#fbbf24" class="m-pulse"/>
        <polygon points="82,66 140,34 198,66" fill="#163a66" stroke="#38bdf8" stroke-width="2"/>
        <rect x="96" y="66" width="88" height="34" rx="3" fill="#0f2d52" stroke="#4ade80" stroke-width="1.8"/>
        <rect x="128" y="76" width="24" height="24" rx="2" fill="#22c55e" fill-opacity="0.45"/>
        <line x1="208" y1="42" x2="168" y2="54" stroke="#4ade80" stroke-width="2" class="m-flow"/>
      </svg>`
    },
    "sec-02": {
      tag: "Industrial EPC",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <polygon points="46,66 140,42 234,66" fill="#163a66" stroke="#38bdf8" stroke-width="2"/>
        <rect x="56" y="66" width="168" height="34" fill="#0f2d52" stroke="#4ade80" stroke-width="1.8"/>
        <rect x="76" y="74" width="26" height="16" rx="2" fill="#38bdf8" fill-opacity="0.55" class="m-blink"/>
        <rect x="126" y="74" width="26" height="16" rx="2" fill="#4ade80" fill-opacity="0.7" class="m-pulse"/>
        <rect x="176" y="74" width="26" height="16" rx="2" fill="#38bdf8" fill-opacity="0.55"/>
      </svg>`
    },
    "sec-03": {
      tag: "Agro &amp; Cold Chain",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="44" y="46" width="76" height="52" rx="6" fill="#0f2d52" stroke="#38bdf8" stroke-width="1.8"/>
        <g class="m-spin"><circle cx="82" cy="72" r="14" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/></g>
        <line x1="120" y1="72" x2="168" y2="72" stroke="#4ade80" stroke-width="2.6" class="m-flow"/>
        <rect x="168" y="46" width="68" height="52" rx="6" fill="#163a66" stroke="#4ade80" stroke-width="1.8" class="m-pulse"/>
        <text x="202" y="76" fill="#bbf7d0" font-size="10" font-weight="800" text-anchor="middle">SOLAR</text>
      </svg>`
    },
    "sec-04": {
      tag: "Institutional",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="74" y="52" width="132" height="48" rx="4" fill="#0f2d52" stroke="#38bdf8" stroke-width="1.8"/>
        <rect x="92" y="38" width="96" height="14" rx="3" fill="#163a66" stroke="#4ade80" stroke-width="1.8" class="m-pulse"/>
        <rect x="128" y="66" width="24" height="34" fill="#22c55e" fill-opacity="0.45"/>
        <circle cx="98" cy="72" r="6" fill="#38bdf8" class="m-blink"/>
        <circle cx="182" cy="72" r="6" fill="#38bdf8" class="m-blink"/>
      </svg>`
    },
    "sec-05": {
      tag: "Commercial ROI",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="58" y="44" width="44" height="56" rx="4" fill="#163a66" stroke="#38bdf8" stroke-width="1.8"/>
        <rect x="112" y="32" width="52" height="68" rx="4" fill="#0f2d52" stroke="#4ade80" stroke-width="2"/>
        <polyline points="178,86 198,66 214,72 238,40" fill="none" stroke="#4ade80" stroke-width="3" stroke-linecap="round" class="m-pulse"/>
        <circle cx="238" cy="40" r="4.5" fill="#4ade80"/>
      </svg>`
    },
    "sec-06": {
      tag: "Ground Mount",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <polygon points="36,82 78,60 112,60 70,82" fill="#163a66" stroke="#38bdf8" stroke-width="1.8"/>
        <polygon points="104,82 146,60 180,60 138,82" fill="#163a66" stroke="#4ade80" stroke-width="1.8" class="m-pulse"/>
        <polygon points="172,82 214,60 248,60 206,82" fill="#163a66" stroke="#38bdf8" stroke-width="1.8"/>
        <line x1="28" y1="94" x2="252" y2="94" stroke="#4ade80" stroke-width="2" class="m-flow"/>
      </svg>`
    },
    "proc-01": {
      tag: "Step 01 • Survey",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="140" cy="66" r="30" fill="none" stroke="#38bdf8" stroke-opacity="0.35" stroke-width="1.5"/>
        <circle cx="140" cy="66" r="18" fill="none" stroke="#4ade80" stroke-width="1.8" stroke-dasharray="6 4" class="m-spin"/>
        <circle cx="140" cy="66" r="5" fill="#4ade80" class="m-pulse"/>
        <line x1="94" y1="66" x2="186" y2="66" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.2"/>
      </svg>`
    },
    "proc-02": {
      tag: "Step 02 • Proposal",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="78" y="34" width="124" height="66" rx="6" fill="#0f2d52" stroke="#38bdf8" stroke-width="1.8"/>
        <rect x="94" y="48" width="54" height="7" rx="3" fill="#4ade80" class="m-pulse"/>
        <rect x="94" y="62" width="88" height="6" rx="3" fill="#38bdf8" fill-opacity="0.7"/>
        <rect x="94" y="75" width="72" height="6" rx="3" fill="#38bdf8" fill-opacity="0.5"/>
        <circle cx="176" cy="52" r="7" fill="#16a34a" class="m-pulse"/>
      </svg>`
    },
    "proc-03": {
      tag: "Step 03 • Install",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="48" y="44" width="76" height="48" rx="4" fill="#163a66" stroke="#38bdf8" stroke-width="1.8"/>
        <line x1="124" y1="68" x2="176" y2="68" stroke="#4ade80" stroke-width="2.6" class="m-flow"/>
        <rect x="176" y="48" width="52" height="40" rx="5" fill="#0f2d52" stroke="#4ade80" stroke-width="2" class="m-pulse"/>
        <text x="202" y="72" fill="#4ade80" font-size="9" font-weight="800" text-anchor="middle">AC/DC</text>
      </svg>`
    },
    "proc-04": {
      tag: "Step 04 • Net Meter",
      svg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="140" cy="66" r="26" fill="none" stroke="#1e3a5f" stroke-width="6"/>
        <circle cx="140" cy="66" r="26" fill="none" stroke="#22c55e" stroke-width="6" stroke-linecap="round" transform="rotate(-90 140 66)" class="m-gauge"/>
        <text x="140" y="70" fill="#e2e8f0" font-size="10" font-weight="800" text-anchor="middle">GRID</text>
        <line x1="50" y1="66" x2="108" y2="66" stroke="#38bdf8" stroke-width="2.4" class="m-flow"/>
        <line x1="172" y1="66" x2="230" y2="66" stroke="#4ade80" stroke-width="2.4" class="m-flow"/>
      </svg>`
    }
  };

  document.querySelectorAll(".subcard-motion[data-motion]").forEach((box) => {
    const key = box.dataset.motion;
    const scene = MOTION_SCENES[key];
    if (!scene) return;
    box.innerHTML = `<span class="motion-badge"><span class="motion-badge-dot"></span>${scene.tag}</span>${scene.svg}`;
  });

  // 13. Interactive Solar Savings & ROI Calculator
  const calcSegBtns = document.querySelectorAll(".calc-seg-btn");
  const calcBillSlider = document.getElementById("calcBillSlider");
  const calcBillInput = document.getElementById("calcBillInput");
  const calcKwEl = document.getElementById("calcKw");
  const calcAreaEl = document.getElementById("calcArea");
  const calcAnnualEl = document.getElementById("calcAnnualSavings");
  const calcPaybackEl = document.getElementById("calcPayback");
  const calcLifetimeEl = document.getElementById("calcLifetime");
  const calcCo2El = document.getElementById("calcCo2");
  const calcWhatsappBtn = document.getElementById("calcWhatsappBtn");
  const CALC_WA_BASE = "https://wa.me/919473604149";

  const CALC_PROFILES = {
    residential: { label: "Residential", tariff: 7.5, areaPerKw: 90, costPerKw: 54000, unitsPerKwMo: 120 },
    commercial: { label: "Commercial / Industrial", tariff: 9.5, areaPerKw: 85, costPerKw: 46000, unitsPerKwMo: 125 },
    ground: { label: "Ground Mount", tariff: 8.5, areaPerKw: 110, costPerKw: 42000, unitsPerKwMo: 130 }
  };

  let activeSegment = "residential";

  const formatINR = (num) => {
    if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)} Cr`;
    if (num >= 100000) return `₹${(num / 100000).toFixed(2)} Lakh`;
    return `₹${Math.round(num).toLocaleString("en-IN")}`;
  };

  const updateSolarCalculator = (rawBill) => {
    const bill = Math.max(1500, Math.min(500000, Number(rawBill) || 6000));
    const profile = CALC_PROFILES[activeSegment] || CALC_PROFILES.residential;
    const monthlyUnits = bill / profile.tariff;
    const kw = Math.max(1, Math.round(monthlyUnits / profile.unitsPerKwMo));
    const areaSqFt = kw * profile.areaPerKw;
    const annualUnits = kw * profile.unitsPerKwMo * 12;
    const annualSavings = annualUnits * profile.tariff * 0.9;
    const estCost = kw * profile.costPerKw;
    const paybackYears = Math.max(2.2, Math.min(6.0, estCost / annualSavings));
    const lifetimeSavings = annualSavings * 25;
    const co2Tonnes = (annualUnits * 0.82) / 1000;

    if (calcKwEl) calcKwEl.textContent = `${kw} kW`;
    if (calcAreaEl) calcAreaEl.textContent = `${areaSqFt.toLocaleString("en-IN")} sq.ft`;
    if (calcAnnualEl) calcAnnualEl.textContent = formatINR(annualSavings);
    if (calcPaybackEl) calcPaybackEl.textContent = `${paybackYears.toFixed(1)} Years`;
    if (calcLifetimeEl) calcLifetimeEl.textContent = formatINR(lifetimeSavings);
    if (calcCo2El) calcCo2El.textContent = `${co2Tonnes.toFixed(1)} Tonnes`;

    if (calcWhatsappBtn) {
      const waText = [
        "Solar Calculator Quote Request - Exalpha Pvt Ltd",
        `Segment: ${profile.label}`,
        `Electricity Bill: ₹${bill.toLocaleString("en-IN")}/month`,
        `Estimated Plant Size: ${kw} kW`,
        `Approx. Area: ${areaSqFt.toLocaleString("en-IN")} sq.ft`,
        `Est. Annual Savings: ${formatINR(annualSavings)}`
      ].join("\n");
      calcWhatsappBtn.href = `${CALC_WA_BASE}?text=${encodeURIComponent(waText)}`;
    }
  };

  if (calcBillSlider && calcBillInput) {
    calcSegBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        calcSegBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeSegment = btn.dataset.segment || "residential";
        updateSolarCalculator(calcBillInput.value);
      });
    });

    calcBillSlider.addEventListener("input", () => {
      calcBillInput.value = calcBillSlider.value;
      updateSolarCalculator(calcBillSlider.value);
    });

    calcBillInput.addEventListener("input", () => {
      const val = Number(calcBillInput.value) || 1500;
      calcBillSlider.value = String(Math.min(200000, Math.max(1500, val)));
      updateSolarCalculator(val);
    });

    updateSolarCalculator(calcBillInput.value);
  }

  // 14. FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      faqItems.forEach((other) => {
        other.classList.remove("open");
        const ob = other.querySelector(".faq-question");
        if (ob) ob.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 15. Corporate Legal Modal (Privacy Policy & Terms of Service)
  const legalModal = document.getElementById("legalModal");
  const legalModalTitle = document.getElementById("legalModalTitle");
  const legalModalBody = document.getElementById("legalModalBody");
  const legalModalClose = document.getElementById("legalModalClose");

  const LEGAL_CONTENT = {
    privacy: {
      title: "Privacy Policy — Exalpha Pvt Ltd",
      html: `
        <p>Exalpha Pvt Ltd respects your privacy. Contact details (name, phone number, email address, and monthly electricity bill) shared via our Solar Quote form or WhatsApp are used strictly to prepare your solar engineering proposal and respond to your enquiry.</p>
        <p>We do not sell or rent customer contact details to third-party marketers. For data removal or enquiries, contact us at <strong>exalpha9473@gmail.com</strong> or <strong>+91 94736 04149</strong>.</p>
      `
    },
    terms: {
      title: "Terms of Service — Exalpha Pvt Ltd",
      html: `
        <p>Solar generation, savings, roof area, and payback figures shown in the online Solar Savings Calculator are indicative engineering estimates based on standard Indian irradiance assumptions.</p>
        <p>Final system capacity, commercial pricing, subsidy eligibility, DISCOM net-metering timelines, and O&amp;M SLA terms are confirmed in our formal written technical-commercial proposal after a physical site survey.</p>
      `
    }
  };

  if (legalModal && legalModalTitle && legalModalBody) {
    document.querySelectorAll(".footer-legal-btn[data-legal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const doc = LEGAL_CONTENT[btn.dataset.legal];
        if (!doc) return;
        legalModalTitle.textContent = doc.title;
        legalModalBody.innerHTML = doc.html;
        legalModal.classList.remove("hidden");
      });
    });

    const closeLegal = () => legalModal.classList.add("hidden");
    if (legalModalClose) legalModalClose.addEventListener("click", closeLegal);
    legalModal.addEventListener("click", (e) => {
      if (e.target === legalModal) closeLegal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !legalModal.classList.contains("hidden")) closeLegal();
    });
  }

  // 16. Subsidy & Commercial Tax Benefits Tab Switcher
  const benefitTabBtns = document.querySelectorAll(".benefit-tab-btn[data-benefit-tab]");
  const benefitPanels = {
    residential: document.getElementById("benefitPanelRes"),
    commercial: document.getElementById("benefitPanelCom")
  };

  benefitTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.benefitTab;
      benefitTabBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      Object.entries(benefitPanels).forEach(([key, panel]) => {
        if (panel) panel.classList.toggle("hidden", key !== target);
      });
    });
  });

  // 17. Partner With Us & Careers WhatsApp Prefill Links
  const partnerWaBtn = document.getElementById("partnerWhatsappBtn");
  if (partnerWaBtn) {
    const partnerMsg = [
      "Channel Partner / Vendor Enquiry - Exalpha Pvt Ltd",
      "Company / Name: ",
      "City / Region: ",
      "Category (Distributor / BOS Supplier / Contractor / Sales Partner): "
    ].join("\n");
    partnerWaBtn.href = `${CALC_WA_BASE}?text=${encodeURIComponent(partnerMsg)}`;
  }

  const careersWaBtn = document.getElementById("careersWhatsappBtn");
  if (careersWaBtn) {
    const careersMsg = [
      "Job Application - Exalpha Pvt Ltd",
      "Name: ",
      "Role Applied For (EPC Engineer / O&M Technician / Sales): ",
      "Experience & Location: "
    ].join("\n");
    careersWaBtn.href = `${CALC_WA_BASE}?text=${encodeURIComponent(careersMsg)}`;
  }

  // 18. Why Exalpha? Unified 3-Tab Switcher + Navbar Dropdown
  const whyTabBtns = document.querySelectorAll(".why-tab-btn[data-why-panel]");
  const whyPanels = {
    engineering: document.getElementById("whyPanelEng"),
    sectors: document.getElementById("whyPanelSec"),
    process: document.getElementById("whyPanelProc")
  };
  const whyDynamicTitle = document.getElementById("whyDynamicTitle");
  const whyDynamicDesc = document.getElementById("whyDynamicDesc");
  const whyDropdown = document.getElementById("whyDropdown");
  const whyNavLink = document.getElementById("whyNavLink");

  const WHY_META = {
    engineering: {
      title: "MNC Engineering, Safety & Lifecycle Care",
      desc: "Built around dedicated EPC and O&M divisions, strict electrical safety protocols, and transparent performance reporting."
    },
    sectors: {
      title: "Solar Solutions Across Every Sector",
      desc: "Engineered solar PV plants tailored to load profiles, roof structures, and tariff savings across residential, commercial, industrial, and utility segments."
    },
    process: {
      title: "Go Solar in 4 Simple Steps",
      desc: "A transparent, milestone-driven process from site survey and custom proposal to clean installation and DISCOM net metering."
    }
  };

  const activateWhyTab = (tabKey, shouldScroll = false) => {
    const key = WHY_META[tabKey] ? tabKey : "engineering";
    whyTabBtns.forEach((btn) => {
      const isActive = btn.dataset.whyPanel === key;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    Object.entries(whyPanels).forEach(([k, panel]) => {
      if (panel) panel.classList.toggle("hidden", k !== key);
    });
    if (whyDynamicTitle) whyDynamicTitle.textContent = WHY_META[key].title;
    if (whyDynamicDesc) whyDynamicDesc.textContent = WHY_META[key].desc;

    if (shouldScroll) {
      const whySec = document.getElementById("why-exalpha");
      if (whySec) {
        setTimeout(() => whySec.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      }
    }
  };

  whyTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => activateWhyTab(btn.dataset.whyPanel));
  });

  document.querySelectorAll("[data-why-tab]").forEach((link) => {
    link.addEventListener("click", () => {
      activateWhyTab(link.dataset.whyTab, true);
      if (whyDropdown) whyDropdown.classList.remove("open");
      if (whyNavLink) whyNavLink.setAttribute("aria-expanded", "false");
    });
  });

  if (whyNavLink && whyDropdown) {
    whyNavLink.addEventListener("click", (e) => {
      if (window.innerWidth <= 720) {
        e.preventDefault();
        const isOpen = whyDropdown.classList.toggle("open");
        whyNavLink.setAttribute("aria-expanded", String(isOpen));
      }
    });
  }
});
