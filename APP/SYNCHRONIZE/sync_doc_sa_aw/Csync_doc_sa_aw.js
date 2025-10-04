Ext.define("TDK.SYNCHRONIZE.sync_doc_sa_aw.Csync_doc_sa_aw", {
  extend: "Ext.app.ViewController",
  alias: "controller.Csync_doc_sa_aw",
  init: function (view) {
    this.control({
      "sync_doc_sa_aw button[pid=btrefresh]": { click: this.btrefresh_click },
      "sync_doc_sa_aw combobox[name=CBO_FILTERKEY]": { change: this.btrefresh_click },
      "sync_doc_sa_aw button[pid=btdokumen_draft]": { click: this.btdokumen_draft_click },
      "sync_doc_sa_aw button[pid=btprocess_sync]": { click: this.btprocess_sync_click },

      //"FRMifc_stock_mutasi_fg button[pid=FRMifc_stock_mutasi_fg_btrefresh]": { click: this.btrefresh_stock_click },
      "FRMsync_doc_sa_aw_vwinvoice combobox[name=CBO_PERIOD]": { select: this.btrefresh_sync_click },
      "FRMsync_doc_sa_aw_vwinvoice button[pid=btselect_invoice]": { click: this.btselect_invoice_click },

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
  formatDate: function (value) {
    var text = moment(value).format("YYYY-MM-DD");
    return text;
  },
  renderpage: function () {
    try {
      console.log("renderer controller sync_doc_sa_aw");
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btrefresh_click: function () {
    try {
      var GRIDsync_doc_sa_aw = Ext.ComponentQuery.query("GRIDsync_doc_sa_aw grid[pid=GRIDsync_doc_sa_aw]")[0];
      GRIDsync_doc_sa_aw.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },

  btrefresh_stock_click: function () {
    try {
      var GRIDmutasi_stock = Ext.ComponentQuery.query("FRMifc_stock_mutasi_fg grid[pid=GRIDmutasi_stock]")[0];
      GRIDmutasi_stock.getStore().load();
      GRIDmutasi_stock.getView().refresh();

    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btdokumen_draft_click: function () {
    try {
      var GRIDsync_doc_sa_aw = Ext.ComponentQuery.query("GRIDsync_doc_sa_aw grid[pid=GRIDsync_doc_sa_aw]")[0];
      var GRIDsync_doc_sa_aw = GRIDsync_doc_sa_aw.getSelectionModel();
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      COMP.run.getmodulepopup("FRMsync_doc_sa_aw_draft", "TDK.SYNCHRONIZE.sync_doc_sa_aw.FRMsync_doc_sa_aw_draft", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btprocess_sync_click: function (params) {
    try {
      var GRIDsync_doc_sa_aw = Ext.ComponentQuery.query("GRIDsync_doc_sa_aw grid[pid=GRIDsync_doc_sa_aw]")[0];
      var GRIDsync_doc_sa_aw = GRIDsync_doc_sa_aw.getSelectionModel();
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      COMP.run.getmodulepopup("FRMsync_doc_sa_aw_vwinvoice", "TDK.SYNCHRONIZE.sync_doc_sa_aw.FRMsync_doc_sa_aw_vwinvoice", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btrefresh_sync_click: function () {
    try {
      console.log("Periode Changed");
      var GRIDvwinvoice = Ext.ComponentQuery.query("FRMsync_doc_sa_aw_vwinvoice grid[pid=GRIDvwinvoice]")[0];
      GRIDvwinvoice.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btselect_invoice_click: function (grid, record) {
    try {



    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }


  },

  btsearch_sa_list_click: function () {
    try {
      var me = this;
      var FRMsync_doc_sa_aw_draft = Ext.ComponentQuery.query("FRMsync_doc_sa_aw_draft form")[0];
      var vdt = FRMsync_doc_sa_aw_draft.getValues(false, false, false, true);
      if (vdt.BC_TYPE === "" || vdt.BC_TYPE === null) {
        COMP.TipToast.toast("Error", "Pilih Dokumen BC lebih dulu", { cls: "danger", delay: 2000 });
        return;
      }
      var mainpanel = this.getView();
      var popup = new Ext.define("TDK.SYNCHRONIZE.sync_doc_sa_aw.popup_dokumen_sa_aw", {
        extend: "Ext.window.Window",
        alias: "widget.popup_dokumen_sa_aw",
        reference: "popup_dokumen_sa_aw",
        title: "Data Delivery ",
        modal: true,
        closeAction: "destroy",
        centered: true,
        autoScroll: true,
        width: mainpanel.getWidth() * 0.75,
        height: mainpanel.getHeight() * 0.75,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDpopup_btsupplier_list",
            emptyText: "No Matching Records",
            autoScroll: true,
            flex: 1,
            store: {
              autoLoad: true,
              remoteSort: false,
              remoteFilter: true,
              pageSize: 20,
              proxy: {
                type: "ajax",
                disableCaching: false,
                noCache: false,
                headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                actionMethods: { read: "POST" },
                url: vconfig.service_api + "sync_doc_sa_aw/sync_doc_sa_aws",
                extraParams: {
                  method: "read_doc_sa_list",
                },
                reader: {
                  type: "json",
                  rootProperty: "Rows",
                  totalProperty: "TotalRows",
                  successProperty: "success",
                },
              },
            },
            plugins: ["filterfield"],
            viewConfig: {
              enableTextSelection: true,
            },
            columns: [
              { xtype: "rownumberer", width: 40 },
              { header: "DELIVERY NO", dataIndex: "DELIVERY_NO", sortable: true, width: 180, filter: { xtype: "textfield" } },
              { header: "DELIVERY DATE", dataIndex: "DELIVERY_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "CUSTOMER CODE", dataIndex: "CUSTOMER_CODE", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "TOTAL ITEM", dataIndex: "TOTAL_ITEM", sortable: true, width: 60, filter: { xtype: "textfield" } },
              { header: "CUSTOMER NAME", dataIndex: "CUSTOMER_NAME", sortable: true, width: 60, filter: { xtype: "textfield" }, hidden: true },
            ],
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Displaying topics {0} - {1} of {2}",
              emptyMsg: "No topics to display",
            },
            listeners: {
              itemdblclick: function (xgrid, rec) {
                var vdt = rec.data;
                var FRMsync_doc_sa_aw_draft = Ext.ComponentQuery.query("FRMsync_doc_sa_aw_draft form")[0];
                var popup = Ext.ComponentQuery.query("popup_dokumen_sa_aw")[0];
                /*
                var dtform = FRMsync_doc_sa_aw_draft.getValues(false, false, false, true);
                var popup = Ext.ComponentQuery.query("popup_dokumen_sa_aw")[0];
                var GRIDinvoice_header = Ext.ComponentQuery.query("FRMsync_doc_sa_aw_draft grid[pid=GRIDinvoice_header]")[0];
                var GRIDinvoice_item = Ext.ComponentQuery.query("FRMsync_doc_sa_aw_draft grid[pid=GRIDinvoice_item]")[0];*/
                FRMsync_doc_sa_aw_draft.getForm().setValues({
                  DELIVERY_NO: vdt.DELIVERY_NO,
                  DELIVERY_DATE: vdt.DELIVERY_DATE,
                  ETDPEMI: vdt.DELIVERY_DATE,
                  CUSTOMER_CODE: vdt.CUSTOMER_CODE,
                  CUSTOMER_NAME: vdt.CUSTOMER_NAME,
                });
                //GRIDinvoice_header.getStore().removeAll();

                //vdt.BC_TYPE = dtform.BC_TYPE;
                /*
                 var params = Ext.encode({
                   method: "process_data",
                   vmodule: "show_invoice",
                   vheader: Ext.encode(vdt),
                   vdetail: "",
                 });
                 var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_sa_aw/sync_doc_sa_aw", params, "POST", me.var_global.jwt);
                 hasil.then(function (content) {
                   var val = Ext.decode(content, true);
                   if (val.success === "true") {
                     var VJSON_INVOICE = Ext.decode(val.JSON_INVOICE, true);
                     var VJSON_ITEM = Ext.decode(val.JSON_ITEM, true);
                     COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
                     popup.close();
                     GRIDinvoice_header.getStore().load();
                     GRIDinvoice_item.getStore().load();
                   } else {
                     COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 3000 });
                   }
                 }, this);
                 */
                popup.close();
              },
            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_dokumen_sa_aw", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
});
