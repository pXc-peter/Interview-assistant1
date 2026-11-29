// Pure functions: table rows and CSV. No page access.
window.X = (() => {
  const answer = (iv, key) => (iv.answers[key] || "").trim();
  const verified = b => b.koren_overeni === "ano" || b.koren_overeni === "částečně";
  function rowA(iv) {
    const main = iv.barriers[0] || {};
    const f = iv.fields;
    const reasons = CFG.scoreKeys.map(k => f[k + "_reason"] ? `${k}: ${f[k + "_reason"]}` : "").filter(Boolean).join(" | ");
    return { interview_id: iv.id, stopa: "top_vedeni", role: iv.role, datum: iv.date,
      consent_given: iv.consent ? "ano" : "ne", audio_deleted: iv.audioDeleted ? "ano" : "ne",
      paei_self: f.paei_self, paei_signals: f.paei_signals,
      ...Object.fromEntries(CFG.scoreKeys.map(k => [k, f[k] || CFG.unverified])),
      ready_zduvodneni: reasons, main_barrier_category: main.kategorie_hlavni || "",
      main_barrier_root_type: verified(main) ? main.koren_typ : "",
      big_picture: f.big_picture, otazky_pro_alignment: f.otazky_pro_alignment, open_questions: f.open_questions };
  }
  function rowsB(iv) {
    return ["R1","R2","R3","bariery"].map(id => {
      const o = iv.blockSummary[id] || {};
      return { interview_id: iv.id, blok: id,
        big_picture: o.big_picture || answer(iv, id + ".big"),
        success_example: o.success_example || answer(iv, id + ".success"),
        blocked_example: o.blocked_example || answer(iv, id + ".blocked"),
        needed: id === "bariery" ? iv.barriers.map(b => b.barrier_id).join(", ") : (o.needed || answer(iv, id + ".needed")),
        follow_ups_used: iv.followUps[id] || 0,
        minutes_spent: Math.round((iv.seconds[id] || 0) / 60) };
    });
  }
  function rowsC(iv) {
    return iv.barriers.map((b, i) => Object.fromEntries(CFG.tableC.map(c =>
      [c, c === "interview_id" ? iv.id : c === "poradi_dulezitosti" ? i + 1 : (b[c] ?? "")])));
  }
  function csv(cols, rows, sep) {
    const cell = v => {
      let s = String(v ?? "");
      if (/^[\s]*[=+\-@]/.test(s)) s = "'" + s; // stop Excel treating text as a formula
      return '"' + s.replace(/"/g, '""') + '"';
    };
    return "﻿" + [cols.map(cell).join(sep), ...rows.map(r => cols.map(c => cell(r[c])).join(sep))].join("\r\n");
  }
  return { rowA, rowsB, rowsC, csv, verified };
})();
