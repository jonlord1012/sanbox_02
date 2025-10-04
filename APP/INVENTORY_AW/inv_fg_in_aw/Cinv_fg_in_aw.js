Ext.define("TDK.INVENTORY_AW.inv_fg_in_aw.Cinv_fg_in_aw", {
  extend: "Ext.app.ViewController",
  alias: "controller.Cinv_fg_in_aw",
  init: function (view) {
    this.control({
      "inv_fg_in_aw button[pid=btprocess_sync]": { click: this.btprocess_sync_click },
      "inv_fg_in_aw button[pid=btrefresh_main]": { click: this.btrefresh_main_click_with_cbo },
      /*"inv_fg_in_aw datefield[name=mainproduction_date]": { change: this.btrefresh_main_click },
      "inv_fg_in_aw combobox[name=CBO_FILTERKEY]": { change: this.btrefresh_main_click },*/

      "FRMinv_fg_in_aw_sync_wms button[pid=btrefresh]": { click: this.btrefresh_click },
      //"FRMinv_fg_in_aw_sync_wms datefield[name=production_date]": { change: this.btrefresh_click },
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
  formatAmountBom: function (value) {
    var text = Ext.util.Format.number(value, "0,000.00000/i");
    return text;
  },
  formatDate: function (value) {
    var text = moment(value).format("YYYY-MM-DD");
    return text;
  },
  renderpage: function () {
    try {
      console.log("renderer controller");
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btrefresh_main_click_with_cbo: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      /*var CBO_FILTERKEY = Ext.ComponentQuery.query("inv_fg_in_aw combobox[name=CBO_FILTERKEY]")[0];
      CBO_FILTERKEY.getStore().load();*/
      var GRID = Ext.ComponentQuery.query("inv_fg_in_aw GRIDinv_fg_in_aw grid")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btrefresh_main_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var GRID = Ext.ComponentQuery.query("inv_fg_in_aw GRIDinv_fg_in_aw grid")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btprocess_sync_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      COMP.run.getmodulepopup("FRMinv_fg_in_aw_sync_wms", "TDK.INVENTORY_AW.inv_fg_in_aw.FRMinv_fg_in_aw_sync_wms", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btproses_sync_wms_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.ComponentQuery.query("FRMinv_fg_in_aw_sync_wms")[0];
      var grid_doublecheck = Ext.ComponentQuery.query("FRMinv_fg_in_aw_sync_wms grid[pid=GRIDsync_wms]")[0];
      /*
            if (grid_doublecheck.getStore().getDataSource().length < 1) {
              COMP.TipToast.toast("Error", "Data tidak ada", { cls: "danger", delay: 2000 });
              return false;
            }*/

      var vproddate = Ext.ComponentQuery.query("FRMinv_fg_in_aw_sync_wms datefield[name=production_date]")[0];
      var params = Ext.encode({
        method: "callMySP",
        proddate: moment(vproddate.getValue()).format("YYYY-MM-DD"),
        module: "proses",
      });

      var hasil = COMP.run.getservice(vconfig.service_api + "inv_fg_in_aw/inv_fg_in_aw", params, "POST", localStorage.getItem("ST_NJC_JWT"));
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
          console.log(val.message);
          popup.close();
          me.btrefresh_main_click();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
          console.log(val.message);
          me.btrefresh_main_click();
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
      console.log(ex.message);
      me.btrefresh_main_click();
    }
  },
  btrefresh_click: function () {
    try {
      var me = this;
      var GRID = Ext.ComponentQuery.query("FRMinv_fg_in_aw_sync_wms grid[pid=GRIDsync_wms]")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btdetail_rows_click: function (grid, rowIndex) {
    try {
      grid.getSelectionModel().select(rowIndex);
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var vdt = grid.getSelectionModel().getSelection()[0].data;
      var popup = Ext.define("TDK.SYNCHRONIZE.INVENTORY_AW.inv_fg_in_aw.popup_fgin_detail", {
        extend: "Ext.window.Window",
        alias: "widget.popup_fgin_detail",
        reference: "popup_fgin_detail",
        title: "BOM DETAIL  " + vdt.ARTICLE_CODE,
        modal: true,
        closeAction: "destroy",
        centered: true,
        width: mainpanel.getWidth() * 0.8,
        height: mainpanel.getHeight() * 0.7,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDpopup_fgin_detail",
            emptyText: "No Matching Records",
            autoScroll: true,
            flex: 1,
            plugins: ["filterfield"],
            viewConfig: {
              enableTextSelection: true,
            },
            store: {
              autoLoad: true,
              remoteSort: true,
              remoteFilter: true,
              pageSize: 15,
              proxy: {
                type: "ajax",
                disableCaching: false,
                noCache: false,
                headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                actionMethods: { read: "POST" },
                url: vconfig.service_api + "inv_fg_in_aw/inv_fg_in_aws",
                extraParams: {
                  method: "get_detail_bom",
                  ARTICLE_CODE: vdt.ARTICLE_CODE,
                  PROD_DATE: vdt.PROD_DATE
                },
                reader: {
                  type: "json",
                  rootProperty: "Rows",
                  totalProperty: "TotalRows",
                  successProperty: "success",
                },
              },
            },
            columns: [
              { xtype: "rownumberer", width: 40 },
              { header: "PARTNO", dataIndex: "PART_CODE", sortable: true, width: 120, filter: { xtype: "textfield" } },
              { header: "PARTNAME", dataIndex: "PART_NAME", sortable: true, width: 200, filter: { xtype: "textfield" } },
              { header: "MPQ", dataIndex: "FG_MPQ", sortable: true, width: 80, filter: { xtype: "textfield" } },
              { header: "CONVERTION", dataIndex: "CONVERTION", sortable: true, width: 80, filter: { xtype: "textfield" } },
              { header: "TOTAL LOT", dataIndex: "TOTAL_LOT", sortable: true, width: 80, renderer: "formatAmount", align: "right" },
              { header: "BOM QTY", dataIndex: "BOM_QTY", sortable: true, width: 80, renderer: "formatAmountBom", align: "right" },
              { header: "CONSUMPTION BY DATE", dataIndex: "BOM_CONSUMPTION", sortable: true, width: 100, renderer: "formatAmountBom", align: "right" },

              { header: "NO DAFTAR", dataIndex: "NOMOR_DAFTAR", sortable: true, width: 120, filter: { xtype: "textfield" } },
              { header: "NOMOR AJU", dataIndex: "NOMOR_AJU", sortable: true, width: 200, filter: { xtype: "textfield" } },
              { header: "INVOICE", dataIndex: "NOMOR_INVOICE", sortable: true, width: 120, filter: { xtype: "textfield" } },
              { header: "DOKUMEN QTY", dataIndex: "DOC_QTY", sortable: true, width: 80, renderer: "formatAmount", align: "right" },

            ],
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Total Data {2}",
              emptyMsg: "No topics to display",
            },
            listeners: {

            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_fgin_detail", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btdetail_lot_click: function (grid, rowIndex) {
    try {
      grid.getSelectionModel().select(rowIndex);
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var vdt = grid.getSelectionModel().getSelection()[0].data;
      var popup = Ext.define("TDK.SYNCHRONIZE.INVENTORY_AW.inv_fg_in_aw.popup_fgin_lot", {
        extend: "Ext.window.Window",
        alias: "widget.popup_fgin_lot",
        reference: "popup_fgin_lot",
        title: "LOT DETAIL  " + vdt.ARTICLE_CODE,
        modal: true,
        closeAction: "destroy",
        centered: true,
        width: mainpanel.getWidth() * 0.8,
        height: mainpanel.getHeight() * 0.7,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDpopup_fgin_lot",
            emptyText: "No Matching Records",
            autoScroll: true,
            flex: 1,
            plugins: ["filterfield"],
            viewConfig: {
              enableTextSelection: true,
            },
            store: {
              autoLoad: true,
              remoteSort: true,
              remoteFilter: true,
              pageSize: 15,
              proxy: {
                type: "ajax",
                disableCaching: false,
                noCache: false,
                headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                actionMethods: { read: "POST" },
                url: vconfig.service_api + "inv_fg_in_aw/inv_fg_in_aws",
                extraParams: {
                  method: "get_detail_lot",
                  ARTICLE_CODE: vdt.ARTICLE_CODE,
                  PROD_DATE: vdt.PROD_DATE
                },
                reader: {
                  type: "json",
                  rootProperty: "Rows",
                  totalProperty: "TotalRows",
                  successProperty: "success",
                },
              },
            },
            columns: [
              { xtype: "rownumberer", width: 40 },
              { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 150, filter: { xtype: "textfield" } },
              { header: "FG NAME", dataIndex: "FG_NAME", sortable: true, width: 200, filter: { xtype: "textfield" } },
              { header: "LOT NO", dataIndex: "LOT_NO", sortable: true, width: 120, filter: { xtype: "textfield" } },
              { header: "MPQ", dataIndex: "MPQ", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "PROD DATE", dataIndex: "PROD_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },


            ],
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Total Data {2}",
              emptyMsg: "No topics to display",
            },
            listeners: {

            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_fgin_lot", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
});
