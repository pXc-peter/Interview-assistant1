// All interview wording and main labels live here. For Czech: copy to lang.cs.js and translate the values only.
window.L = {
  appName: "Executive Interview Assistant",
  tabs: { interview: "Interview", barriers: "Barriers (private)", summary: "Summary & export (private)" },
  blocks: {
    intro: { short: "Intro", title: "Introduction", min: 8, q: {
      purpose: "Let me explain the purpose of this interview. May I record and process our conversation, as described in the consent?",
      energy: "Which role gives you the most energy, and which one drains you the most?" } },
    R1: { short: "R1", title: "Strategy and execution", min: 10, q: {
      big: "How do you see the current state of the announced expansion and growth strategy?",
      success: "What has been put into practice? Can you give an example that worked?",
      blocked: "What has not happened, or got blocked? Can you give an example?",
      needed: "What is your ambition for next year?" } },
    R2: { short: "R2", title: "Sales and delivery", min: 10, q: {
      big: "How does a deal move from sales to delivery today?",
      success: "Can you describe a deal that went well?",
      blocked: "Can you describe a deal that ran into trouble?" } },
    R3: { short: "R3", title: "AI and measuring results", min: 12, q: {
      big: "Where do you already use AI? What is a pilot, and what is normal operation?",
      success: "Can you give an example of AI use that worked?",
      blocked: "Can you give an example that did not work, or got blocked?",
      needed: "What would have to change in processes, responsibilities and data?",
      measure: "Can you measure the results of work in a way that convinces a client or leadership? What is missing?" } },
    bariery: { short: "Barriers & roots", title: "Barriers and root causes", min: 14, q: {
      confirm: "These are the barriers I noted. Which do you confirm, what would you add, and what would you remove?",
      rank: "Which of these barriers affect the expansion and AI goals the most? Would you change this order?" } },
    close: { short: "Close", title: "Close", min: 6, q: {
      last: "What have I not asked, and what matters most to you on this whole topic?" } }
  },
  ladder: {
    cause: "In your view, what causes this?",
    since: "When did it start, or when did you first see it?",
    rights: "Who decides how this is done, and who can change it?",
    target: "What would have to happen for this to be resolved?"
  },
  codes: {
    root: { "pobídky": "Incentives", "rozhodovací_práva": "Decision rights", "struktura_a_křesla": "Structure and seats", "kompetence": "Skills", "informace": "Information", "kultura": "Culture", "jiné": "Other" },
    evidence: { "ano": "Yes: concrete example or data", "částečně": "Partly: one source", "ne": "No: opinion only" },
    category: { "strategie": "Strategy", "kapacita": "Capacity", "propojení obchod–delivery": "Sales–delivery link", "procesy": "Processes", "data": "Data", "lidé a kultura": "People and culture", "cena a marže": "Price and margin", "rozhodování": "Decision-making", "odpovědnosti": "Responsibilities", "externí faktory": "External factors", "jiné": "Other (needs a note)" },
    status: { "připraveno": "Ready for workshop", "k_diskusi": "For discussion", "nevyřešeno": "Unresolved" }
  },
  scales: {
    ambition_1_5: { label: "Ambition", help: ["Not observed", "Goal without ownership", "Concrete goal, no first step", "Owned goal, first steps and an owner", "Owned goal, dated first step and preparation done"] },
    ready_ai_1_5: { label: "Readiness: AI for management and delivery" },
    ready_products_1_5: { label: "Readiness: new products and services" },
    ready_pricing_1_5: { label: "Readiness: outcome-based pricing" }
  },
  readyHelp: ["Not addressed", "Discussed, no steps", "Pilot or decision, not measured", "Measured pilot, outside normal management", "Normal operation with an owner and measurement"]
};
