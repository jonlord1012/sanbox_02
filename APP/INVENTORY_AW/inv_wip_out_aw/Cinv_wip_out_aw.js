Ext.define("TDK.INVENTORY_AW.inv_wip_out_aw.Cinv_wip_out_aw", {
  extend: "Ext.app.ViewController",
  alias: "controller.Cinv_wip_out_aw",
  init: function (view) {
    this.control({
      "inv_wip_out_aw button[pid=btreceiving_manual]": { click: this.btnew_click },
      "inv_wip_out_aw button[pid=btreceiving_integrasi]": { click: this.btreceiving_integrasi_click },
      "FRMinv_wip_out_aw button[pid=btsearch]": { click: this.btsearch_click },
      "FRMinv_wip_out_aw combobox[name=CBO_SOURCE]": { change: this.CBO_SOURCE_change },
      "FRMinv_wip_out_aw_pis button[pid=btrefresh]": { click: this.pisbtrefresh_click },
      "FRMinv_wip_out_aw_pis datefield[name=TANGGAL_RCV]": { change: this.pisbtrefresh_click },
      
      "inv_wip_out_aw [pid=btrefresh_main]": { click: this.btrefresh_main_click },

      "FRMout_toscrap_aw button[pid=out_toscrap_btselectpart]": { click: this.out_toscrap_btselectpart },
      "FRMout_toscrap_aw button[pid=FRMout_toscrap_aw_btsave]": { click: this.FRMout_toscrap_aw_btsave_click },

      "FRMout_toselling_aw button[pid=out_toselling_btselectpart]": { click: this.out_toselling_btselectpart },
      "FRMout_toselling_aw button[pid=FRMout_toselling_aw_btsave]": { click: this.FRMout_toselling_aw_btsave_click },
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
  formatqty: function (value) {
    var text = Ext.util.Format.number(value, "0,000.00/i");
    return text;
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
  btrefresh_main_click: function () {
    try {
      var me = this;
      var GRID = Ext.ComponentQuery.query("GRIDinv_wip_out_aw grid[pid=GRIDinv_wip_out_aw]")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  out_to_memo_scrap_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      COMP.run.getmodulepopup("FRMout_toscrap_aw", "TDK.INVENTORY_AW.inv_wip_out_aw.FRMout_toscrap_aw", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  out_to_memo_selling_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      COMP.run.getmodulepopup("FRMout_toselling_aw", "TDK.INVENTORY_AW.inv_wip_out_aw.FRMout_toselling_aw", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  GRIDinv_wip_out_aw_load: function (grid) {
    try {
      var me = this;
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btnew_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];

      COMP.run.getmodulepopup("FRMinv_wip_out_aw", "TDK.INVENTORY_AW.inv_wip_out_aw.FRMinv_wip_out_aw", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btreceiving_integrasi_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      COMP.run.getmodulepopup("FRMinv_wip_out_aw_pis", "TDK.INVENTORY_AW.inv_wip_out_aw.FRMinv_wip_out_aw_pis", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsearch_click: function (btn) {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var FRM_MAIN = Ext.ComponentQuery.query("FRMinv_wip_out_aw form")[0];
      var MAIN_dtval = FRM_MAIN.getValues(false, false, false, true);
      if (MAIN_dtval.CBO_SOURCE === "" || MAIN_dtval.CBO_SOURCE === null) {
        COMP.TipToast.toast("Error", "Pilih Sumber Data lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      var popup = Ext.define("TDK.INVENTORY_AW.inv_wip_out_aw.popup_list_source", {
        extend: "Ext.window.Window",
        alias: "widget.popup_list_source",
        reference: "popup_list_source",
        title: "Search Sumber Data",
        modal: true,
        closeAction: "destroy",
        centered: true,
        autoScroll: true,
        width: mainpanel.getWidth() * 0.85,
        height: mainpanel.getHeight() * 0.7,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDpopup_search",
            emptyText: "No Matching Records",
            plugins: ["filterfield", { ptype: "cellediting", clicksToEdit: 1 }],
            flex: 1,
            height: 200,
            store: {
              autoLoad: true,
              autoSync: false,
              remoteSort: true,
              remoteFilter: true,
              pageSize: 15,
              proxy: {
                type: "ajax",
                disableCaching: false,
                noCache: false,
                headers: { Authorization: "Bearer " + me.var_global.jwt },
                actionMethods: { read: "POST" },
                url: vconfig.service_api + "inv_wip_out_aw/inv_wip_out_aws",
                reader: {
                  type: "json",
                  rootProperty: "Rows",
                  totalProperty: "TotalRows",
                  successProperty: "success",
                },
              },
              listeners: {
                beforeload: function (store, operation, eOpts) {
                  operation.setParams({
                    method: "read_list_source_" + MAIN_dtval.CBO_SOURCE,
                  });
                },
              },
            },
            viewConfig: {
              enableTextSelection: true,
            },
            columns: [
              { xtype: "rownumberer", width: 50 },
              { header: "VENDOR", dataIndex: "VENDOR", sortable: true, width: 65, filter: { xtype: "textfield" } },
              { header: "NAMA", dataIndex: "NAMA_VENDOR", sortable: true, width: 300, filter: { xtype: "textfield" } },
              { header: "INVOICE", dataIndex: "INVOICE_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "NOMOR AJU", dataIndex: "NOMOR_AJU", sortable: true, width: 200, filter: { xtype: "textfield" } },
              { header: "TANGGAL AJU", dataIndex: "TANGGAL_AJU", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "NOMOR DAFTAR", dataIndex: "NOMOR_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "TANGGAL DAFTAR", dataIndex: "TANGGAL_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
            ],
            listeners: {
              itemdblclick: "GRIDpopup_list_source_itemdblclick",
            },
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Displaying topics {0} - {1} of {2}",
              emptyMsg: "No topics to display",
            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_list_source", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  GRIDpopup_list_source_itemdblclick: function (cmp, rec) {
    try {
      var me = this;
      var popup = Ext.ComponentQuery.query("popup_list_source")[0];
      var FRM_MAIN = Ext.ComponentQuery.query("FRMinv_wip_out_aw form")[0];
      var GRID = Ext.ComponentQuery.query("FRMinv_wip_out_aw grid[pid=GRIDFRMinv_wip_out_aw]")[0];
      var MAIN_dtval = FRM_MAIN.getValues(false, false, false, true);
      var params = Ext.encode({
        method: "receiving_select_aju",
        module: MAIN_dtval.CBO_SOURCE,
        nomor_aju: rec.data.NOMOR_AJU,
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "inv_wip_out_aw/inv_wip_out_aw", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success === "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
          var vjsondata = Ext.decode(val.vjson_data);
          var vjsonheader = Ext.decode(val.vjson_header);
          FRM_MAIN.getForm().setValues({
            NOMOR_AJU: vjsonheader.NOMOR_AJU,
            NOMOR_DAFTAR: vjsonheader.NOMOR_DAFTAR,
            TANGGAL_AJU: vjsonheader.TANGGAL_AJU === null ? "" : moment(vjsonheader.TANGGAL_AJU).format("YYYY-MM-DD"),
            TANGGAL_DAFTAR: vjsonheader.TANGGAL_DAFTAR === null ? "" : moment(vjsonheader.TANGGAL_DAFTAR).format("YYYY-MM-DD"),
            SUPPLIER: vjsonheader.NAMA,
            KODE_INTERNAL: vjsonheader.KODE_INTERNAL,
          });
          var vnstore = new Ext.data.Store({
            field: [
              { name: "PART_NO", type: "string" },
              { name: "PART_NAME", type: "string" },
              { name: "PRICE", type: "float" },
              { name: "TOTAL_QTY", type: "float" },
              { name: "RCV_IN", type: "float" },
              { name: "RCV_SISA", type: "float" },
              { name: "RCV_INPUT", type: "float" },
            ],
            data: vjsondata,
          });
          GRID.reconfigure(vnstore);
          popup.close();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 3000 });
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMinv_wip_out_aw_btsave_click: function (btn) {
    try {
      var me = this;
      var popup = Ext.ComponentQuery.query("FRMinv_wip_out_aw")[0];
      var FRM_MAIN = Ext.ComponentQuery.query("FRMinv_wip_out_aw form")[0];
      var MAIN_dtval = FRM_MAIN.getValues(false, false, false, true);
      var GRID = Ext.ComponentQuery.query("FRMinv_wip_out_aw grid[pid=GRIDFRMinv_wip_out_aw]")[0];
      var Vgridvalidation = "";
      var Vgridinput = [];
      GRID.getStore()
        .getDataSource()
        .each(function (record) {
          if (record.data.RCV_INPUT > record.data.RCV_SISA) {
            Vgridvalidation = record.data;
            return false;
          }
          if (record.data.RCV_INPUT > 0) {
            Vgridinput.push(record.data);
          }
        });
      if (Vgridvalidation !== "") {
        COMP.TipToast.toast("Error", "Item/Part " + Vgridvalidation.PART_NO + " kelebihan Qty", { cls: "danger", delay: 2000 });
        return false;
      }

      if (Vgridinput.length < 1) {
        COMP.TipToast.toast("Error", "Input Qty Item/Part Lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }

      if (MAIN_dtval.NAMA === null || MAIN_dtval.NAMA === "") {
        COMP.TipToast.toast("Error", "Supplier tidak ditemukan, silahkan mapping supplier lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }

      if (MAIN_dtval.TANGGAL_RCV === null || MAIN_dtval.TANGGAL_RCV === "") {
        COMP.TipToast.toast("Error", "Input tanggal Receiving lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }

      if (MAIN_dtval.TANGGAL_RCV < MAIN_dtval.TANGGAL_DAFTAR) {
        COMP.TipToast.toast("Error", "Tanggal Receiving tidak bisa lebih kecil dari Tanggal No Daftar", { cls: "danger", delay: 2000 });
        return false;
      }
      MAIN_dtval.TANGGAL_AJU = moment(MAIN_dtval.TANGGAL_AJU).format("YYYY-MM-DD");
      MAIN_dtval.TANGGAL_DAFTAR = moment(MAIN_dtval.TANGGAL_DAFTAR).format("YYYY-MM-DD");
      MAIN_dtval.TANGGAL_RCV = moment(MAIN_dtval.TANGGAL_RCV).format("YYYY-MM-DD");
      Ext.MessageBox.confirm(
        "Konfirmasi",
        "Konfirmasi Receiving Item/Part Material",
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "create_receiving",
              module: MAIN_dtval.CBO_SOURCE,
              header: Ext.encode(MAIN_dtval),
              detail: Ext.encode(Vgridinput),
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "inv_wip_out_aw/inv_wip_out_aw", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              if (val.success === "true") {
                popup.close();
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
              } else {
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
  CBO_SOURCE_change: function (cmp, rec) {
    try {
      var GRID = Ext.ComponentQuery.query("FRMinv_wip_out_aw grid[pid=GRIDFRMinv_wip_out_aw]")[0];
      GRID.getStore().removeAll();
      GRID.getStore().commitChanges();
      var FRM_MAIN = Ext.ComponentQuery.query("FRMinv_wip_out_aw form")[0];
      FRM_MAIN.getForm().setValues({
        NOMOR_AJU: "",
        NOMOR_DAFTAR: "",
        TANGGAL_AJU: "",
        TANGGAL_DAFTAR: "",
        SUPPLIER: "",
        KODE_INTERNAL: "",
      });
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  select_all_item_change: function (cmp, rec) {
    try {
      var GRID = Ext.ComponentQuery.query("FRMinv_wip_out_aw grid[pid=GRIDFRMinv_wip_out_aw]")[0];
      if (rec === false) {
        GRID.getStore()
          .getDataSource()
          .each(function (record) {
            record.set({
              RCV_INPUT: 0,
            });
          });
      }

      if (rec === true) {
        GRID.getStore()
          .getDataSource()
          .each(function (record) {
            if (record.data.RCV_SISA > 0) {
              record.set({
                RCV_INPUT: record.data.RCV_SISA,
              });
            }
          });
      }
      GRID.getStore().commitChanges();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btdetail_rows_click: function (xgrid, rowIndex) {
    try {
      var me = this;
      var vdt = xgrid.getStore().getAt(rowIndex).data;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var load_edit = COMP.run.getmodulepopup("FRMinv_wip_out_aw", "TDK.INVENTORY_AW.inv_wip_out_aw.FRMinv_wip_out_aw", mainpanel);
      if (load_edit) {
        var FRM = Ext.ComponentQuery.query("FRMinv_wip_out_aw")[0];
        me.edit_header(FRM, vdt);
      }
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  edit_header: function (frm, xdtedit) {
    try {
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  pisbtrefresh_click: function () {
    try {
      var GRID = Ext.ComponentQuery.query("FRMinv_wip_out_aw_pis grid[pid=GRIDinv_wip_out_aw_pis]")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  
  out_toscrap_btselectpart: function (cmp) {
    try {
      var FRM = Ext.ComponentQuery.query("FRMout_toscrap_aw form")[0];
      var GRIDitem = Ext.ComponentQuery.query("FRMout_toscrap_aw grid")[0];
      var vdt_form = FRM.getValues(false, false, false, true);
      if (vdt_form.TANGGAL_OUT === null) {
        COMP.TipToast.toast("Error", "Pilih Tanggal Scrap lebih dulu", { cls: "danger", delay: 2000 });
        return;
      }
      vdt_form.TANGGAL_OUT = moment(vdt_form.TANGGAL_OUT).format("YYYY-MM-DD");

      this.popup_itempart(FRM, vdt_form, GRIDitem);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  out_toselling_btselectpart: function () {
    try {
      var FRM = Ext.ComponentQuery.query("FRMout_toselling_aw form")[0];
      var GRIDitem = Ext.ComponentQuery.query("FRMout_toselling_aw grid")[0];
      var vdt_form = FRM.getValues(false, false, false, true);
      if (vdt_form.TANGGAL_OUT === null) {
        COMP.TipToast.toast("Error", "Pilih Tanggal Out Selling lebih dulu", { cls: "danger", delay: 2000 });
        return;
      }
      vdt_form.TANGGAL_OUT = moment(vdt_form.TANGGAL_OUT).format("YYYY-MM-DD");

      this.popup_itempart(FRM, vdt_form, GRIDitem);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  popup_itempart: function (FRM, vdt_form, GRIDitem) {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];

      var popup = Ext.define("TDK.INVENTORY_AW.inv_wip_out_aw.popup_itempart", {
        extend: "Ext.window.Window",
        alias: "widget.popup_itempart",
        reference: "popup_itempart",
        title: "Pilih Item/Part Material",
        modal: true,
        closeAction: "destroy",
        centered: true,
        autoScroll: true,
        width: mainpanel.getWidth() * 0.8,
        height: mainpanel.getHeight() * 0.86,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDpopup_itempart",
            emptyText: "No Matching Records",
            margin: "2 2 2 2",
            flex: 1,
            plugins: [
              "filterfield",
              {
                ptype: "cellediting",
                clicksToEdit: 1,
              },
            ],
            viewConfig: {
              enableTextSelection: true,
            },
            store: {
              autoLoad: true,
              remoteSort: true,
              remoteFilter: true,
              pageSize: 20,
              proxy: {
                type: "ajax",
                disableCaching: false,
                noCache: false,
                headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                actionMethods: { read: "POST" },
                url: vconfig.service_api + "inv_wip_out_aw/inv_wip_out_aws",
                extraParams: {
                  method: "select_itempart_manual",
                  module: "select_itempart_manual",
                  vdate: vdt_form.TANGGAL_OUT,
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
              { xtype: "rownumberer", width: 50 },
              { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "SOURCE", dataIndex: "SUMBER_DATA" },
              { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "INVOICE", dataIndex: "INVOICE_NO" },
              { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "PART NO", dataIndex: "PART_NO" },
              { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "MAPP PART", dataIndex: "MAPP_PARTNO" },
              { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "PART NAME", dataIndex: "PART_NAME" },
              { sortable: true, width: 80, align: "right", renderer: "formatqty", header: "STOCK", dataIndex: "SISA_QTY" },
              { sortable: true, width: 65, filter: { xtype: "textfield" }, header: "BC TYPE", dataIndex: "BC_TYPE" },
              { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "NO AJU", dataIndex: "NOMOR_AJU" },
              { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "TGL AJU", dataIndex: "TANGGAL_AJU" },
              { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "NO DAFTAR", dataIndex: "NOMOR_DAFTAR" },
              { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "TGL DAFTAR", dataIndex: "TANGGAL_DAFTAR" },
            ],
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Displaying topics {0} - {1} of {2}",
              emptyMsg: "No topics to display",
            },
            listeners: {
              itemdblclick: function (cmp, rec) {
                try {
                  var vdt = rec.data;
                  var npopup = Ext.ComponentQuery.query("popup_itempart")[0];
                  var GRIDdata = GRIDitem.getStore()
                    .getDataSource()
                    .items.map(function (record) {
                      return record.getData();
                    });
                  if (GRIDdata.length < 1) {
                    GRIDitem.getStore().add({
                      INVOICE_NO: vdt.INVOICE_NO,
                      MAPP_PARTNO: vdt.MAPP_PARTNO,
                      PART_NO: vdt.PART_NO,
                      PART_NAME: vdt.PART_NAME,
                      SISA_QTY: vdt.SISA_QTY,
                      INPUT_QTY: 0,
                    });
                    GRIDitem.getStore().commitChanges();
                    npopup.close();
                  } else {
                    function findBy(array, conditions) {
                      return array.filter(function (obj) {
                        return conditions.every(function (condition) {
                          var property = condition.property;
                          var value = condition.value;
                          return obj[property] === value;
                        });
                      });
                    }
                    var xfind = [
                      { property: "INVOICE_NO", value: vdt.INVOICE_NO },
                      { property: "MAPP_PARTNO", value: vdt.MAPP_PARTNO },
                    ];

                    var checkFind = findBy(GRIDdata, xfind);
                    if (checkFind.length < 1) {
                      GRIDitem.getStore().add({
                        INVOICE_NO: vdt.INVOICE_NO,
                        MAPP_PARTNO: vdt.MAPP_PARTNO,
                        PART_NO: vdt.PART_NO,
                        PART_NAME: vdt.PART_NAME,
                        SISA_QTY: vdt.SISA_QTY,
                        INPUT_QTY: 0,
                      });
                      GRIDitem.getStore().commitChanges();
                      npopup.close();
                    } else {
                      COMP.TipToast.toast("Error", "Data sudah ada", { cls: "danger", delay: 2000 });
                    }
                  }
                } catch (ex) {
                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                }
              },
            },
          },
        ],
        listeners: {
          afterlayout: function (cmp) {
            try {
              var GRID = cmp.query("grid")[0];
              GRID.getStore().removeAll();
              GRID.getStore().commitChanges();
            } catch (ex) {
              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
            }
          },
        },
      });
      COMP.run.getmodulepopup("popup_select_itempart", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMout_toscrap_aw_btsave_click: function () {
    try {
      var me = this;
      var GRIDmanual = Ext.ComponentQuery.query("FRMout_toscrap_aw grid[pid=GRIDout_toscrap_mt]")[0];
      var popup = Ext.ComponentQuery.query("FRMout_toscrap_aw")[0];
      var GRIDMAIN = Ext.ComponentQuery.query("inv_wip_out_aw GRIDinv_wip_out_aw grid[pid=GRIDinv_wip_out_aw]")[0];

      var check = null;
      GRIDmanual.getStore().each(function (record) {
        if (record.data.SISA_QTY < record.data.INPUT_QTY) {
          check = record.data;
        }
      });
      if (check !== null) {
        COMP.TipToast.toast("Error", "Part : " + check.MAPP_PARTNO + " Qty input melebihi Stock", { cls: "danger", delay: 2000 });
        return false;
      }

      check = null;
      GRIDmanual.getStore().each(function (record) {
        if (record.data.INPUT_QTY === 0) {
          check = record.data;
        }
      });
      if (check !== null) {
        COMP.TipToast.toast("Error", "Part : " + check.MAPP_PARTNO + " Qty tidak boleh 0", { cls: "danger", delay: 2000 });
        return false;
      }
      var FRM = Ext.ComponentQuery.query("FRMout_toscrap_aw form")[0];

      var vdt_form = FRM.getValues(false, false, false, true);
      if (vdt_form.TANGGAL_OUT === null) {
        COMP.TipToast.toast("Error", "Pilih Tanggal Scrap lebih dulu", { cls: "danger", delay: 2000 });
        return;
      }

      if (vdt_form.BAP_DATE === null) {
        COMP.TipToast.toast("Error", "Pilih Tanggal BAP lebih dulu", { cls: "danger", delay: 2000 });
        return;
      }

      vdt_form.TANGGAL_OUT = moment(vdt_form.TANGGAL_OUT).format("YYYY-MM-DD");
      vdt_form.BAP_DATE = moment(vdt_form.BAP_DATE).format("YYYY-MM-DD");

      if (vdt_form.TANGGAL_OUT > moment(new Date()).format("YYYY-MM-DD")) {
        COMP.TipToast.toast("Error", "Tanggal Scrap tidak boleh lebih besar dari hari ini", { cls: "danger", delay: 2000 });
        return;
      }

      if (vdt_form.BAP_DATE > moment(new Date()).format("YYYY-MM-DD")) {
        COMP.TipToast.toast("Error", "Tanggal BAP Scrap tidak boleh lebih besar dari hari ini", { cls: "danger", delay: 2000 });
        return;
      }

      if (vdt_form.OUT_REMARK === "") {
        COMP.TipToast.toast("Error", "Input Remark lebih dulu", { cls: "danger", delay: 2000 });
        return;
      }

      var Vgridinput = [];
      GRIDmanual.getStore()
        .getDataSource()
        .each(function (record) {
          var vrec = record.data;
          Vgridinput.push({
            OUT_DATE: vdt_form.TANGGAL_OUT,
            INVOICE_NO: vrec.INVOICE_NO,
            MAPP_PARTNO: vrec.MAPP_PARTNO,
            PART_NO: vrec.PART_NO,
            QTY: vrec.INPUT_QTY,
            OUT_REMARK: vdt_form.OUT_REMARK,
            BAP_NO: vdt_form.BAP_NO,
            BAP_DATE: vdt_form.BAP_DATE,
          });
        });

      if (Vgridinput.length < 1) {
        COMP.TipToast.toast("Error", "Data tidak ada yang bisa diproses", { cls: "danger", delay: 2000 });
        return false;
      }

      Ext.MessageBox.confirm(
        "Konfirmasi Memo Scrap Tanggal: " + vdt_form.TANGGAL_OUT,
        //
        "<b>Proses Manual: </b>" +
          //
          "<ol>" +
          "<li>Tanggal yang diproses: " +
          vdt_form.TANGGAL_OUT +
          "</li>" +
          "</ol>",

        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "proses_out_manual",
              module: "proses_scrap",
              vdate: vdt_form.TANGGAL_OUT,
              vdata: Ext.encode(Vgridinput),
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "inv_wip_out_aw/inv_wip_out_aw", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              if (val[0].success === "true") {
                //GRID.getStore().load();
                popup.close();
                GRIDMAIN.getStore().load();
                COMP.TipToast.toast("Success", val[0].message, { cls: "success", delay: 3000 });
              } else {
                GRID.getStore().load();
                COMP.TipToast.toast("Error", val[0].message, { cls: "danger", delay: 3000 });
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
  FRMout_toselling_aw_btsave_click: function () {
    try {
      var me = this;
      var GRIDmanual = Ext.ComponentQuery.query("FRMout_toselling_aw grid[pid=GRIDout_toselling_mt]")[0];
      var popup = Ext.ComponentQuery.query("FRMout_toselling_aw")[0];
      var GRIDMAIN = Ext.ComponentQuery.query("inv_wip_out_aw GRIDinv_wip_out_aw grid[pid=GRIDinv_wip_out_aw]")[0];

      var check = null;
      GRIDmanual.getStore().each(function (record) {
        if (record.data.SISA_QTY < record.data.INPUT_QTY) {
          check = record.data;
        }
      });
      if (check !== null) {
        COMP.TipToast.toast("Error", "Part : " + check.MAPP_PARTNO + " Qty input melebihi Stock", { cls: "danger", delay: 2000 });
        return false;
      }

      check = null;
      GRIDmanual.getStore().each(function (record) {
        if (record.data.INPUT_QTY === 0) {
          check = record.data;
        }
      });
      if (check !== null) {
        COMP.TipToast.toast("Error", "Part : " + check.MAPP_PARTNO + " Qty tidak boleh 0", { cls: "danger", delay: 2000 });
        return false;
      }
      var FRM = Ext.ComponentQuery.query("FRMout_toselling_aw form")[0];

      var vdt_form = FRM.getValues(false, false, false, true);
      if (vdt_form.TANGGAL_OUT === null) {
        COMP.TipToast.toast("Error", "Pilih Tanggal Selling lebih dulu", { cls: "danger", delay: 2000 });
        return;
      }

      if (vdt_form.BAP_DATE === null) {
        COMP.TipToast.toast("Error", "Pilih Tanggal BAP lebih dulu", { cls: "danger", delay: 2000 });
        return;
      }

      vdt_form.TANGGAL_OUT = moment(vdt_form.TANGGAL_OUT).format("YYYY-MM-DD");
      vdt_form.BAP_DATE = moment(vdt_form.BAP_DATE).format("YYYY-MM-DD");

      if (vdt_form.TANGGAL_OUT > moment(new Date()).format("YYYY-MM-DD")) {
        COMP.TipToast.toast("Error", "Tanggal Selling tidak boleh lebih besar dari hari ini", { cls: "danger", delay: 2000 });
        return;
      }

      if (vdt_form.BAP_DATE > moment(new Date()).format("YYYY-MM-DD")) {
        COMP.TipToast.toast("Error", "Tanggal BAP Scrap tidak boleh lebih besar dari hari ini", { cls: "danger", delay: 2000 });
        return;
      }

      if (vdt_form.OUT_REMARK === "") {
        COMP.TipToast.toast("Error", "Input Remark lebih dulu", { cls: "danger", delay: 2000 });
        return;
      }

      var Vgridinput = [];
      GRIDmanual.getStore()
        .getDataSource()
        .each(function (record) {
          var vrec = record.data;
          Vgridinput.push({
            OUT_DATE: vdt_form.TANGGAL_OUT,
            INVOICE_NO: vrec.INVOICE_NO,
            MAPP_PARTNO: vrec.MAPP_PARTNO,
            PART_NO: vrec.PART_NO,
            QTY: vrec.INPUT_QTY,
            OUT_REMARK: vdt_form.OUT_REMARK,
            BAP_NO: vdt_form.BAP_NO,
            BAP_DATE: vdt_form.BAP_DATE,
          });
        });

      if (Vgridinput.length < 1) {
        COMP.TipToast.toast("Error", "Data tidak ada yang bisa diproses", { cls: "danger", delay: 2000 });
        return false;
      }

      Ext.MessageBox.confirm(
        "Konfirmasi Memo Selling Tanggal: " + vdt_form.TANGGAL_OUT,
        //
        "<b>Proses Manual: </b>" +
          //
          "<ol>" +
          "<li>Tanggal yang diproses: " +
          vdt_form.TANGGAL_OUT +
          "</li>" +
          "</ol>",

        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "proses_out_manual",
              module: "proses_selling",
              vdate: vdt_form.TANGGAL_OUT,
              vdata: Ext.encode(Vgridinput),
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "inv_wip_out_aw/inv_wip_out_aw", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              if (val[0].success === "true") {
                //GRID.getStore().load();
                popup.close();
                GRIDMAIN.getStore().load();
                COMP.TipToast.toast("Success", val[0].message, { cls: "success", delay: 3000 });
              } else {
                GRID.getStore().load();
                COMP.TipToast.toast("Error", val[0].message, { cls: "danger", delay: 3000 });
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
