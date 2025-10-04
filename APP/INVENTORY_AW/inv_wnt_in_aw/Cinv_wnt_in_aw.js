Ext.define("TDK.INVENTORY_AW.inv_wnt_in_aw.Cinv_wnt_in_aw", {
  extend: "Ext.app.ViewController",
  alias: "controller.Cinv_wnt_in_aw",
  init: function (view) {
    this.control({
      "inv_wnt_in_aw button[pid=btreceiving_manual]": { click: this.btnew_click },
      "inv_wnt_in_aw button[pid=btreceiving_integrasi]": { click: this.btreceiving_integrasi_click },
      "inv_wnt_in_aw button[pid=btrefresh_main]": { click: this.btrefresh_main_click },
      "inv_wnt_in_aw button[pid=btreceiving_invoice]": { click: this.btreceiving_invoice_click },


      "FRMinv_wnt_in_aw button[pid=btsearch_invoice]": { click: this.btsearch_invoice_click },
      "FRMinv_wnt_in_aw button[pid=btsave]": { click: this.FRMinv_wnt_in_aw_btsave_click },
      //"FRMinv_wnt_in_aw combobox[name=CBO_SOURCE]": { change: this.CBO_SOURCE_change },
      "FRMinv_wnt_in_aw_pis button[pid=pisbtprocess_synchronize]": { click: this.pisbtprocess_synchronize_click },
      "FRMinv_wnt_in_aw_pis datefield[name=TANGGAL_RCV]": { change: this.pisbtrefresh_click },

      "FRMInv_wnt_in_by_invoice button[pid=biccbtfind_invoice]": { click: this.NOMOR_INVOICE_change },
      "FRMInv_wnt_in_by_invoice button[pid=biccbtprocess_by_invoice]": { click: this.biccbtprocess_by_invoice_click },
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
  test_click: function () {
    console.log('clicked button biccbtfind_invoice ');
  },
  nullValue: function (value, metaData) {
    if (value === null || value === '' || value === undefined || (typeof value === 'string' && value.trim() === '') || value === '&nbsp;') {
      metaData.tdCls = 'null-highlight-cell';
      return value
    }
    return value;
  },
  formatDate: function (value) {
    var text = Ext.util.Format.date(value, "Y-m-d");
    return text;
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
  GRIDinv_wnt_in_aw_load: function (grid) {
    try {
      var me = this;
      grid.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btrefresh_main_click: function () {
    try {
      var me = this;
      var GRID = Ext.ComponentQuery.query("inv_wnt_in_aw GRIDinv_wnt_in_aw grid[pid=GRIDinv_wnt_in_aw]")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btnew_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];

      COMP.run.getmodulepopup("FRMinv_wnt_in_aw", "TDK.INVENTORY_AW.inv_wnt_in_aw.FRMinv_wnt_in_aw", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btreceiving_integrasi_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      COMP.run.getmodulepopup("FRMinv_wnt_in_aw_pis", "TDK.INVENTORY_AW.inv_wnt_in_aw.FRMinv_wnt_in_aw_pis", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btreceiving_invoice_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      COMP.run.getmodulepopup("FRMInv_wnt_in_by_invoice", "TDK.INVENTORY_AW.inv_wnt_in_aw.FRMInv_wnt_in_by_invoice", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsearch_click: function (btn) {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var FRM_MAIN = Ext.ComponentQuery.query("FRMinv_wnt_in_aw form")[0];
      var MAIN_dtval = FRM_MAIN.getValues(false, false, false, true);
      if (MAIN_dtval.CBO_SOURCE === "" || MAIN_dtval.CBO_SOURCE === null) {
        COMP.TipToast.toast("Error", "Pilih Sumber Data lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      var popup = Ext.define("TDK.INVENTORY_AW.inv_wnt_in_aw.popup_list_source", {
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
                url: vconfig.service_api + "inv_wnt_in_aw/inv_wnt_in_aws",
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
              { header: "NAMA", dataIndex: "NAMA", sortable: true, width: 300, filter: { xtype: "textfield" } },
              { header: "INVOICE", dataIndex: "INVOICE_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "BC TYPE", dataIndex: "BC_TYPE", sortable: true, width: 65, filter: { xtype: "textfield" } },
              { header: "NOMOR AJU", dataIndex: "NOMOR_AJU", sortable: true, width: 200, filter: { xtype: "textfield" } },
              { header: "TANGGAL AJU", dataIndex: "TANGGAL_AJU", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "NOMOR DAFTAR", dataIndex: "NOMOR_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "TANGGAL DAFTAR", dataIndex: "TANGGAL_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
            ],
            listeners: {
              itemdblclick: "GRIDpopup_list_source_itemdblclick",
            },
            bbar: {
              xtype: "toolbar",
              height: 30,
              dock: "top",
              // other options....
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
      var FRM_MAIN = Ext.ComponentQuery.query("FRMinv_wnt_in_aw form")[0];
      var GRID = Ext.ComponentQuery.query("FRMinv_wnt_in_aw grid[pid=GRIDFRMinv_wnt_in_aw]")[0];
      var MAIN_dtval = FRM_MAIN.getValues(false, false, false, true);
      var params = Ext.encode({
        method: "receiving_select_aju",
        module: MAIN_dtval.CBO_SOURCE,
        nomor_aju: rec.data.NOMOR_AJU,
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "inv_wnt_in_aw/inv_wnt_in_aw", params, "POST", me.var_global.jwt);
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
            BC_TYPE: vjsonheader.BC_TYPE,
          });
          var vnstore = new Ext.data.Store({
            field: [
              { name: "INVOICE_NO", type: "string" },
              { name: "PART_NO", type: "string" },
              { name: "PART_NAME", type: "string" },
              { name: "INPUT_QTY", type: "float" },
              { name: "TOTAL_QTY", type: "float" },
              { name: "RECEIPT_QTY", type: "float" },
              { name: "SISA_QTY", type: "float" },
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
  FRMinv_wnt_in_aw_btsave_click: function (btn) {
    try {
      var me = this;
      var popup = Ext.ComponentQuery.query("FRMinv_wnt_in_aw")[0];
      var FRM_MAIN = Ext.ComponentQuery.query("FRMinv_wnt_in_aw form")[0];
      var MAIN_dtval = FRM_MAIN.getValues(false, false, false, true);
      var GRIDinv_wnt_in = Ext.ComponentQuery.query("inv_wnt_in_aw grid[pid=GRIDinv_wnt_in_aw]")[0];
      var GRID = Ext.ComponentQuery.query("FRMinv_wnt_in_aw grid[pid=GRIDFRMinv_wnt_in_aw]")[0];
      var Vgridvalidation = "";
      var Vgridinput = [];
      GRID.getStore()
        .getDataSource()
        .each(function (record) {
          if (record.data.INPUT_QTY >= 0) {
            Vgridinput.push(record.data);
          }
          if (MAIN_dtval.RECEIPT_NO != null || MAIN_dtval.RECEIPT_NO != "") {
            Vgridinput.push(record.data);
          }

        });

      if (Vgridinput.length < 1) {
        COMP.TipToast.toast("Error", "Input Qty Item/Part Lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }

      if (MAIN_dtval.NOMOR_AJU === null || MAIN_dtval.NOMOR_AJU === "") {
        COMP.TipToast.toast("Error", "Documen BC tidak ditemukan, silahkan lengkapi Proses BC lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      if (MAIN_dtval.NOMOR_DAFTAR === null || MAIN_dtval.NOMOR_DAFTAR === "") {
        COMP.TipToast.toast("Error", "Documen BC belum terdaftar, silahkan lengkapi Proses BC lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      if (MAIN_dtval.NAMA === null || MAIN_dtval.NAMA === "") {
        COMP.TipToast.toast("Error", "Supplier tidak ditemukan, silahkan mapping supplier lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }

      if (MAIN_dtval.RECEIPT_DATE === null || MAIN_dtval.RECEIPT_DATE === "") {
        COMP.TipToast.toast("Error", "Input tanggal Receiving lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }

      if (MAIN_dtval.RECEIPT_DATE < MAIN_dtval.TANGGAL_DAFTAR) {
        COMP.TipToast.toast("Error", "Tanggal Receiving tidak bisa lebih kecil dari Tanggal No Daftar", { cls: "danger", delay: 2000 });
        return false;
      }

      MAIN_dtval.TANGGAL_AJU = moment(MAIN_dtval.TANGGAL_AJU).format("YYYY-MM-DD");
      MAIN_dtval.TANGGAL_DAFTAR = moment(MAIN_dtval.TANGGAL_DAFTAR).format("YYYY-MM-DD");
      MAIN_dtval.RECEIPT_DATE = moment(MAIN_dtval.RECEIPT_DATE).format("YYYY-MM-DD");

      var vmodule = "receive";
      if (MAIN_dtval.RECEIPT_NO != null || MAIN_dtval.RECEIPT_NO != "") {
        vmodule = "update";
      }

      Ext.MessageBox.confirm(
        "Konfirmasi",
        "Konfirmasi Receiving Item/Part Material",
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "SP_AW_TRN_WNT_IN_MANUAL",
              modul: vmodule,
              VDATA_HEADER: Ext.encode(MAIN_dtval),
              VDATA_DETAIL: Ext.encode(Vgridinput),
              VINVOICE_NO: MAIN_dtval.INVOICE_NO,
              VRECEIPT_DATE: MAIN_dtval.RECEIPT_DATE,
              VRECEIPT_NO: MAIN_dtval.RECEIPT_NO,

            });
            var hasil = COMP.run.getservice(vconfig.service_api + "inv_wnt_in_aw/inv_wnt_in_aw", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              if (val.success === "true") {
                GRIDinv_wnt_in.getStore().load();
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
  NOMOR_INVOICE_change: function (cmp, rec) {
    try {
      var me = this;
      var GRID = Ext.ComponentQuery.query("FRMInv_wnt_in_by_invoice grid[pid=GRIDinv_wnt_in_by_invoice]")[0];

      //console.log(GRID);
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  CBO_SOURCE_change: function (cmp, rec) {
    try {
      var GRID = Ext.ComponentQuery.query("FRMinv_wnt_in_aw grid[pid=GRIDFRMinv_wnt_in_aw]")[0];
      GRID.getStore().removeAll();
      GRID.getStore().commitChanges();
      var FRM_MAIN = Ext.ComponentQuery.query("FRMinv_wnt_in_aw form")[0];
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
  btdetail_rows_click: function (xgrid, rowIndex) {
    try {
      var data = xgrid.getStore().getAt(rowIndex).data;
      var popup = Ext.create("TDK.INVENTORY_AW.inv_wnt_in_aw.FRMinv_wnt_in_aw", {});
      var FRM = popup.query("form")[0];
      var GRIDFRMinv_wnt_in_aw = popup.query("grid[pid=GRIDFRMinv_wnt_in_aw]")[0];
      //console.log(data);
      FRM.getForm().setValues({
        NOMOR_AJU: data.NOMOR_AJU,
        TANGGAL_AJU: data.TANGGAL_AJU,
        NOMOR_DAFTAR: data.NOMOR_DAFTAR,
        TANGGAL_DAFTAR: data.TANGGAL_DAFTAR,
        BC_TYPE: data.BC_TYPE,
        VP_NO: data.VP_NO,
        KODE_INTERNAL: data.SUPPLIER_KODE_INTERNAL,
        INVOICE_NO: data.INVOICE_NO,
        NAMA_VENDOR: data.SUPPLIER_NAME,
        RECEIPT_NO: data.RECEIPT_NO,
        RECEIPT_DATE: data.RECEIPT_DATE,
        POSTINGSTATUS: data.POSTINGSTATUS,
        JENIS_INPUT: data.JENIS_INPUT,
      });

      GRIDFRMinv_wnt_in_aw.getStore().on(
        "beforeload",
        function (store, operation, eOpts) {
          try {
            var dtval = FRM.getValues(false, false, false, true);
            operation.setParams({
              method: "SP_AW_GET_RECEIVING_BICC_WNT_BY_INVOICE",
              vdata: Ext.encode(data),
              INVOICE_NO: data.INVOICE_NO,
            });
          } catch (ex) {
            COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
          }
        },
        this
      );
      GRIDFRMinv_wnt_in_aw.getStore().on(
        "load",
        function (xgrid, rec) {
          FRM.getForm().setValues({
            BPB_NO: xgrid.data.items[0].data.BPB_NO,
            INVOICE_NO: xgrid.data.items[0].data.INVOICE_NO,
            NOMOR_DAFTAR: xgrid.data.items[0].data.NOMOR_DAFTAR,
            TANGGAL_DAFTAR: moment(xgrid.data.items[0].data.TANGGAL_DAFTAR).format("YYYY-MM-DD"),
            TANGGAL_AJU: moment(xgrid.data.items[0].data.TANGGAL_AJU).format("YYYY-MM-DD"),
            NOMOR_AJU: xgrid.data.items[0].data.NOMOR_AJU,
            BC_TYPE: xgrid.data.items[0].data.BC_TYPE,
            VP_NO: xgrid.data.items[0].data.VP_NO,
            KODE_INTERNAL: xgrid.data.items[0].data.SUPPLIER_KODE_INTERNAL,
            NAMA_VENDOR: xgrid.data.items[0].data.SUPPLIER_NAME,
          });
          //console.log(xgrid.data.items[0].data.BPB_NO);
        },
        this
      );
      GRIDFRMinv_wnt_in_aw.getStore().load();


      var btsave = popup.query("button[pid=btsave]")[0];
      //btsave.on("click", this.btsave_click, this);
      var btlock = popup.query("button[pid=btlock]")[0];
      //btlock.on("click", this.btlock_click, this);
      var btcancel = popup.query("button[pid=btcancel]")[0];
      //btcancel.on("click", this.btcancel_click, this);
      var btsearch_invoice = popup.query("button[pid=btsearch_invoice]")[0];
      //btsearch_aju.on("click", this.btsearch_aju_click, this);
      var btauto = GRIDFRMinv_wnt_in_aw.down('toolbar');
      if (data.POSTINGSTATUS === "POSTED") {
        console.log(btsearch_invoice);
        btsave.setDisabled(true);
        btlock.setDisabled(true);
        btcancel.setDisabled(true);
        btsearch_invoice.setDisabled(true);
        GRIDFRMinv_wnt_in_aw.down('toolbar').items.each(function (item) {
          if (item.isButton) { item.disable(); };
        });
      }
      return popup.show();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  edit_header: function (frm, xdtedit) {
    try {
      var FRMMain = frm;
      var FRM = FRM_MAIN.query("from")[0];

    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  pisbtrefresh_click: function () {
    try {
      var GRID = Ext.ComponentQuery.query("FRMinv_wnt_in_aw_pis grid[pid=GRIDinv_wnt_in_aw_pis]")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  pisbtprocess_synchronize_click: function () {
    try {
      var me = this;
      var vrcvdate = Ext.ComponentQuery.query("FRMinv_wnt_in_aw_pis datefield[name=TANGGAL_RCV] ")[0];
      var GRID = Ext.ComponentQuery.query("FRMinv_wnt_in_aw_pis grid[pid=GRIDinv_wnt_in_aw_pis]")[0];
      var popup = Ext.ComponentQuery.query("FRMinv_wnt_in_aw_pis")[0];
      if (GRID.getStore().getDataSource().length === 0) {
        COMP.TipToast.toast("Error", "Data Receipt tidak ada", { cls: "danger", delay: 2000 });
        return false;
      }

      Ext.MessageBox.confirm(
        "Konfirmasi Synchronize Data Receiving Tanggal: " + moment(vrcvdate.getValue()).format("YYYY-MM-DD"),
        //
        "<b>Proses Sinkronisasi: </b>" +
        //
        "<ol>" +
        "<li>Tanggal yang diproses: " +
        moment(vrcvdate.getValue()).format("YYYY-MM-DD") +
        "</li>" +
        "<li>Hanya Invoice  yang sudah mendapatkan Nomor Aju + Nomor Daftar</li>" +
        "<li>Hanya Part dan Qty yang sesuai dengan Dokumen BC </li>" +
        "</ol>",

        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "proses_synchronize_pis",
              RECEIPT_DATE: moment(vrcvdate.getValue()).format("YYYY-MM-DD"),
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "inv_wnt_in_aw/inv_wnt_in_aw", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              if (val.success === "true") {
                popup.close();
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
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
  biccbtprocess_by_invoice_click: function () {
    try {
      var me = this;
      var VNOMOR_INVOICE = Ext.ComponentQuery.query("FRMInv_wnt_in_by_invoice textfield[name=NOMOR_INVOICE] ")[0];
      var GRID = Ext.ComponentQuery.query("FRMInv_wnt_in_by_invoice grid[pid=GRIDinv_wnt_in_by_invoice]")[0];
      var popup = Ext.ComponentQuery.query("FRMInv_wnt_in_by_invoice")[0];
      if (GRID.getStore().getDataSource().length === 0) {
        COMP.TipToast.toast("Error", "Data Receipt tidak ada", { cls: "danger", delay: 2000 });
        return false;
      }

      Ext.MessageBox.confirm(
        "Konfirmasi Synchronize NOMOR INVOICE: " + VNOMOR_INVOICE,
        //
        "<b>Proses Sinkronisasi: </b>" +
        //
        "<ol>" +
        "<li>NOMOR INVOICE yang diproses: " +
        VNOMOR_INVOICE +
        "</li>" +
        "<li>Hanya Invoice  yang sudah mendapatkan Nomor Aju + Nomor Daftar</li>" +
        "<li>Hanya Part dan Qty yang sesuai dengan Dokumen BC </li>" +
        "</ol>",

        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "proses_synchronize_pis",
              RECEIPT_DATE: moment(vrcvdate.getValue()).format("YYYY-MM-DD"),
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "inv_wnt_in_aw/inv_wnt_in_aw", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              if (val.success === "true") {
                popup.close();
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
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
  btsearch_invoice_click: function (btn) {
    try {
      var FRMmain = btn.up("window");
      //var FRM = FRMmain.query("form")[0];
      var FRM = Ext.ComponentQuery.query("FRMinv_wnt_in_aw form")[0];

      var GRIDFRMinv_wnt_in_aw = FRMmain.query("grid[pid=GRIDFRMinv_wnt_in_aw]")[0];
      var popup = Ext.create("TDK.INVENTORY_AW.inv_wnt_in_aw.FRMinv_wnt_in_aw_list_bpb", {});
      var GRIDinv_wnt_in_aw_list_bpb = popup.query("grid[pid=GRIDinv_wnt_in_aw_list_bpb]")[0];

      GRIDinv_wnt_in_aw_list_bpb.on(
        "itemdblclick",
        function (xgrid, rec) {
          FRM.getForm().setValues({
            BPB_NO: rec.data.NO_BPB,
            INVOICE_NO: rec.data.INVOICE_NO,
            NOMOR_DAFTAR: rec.data.NOMOR_DAFTAR,
            TANGGAL_DAFTAR: rec.data.TANGGAL_DAFTAR,
            BC_TYPE: rec.data.BC_TYPE,
            VP_NO: rec.data.VP_NO,
            KODE_INTERNAL: rec.data.CODE_SUPPLIER,
            NAMA_VENDOR: rec.data.SUPPLIER,
          });
          GRIDFRMinv_wnt_in_aw.getStore().load();
          return popup.close();
        },
        this
      );
      GRIDFRMinv_wnt_in_aw.getStore().on(
        "beforeload",
        function (store, operation, eOpts) {
          try {
            var dtval = FRM.getValues(false, false, false, true);
            operation.setParams({
              method: "SP_AW_GET_RECEIVING_BICC_WNT_BY_INVOICE",
              vdata: Ext.encode(dtval),
              INVOICE_NO: dtval.INVOICE_NO,
            });
          } catch (ex) {
            COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
          }
        },
        this
      );
      GRIDFRMinv_wnt_in_aw.getStore().on(
        "load",
        function (xgrid, rec) {

          FRM.getForm().setValues({
            BPB_NO: xgrid.data.items[0].data.BPB_NO,
            INVOICE_NO: xgrid.data.items[0].data.INVOICE_NO,
            NOMOR_DAFTAR: xgrid.data.items[0].data.NOMOR_DAFTAR,
            TANGGAL_DAFTAR: moment(xgrid.data.items[0].data.TANGGAL_DAFTAR).format("YYYY-MM-DD"),
            TANGGAL_AJU: moment(xgrid.data.items[0].data.TANGGAL_AJU).format("YYYY-MM-DD"),
            NOMOR_AJU: xgrid.data.items[0].data.NOMOR_AJU,
            BC_TYPE: xgrid.data.items[0].data.BC_TYPE,
            VP_NO: xgrid.data.items[0].data.VP_NO,
            KODE_INTERNAL: xgrid.data.items[0].data.SUPPLIER_KODE_INTERNAL,
            NAMA_VENDOR: xgrid.data.items[0].data.SUPPLIER_NAME,
          });
          //console.log(xgrid.data.items[0].data.BPB_NO);
        },
        this
      );
      return popup.show();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btlock_click: function (btn) {
    try {
      var me = this;
      var popup = Ext.ComponentQuery.query("FRMinv_wnt_in_aw")[0];
      var FRM_MAIN = Ext.ComponentQuery.query("FRMinv_wnt_in_aw form")[0];
      var GRIDinv_wnt_in = Ext.ComponentQuery.query("inv_wnt_in_aw grid[pid=GRIDinv_wnt_in_aw]")[0];
      var dtval = FRM_MAIN.getValues(false, false, false, true);
      var GRIDFRMinv_wnt_in = Ext.ComponentQuery.query("FRMinv_wnt_in_aw grid[pid=GRIDFRMinv_wnt_in_aw]")[0];

      //var GRIDFRMinv_wnt_in = FRMmain.query("grid[pid=GRIDFRMinv_wnt_in_aw]")[0];
      var dt_gridinput = [];
      GRIDFRMinv_wnt_in.getStore()
        .getDataSource()
        .each(function (record) {
          if (record.data.INPUT_QTY > 0) {
            dt_gridinput.push(record.data);
          }
        });

      Ext.MessageBox.confirm(
        "Konfirmasi",
        "Konfirmasi Kunci Perubahan",
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "SP_AW_TRN_WNT_IN_MANUAL",
              modul: "posting",
              VDATA_HEADER: Ext.encode(dtval),
              VINVOICE_NO: dtval.INVOICE_NO,
              VRECEIPT_DATE: moment(dtval.RECEIPT_DATE).format("YYYY-MM-DD"),
              VDATA_DETAIL: Ext.encode(dt_gridinput),
              VRECEIPT_NO: dtval.RECEIPT_NO,
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "inv_wnt_in_aw/inv_wnt_in_aw", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true)[0];
              if (val.success === "true") {
                GRIDinv_wnt_in.getStore().load();
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
                popup.close();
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
});
