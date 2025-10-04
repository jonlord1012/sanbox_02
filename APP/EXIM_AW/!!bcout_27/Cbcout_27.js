Ext.define("TDK.EXIM_AW.bcout_27.Cbcout_27", {
  extend: "Ext.app.ViewController",
  alias: "controller.Cbcout_27",
  init: function (view) {
    this.control({
      //
    });
    this.listen({
      store: {},
    });
    this.var_global = {
      jwt: localStorage.getItem("ST_NJC_JWT"),
    };
    this.var_data_dokumen = "[]";
    this.var_data_barang = "[]";
    this.var_data_barang_tarif = "[]";
    this.var_data_barang_dokumen = "[]";

    this.var_definition = {};
    this.renderpage();
  },
  formatqty: function (value) {
    var text = Ext.util.Format.number(value, "0,000.00/i");
    return text;
  },
  formatAmount: function (value) {
    var text = Ext.util.Format.number(value, "0,000.00/i");
    return text;
  },
  formatDate: function (value) {
    var text = moment(value).format("YYYY-MM-DD");
    return text;
  },
  renderpage: function () {
    try {
      console.log("load Controller Cbcout_27");
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btrefresh_click: function () {
    try {
      var GRID = Ext.ComponentQuery.query("bcout_27 GRIDbcout_27 grid[pid=GRIDbcout_27]")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btdetail_rows_click: function (xgrid, rowIndex, colIndex, e, a, rec) {
    try {
      var me = this;
      xgrid.getSelectionModel().select(rowIndex);
      rec.data.TABLE_NAME = "PAB_HEADER";
      var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.FRMbc_out", {
        title: "Dokumen BC Out 27",
        nvdata: rec.data,
        vmodulebc: me.getView(),
        TABLE_NAME: "PAB_HEADER",
      });
      return popup.show();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
});
