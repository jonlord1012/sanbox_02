Ext.define("TDK.SYNCHRONIZE.sync_doc_sa.Csync_doc_sa", {
  extend: "Ext.app.ViewController",
  alias: "controller.Csync_doc_sa",
  init: function (view) {
    this.control({
      "sync_doc_sa combobox[name=CBO_FILTERKEY]": { change: this.btrefresh_click },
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
  formatQty: function (value) {
    var text = Ext.util.Format.number(value, "0,000/i");
    return text;
  },
  formatQty2: function (value) {
    var text = Ext.util.Format.number(value, "0,000.00/i");
    return text;
  },
  renderpage: function () {
    try {
      console.log("renderer controller sync_doc_sa");
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btrefresh_click: function () {
    try {
      var GRIDsync_doc_sa = Ext.ComponentQuery.query("GRIDsync_doc_sa grid[pid=GRIDsync_doc_sa]")[0];
      GRIDsync_doc_sa.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btdraft_click: function () {
    try {
      var popup = Ext.ComponentQuery.query("TDK.SYNCHRONIZE.sync_doc_sa.FRMsync_doc_sa")[0];
      if (!popup) {
        popup = Ext.create("TDK.SYNCHRONIZE.sync_doc_sa.FRMsync_doc_sa", {
          controller: "Csync_doc_sa",
        });
      }
      popup.on("show", function () {
        let FRM = Ext.ComponentQuery.query("FRMsync_doc_sa form")[0];
        FRM.getForm().reset();
      });
      popup.show();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btentitas_click: function () {
    try {
      console.log("proses");
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMsync_doc_sa_close: function () {
    try {
      console.log("proses form di close");
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsearch_sa_list_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];

      var popup = new Ext.define("TDK.SYNCHRONIZE.sync_doc_sa.popup_dokumen_sa", {
        extend: "Ext.window.Window",
        alias: "widget.popup_dokumen_sa",
        reference: "popup_dokumen_sa",
        title: "List Vendor/Supplier",
        modal: true,
        closeAction: "destroy",
        centered: true,
        autoScroll: true,
        width: mainpanel.getWidth() * 0.55,
        height: mainpanel.getHeight() * 0.6,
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
              remoteSort: true,
              remoteFilter: true,
              pageSize: 15,
              proxy: {
                type: "ajax",
                disableCaching: false,
                noCache: false,
                headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                actionMethods: { read: "POST" },
                url: vconfig.service_api + "sync_doc_sa/sync_doc_sas",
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
              { header: "SA NO", dataIndex: "SANO", sortable: true, width: 180, filter: { xtype: "textfield" } },
              { header: "SA DATE", dataIndex: "SADATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "QTY INVOICE", dataIndex: "INV_QTY", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "SHIPPING", dataIndex: "SHIPPINGTYPE", sortable: true, width: 60, filter: { xtype: "textfield" } },
              { header: "CUSTOMER", dataIndex: "CUST_CODE", sortable: true, width: 80, filter: { xtype: "textfield" } },
              { header: "INV TYPE", dataIndex: "INV_TYPE", sortable: true, width: 100, filter: { xtype: "textfield" } },
            ],
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Displaying topics {0} - {1} of {2}",
              emptyMsg: "No topics to display",
            },
            listeners: {
              itemdblclick: function (xgrid, rec) {
                try {
                  var FRMsync_doc_sa = Ext.ComponentQuery.query("FRMsync_doc_sa form")[0];
                  var dtform = FRMsync_doc_sa.getValues(false, false, false, true);
                  console.log(dtform);
                  if (dtform.CBO_BCNO === null || dtform.CBO_BCNO === "") {
                    COMP.TipToast.toast("Error", "Input Nomor BC lebih dulu", { cls: "danger", delay: 2000 });
                    return false;
                  }

                  var vdt = rec.data;
                  var popup = Ext.ComponentQuery.query("popup_dokumen_sa")[0];
                  FRMsync_doc_sa.getForm().setValues({
                    DOK_NO: vdt.SANO,
                    DOK_DATE: vdt.SADATE,
                    SA_INVTYPE: vdt.INV_TYPE,
                    SA_INVQTY: vdt.INV_QTY,
                    SA_CUSTOMER: vdt.CUST_CODE,
                  });
                  popup.close();
                  dtform = FRMsync_doc_sa.getValues(false, false, false, true);
                  return me.proses_save_dokumen_draft(dtform);
                } catch (ex) {
                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                }
              },
            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_dokumen_sa", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  proses_save_dokumen_draft: function (dtform) {
    try {
      var me = this;
      var params = Ext.encode({
        method: "process_data",
        vmodule: "",
        vspname: "SP_PAB_SAFG_" + dtform.CBO_BCNO,
        vheader: Ext.encode(dtform),
        vdetail: "",
      });
      var GRID_PAB_HEADER = Ext.ComponentQuery.query("FRMsync_doc_sa grid[pid=GRIDsync_doc_sa_PAB_HEADER]")[0];
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_sa/sync_doc_sa", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true)[0];

        if (val.success === "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
          GRID_PAB_HEADER.getStore().load();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 3000 });
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btedit_dokumen_header_click: function () {
    try {
      var popup = Ext.ComponentQuery.query("TDK.SYNCHRONIZE.sync_doc_sa.FRMsync_doc_sa_header")[0];
      if (!popup) {
        popup = Ext.create("TDK.SYNCHRONIZE.sync_doc_sa.FRMsync_doc_sa_header", {
          controller: "Csync_doc_sa",
        });
      }
      popup.on("show", function () {
        let FRM = Ext.ComponentQuery.query("FRMsync_doc_sa_header form")[0];
        FRM.getForm().reset();
      });
      popup.show();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
});
