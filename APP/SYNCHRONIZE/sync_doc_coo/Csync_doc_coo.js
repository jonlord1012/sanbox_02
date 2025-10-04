Ext.define("TDK.SYNCHRONIZE.sync_doc_coo.Csync_doc_coo", {
  extend: "Ext.app.ViewController",
  alias: "controller.Csync_doc_coo",
  init: function (view) {
    this.control({});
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
  btrefresh_click: function () {
    try {
      var GRID = Ext.ComponentQuery.query("GRIDsync_doc_coo grid[pid=GRIDsync_doc_coo]")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsumberdokumen_click: function () {
    try {
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var GRIDsumberdokumen = Ext.create("TDK.SYNCHRONIZE.sync_doc_coo.GRIDsumberdokumen");
      var popup = Ext.create(
        "Ext.window.Window",
        {
          alias: "widget.popup_sumberdokumen",
          reference: "popup_sumberdokumen",
          title: "Menampilkan Data Sumber dokumen",
          modal: true,
          closeAction: "destroy",
          centered: true,
          //y: -110,
          width: mainpanel.getWidth() * 0.95,
          height: mainpanel.getHeight() * 0.9,
          layout: "fit",
          bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
          items: [{ xtype: GRIDsumberdokumen }],
        },
        this
      );
      return popup.show();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btdokumen_draft_click: function () {
    try {
      var popup = Ext.ComponentQuery.query("FRMsync_doc_coo")[0];
      if (!popup) {
        popup = Ext.create("TDK.SYNCHRONIZE.sync_doc_coo.FRMsync_doc_coo");
        popup.on("close", function () {
          try {
            var GRID = Ext.ComponentQuery.query("GRIDsync_doc_coo grid[pid=GRIDsync_doc_coo]")[0];
            GRID.getStore().load();
          } catch (ex) {
            COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
          }
        });
      }
      return popup.show();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btmapping_dokumen_click: function () {
    try {
      var popup = Ext.ComponentQuery.query("FRMsync_doc_coo_mapping")[0];
      if (!popup) {
        popup = Ext.create("TDK.SYNCHRONIZE.sync_doc_coo.FRMsync_doc_coo_mapping", {
          //
        });

        popup.on("close", function () {
          try {
            var GRID = Ext.ComponentQuery.query("GRIDsync_doc_coo grid[pid=GRIDsync_doc_coo]")[0];
            GRID.getStore().load();
          } catch (ex) {
            COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
          }
        });

        popup.show();
      }
      console.log("pembuatan dokumen draft");
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btmapping_item_supplier_click: function (xgrid, rowIndex, colIndex, e, a, rec) {
    try {
      xgrid.getSelectionModel().select(rowIndex);
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.define("TDK.SYNCHRONIZE.sync_doc_coo.popup_supplier", {
        extend: "Ext.window.Window",
        alias: "widget.popup_supplier",
        reference: "popup_supplier",
        title: "Select Supplier",
        modal: true,
        closeAction: "destroy",
        centered: true,
        autoScroll: true,
        width: mainpanel.getWidth() * 0.65,
        height: mainpanel.getHeight() * 0.7,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDpopup_supplier",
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
                url: vconfig.service_api + "mst_pen_supplier/mst_pen_suppliers",
                extraParams: {
                  method: "read_data",
                },
                reader: {
                  type: "json",
                  rootProperty: "Rows",
                  totalProperty: "TotalRows",
                  successProperty: "success",
                },
              },
              listeners: {
                //
              },
            },
            columns: [
              { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "KODE INT", dataIndex: "KODE_INTERNAL" },
              { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "COO", dataIndex: "KODE_COO" },
              { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "MOLT", dataIndex: "KODE_MOLTS" },
              { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "LP", dataIndex: "KODE_LP" },
              { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "KODE NEG", dataIndex: "KODE_NEGARA" },
              { sortable: true, width: 250, filter: { xtype: "textfield" }, header: "NAMA", dataIndex: "NAMA" },
              { sortable: true, width: 300, filter: { xtype: "textfield" }, header: "ALAMAT", dataIndex: "ALAMAT" },
            ],
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Displaying topics {0} - {1} of {2}",
              emptyMsg: "No topics to display",
            },
            listeners: {
              itemdblClick: function (cmp, rec2) {
                return me.popup_supplier_dblclick(xgrid, rec.data, rec2.data);
              },
            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_supplier", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  popup_supplier_dblclick: function (xgrid, rec1, rec2) {
    try {
      var me = this;
      var popup = Ext.ComponentQuery.query("popup_supplier")[0];
      rec1.KODE_INTERNAL = rec2.KODE_INTERNAL;
      var params = Ext.encode({
        method: "mapping_supplier",
        vdata: Ext.encode(rec1),
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_coo/sync_doc_coo", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
          xgrid.getStore().load();
          popup.close();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btmapping_item_part_click: function (xgrid, rowIndex, colIndex, e, a, rec) {
    try {
      xgrid.getSelectionModel().select(rowIndex);
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.define("TDK.SYNCHRONIZE.sync_doc_coo.popup_itempart", {
        extend: "Ext.window.Window",
        alias: "widget.popup_itempart",
        reference: "popup_itempart",
        title: "Select Item/Part Material",
        modal: true,
        closeAction: "destroy",
        centered: true,
        autoScroll: true,
        width: mainpanel.getWidth() * 0.65,
        height: mainpanel.getHeight() * 0.7,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDpopup_itempart",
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
              listeners: {
                //
              },
            },
            columns: [
              { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "PART NO", dataIndex: "PART_NO" },
              { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "PART NAME", dataIndex: "PART_NAME" },
              { sortable: true, width: 250, filter: { xtype: "textfield" }, header: "DESCRIPTION", dataIndex: "DESCRIPTION" },
              { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "NO HS", dataIndex: "NOMOR_HS" },
            ],
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Displaying topics {0} - {1} of {2}",
              emptyMsg: "No topics to display",
            },
            listeners: {
              itemdblClick: function (cmp, rec2) {
                return me.popup_itempart_dblclick(xgrid, rec.data, rec2.data);
              },
            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_itempart", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  popup_itempart_dblclick: function (xgrid, rec1, rec2) {
    try {
      var me = this;
      var popup = Ext.ComponentQuery.query("popup_itempart")[0];
      rec1.PART_NO = rec2.PART_NO;
      var params = Ext.encode({
        method: "mapping_itempart",
        vdata: Ext.encode(rec1),
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_coo/sync_doc_coo", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
          xgrid.getStore().load();
          popup.close();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btmapping_all_click: function (cmp) {
    try {
      var popup = cmp.up().up();
      var GRIDitempart = popup.query("grid[pid=FRMsync_doc_coo_mapping_itempart]")[0];
      var GRIDsupplier = popup.query("grid[pid=FRMsync_doc_coo_mapping_supplier]")[0];
      var me = this;
      var params = Ext.encode({
        method: "mapping_auto",
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_coo/sync_doc_coo", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          GRIDitempart.getStore().load();
          GRIDsupplier.getStore().load();
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btdetail_rows_click: function (xgrid, rowIndex, colIndex, e, a, rec) {
    try {
      xgrid.getSelectionModel().select(rowIndex);
      var me = this;
      var popup = Ext.ComponentQuery.query("FRMsync_doc_coo_tracing")[0];
      if (!popup) {
        popup = Ext.create("TDK.SYNCHRONIZE.sync_doc_coo.FRMsync_doc_coo_tracing", {
          //
        });
        popup.on("close", function () {
          try {
            var GRID = Ext.ComponentQuery.query("GRIDsync_doc_coo grid[pid=GRIDsync_doc_coo]")[0];
            GRID.getStore().load();
          } catch (ex) {
            COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
          }
        });
      }
      return popup.show();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsavedraft_click: function (cmp) {
    try {
      var me = this;
      var popup = cmp.up().up();
      var FRM = popup.query("form")[0];
      var GRIDmain = Ext.ComponentQuery.query("GRIDsync_doc_coo grid[pid=GRIDsync_doc_coo]")[0];
      var vdt = FRM.getValues(false, false, false, true);

      if (vdt.BC_TYPE === null || vdt.BC_TYPE === "") {
        COMP.TipToast.toast("Error", "Pilih dokumen BC lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      if (vdt.KODE_INTERNAL === null || vdt.KODE_INTERNAL === "") {
        COMP.TipToast.toast("Error", "Pilih Vendor/Supplier lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }

      var vdataitem = [];
      var GRIDinvoice = Ext.ComponentQuery.query("FRMsync_doc_coo grid[pid=GRIDinvoice_dokumen_draft]")[0];
      GRIDinvoice.getStore()
        .getDataSource()
        .each(function (rec) {
          vdataitem.push(rec.data);
        });

      var groupBy = function (xs, key) {
        return xs.reduce(function (rv, x) {
          (rv[x[key]] = rv[x[key]] || []).push(x);
          return rv;
        }, {});
      };

      if (vdataitem.length < 1) {
        COMP.TipToast.toast("Error", "Input Invoice lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }

      var GROUP_carabayar = Object.keys(groupBy(vdataitem, "CARA_BAYAR")).length;
      if (GROUP_carabayar > 1) {
        COMP.TipToast.toast("Error", "Cara bayar invoice tidak boleh berbeda", { cls: "danger", delay: 2000 });
        return false;
      }

      Ext.MessageBox.confirm(
        "Konfirmasi",
        "Konfirmasi Pembuatan Draft",
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "process_data",
              module: "",
              vheader: Ext.encode(vdt),
              vdata: Ext.encode(vdataitem),
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_coo/sync_doc_coo", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true)[0];
              if (val.success == "true") {
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
                GRIDmain.getStore().load();
                popup.close();
              } else {
                COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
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
});
