/* bizsetup.com — Interactive Business Launch & Configuration Wizard */
(function () {
  "use strict";

  const TRACK_META = [
    { id: "entity", title: "Entity & Legal" },
    { id: "banking", title: "Banking & Billing" },
    { id: "compliance", title: "Compliance & Tax" },
    { id: "ops", title: "Ops Stack" },
  ];

  const ARCHETYPES = {
    saas: {
      name: "SaaS Company",
      defaultChecked: ["s1", "s2", "s4"],
      steps: [
        { id: "s1", track: "entity", title: "Incorporate Delaware C-Corp", desc: "File charter, appoint registered agent, and adopt bylaws.", days: 2 },
        { id: "s2", track: "entity", title: "Issue Founder Stock & 83(b) Filings", desc: "Execute restricted stock agreements and mail 83(b) within 30 days.", days: 2 },
        { id: "s3", track: "entity", title: "Publish Terms of Service & DPA", desc: "Prepare B2B subscription agreement, privacy policy, and data addendum.", days: 2 },
        { id: "s4", track: "banking", title: "Open Startup Operating & Treasury Account", desc: "Activate ACH/wire checking and dual-approval spend controls.", days: 1 },
        { id: "s5", track: "banking", title: "Configure Stripe Subscriptions & Webhooks", desc: "Set up recurring billing plans, dunning emails, and tax calculation.", days: 2 },
        { id: "s6", track: "banking", title: "Connect Automated Bookkeeping Sync", desc: "Map SaaS MRR, deferred revenue, and cloud hosting accounts.", days: 1 },
        { id: "s7", track: "compliance", title: "Obtain Federal EIN & Foreign Qualification", desc: "Register IRS employer ID and qualify in primary team state.", days: 2 },
        { id: "s8", track: "compliance", title: "Enroll Payroll & State Withholding", desc: "Activate W-2 payroll filings and unemployment insurance accounts.", days: 2 },
        { id: "s9", track: "compliance", title: "Bind Cyber & Tech E&O Insurance", desc: "Secure enterprise-ready $2M cyber liability certificate.", days: 2 },
        { id: "s10", track: "ops", title: "Provision Branded Email & SSO", desc: "Configure SPF/DKIM/DMARC records and enforce hardware MFA.", days: 1 },
        { id: "s11", track: "ops", title: "Stand Up Production Cloud & Backups", desc: "Separate staging/prod environments with encrypted daily snapshots.", days: 2 },
        { id: "s12", track: "ops", title: "Launch Status Page & Support Desk", desc: "Connect customer helpdesk routing and uptime alert notifications.", days: 1 },
      ],
    },
    retail: {
      name: "Retail Shop",
      defaultChecked: ["r1", "r4"],
      steps: [
        { id: "r1", track: "entity", title: "Form Home-State LLC & DBA Name", desc: "Register articles of organization and storefront trade name.", days: 2 },
        { id: "r2", track: "entity", title: "Execute Commercial Lease & Signage Review", desc: "Finalize build-out allowance, hours clause, and municipal sign permit.", days: 4 },
        { id: "r3", track: "entity", title: "Draft Return & Exchange Policy", desc: "Set clear receipt notices for in-store returns and gift cards.", days: 1 },
        { id: "r4", track: "banking", title: "Open Commercial Retail Checking", desc: "Set up cash deposit access and dedicated sales-tax reserve sub-account.", days: 1 },
        { id: "r5", track: "banking", title: "Activate POS Hardware & Card Terminal", desc: "Pair countertop reader, tap-to-pay, and daily batch settlement.", days: 2 },
        { id: "r6", track: "banking", title: "Establish Wholesale Supplier Net-30 Terms", desc: "Submit trade references and initial inventory purchase orders.", days: 3 },
        { id: "r7", track: "compliance", title: "Secure Sales Tax Permit & Resale Cert", desc: "Register state seller permit to buy wholesale inventory tax-exempt.", days: 2 },
        { id: "r8", track: "compliance", title: "Pass Fire & Occupancy Inspection", desc: "Complete municipal safety walk-through prior to public opening.", days: 3 },
        { id: "r9", track: "compliance", title: "Bind General Liability & Inventory Coverage", desc: "Protect premises, glass storefront, and stock against loss.", days: 2 },
        { id: "r10", track: "ops", title: "Load SKU Catalog & Barcode Labels", desc: "Import supplier UPCs, retail margins, and low-stock alerts.", days: 2 },
        { id: "r11", track: "ops", title: "Configure Staff Scheduling & Timeclock", desc: "Set opening/closing checklists and shift coverage rosters.", days: 1 },
        { id: "r12", track: "ops", title: "Publish Local Maps & Storefront Hours", desc: "Verify Google Business profile, storefront photos, and phone routing.", days: 1 },
      ],
    },
    consulting: {
      name: "Consulting Studio",
      defaultChecked: ["c1", "c4", "c10"],
      steps: [
        { id: "c1", track: "entity", title: "Register Consulting LLC & Operating Agreement", desc: "Define partner voting rights, profit distributions, and IP ownership.", days: 2 },
        { id: "c2", track: "entity", title: "Prepare Master Services Agreement (MSA)", desc: "Standardize statement-of-work templates, milestones, and kill fees.", days: 2 },
        { id: "c3", track: "entity", title: "Create Mutual NDA & Subcontractor Pack", desc: "Prepare reusable confidentiality and independent contractor agreements.", days: 1 },
        { id: "c4", track: "banking", title: "Open Dedicated Client Operating Account", desc: "Separate studio operating funds from quarterly estimated tax savings.", days: 1 },
        { id: "c5", track: "banking", title: "Set Up Retainer & ACH Invoicing", desc: "Enable automated net-15 invoice reminders and zero-fee ACH transfers.", days: 1 },
        { id: "c6", track: "banking", title: "Configure Time & Project Expense Tracking", desc: "Track billable hours, fixed-fee burn rates, and reimbursables.", days: 1 },
        { id: "c7", track: "compliance", title: "Obtain Federal EIN & Local Business License", desc: "File IRS Form SS-4 and municipal professional-services registration.", days: 1 },
        { id: "c8", track: "compliance", title: "Schedule Quarterly Estimated Tax Transfers", desc: "Automate 30% tax set-asides and confirm CPA review cadence.", days: 1 },
        { id: "c9", track: "compliance", title: "Bind Professional Liability (E&O) Policy", desc: "Meet enterprise procurement insurance thresholds before kickoff.", days: 2 },
        { id: "c10", track: "ops", title: "Configure Domain Email & Proposal Templates", desc: "Set up branded email, discovery intake form, and scope decks.", days: 1 },
        { id: "c11", track: "ops", title: "Create Client Portal & Shared Drive Structure", desc: "Standardize deliverable folders, meeting notes, and access permissions.", days: 1 },
        { id: "c12", track: "ops", title: "Publish Booking Calendar & Case Studies", desc: "Connect intro-call scheduling and showcase two anchor engagements.", days: 2 },
      ],
    },
  };

  // Per-archetype completion sets so switching preserves progress
  const completedByArchetype = {
    saas: new Set(ARCHETYPES.saas.defaultChecked),
    retail: new Set(ARCHETYPES.retail.defaultChecked),
    consulting: new Set(ARCHETYPES.consulting.defaultChecked),
  };

  let activeArchetype = "saas";
  let activeFilter = "all";

  const elTracks = document.getElementById("wiz-tracks");
  const elPct = document.getElementById("wiz-pct");
  const elProgressFill = document.getElementById("wiz-progress-fill");
  const elProgressTrack = document.getElementById("wiz-progress-track");
  const elSummary = document.getElementById("wiz-completed-summary");
  const elDays = document.getElementById("wiz-days-remaining");
  const elOpenCount = document.getElementById("wiz-open-count");
  const elNextCallout = document.getElementById("wiz-next-callout");

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderWizard() {
    if (!elTracks) return;
    const arch = ARCHETYPES[activeArchetype];
    const doneSet = completedByArchetype[activeArchetype];
    const total = arch.steps.length;
    const doneCount = arch.steps.filter((s) => doneSet.has(s.id)).length;
    const openSteps = arch.steps.filter((s) => !doneSet.has(s.id));
    const pct = Math.round((doneCount / total) * 100);
    const daysLeft = openSteps.reduce((acc, s) => acc + s.days, 0);

    // Update readiness bar & counters
    elPct.textContent = `${pct}%`;
    elProgressFill.style.width = `${pct}%`;
    elProgressTrack.setAttribute("aria-valuenow", String(pct));
    elSummary.textContent = `${doneCount} of ${total} milestones completed for ${arch.name}`;
    elDays.textContent = daysLeft === 0 ? "Ready now!" : `${daysLeft} ${daysLeft === 1 ? "day" : "days"}`;
    elOpenCount.textContent = String(openSteps.length);

    // Update hero horizontal 4-stage milestone bar
    TRACK_META.forEach((track, idx) => {
      const trackSteps = arch.steps.filter((s) => s.track === track.id);
      const trackDone = trackSteps.filter((s) => doneSet.has(s.id)).length;
      const node = document.querySelector(`[data-stage-node="${track.id}"]`);
      const dot = document.querySelector(`[data-stage-dot="${track.id}"]`);
      const countEl = document.querySelector(`[data-stage-count="${track.id}"]`);
      const full = trackDone === trackSteps.length;
      if (node) node.classList.toggle("is-complete", full);
      if (dot) dot.textContent = full ? "✓" : `0${idx + 1}`;
      if (countEl) countEl.textContent = `${trackDone} / ${trackSteps.length} done`;
    });

    // Update Next Recommended Step callout
    if (elNextCallout) {
      if (openSteps.length === 0) {
        elNextCallout.classList.add("is-done");
        elNextCallout.innerHTML = `
          <div>
            <p class="next-eyebrow">LAUNCH READY · 100% COMPLETE</p>
            <h3>Your ${escapeHtml(arch.name)} setup checklist is clear for takeoff!</h3>
            <p>All four formation, banking, compliance, and ops tracks are verified.</p>
          </div>
          <button class="next-action-btn" type="button" id="wiz-callout-reset">Run Again</button>
        `;
        const resetBtn = document.getElementById("wiz-callout-reset");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            completedByArchetype[activeArchetype] = new Set(arch.defaultChecked);
            renderWizard();
            showToast(`Reset ${arch.name} checklist.`);
          });
        }
      } else {
        const nextStep = openSteps[0];
        const trackLabel = TRACK_META.find((t) => t.id === nextStep.track)?.title || "";
        elNextCallout.classList.remove("is-done");
        elNextCallout.innerHTML = `
          <div>
            <p class="next-eyebrow">NEXT RECOMMENDED STEP · ${escapeHtml(trackLabel.toUpperCase())} · ~${nextStep.days} ${nextStep.days === 1 ? "DAY" : "DAYS"}</p>
            <h3>${escapeHtml(nextStep.title)}</h3>
            <p>${escapeHtml(nextStep.desc)}</p>
          </div>
          <button class="next-action-btn" type="button" id="wiz-complete-next">Mark Complete ✓</button>
        `;
        const completeBtn = document.getElementById("wiz-complete-next");
        if (completeBtn) {
          completeBtn.addEventListener("click", () => {
            doneSet.add(nextStep.id);
            renderWizard();
            showToast(`Completed: ${nextStep.title}`);
          });
        }
      }
    }

    // Render 4-track checklists
    elTracks.innerHTML = "";
    TRACK_META.forEach((track) => {
      const trackSteps = arch.steps.filter((s) => s.track === track.id);
      const trackDone = trackSteps.filter((s) => doneSet.has(s.id)).length;
      const filtered = trackSteps.filter((s) => {
        if (activeFilter === "remaining") return !doneSet.has(s.id);
        if (activeFilter === "completed") return doneSet.has(s.id);
        return true;
      });

      const box = document.createElement("div");
      box.className = "track-box";

      const isFull = trackDone === trackSteps.length;
      let listHtml = "";
      if (filtered.length === 0) {
        listHtml = `<p class="empty-track">${
          activeFilter === "remaining"
            ? "All milestones in this track are complete."
            : "No completed steps in this track yet."
        }</p>`;
      } else {
        listHtml = `<ul class="step-list">` +
          filtered
            .map((step) => {
              const checked = doneSet.has(step.id);
              return `
                <li class="step-item${checked ? " is-checked" : ""}" data-step-id="${step.id}" role="checkbox" aria-checked="${checked ? "true" : "false"}" tabindex="0">
                  <span class="step-checkbox" aria-hidden="true">✓</span>
                  <div class="step-body">
                    <div class="step-top-line">
                      <span class="step-title">${escapeHtml(step.title)}</span>
                      <span class="step-days">${checked ? "Done" : `${step.days}d`}</span>
                    </div>
                    <span class="step-desc">${escapeHtml(step.desc)}</span>
                  </div>
                </li>
              `;
            })
            .join("") +
          `</ul>`;
      }

      box.innerHTML = `
        <div class="track-head">
          <h3>${escapeHtml(track.title)}</h3>
          <span class="track-badge${isFull ? " is-full" : ""}">${trackDone}/${trackSteps.length}</span>
        </div>
        ${listHtml}
      `;

      elTracks.appendChild(box);
    });

    // Attach step toggle handlers
    elTracks.querySelectorAll(".step-item").forEach((item) => {
      const toggle = () => {
        const id = item.dataset.stepId;
        if (doneSet.has(id)) doneSet.delete(id);
        else doneSet.add(id);
        renderWizard();
      };
      item.addEventListener("click", toggle);
      item.addEventListener("keydown", (e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  // Archetype switchers
  document.querySelectorAll(".archetype-card").forEach((card) => {
    card.addEventListener("click", () => {
      const key = card.dataset.archetype;
      if (!ARCHETYPES[key]) return;
      activeArchetype = key;
      document.querySelectorAll(".archetype-card").forEach((c) => {
        const sel = c.dataset.archetype === key;
        c.classList.toggle("is-selected", sel);
        c.setAttribute("aria-checked", sel ? "true" : "false");
      });
      renderWizard();
      showToast(`Loaded ${ARCHETYPES[key].name} launch plan.`);
    });
  });

  // Filter buttons
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeFilter = pill.dataset.filter;
      document.querySelectorAll(".filter-pill").forEach((p) => {
        p.classList.toggle("is-active", p.dataset.filter === activeFilter);
      });
      renderWizard();
    });
  });

  // Check All & Reset
  const btnCheckAll = document.getElementById("wiz-check-all");
  if (btnCheckAll) {
    btnCheckAll.addEventListener("click", () => {
      const arch = ARCHETYPES[activeArchetype];
      arch.steps.forEach((s) => completedByArchetype[activeArchetype].add(s.id));
      renderWizard();
      showToast(`All ${arch.name} milestones marked complete!`);
    });
  }

  const btnReset = document.getElementById("wiz-reset");
  if (btnReset) {
    btnReset.addEventListener("click", () => {
      const arch = ARCHETYPES[activeArchetype];
      completedByArchetype[activeArchetype] = new Set(arch.defaultChecked);
      renderWizard();
      showToast(`Reset ${arch.name} checklist to starting state.`);
    });
  }

  // Mobile nav
  const menuBtn = document.querySelector(".menu-btn");
  const pillNav = document.getElementById("site-nav");
  if (menuBtn && pillNav) {
    menuBtn.addEventListener("click", () => {
      const open = pillNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  if (elTracks) {
    renderWizard();
  }
})();
