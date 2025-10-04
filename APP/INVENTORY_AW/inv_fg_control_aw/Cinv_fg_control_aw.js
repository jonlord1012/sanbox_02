Ext.define("TDK.INVENTORY_AW.inv_fg_control_aw.Cinv_fg_control_aw", {
  extend: "Ext.app.ViewController",
  alias: "controller.Cinv_fg_control_aw",
  init: function (view) {
    this.control({
      "inv_fg_control_aw dataview": { itemClick: this.Dodataview_click },
      "button[pid=FRMifc_stock_product_aw_btrefresh]": { click: this.FRMifc_stock_product_aw_btrefresh_click },
      "button[pid=FRMifc_list_memo_scrap_aw_btrefresh]": { click: this.FRMifc_list_memo_scrap_aw_btrefresh_click },
      "button[pid=FRMifc_stock_productpending_aw_btrefresh]": { click: this.FRMifc_stock_productpending_aw_btrefresh_click },
      "button[pid=FRMifc_report_stock_aw_btrefresh]": { click: this.FRMifc_report_stock_aw_btrefresh_click },

      "FRMifc_report_stock_aw combobox[name=CBO_COMPANY]": { change: this.FRMifc_report_stock_aw_btrefresh_click },
      "FRMifc_report_stock_aw combobox[name=CBO_PARTGROUP]": { change: this.FRMifc_report_stock_aw_btrefresh_click },
      "FRMifc_report_stock_aw button[pid=FRMifc_report_stock_aw_btsearch]": { click: this.FRMifc_report_stock_aw_btsearch_click },
      "button[pid=FRMifc_report_summary_aw_btrefresh]": { click: this.FRMifc_report_summary_aw_btrefresh_click },
      "FRMifc_report_summary_aw combobox[name=CBO_COMPANY]": { change: this.FRMifc_report_summary_aw_btrefresh_click },
      "FRMifc_report_summary_aw combobox[name=CBO_PARTGROUP]": { change: this.FRMifc_report_summary_aw_btrefresh_click },
      "FRMifc_report_summary_aw button[pid=FRMifc_report_summary_aw_btsearch]": { click: this.FRMifc_report_summary_aw_btsearch_click },
      "FRMifc_stock_mutasi_fg grid[pid=GRIDmutasi_stock]": { itemdblclick: this.FRMifc_stock_mutasi_fg_GRIDmutasi_stock_productclick },

      "FRMifc_list_bom_aw grid[pid=GRIDstock]": { itemdblclick: this.GRIDstockBOM_click },
      // "FRMifc_stock_mutasi_fg button[pid=btfgin_no_click]": { click: this.fgin_no_click },

      // "FRMifc_stock_mutasi_fg grid[pid=GRIDstock_bydocument_in]": { itemdblclick: this.FRMifc_stock_mutasi_fg_GRIDstock_bydocument_inclick },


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
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  Dodataview_click: function (dv, rec, e, index, el) {
    try {
      var vdt = rec.data;
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var vfname = "FRMifc_" + vdt.MODE_CONTROL;
      COMP.run.getmodulepopup(vfname, "TDK.INVENTORY_AW.inv_fg_control_aw." + vfname, mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMifc_stock_product_aw_btrefresh_click: function () {
    try {
      var me = this;
      var GRIDmutasi_stock = Ext.ComponentQuery.query("FRMifc_stock_product grid[pid=GRIDmutasi_stock]")[0];
      GRIDmutasi_stock.getStore().load();
      var GRIDstock_bydocument = Ext.ComponentQuery.query("FRMifc_stock_product grid[pid=GRIDstock_bydocument]")[0];
      var GRIDproduct_receiving = Ext.ComponentQuery.query("FRMifc_stock_product grid[pid=GRIDproduct_receiving]")[0];
      var GRIDproduct_out = Ext.ComponentQuery.query("FRMifc_stock_product grid[pid=GRIDproduct_out]")[0];
      GRIDstock_bydocument.getStore().removeAll();
      GRIDproduct_receiving.getStore().removeAll();
      GRIDproduct_out.getStore().removeAll();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMifc_list_memo_scrap_aw_btrefresh_click: function () {
    try {
      var me = this;
      var GRIDmemo_scrap = Ext.ComponentQuery.query("FRMifc_list_memo_scrap_aw grid[pid=GRIDmemo_scrap]")[0];
      GRIDmemo_scrap.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMifc_stock_productpending_aw_btrefresh_click: function () {
    try {
      var me = this;
      var GRIDstock_productpending = Ext.ComponentQuery.query("FRMifc_stock_productpending_aw grid[pid=GRIDstock_productpending]")[0];
      GRIDstock_productpending.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMifc_stock_product_aw_GRIDmutasi_stock_productclick: function (cmp, rec) {
    try {
      var me = this;
      var GRIDstock_bydocument = Ext.ComponentQuery.query("FRMifc_stock_product grid[pid=GRIDstock_bydocument]")[0];
      GRIDstock_bydocument.getStore().load();
      var GRIDproduct_receiving = Ext.ComponentQuery.query("FRMifc_stock_product grid[pid=GRIDproduct_receiving]")[0];
      GRIDproduct_receiving.getStore().load();
      var GRIDproduct_out = Ext.ComponentQuery.query("FRMifc_stock_product grid[pid=GRIDproduct_out]")[0];
      GRIDproduct_out.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  fgin_no_click: function (xgrid, rowIndex) {

    console.log("controller click " + this.alias);
    try {
      xgrid.getSelectionModel().select(rowIndex);
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var vdt = xgrid.getSelectionModel().getSelection()[0].data;
      var GRIDmutasi_stock = Ext.ComponentQuery.query("FRMifc_stock_mutasi_fg grid[pid=GRIDmutasi_stock]")[0];
      var mainGrid = GRIDmutasi_stock.getSelectionModel().getSelection()[0].data;


      var popup = Ext.define("TDK.INVENTORY_AW.inv_fg_control_aw.popup_fgin_lot_detail", {
        extend: "Ext.window.Window",
        alias: "widget.popup_fgin_lot_detail",
        reference: "popup_fgin_lot_detail",
        title: "LOT DETAIL  " + vdt.FGIN_NO,
        modal: true,
        closeAction: "destroy",
        centered: true,
        width: mainpanel.getWidth() * 0.65,
        height: mainpanel.getHeight() * 0.7,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDpopup_fgin_lot_detail",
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
              pageSize: 45,
              proxy: {
                type: "ajax",
                disableCaching: false,
                noCache: false,
                headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                actionMethods: { read: "POST" },
                url: vconfig.service_api + "inv_fg_control_aw/inv_fg_control_aws",
                extraParams: {
                  method: "stock_lot_by_fgin_no",
                  FGIN_NO: vdt.FGIN_NO,
                  ARTICLE_CODE: mainGrid.ARTICLE_CODE,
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
              { header: "TRANS NO", dataIndex: "FGIN_NO", sortable: true, width: 200, filter: { xtype: "textfield" } },
              { header: "TRANS DATE", dataIndex: "FGIN_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate", },
              { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 150, filter: { xtype: "textfield" }, },
              { header: "PART CODE", dataIndex: "PART_CODE", sortable: true, width: 150, filter: { xtype: "textfield" }, },
              { header: "LOT NO", dataIndex: "RECEIVE_LOT_NO", sortable: true, width: 150, filter: { xtype: "textfield" }, },
              { header: "MPQ", dataIndex: "STOCK_MPQ", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount", align: "right", },
              { header: "PROD DATE", dataIndex: "PROD_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate", },
            ],
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Total Data {2}",
              emptyMsg: "No topics to display",
            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_fgin_lot_detail", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },

  fgout_no_click: function (xgrid, rowIndex) {

    console.log("controller click " + this.alias);
    try {
      xgrid.getSelectionModel().select(rowIndex);
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var vdt = xgrid.getSelectionModel().getSelection()[0].data;
      var GRIDmutasi_stock = Ext.ComponentQuery.query("FRMifc_stock_mutasi_fg grid[pid=GRIDmutasi_stock]")[0];
      var mainGrid = GRIDmutasi_stock.getSelectionModel().getSelection()[0].data;


      var popup = Ext.define("TDK.INVENTORY_AW.inv_fg_control_aw.popup_fgout_lot_detail", {
        extend: "Ext.window.Window",
        alias: "widget.popup_fgout_lot_detail",
        reference: "popup_fgout_lot_detail",
        title: "LOT DETAIL  " + vdt.FGIN_NO,
        modal: true,
        closeAction: "destroy",
        centered: true,
        width: mainpanel.getWidth() * 0.65,
        height: mainpanel.getHeight() * 0.7,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDpopup_fgout_lot_detail",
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
              pageSize: 45,
              proxy: {
                type: "ajax",
                disableCaching: false,
                noCache: false,
                headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                actionMethods: { read: "POST" },
                url: vconfig.service_api + "inv_fg_control_aw/inv_fg_control_aws",
                extraParams: {
                  method: "stock_lot_by_fgout_no",
                  DO_NO: vdt.DELIVERY_NO,
                  ARTICLE_CODE: mainGrid.ARTICLE_CODE,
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
              { header: "TRANS NO", dataIndex: "DELIVERY_NO", sortable: true, width: 200, filter: { xtype: "textfield" } },
              { header: "TRANS DATE", dataIndex: "DELIVERY_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate", },
              { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 150, filter: { xtype: "textfield" }, },
              { header: "PART CODE", dataIndex: "PART_NO_AW", sortable: true, width: 150, filter: { xtype: "textfield" }, },
              { header: "LOT NO", dataIndex: "DELIVERY_LOT_NO", sortable: true, width: 150, filter: { xtype: "textfield" }, },
              { header: "MPQ", dataIndex: "STOCK_MPQ", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount", align: "right", },
              { header: "CUSTOMER", dataIndex: "CODE_CUSTOMER", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "SA / INVOICE", dataIndex: "SA_NO", sortable: true, width: 120, filter: { xtype: "textfield" } },
              { header: "SA/INVOICE DATE", dataIndex: "SA_DATE", sortable: true, width: 80, filter: { xtype: "textfield" }, renderer: "formatDate", },
              { header: "NOMOR AJU", dataIndex: "NOMORAJU", sortable: true, width: 180, filter: { xtype: "textfield" } },
              { header: "NO DAF", dataIndex: "NOMORDAFTAR", sortable: true, width: 80, filter: { xtype: "textfield" } },
              { header: "TGL AJU", dataIndex: "TANGGALAJU", sortable: true, width: 80, filter: { xtype: "textfield" }, renderer: "formatDate", },
              { header: "TGL DAFTAR", dataIndex: "TANGGALDAFTAR", sortable: true, width: 80, filter: { xtype: "textfield" }, renderer: "formatDate", },

            ],
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Total Data {2}",
              emptyMsg: "No topics to display",
            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_fgout_lot_detail", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMifc_stock_mutasi_fg_GRIDmutasi_stock_productclick: function (cmp, rec) {
    try {
      var me = this;
      var GRIDstock_bydocument_out = Ext.ComponentQuery.query("FRMifc_stock_mutasi_fg grid[pid=GRIDstock_bydocument_out]")[0];
      GRIDstock_bydocument_out.getStore().load();
      var GRIDstock_bydocument_in = Ext.ComponentQuery.query("FRMifc_stock_mutasi_fg grid[pid=GRIDstock_bydocument_in]")[0];
      GRIDstock_bydocument_in.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  GRIDstockBOM_click: function (cmp, rec) {
    try {
      var me = this;
      var GRIDBom_consumption = Ext.ComponentQuery.query("FRMifc_list_bom_aw grid[pid=GRIDBom_consumption]")[0];
      console.log(GRIDBom_consumption);
      GRIDBom_consumption.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },

  FRMifc_list_memo_scrap_aw_GRIDmemo_scrap_productclick: function (cmp, rec) {
    try {
      var me = this;
      var GRIDmemo_scrap_product = Ext.ComponentQuery.query("FRMifc_list_memo_scrap_aw grid[pid=GRIDmemo_scrap_product]")[0];
      GRIDmemo_scrap_product.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btcancel_memo_scrap: function (xgrid, rowIndex) {
    try {
      var me = this;
      var GRIDmemo_scrap_product = Ext.ComponentQuery.query("FRMifc_list_memo_scrap_aw grid[pid=GRIDmemo_scrap_product]")[0];
      var GRIDmemo_scrap = Ext.ComponentQuery.query("FRMifc_list_memo_scrap_aw grid[pid=GRIDmemo_scrap]")[0];
      var vdt = xgrid.getStore().getAt(rowIndex).data;
      xgrid.getSelectionModel().select(rowIndex);
      Ext.MessageBox.confirm(
        "Cancel Memo Scrap",
        "No Dokumen Memo : " + vdt.OUT_NO,
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "proses_cancel",
              module: "cancel_memo_scrap",
              vdata: Ext.encode(vdt),
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "inv_fg_control_aw/inv_fg_control_aw", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              if (val[0].success === "true") {
                COMP.TipToast.toast("Success", val[0].message, { cls: "success", delay: 3000 });
                GRIDmemo_scrap.getStore().load();
                GRIDmemo_scrap_product.getStore().removeAll();
              } else {
                popup.close();
                COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 3000 });
              }
            }, this);
          }
        },
        this
      );
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMifc_report_stock_aw_btrefresh_click: function () {
    try {
      var GRIDreport_stock = Ext.ComponentQuery.query("FRMifc_report_stock_aw grid[pid=GRIDreport_stock]")[0];
      GRIDreport_stock.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMifc_report_stock_aw_btsearch_click: function () {
    try {
      /*
       var FRM_MAIN = Ext.ComponentQuery.query("FRMifc_report_stock_aw form")[0];
       var dtval = FRM_MAIN.getValues(false, false, false, true);
       if (dtval.tfromdate === null) {
         COMP.TipToast.toast("Error", "Pilih tanggal Start lebih dulu", { cls: "danger", delay: 2000 });
         return;
       }
       if (dtval.ttodate === null) {
         COMP.TipToast.toast("Error", "Pilih tanggal End lebih dulu", { cls: "danger", delay: 2000 });
         return;
       } */
      var GRIDreport_stock = Ext.ComponentQuery.query("FRMifc_report_stock_aw grid[pid=GRIDreport_stock]")[0];
      GRIDreport_stock.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  exportTo: function (btn) {
    try {
      Ext.MessageBox.show({
        msg: "Processing...",
        progressText: "process...",
        width: 300,
        wait: true,
      });
      var cfg = Ext.merge(
        {
          title: "Report Stock Finish Good",
          fileName: "Report Stock Finish Good." + (btn.cfg.ext || btn.cfg.type),
          includeGroups: true,
          includeSummary: true,
        },
        btn.cfg
      );
      var GRIDreport_stock = Ext.ComponentQuery.query("FRMifc_report_stock_aw grid[pid=GRIDreport_stock]")[0];
      GRIDreport_stock.saveDocumentAs(cfg).then(function () {
        Ext.MessageBox.hide();
      });
    } catch (ex) {
      TDK.plugin.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMifc_report_summary_aw_btrefresh_click: function () {
    try {
      var GRIDreport_summary = Ext.ComponentQuery.query("FRMifc_report_summary_aw grid[pid=GRIDreport_summary]")[0];
      GRIDreport_summary.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMifc_report_summary_aw_btsearch_click: function () {
    try {
      /*
       var FRM_MAIN = Ext.ComponentQuery.query("FRMifc_report_summary_aw form")[0];
       var dtval = FRM_MAIN.getValues(false, false, false, true);
       if (dtval.tfromdate === null) {
         COMP.TipToast.toast("Error", "Pilih tanggal Start lebih dulu", { cls: "danger", delay: 2000 });
         return;
       }
       if (dtval.ttodate === null) {
         COMP.TipToast.toast("Error", "Pilih tanggal End lebih dulu", { cls: "danger", delay: 2000 });
         return;
       } */
      var GRIDreport_summary = Ext.ComponentQuery.query("FRMifc_report_summary_aw grid[pid=GRIDreport_summary]")[0];
      GRIDreport_summary.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  exportTo_report_summary: function (btn) {
    try {
      Ext.MessageBox.show({
        msg: "Processing...",
        progressText: "process...",
        width: 300,
        wait: true,
      });
      var cfg = Ext.merge(
        {
          title: "Report Summary Finish Good",
          fileName: "Report Summary Finish Good." + (btn.cfg.ext || btn.cfg.type),
          includeGroups: true,
          includeSummary: true,
        },
        btn.cfg
      );
      var GRIDreport_summary = Ext.ComponentQuery.query("FRMifc_report_summary_aw grid[pid=GRIDreport_summary]")[0];
      GRIDreport_summary.saveDocumentAs(cfg).then(function () {
        Ext.MessageBox.hide();
      });
    } catch (ex) {
      TDK.plugin.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
});

