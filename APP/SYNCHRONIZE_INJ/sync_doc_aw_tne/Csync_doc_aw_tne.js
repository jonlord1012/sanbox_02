Ext.define("TDK.SYNCHRONIZE.sync_doc_aw_tne.Csync_doc_aw_tne", {
  extend: "Ext.app.ViewController",
  alias: "controller.Csync_doc_aw_tne",
  init: function (view) {
    this.control({
      "sync_doc_aw_tne button[pid=btrefresh]": { click: this.btrefresh_click },
      "sync_doc_aw_tne button[pid=btprocess_sync]": { click: this.btcreate_invoice_click },
      "sync_doc_aw_tne button[pid=btsync_invoice]": { click: this.btprocess_sync_click },
      "sync_doc_aw_tne button[pid=btprocess_syncaju]": { click: this.btprocess_syncaju_click },
      "sync_doc_aw_tne button[pid=btprocess_syncceisa]": { click: this.btprocess_syncceisa_click },
      "sync_doc_aw_tne button[pid=btmapping_supplier]": { click: this.btmapping_supplier_click },
      "sync_doc_aw_tne button[pid=btmapping_itempart]": { click: this.btmapping_itempart_click },
      "sync_doc_aw_tne button[pid=btdokumen_draft]": { click: this.btdokumen_draft_click },
      "FRMsync_doc_aw_tne_tracing button[pid=btcancel_sync]": { click: this.btcancel_sync },

      "sync_doc_aw_tne combobox[name=CBO_FILTERKEY]": { select: this.btrefresh_click },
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
  formatDate: function (value) {
    var text = Ext.util.Format.date(value, "Y-m-d");
    return text;
  },
  btrefresh_click: function () {
    try {
      var GRID = Ext.ComponentQuery.query("sync_doc_aw_tne GRIDsync_doc_aw_tne grid[pid=GRIDsync_doc_aw_tne]")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btdetail_rows_click: function (xgrid, rowIndex) {
    try {
      xgrid.getSelectionModel().select(rowIndex);
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];

      COMP.run.getmodulepopup("FRMsync_doc_aw_tne_tracing", "TDK.SYNCHRONIZE.sync_doc_aw_tne.FRMsync_doc_aw_tne_tracing", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMsync_doc_aw_tne_load: function (cmp) {
    try {
      var GRID = Ext.ComponentQuery.query("sync_doc_aw_tne GRIDsync_doc_aw_tne grid[pid=GRIDsync_doc_aw_tne]")[0];
      var vdt = GRID.getSelectionModel().getSelection()[0].data;
      cmp.setTitle("Tracing Dokumen No Invoice: " + vdt.INVOICE_NO);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMsync_doc_aw_tne_tracing_linkclick: function (cmp, dt) {
    try {
      var vdt = dt.data;
      if (vdt.allowclick !== true) return;
      var vmodulecontrol = vdt.controlname === "" ? vdt.text : vdt.controlname;
      var vmodulename = vdt.modulename === "" ? vmodulecontrol : vdt.modulename;
      var id = vmodulecontrol;
      var cls = "TDK.SYNCHRONIZE.sync_doc_aw_tne." + vmodulename + "." + vmodulecontrol;
      var tabs = Ext.ComponentQuery.query("FRMsync_doc_aw_tne_tracing tabpanel[pid=toproduction_tabpanel]")[0];
      var tab = tabs.child("#" + id);
      if (!tab) {
        try {
          tab = tabs.add(
            Ext.create(cls, {
              waitMsgTarget: true,
              itemId: id,
              closable: true,
              frame: false,
              border: false,
              title: vdt.text,
            })
          );
        } catch (err) {
          COMP.TipToast.toast("Error", err.message, { cls: "danger", delay: 2000 });
        }
      }
      tabs.setActiveTab(tab);
    } catch (err) {
      COMP.TipToast.toast("Error", err.message, { cls: "danger", delay: 2000 });
    }
  },
  btprocess_sync_click: function () {
    try {
      var me = this;
      var params = Ext.encode({
        method: "sync_file",
        module: "aw",
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tne", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
          me.btrefresh_click();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btprocess_syncaju_click: function () {
    try {
      var me = this;
      var params = Ext.encode({
        method: "sync_nomoraju",
        module: "aw",
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tne", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
          me.btrefresh_click();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },

  btprocess_syncceisa_click: function () {
    try {
      var me = this;
      var params = Ext.encode({
        method: "sync_to_ceisa",
        module: "aw",
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tne", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        console.log(val);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
          me.btrefresh_click();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },

  btmapping_supplier_click: function () {
    try {
      /*COMP.TipToast.toast("Warning", 'Dalam Tahap Pengembangan', { cls: "warning", delay: 2000 });
      return false;*/
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.ComponentQuery.query("mapping_supplier")[0]; //this.lookupReference('FRMposales');
      if (popup) {
        popup.remove();
      }
      COMP.run.getmodulepopup("mapping_supplier", "TDK.SYNCHRONIZE.sync_doc_aw_tne.mapping_supplier.mapping_supplier", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btmapping_itempart_click: function () {
    /*COMP.TipToast.toast("Warning", 'Dalam Tahap Pengembangan', { cls: "warning", delay: 2000 });
    return false; */
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.ComponentQuery.query("mapping_itempart")[0]; //this.lookupReference('FRMposales');
      if (popup) {
        popup.remove();
      }
      COMP.run.getmodulepopup("mapping_itempart", "TDK.SYNCHRONIZE.sync_doc_aw_tne.mapping_itempart.mapping_itempart", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btdokumen_draft_click: function () {
    try {
      /*COMP.TipToast.toast("Warning", 'Dalam Tahap Pengembangan', { cls: "warning", delay: 2000 });
      return false;*/
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];

      mainpanel.remove("aw_dokumen_draft_tne", true);
      COMP.run.getmodulepopup("aw_dokumen_draft_tne", "TDK.SYNCHRONIZE.sync_doc_aw_tne.dokumen_draft.dokumen_draft", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btcreate_invoice_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];

      mainpanel.remove("aw_geninvoice", true);
      COMP.run.getmodulepopup("aw_geninvoice", "TDK.SYNCHRONIZE.sync_doc_aw_tne.geninvoice.geninvoice", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btget_from_ceisa_click: function () {
    try {
      var me = this;
      var GRID = Ext.ComponentQuery.query("sync_doc_aw_tne GRIDsync_doc_aw_tne grid[pid=GRIDsync_doc_aw_tne]")[0];
      var vdt = GRID.getSelectionModel().getSelection()[0].data;
      var params = Ext.encode({
        method: "sync_get_from_ceisa",
        module: "aw",
        INVOICE_NO: vdt.INVOICE_NO,
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tne", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btcancel_sync: function () {
    try {
      var me = this;
      var GRID = Ext.ComponentQuery.query("sync_doc_aw_tne GRIDsync_doc_aw_tne grid[pid=GRIDsync_doc_aw_tne]")[0];
      var vdt = GRID.getSelectionModel().getSelection()[0].data;
      var popup = Ext.ComponentQuery.query("FRMsync_doc_aw_tne_tracing")[0];

      var params = Ext.encode({
        method: "sync_cancel",
        module: "TNE",
        VDATA: vdt.INVOICE_NO,
        VVENDOR: vdt.VENDOR,
      });

      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tne", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2500 });
          console.log(val.debug);
          popup.close();
        }
        else if (val.success == "warning") {
          COMP.TipToast.toast("Success", val.message, { cls: "warning", delay: 2500 });
          console.log(val.debug);
          popup.close();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
          console.log(val.debug);
          popup.close();
        }
      }, this);

    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2500 });
    }
  }
});
