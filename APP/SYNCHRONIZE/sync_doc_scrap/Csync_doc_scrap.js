Ext.define("TDK.SYNCHRONIZE.sync_doc_scrap.Csync_doc_scrap", {
  extend: "Ext.app.ViewController",
  alias: "controller.Csync_doc_scrap",
  init: function (view) {
    this.control({
      //
      "sync_doc_scrap button[pid=btdokumen_draft]": { click: this.btdokumen_draft_click },
      "FRMsync_doc_scrap_draft button[pid=btsearch_selectpartscrap]": { click: this.btsearch_selectpartscrap_click },

      "popup_item_scrap grid[pid=GRIDpopup_item_scrap]": { itemdblclick: this.GRIDpopup_item_scrap_itemdblclick },
    });
    this.listen({
      store: {},
    });
    this.var_global = {
      jwt: localStorage.getItem("ST_NJC_JWT"),
    };
    this.var_definition = {};
    this.renderpage();
  },
  formatAmount: function (value) {
    var text = Ext.util.Format.number(value, "0,000.00/i");
    return text;
  },
  renderpage: function () {
    try {
      console.log("renderer controller");
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btdokumen_draft_click: function () {
    try {
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      COMP.run.getmodulepopup("FRMsync_doc_scrap_draft", "TDK.SYNCHRONIZE.sync_doc_scrap.FRMsync_doc_scrap_draft", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsearch_selectpartscrap_click: function () {
    try {
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      COMP.run.getmodulepopup("popup_item_scrap", "TDK.SYNCHRONIZE.sync_doc_scrap.popup_item_scrap", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  GRIDpopup_item_scrap_itemdblclick: function (cmp, rec) {
    try {
      var GRIDdocument_draft = Ext.ComponentQuery.query("FRMsync_doc_scrap_draft grid[pid=GRIDdocument_draft]")[0];
      var popup = Ext.ComponentQuery.query("popup_item_scrap")[0];

      var checkpart = GRIDdocument_draft.getStore().queryBy(function (record) {
        return record.get("PART_NO") === rec.data.PART_NO;
      });
      if (checkpart.length > 0) {
        COMP.TipToast.toast("Error", "Item/Part Scrap sudah ada", { cls: "danger", delay: 2000 });
        return false;
      }
      GRIDdocument_draft.getStore().add({
        PART_NO: rec.data.PART_NO,
        PART_NAME: rec.data.PART_NAME,
        NOMOR_HS: rec.data.NOMOR_HS,
        QTY_KG: 0,
      });
      GRIDdocument_draft.getStore().commitChanges();
      popup.close();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  popup_dokumen_scrap_click: function () {
    try {
      //
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      COMP.run.getmodulepopup("popup_dokumen_scrap", "TDK.SYNCHRONIZE.sync_doc_scrap.popup_dokumen_scrap", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
});
