Ext.define("TDK.SYNCHRONIZE.sync_doc_out_injection.Csync_doc_out_injection", {
  extend: "Ext.app.ViewController",
  alias: "controller.Csync_doc_out_injection",
  init: function (view) {
    this.control({
      "sync_doc_out_injection button[pid=btrefresh]": { click: this.btrefresh_click },
      " button[pid=btprocess_sync]": { click: this.btprocess_sync_click },
      " button[pid=btpick_invoice]": { click: this.btpick_invoice_click },
      "sync_doc_out_injection button[pid=btprocess_syncaju]": { click: this.btprocess_syncaju_click },
      "sync_doc_out_injection button[pid=btprocess_syncceisa]": { click: this.btprocess_syncceisa_click },
      "sync_doc_out_injection button[pid=btmapping_supplier]": { click: this.btmapping_supplier_click },
      "sync_doc_out_injection button[pid=btmapping_itempart]": { click: this.btmapping_itempart_click },
      "sync_doc_out_injection button[pid=btdokumen_draft]": { click: this.btdokumen_draft_click },
      "FRMsync_doc_out_injection_tracing button[pid=btget_from_ceisa]": { click: this.btget_from_ceisa_click },
      "sync_doc_out_injection button[pid=btViewInvoiceWMS]": { click: this.btViewInvoiceWMS_click },

      "sync_doc_out_injection combobox[name=CBO_FILTERKEY]": { select: this.btrefresh_click },
      "FRMsync_doc_out_injection_pick_sa button[pid=btpick]": { click: this.btpick_click },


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
      var GRID = Ext.ComponentQuery.query("sync_doc_out_injection GRIDsync_doc_out_injection grid[pid=GRIDsync_doc_out_injection]")[0];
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

      COMP.run.getmodulepopup("FRMsync_doc_out_injection_tracing", "TDK.SYNCHRONIZE.sync_doc_out_injection.FRMsync_doc_out_injection_tracing", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMsync_doc_out_injection_load: function (cmp) {
    try {
      var GRID = Ext.ComponentQuery.query("sync_doc_out_injection GRIDsync_doc_out_injection grid[pid=GRIDsync_doc_out_injection]")[0];
      var vdt = GRID.getSelectionModel().getSelection()[0].data;
      cmp.setTitle("Tracing Dokumen No Invoice: " + vdt.INVOICE_NO);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMsync_doc_out_injection_tracing_linkclick: function (cmp, dt) {
    try {
      var vdt = dt.data;
      if (vdt.allowclick !== true) return;
      var vmodulecontrol = vdt.controlname === "" ? vdt.text : vdt.controlname;
      var vmodulename = vdt.modulename === "" ? vmodulecontrol : vdt.modulename;
      var id = vmodulecontrol;
      var cls = "TDK.SYNCHRONIZE.sync_doc_out_injection." + vmodulename + "." + vmodulecontrol;
      var tabs = Ext.ComponentQuery.query("FRMsync_doc_out_injection_tracing tabpanel[pid=toproduction_tabpanel]")[0];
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

  btpick_invoice_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];

      COMP.run.getmodulepopup("FRMsync_doc_out_injection_pick_sa", "TDK.SYNCHRONIZE.sync_doc_out_injection.FRMsync_doc_out_injection_pick_sa", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btpick_click: function () {
    try {
      var me = this;
      var FRM = Ext.ComponentQuery.query("FRMsync_doc_out_injection_pick_sa form")[0];
      var popup = Ext.ComponentQuery.query("FRMsync_doc_out_injection_pick_sa")[0];
      var MAIN_dtval = FRM.getValues(false, false, false, true);
      if (MAIN_dtval.SA_NO === "") {
        COMP.TipToast.toast("Error", "Masukan Nomor Invoice yang ingin di download", { cls: "danger", delay: 2000 });
        return false;
      }
      var params = Ext.encode({
        method: "sync_file_sa",
        module: "aw",
        SANO: MAIN_dtval.SA_NO,
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_out_injection/sync_doc_out_injection", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
          console.log(val.message);
          console.log(popup);
          popup.close();
          me.btrefresh_click();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
          console.log(val.message);
          me.btrefresh_click();
          popup.close();
        }
      }, this);

    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
      console.log(ex.message);
      popup.close();
    }


  },

  btprocess_sync_click: function () {
    try {
      var me = this;
      var params = Ext.encode({
        method: "sync_file",
        module: "aw",
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_out_injection/sync_doc_out_injection", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
          me.btrefresh_click();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
          console.log(val.message);
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
      console.log(ex.message);
    }
  },
  btprocess_syncaju_click: function () {
    try {
      var me = this;
      var params = Ext.encode({
        method: "sync_nomoraju",
        module: "aw",
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_out_injection/sync_doc_out_injection", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
          me.btrefresh_click();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
          console.log(val.message);
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
      console.log(ex.message);
    }
  },

  btprocess_syncceisa_click: function () {
    try {
      var me = this;
      var params = Ext.encode({
        method: "sync_to_ceisa",
        module: "aw",
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_out_injection/sync_doc_out_injection", params, "POST", me.var_global.jwt);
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
      console.log("mapping supplier");
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.ComponentQuery.query("mapping_supplier")[0]; //this.lookupReference('FRMposales');
      if (popup) {
        popup.remove();
      }
      COMP.run.getmodulepopup("mapping_supplier", "TDK.SYNCHRONIZE.sync_doc_out_injection.mapping_supplier.mapping_supplier", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btmapping_itempart_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.ComponentQuery.query("mapping_itempart")[0]; //this.lookupReference('FRMposales');
      if (popup) {
        popup.remove();
      }
      COMP.run.getmodulepopup("mapping_itempart", "TDK.SYNCHRONIZE.sync_doc_out_injection.mapping_itempart.mapping_itempart", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btdokumen_draft_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];

      mainpanel.remove("aw_dokumen_out_draft", true);
      COMP.run.getmodulepopup("aw_dokumen_out_draft", "TDK.SYNCHRONIZE.sync_doc_out_injection.dokumen_draft.dokumen_draft_out", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btget_from_ceisa_click: function () {
    try {
      var me = this;
      var GRID = Ext.ComponentQuery.query("sync_doc_out_injection GRIDsync_doc_out_injection grid[pid=GRIDsync_doc_out_injection]")[0];
      var vdt = GRID.getSelectionModel().getSelection()[0].data;
      var params = Ext.encode({
        method: "sync_get_from_ceisa",
        module: "aw",
        INVOICE_NO: vdt.INVOICE_NO,
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_out_injection/sync_doc_out_injection", params, "POST", me.var_global.jwt);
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
  btViewInvoiceWMS_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var GRIDViewInvoice = Ext.create("TDK.SYNCHRONIZE.sync_doc_out_injection.GRIDsync_doc_out_injection_invoice_wms", {
        store: {
          autoLoad: true,
          remoteSort: true,
          remoteFilter: true,
          //pageSize: 20,
          autoScroll: true,

          fields: [
            { name: "SA_NO", type: "string" },
            { name: "SA_DATE", type: "string" },
            { name: "TANGGAL_KIRIM", type: "string" },
            { name: "CUST_NAME", type: "string" },
            { name: "TOTAL_PALLET", type: "int" },
            { name: "JUMLAH_KEMASAN", type: "int" },
            { name: "FROM_PLB", type: "int" },
          ],
          proxy: {
            type: "ajax",
            disableCaching: false,
            noCache: false,
            headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
            actionMethods: { read: "POST" },
            url: vconfig.service_api + "sync_doc_out_injection/sync_doc_out_injections",
            extraParams: {
              method: "view_invoice_wms",
              module: "aw",
            },
            reader: {
              type: "json",
              rootProperty: "Rows",
              totalProperty: "TotalRows",
              successProperty: "success",
            },
          },
          listeners: {
            itemdblclick: function () {
              console.log("doubleclicked");
            }
            /*
              itemdblclick: function (cmp, rec) {
              xgrid.getSelectionModel().select(rowIndex);
              var popup = Ext.define("NJC.INVENTORY_PLB.sync_doc_out_injection.popup_list_lot", {
                extend: "Ext.window.Window",
                alias: "widget.popup_list_lot",
                reference: "popup_list_lot",
                title: "Lot List of  " + rec.data.SA_NO,
                modal: true,
                closeAction: "destroy",
                centered: true,
                width: mainpanel.getWidth() * 0.8,
                height: mainpanel.getHeight() * 0.7,
                layout: { type: "vbox", pack: "start", align: "stretch" },
                bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
                items: [
                  {
                    xtype: "textfield",
                    pid: "myIndex",
                    fieldLabel: "MAPPING THIS PART: ",
                    value: vdt.KODEBARANG,
                    width: 150,
                    labelWidth: 200,
                    readOnly: true,
                  },
                  {
                    xtype: "grid",
                    pid: "GRIDpopup_list_lot_aw",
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
                        headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT_PLB") },
                        actionMethods: { read: "POST" },
                        url: vconfig.service_api + "mst_item/mst_items",
                        extraParams: {
                          method: "read_in",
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
                      { header: "PARTNO", dataIndex: "PART_NO", sortable: true, width: 120, filter: { xtype: "textfield" } },
                      { header: "PARTNAME", dataIndex: "PART_NAME", sortable: true, width: 120, filter: { xtype: "textfield" } },
                      { header: "DESCRIPTION", dataIndex: "PART_DESCRIPTION", sortable: true, width: 200, filter: { xtype: "textfield" } },
                      { header: "UOM", dataIndex: "PART_UOM", sortable: true, width: 65, filter: { xtype: "textfield" } },
                      { header: "GROUP", dataIndex: "PART_GROUP", sortable: true, width: 200, filter: { xtype: "textfield" } },
                      { header: "ALIAS", dataIndex: "PART_ALIAS", sortable: true, width: 200, filter: { xtype: "textfield" } },
                      { header: "MPQ", dataIndex: "PART_MPQ", sortable: true, width: 200, filter: { xtype: "textfield" } },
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
               COMP.run.getmodulepopup("popup_list_lot", popup, this.getView());
            },
            */
          },
        },
      });

      var popup = Ext.define("TDK.SYNCHRONIZE.sync_doc_out_injection.popup_list_source", {
        extend: "Ext.window.Window",
        alias: "widget.popup_list_source",
        reference: "popup_list_source",
        title: "SA List",
        modal: true,
        closeAction: "destroy",
        centered: true,
        width: mainpanel.getWidth() * 0.85,
        height: mainpanel.getHeight() * 0.7,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [{ xtype: GRIDViewInvoice },],
      });
      //return popup.show();
      COMP.run.getmodulepopup("popup_list_source", popup, this.getView());
      //console.log(GRIDViewInvoice);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btdetail_invoice_click: function (xgrid, rowIndex) {
    var me = this;
    var GRID = Ext.ComponentQuery.query("popup_list_source grid[pid=GRIDsync_doc_out_injection_invoice_wms]")[0];
    //var MAIN_dtval = FRM_MAIN.getValues(false, false, false, true);
    xgrid.getSelectionModel().select(rowIndex);
    var params = Ext.encode({
      method: "get_source_picking",
      SA_NO: rec.data.SA_NO,
      CUST_NAME: rec.data.CUST_NAME,
    });
    console.log(rec.data.SA_NO + "0adfadf");
  },
});
