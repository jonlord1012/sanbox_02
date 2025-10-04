Ext.define("TDK.INVENTORY_AW.inv_fg_out_aw.Cinv_fg_out_aw", {
  extend: "Ext.app.ViewController",
  alias: "controller.Cinv_fg_out_aw",
  init: function (view) {
    this.control({
      "inv_fg_out_aw button[pid=btprocess_sync]": { click: this.btprocess_sync_click },
      "inv_fg_out_aw button[pid=btrefresh_main]": { click: this.btrefresh_main_click_with_cbo },
      "inv_fg_out_aw button[pid=btapprove_sa]": { click: this.btbtapprove_sa_click },
      /*"inv_fg_out_aw datefield[name=mainproduction_date]": { change: this.btrefresh_main_click },
      "inv_fg_out_aw combobox[name=CBO_FILTERKEY]": { change: this.btrefresh_main_click },*/

      "FRMinv_fg_out_aw button[pid=btsearch_sa]": { click: this.btsearch_sa_click },
      "FRMinv_fg_out_aw_sync_wms button[pid=btrefresh]": { click: this.btrefresh_click },
      "FRMinv_fg_out_aw_sync_wms datefield[name=production_date]": { change: this.btrefresh_click },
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
      console.log("renderer controller " + this.alias) ;
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btrefresh_main_click_with_cbo: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      /*var CBO_FILTERKEY = Ext.ComponentQuery.query("inv_fg_out_aw combobox[name=CBO_FILTERKEY]")[0];
      CBO_FILTERKEY.getStore().load();*/
      var GRID = Ext.ComponentQuery.query("inv_fg_out_aw GRIDinv_fg_out_aw grid")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btrefresh_main_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var GRID = Ext.ComponentQuery.query("inv_fg_out_aw GRIDinv_fg_out_aw grid")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btprocess_sync_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      COMP.run.getmodulepopup("FRMinv_fg_out_aw_sync_wms", "TDK.INVENTORY_AW.inv_fg_out_aw.FRMinv_fg_out_aw_sync_wms", mainpanel);
    } catch (ex) { 
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btbtapprove_sa_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      COMP.run.getmodulepopup("FRMinv_fg_out_aw", "TDK.INVENTORY_AW.inv_fg_out_aw.FRMinv_fg_out_aw", mainpanel);
    } catch (ex) { 
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsearch_sa_click: function() {
    try {
      
      var me = this;
      /*
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var vdt = grid.getSelectionModel().getSelection()[0].data;
      */
      var popup = Ext.define("TDK.INVENTORY_AW.inv_fg_out_aw.popup_selectSA", {
        extend: "Ext.window.Window",
        alias: "widget.popup_selectSA",
        reference: "popup_selectSA",
        title: "Approve SA :: <b></b>",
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
            pid: "GRIDpopup_selectSA",
            emptyText: "No Matching Records",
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
                url: vconfig.service_api + "inv_fg_out_aw/inv_fg_out_aws",
                extraParams: {
                  method: "list_sa",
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
              { header: "SA_NO", dataIndex: "SA_NO", sortable: true, width: 150, filter: { xtype: "textfield" } },
              { header: "SA_DATE", dataIndex: "SA_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer:"formatDate", },
              { header: "INVOICE_NO", dataIndex: "INVOICE_NO", sortable: true, width: 150, filter: { xtype: "textfield" } },
              { header: "INVOICE_DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer:"formatDate",  },
              { header: "CUST_CODE", dataIndex: "CUST_CODE", sortable: true, width: 80, filter: { xtype: "textfield" } },
              { header: "BC_TYPE", dataIndex: "BC_TYPE", sortable: true, width: 80, filter: { xtype: "textfield" } },
              { header: "NOMOR_AJU", dataIndex: "NOMOR_AJU", sortable: true, width: 180, filter: { xtype: "textfield" } },
              { header: "NOMOR_DAFTAR", dataIndex: "NOMOR_DAFTAR", sortable: true, width: 80, filter: { xtype: "textfield" } },
              { header: "TANGGAL_AJU", dataIndex: "TANGGAL_AJU", sortable: true, width: 80, filter: { xtype: "textfield" } , renderer:"formatDate", },
              { header: "TANGGAL_DAFTAR", dataIndex: "TANGGAL_DAFTAR", sortable: true, width: 80, filter: { xtype: "textfield" }, renderer:"formatDate",  },
            ],
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Total Data {2}",
              emptyMsg: "No topics to display",
            },
            listeners: {
              itemdblclick: function (grid, rec) {
                var FRM = Ext.ComponentQuery.query("FRMinv_fg_out_aw form")[0];
                var dataGrid = Ext.ComponentQuery.query("FRMinv_fg_out_aw grid[pid=GRIDfgout_aw]")[0];
                var me = Ext.ComponentQuery.query("popup_selectSA")[0]; 
                FRM.getForm().setValues({
                  no_sa: rec.data.SA_NO,
                  tgl_sa: moment(rec.data.SA_DATE).format("YYYY-MM-DD"),
                  no_bc: rec.data.NOMOR_DAFTAR,
                  tgl_bc: moment(rec.data.TANGGAL_DAFTAR).format("YYYY-MM-DD"),
                });
                dataGrid.getStore().load();
                dataGrid.getView().refresh();
                //console.log(rec.data); 
                me.close();
              },
            },
          },
        ],
      });
      //popup.destroy();
      COMP.run.getmodulepopup("popup_selectSA", popup, me.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsearch_bc_click: function() {
    try {
      
    } catch (ex) { 
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
      console.log (ex.message); 
    }
  },
  btproses_sync_wms_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.ComponentQuery.query("FRMinv_fg_out_aw_sync_wms")[0];
      var grid_doublecheck = Ext.ComponentQuery.query("FRMinv_fg_out_aw_sync_wms grid[pid=GRIDsync_wms]")[0];

      if (grid_doublecheck.getStore().getDataSource().length < 1) {
        COMP.TipToast.toast("Error", "Data tidak ada", { cls: "danger", delay: 2000 });
        return false;
      }

      var vproddate = Ext.ComponentQuery.query("FRMinv_fg_out_aw_sync_wms datefield[name=production_date]")[0];
      var params = Ext.encode({
        method: "callMySP",
        proddate: moment(vproddate.getValue()).format("YYYY-MM-DD"),
        module: "proses",
      });

      var hasil = COMP.run.getservice(vconfig.service_api + "inv_fg_out_aw/inv_fg_out_aw", params, "POST", localStorage.getItem("ST_NJC_JWT"));
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
          popup.close();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btrefresh_click: function () {
    try {
      var me = this;
      var GRID = Ext.ComponentQuery.query("FRMinv_fg_out_aw_sync_wms grid[pid=GRIDsync_wms]")[0];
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
      var popup = Ext.define("TDK.SYNCHRONIZE.INVENTORY_AW.inv_fg_out_aw.popup_fgout_detail", {
        extend: "Ext.window.Window",
        alias: "widget.popup_fgout_detail",
        reference: "popup_fgout_detail",
        title: "DELIVERY DETAIL  OF :: "  + vdt.DELIVERY_NO, 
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
            pid: "GRIDpopup_fgout_detail",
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
                url: vconfig.service_api + "inv_fg_out_aw/inv_fg_out_aws",
                extraParams: {
                  method: "get_detail_delivery",
                  DELIVERY_NO : vdt.DELIVERY_NO, 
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
              { header: "DELIVERY DATE", dataIndex: "DELIVERY_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "DELIVERY_NO", dataIndex: "DELIVERY_NO", sortable: true, width: 150, filter: { xtype: "textfield" } },
              { header: "SURAT JALAN", dataIndex: "SURAT_JALAN", sortable: true, width: 150, filter: { xtype: "textfield" } },
              { header: "INVOICE NO", dataIndex: "SA_NO", sortable: true, width: 120, filter: { xtype: "textfield" } },
              { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 100, filter: { xtype: "textfield" }},
              { header: "FINISH GOOD", dataIndex: "PART_NO_AW", sortable: true, width: 120, filter: { xtype: "textfield" }},
              { header: "LOT NO", dataIndex: "DELIVERY_LOT_NO", sortable: true, width: 120, filter: { xtype: "textfield" }},
              { header: "MPQ", dataIndex: "STOCK_MPQ", sortable: true, width: 80, renderer: "formatAmount", align: "right", },
              { header: "QTY", dataIndex: "DELIVERY_QTY", sortable: true, width: 80, renderer: "formatAmount", align: "right", } ,
              { header: "UOM", dataIndex: "UOM", sortable: true, width: 80, filter: { xtype: "textfield" } },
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
      COMP.run.getmodulepopup("popup_fgout_detail", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btproses_fgout_aw_click: function (cmp){
    try {
      var me = this;
      //var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var mypopup = Ext.ComponentQuery.query("FRMinv_fg_out_aw")[0]; 
      var FRM = Ext.ComponentQuery.query("FRMinv_fg_out_aw form")[0];
      var MAIN_dtval = FRM.getValues(false, false, false, true);
      var msgFaktur = '';
      var GRID = Ext.ComponentQuery.query("inv_fg_out_aw GRIDinv_fg_out_aw grid")[0];
      
      if (MAIN_dtval.no_sa === "") {
        COMP.TipToast.toast("Error", "Pilih SA yang ingin diproses lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      if (moment(MAIN_dtval.tanggal_surat_jalan).format("YYYY-MM-DD") === "" | moment(MAIN_dtval.tanggal_surat_jalan).format("YYYY-MM-DD") === "Invalid date") {
        COMP.TipToast.toast("Error", "Masukan Tanggal Surat Jalan yang ingin diproses lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      if (MAIN_dtval.no_surat_jalan === "") {
        COMP.TipToast.toast("Error", "Masukan Nomor Surat Jalan lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      if (MAIN_dtval.no_faktur === "") {
        msgFaktur = "<li> No Faktur Kosong, apakah anda yakin ? </li>";
        //COMP.TipToast.toast("Error", "Masukan Nomor Surat Jalan lebih dulu", { cls: "danger", delay: 2000 });
        //return false;
      }

      Ext.MessageBox.confirm(
        "Konfirmasi Approve SA : " + MAIN_dtval.no_sa,
        "<b>Approve SA: </b>" +
          //
          "Data akan diproses seusai Nomor Aju dan Nomor Daftar" +
          "<ol>" + msgFaktur + 
          "<li>Invoice yang akan diproses: " +
          MAIN_dtval.no_sa +
          "</li>" +
          "</ol>",
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "approve_fg_out",
              module: "PROSES",
              sa_no: MAIN_dtval.no_sa,
              no_surat_jalan : MAIN_dtval.no_surat_jalan,
              tgl_surat_jalan : moment(MAIN_dtval.tanggal_surat_jalan).format("YYYY-MM-DD"),
              no_faktur : MAIN_dtval.no_faktur, 
              tgl_faktur :  moment(MAIN_dtval.tanggal_faktur).format("YYYY-MM-DD"), 
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "inv_fg_out_aw/inv_fg_out_aw", params, "POST",me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              if (val.success === "true") {      
                mypopup.close();
                //GRID.getStore().load();
                me.btrefresh_main_click();
               // console.log (mypopup);
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
              } else {
                GRID.getStore().load();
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
  }
});
