export default {
  async saveAll() {
    const rows = tbl_drafts.updatedRows || [];

    if (rows.length === 0) {
      showAlert("No changes to save", "info");
      return;
    }

    for (const row of rows) {
      await q_draft_update.run({
        id: row.id,
        card_name: row.card_name,
        set_abbr: row.set_abbr,
        card_num: row.card_num,
        lang: row.lang,
        quantity: row.quantity,
        price_jpy: row.price_jpy,
        purchase_date: row.purchase_date,
        store: row.store,
        notes: row.notes,
        review_status: row.review_status,
      });
    }

    await q_drafts_list.run();
    // optional: await q_sources_list.run();
    showAlert("Saved", "success");
  }
};
