Ext.define("TDK.SYNCHRONIZE.sync_doc_aw_tne.geninvoice.Cgeninvoice", {
  extend: "Ext.app.ViewController",
  alias: "controller.Cgeninvoice",
  init: function (view) {
    this.control({
      
      "FRMgeninvoice button[pid=btsearch]": { click: this.btsearch_click },
      "FRMgeninvoice button[pid=FRMgeninvoice_save]": { click: this.FRMgeninvoice_save_click },
      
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
  renderpage: function () {
    try {
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  formatAmount: function (value) {
    var text = Ext.util.Format.number(value, "0,000.00/i");
    return text;
  },
  formatQty: function (value) {
    var text = Ext.util.Format.number(value, "0,000.0000/i");
    return text;
  },
  formatDate: function (value) {
    var text = Ext.util.Format.date(value, "Y-m-d");
    return text;
  },
  FRMgeninvoice_save_click() {
    try {
      var me = this; 
      var popup = Ext.ComponentQuery.query("aw_geninvoice FRMgeninvoice ")[0];
      var FRM_MAIN = Ext.ComponentQuery.query("aw_geninvoice FRMgeninvoice form")[0];
      var MAIN_dtval = FRM_MAIN.getValues(false, false, false, true);
      var params = Ext.encode({
        method: "SP_AW_TRN_GENERATE_INVOICE_TNE",
        INVOICE_NO: MAIN_dtval.INVOICE_NO,
      });
      COMP.TipToast.toast("warning", 'Dalam tahap Pengembangan', { cls: "warning", delay: 3000 });
      return false; 

      if (MAIN_dtval.INVOICE_NO === "" || MAIN_dtval.INVOICE_NO === null) {
        COMP.TipToast.toast("Error", "Cari Invoice lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tne", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success === "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
          popup.close(); 
        } else {
          COMP.TipToast.toast("warning", val.message, { cls: "warning", delay: 3000 });
        }
      },this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsearch_click: function (btn) {
    try {
      var me = this;
      var popup = Ext.ComponentQuery.query("popup_list_source")[0];
      var FRM_MAIN = Ext.ComponentQuery.query("aw_geninvoice FRMgeninvoice form")[0];
      var GRID = Ext.ComponentQuery.query("FRMgeninvoice grid[pid=GRIDinvoice_geninvoice]")[0];
      var MAIN_dtval = FRM_MAIN.getValues(false, false, false, true);
      var params = Ext.encode({
        method: "SP_AW_TRN_SEARCH_INVOICE_TNE",
        INVOICE_NO: MAIN_dtval.INVOICE_NO,
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tne", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        
        if (val.success === "true") {
        
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
          var vjsondata = Ext.decode(val.vjson_data);
          //var vjsondata = val.vjson_data;
          
          //console.log(vjsondata);
          var STGRIDgeninvoice = new Ext.data.Store({
            field: [
              { name: "INVOICE_NO", type: "string" },
              { name: "INVOICE_DATE", type: "string" },
              { name: "KODE_BARANG", type: "string" },
              { name: "URAIAN", type: "string" },
              { name: "KODE_VENDOR", type: "string" },
              { name: "VENDOR_NAME", type: "string" },
              { name: "JUMLAH_SATUAN", type: "float" },
              { name: "JUMLAH_KEMASAN", type: "float" },
              { name: "CIF", type: "float" },
              { name: "CIF_RUPIAH", type: "float" },
              { name: "HARGA_SATUAN", type: "float" },
              { name: "HARGA_PENYERAHAN", type: "float" },
              { name: "KODE_SATUAN", type: "string" },
              { name: "KODE_SATUAN", type: "string" },
              { name: "KODE_KEMASAN", type: "string" },
              { name: "NOMOR_AJU", type: "string" },
              { name: "TANGGAL_AJU", type: "string" },
              { name: "NOMOR_DAFTAR", type: "string" },
              { name: "TANGGAL_DAFTAR", type: "string" },
              { name: "BC_TYPE", type: "string" },
              { name: "KODE_VALUTA", type: "string" },
              { name: "NDPBM", type: "string" },

            ],
            data: vjsondata,
          });
          //console.log(val);
          GRID.reconfigure(STGRIDgeninvoice);
        } else {
          COMP.TipToast.toast("warning", val.message, { cls: "warning", delay: 3000 });
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },

  btgeninvoice_download: function (btn) {
    try {
      var GRIDINV = Ext.ComponentQuery.query("sync_doc_aw_tne GRIDsync_doc_aw_tne grid[pid=GRIDsync_doc_aw_tne]")[0];
      var vdt = GRIDINV.getSelectionModel().getSelection()[0].data;
      Ext.MessageBox.show({
        msg: "Processing...",
        progressText: "process...",
        width: 300,
        wait: true,
      });
      var cfg = Ext.merge(
        {
          fileName: vdt.INVOICE_NO + "." + (btn.cfg.ext || btn.cfg.type),
          includeGroups: true,
          includeSummary: true,
        },
        btn.cfg
      );

      var GRID = Ext.ComponentQuery.query("geninvoice GRIDgeninvoice grid[pid=GRIDgeninvoice]")[0];
      GRID.saveDocumentAs(cfg).then(function () {
        Ext.MessageBox.hide();
      });
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
});
