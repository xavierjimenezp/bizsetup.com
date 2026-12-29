(() => {
  const SITE_DEMO = {"demo_label": "Business launch wizard", "demo_preset_only": false, "demo_types": [{"id": "steps", "label": "Steps"}, {"id": "settings", "label": "Settings"}, {"id": "checks", "label": "Checks"}], "demo_items": [{"name": "Certificate of Incorporation · Step 01", "provider": "Entity & Legal Track · Launch Wizard", "detail": "File Delaware C-Corp or home-state LLC charter and designate a registered agent.", "price": "Day 1–2", "meta": "Setup ST-101 · Entity & Legal", "badge": "Core Step", "types": ["steps"]}, {"name": "Operating Agreement & Cap Table · Step 02", "provider": "Entity & Legal Track · Launch Wizard", "detail": "Adopt founder equity splits, vesting schedules, and initial board consents.", "price": "Day 3", "meta": "Setup ST-102 · Entity & Legal", "badge": "Core Step", "types": ["steps"]}, {"name": "Business Checking & Treasury · Step 03", "provider": "Banking & Billing Track · Launch Wizard", "detail": "Open a dedicated commercial operating account and link invoicing payouts.", "price": "Day 4–5", "meta": "Setup ST-103 · Banking & Billing", "badge": "Next Up", "types": ["steps"]}, {"name": "Federal EIN & State Tax IDs · Setting", "provider": "Compliance & Tax · Configuration", "detail": "Configure federal employer number alongside state withholding and sales tax accounts.", "price": "Required", "meta": "Setting SC-201 · Tax Profile", "badge": "Pending", "types": ["settings"]}, {"name": "Billing Gateway & Chart of Accounts · Setting", "provider": "Banking & Billing · Configuration", "detail": "Connect payment processor webhooks to clean revenue and expense ledger codes.", "price": "Required", "meta": "Setting SC-202 · Finance", "badge": "Pending", "types": ["settings"]}, {"name": "Domain Email & Access Controls · Setting", "provider": "Ops Stack · Configuration", "detail": "Provision branded workspace email, SPF/DKIM records, and role-based permissions.", "price": "Recommended", "meta": "Setting SC-203 · Operations", "badge": "Ready", "types": ["settings"]}, {"name": "Entity Good-Standing Readiness · Check", "provider": "Launch Audit · Readiness Check", "detail": "Verify articles of formation, EIN letter, and registered agent confirmation are archived.", "price": "Gate 01", "meta": "Check RC-301 · Legal Gate", "badge": "Verified", "types": ["checks"]}, {"name": "Payment & Tax Compliance Readiness · Check", "provider": "Launch Audit · Readiness Check", "detail": "Confirm test invoice settlement, tax-collection nexus rules, and bookkeeping sync.", "price": "Gate 02", "meta": "Check RC-302 · Finance Gate", "badge": "Pending", "types": ["checks"]}, {"name": "Day-One Operational Readiness · Check", "provider": "Launch Audit · Readiness Check", "detail": "Review insurance binder, customer terms of service, and support inbox routing.", "price": "Gate 03", "meta": "Check RC-303 · Launch Gate", "badge": "Pending", "types": ["checks"]}]};
  const origFetch = window.fetch ? window.fetch.bind(window) : null;
  if (!origFetch) return;

  function buildDemoPayload(urlString) {
    const parsed = new URL(urlString, window.location.origin);
    const validTypes = new Set(SITE_DEMO.demo_types.map((t) => t.id));
    const kind = (parsed.searchParams.get("type") || SITE_DEMO.demo_types[0].id).toLowerCase();
    if (!validTypes.has(kind)) {
      return { status: 400, body: { error: "Choose one of the available demo categories." } };
    }
    const rawQuery = SITE_DEMO.demo_preset_only
      ? ""
      : (parsed.searchParams.get("query") || "").trim().slice(0, 120);
    let items = SITE_DEMO.demo_items.filter((item) => item.types.includes(kind));
    if (rawQuery && !SITE_DEMO.demo_preset_only) {
      const needle = rawQuery.toLowerCase();
      items = [...items].sort((a, b) => {
        const aHit = Object.values(a).join(" ").toLowerCase().includes(needle) ? 0 : 1;
        const bHit = Object.values(b).join(" ").toLowerCase().includes(needle) ? 0 : 1;
        return aHit - bHit;
      });
      items = items.map((item) => ({ ...item, name: `${rawQuery} · ${item.name}` }));
    }
    return {
      status: 200,
      body: {
        demo: true,
        type: kind,
        query: rawQuery,
        label: SITE_DEMO.demo_label,
        results: items.slice(0, 3),
      },
    };
  }

  window.fetch = function staticDemoFetch(input, init) {
    const urlStr = typeof input === "string" ? input : (input && input.url) || "";
    if (/(^|\/)(api\/demo|api\/search)(\?|$)/.test(urlStr)) {
      const res = buildDemoPayload(urlStr);
      return Promise.resolve(
        new Response(JSON.stringify(res.body), {
          status: res.status,
          headers: { "Content-Type": "application/json" },
        })
      );
    }
    return origFetch(input, init);
  };
})();
