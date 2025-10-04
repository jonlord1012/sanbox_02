Ext.define("TDK.SYNCHRONIZE.sync_doc_kurir20.GRIDsumberdokumen", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDsumberdokumen",
  pid: "GRIDsumberdokumen",
  emptyText: "No Matching Records",
  autoScroll: true,
  flex: 1,
  store: {
    autoLoad: true,
    remoteSort: true,
    remoteFilter: true,
    pageSize: 25,
    proxy: {
      type: "ajax",
      disableCaching: false,
      noCache: false,
      headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
      actionMethods: { read: "POST" },
      url: vconfig.service_api + "sync_doc_kurir20/sync_doc_kurir20s",
      reader: {
        type: "json",
        rootProperty: "Rows",
        totalProperty: "TotalRows",
        successProperty: "success",
      },
    },
    listeners: {
      beforeload: function (store, operation, eOpts) {
        try {
          operation.setParams({
            method: "read_sumberdokumen",
          });
        } catch (ex) {
          COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
        }
      },
    },
  },
  plugins: [
    "filterfield",
    {
      ptype: "rowwidget",
      pluginId: "rowwidgetPlugin",
      selectRowOnExpand: true,
      widget: {
        xtype: "grid",
        pid: "GRIDsumberdata_detail",
        height: 200,
        store: {
          autoLoad: true,
          remoteSort: false,
          remoteFilter: false,
          pageSize: 0,
          fields: [
            //
          ],
          proxy: {
            type: "ajax",
            disableCaching: false,
            noCache: false,
            headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
            actionMethods: { read: "POST" },
            url: vconfig.service_api + "sync_doc_kurir20/sync_doc_kurir20s",
            reader: {
              type: "json",
              rootProperty: "Rows",
              totalProperty: "TotalRows",
              successProperty: "success",
            },
          },
          listeners: {
            beforeload: function (store, operation, eOpts) {
              try {
                var GRIDmain = Ext.ComponentQuery.query("GRIDsumberdokumen")[0];
                var sm = GRIDmain.getSelectionModel();
                var rs = sm.getSelection()[0].data;
                operation.setParams({
                  method: "read_sumberdokumen_detail",
                  VENDOR: rs.VENDOR,
                  INVOICE_NO: rs.INVOICE_NO,
                });
              } catch (ex) {
                COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
              }
            },
          },
        },
        plugins: ["filterfield"],
        columns: [
          { xtype: "rownumberer", width: 40 },
          { header: "VENDOR", dataIndex: "VENDOR", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "INVOICE_NO", dataIndex: "INVOICE_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "CONTAINER_NO", dataIndex: "CONTAINER_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "INVOICE_DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "ETD_VEBDER", dataIndex: "ETD_VEBDER", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "ETD_PORT", dataIndex: "ETD_PORT", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "ETA_PORT", dataIndex: "ETA_PORT", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "ETA_FACT", dataIndex: "ETA_FACT", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "TRANSPORT_WAY", dataIndex: "TRANSPORT_WAY", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "CARA_BAYAR", dataIndex: "CARA_BAYAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "ONEROUS", dataIndex: "ONEROUS", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "SHIP_FROM", dataIndex: "SHIP_FROM", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "VIA", dataIndex: "VIA", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "SHIP_TO", dataIndex: "SHIP_TO", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "PAY_BY", dataIndex: "PAY_BY", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "SEAL_NO", dataIndex: "SEAL_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "SHIP_NAME", dataIndex: "SHIP_NAME", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "SHIP_COMPANY", dataIndex: "SHIP_COMPANY", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "ORDER_NO", dataIndex: "ORDER_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "ITEM_NUMBER", dataIndex: "ITEM_NUMBER", sortable: true, width: 100, filter: { xtype: "textfield" }, tdCls: "fieldinput" },
          { header: "DESCRIPTION", dataIndex: "DESCRIPTION", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "ARRIV_PLAN_NUMBER", dataIndex: "ARRIV_PLAN_NUMBER", sortable: true, width: 100, filter: { xtype: "textfield" }, tdCls: "fieldinput" },
          { header: "UOM", dataIndex: "UOM", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "PRICE", dataIndex: "PRICE", sortable: true, width: 100, filter: { xtype: "textfield" }, tdCls: "fieldinput" },
          { header: "CURRENT_MONEY", dataIndex: "CURRENT_MONEY", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "CTN_NO_PREFIX", dataIndex: "CTN_NO_PREFIX", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "CTN_NO_FROM", dataIndex: "CTN_NO_FROM", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "CTN_NO_TO", dataIndex: "CTN_NO_TO", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "CTN_QUANTITY", dataIndex: "CTN_QUANTITY", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "PACKING_QTY", dataIndex: "PACKING_QTY", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "NET_WEIGHT", dataIndex: "NET_WEIGHT", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "GROSS_WEIGHT", dataIndex: "GROSS_WEIGHT", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "WEIGHT_UOM", dataIndex: "WEIGHT_UOM", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "VOLUME", dataIndex: "VOLUME", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "VOLUME_UOM", dataIndex: "VOLUME_UOM", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "BL_DATE", dataIndex: "BL_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "BL_NO", dataIndex: "BL_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "FREIGHT", dataIndex: "FREIGHT", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "EURO_NO", dataIndex: "EURO_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "PALET_NO", dataIndex: "PALET_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "HS_CODE", dataIndex: "HS_CODE", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "COUNTRY_OF", dataIndex: "COUNTRY_OF", sortable: true, width: 100, filter: { xtype: "textfield" }, tdCls: "fieldinput" },
          { header: "CAUPRI", dataIndex: "CAUPRI", sortable: true, width: 100, filter: { xtype: "textfield" }, tdCls: "fieldinput" },
          { header: "CATAMZ", dataIndex: "CATAMZ", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "CAROUD", dataIndex: "CAROUD", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "AKHIR", dataIndex: "AKHIR", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "MAPP_SUPPLIER", dataIndex: "MAPP_SUPPLIER", sortable: true, width: 100, filter: { xtype: "textfield" } },
          { header: "MAPP_PARTNO", dataIndex: "MAPP_PARTNO", sortable: true, width: 100, filter: { xtype: "textfield" } },
        ],
      },
    },
  ],
  columns: [
    { header: "VENDOR", dataIndex: "VENDOR", sortable: true, width: 100, filter: { xtype: "textfield" } },
    { header: "INVOICE_NO", dataIndex: "INVOICE_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
    { header: "INVOICE_DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
    { header: "TRANSPORT_WAY", dataIndex: "TRANSPORT_WAY", sortable: true, width: 100, filter: { xtype: "textfield" } },
    { header: "CARA_BAYAR", dataIndex: "CARA_BAYAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
    { header: "CURRENT_MONEY", dataIndex: "CURRENT_MONEY", sortable: true, width: 100, filter: { xtype: "textfield" } },
    { header: "MAPP_SUPPLIER", dataIndex: "MAPP_SUPPLIER", sortable: true, width: 100, filter: { xtype: "textfield" } },
    { header: "NAMA SUPPLIER", dataIndex: "NAMA", sortable: true, flex: 1, filter: { xtype: "textfield" } },
    { header: "BC TYPE", dataIndex: "BC_TYPE", sortable: true, width: 70, filter: { xtype: "textfield" } },
    {
      xtype: "actioncolumn",
      width: 35,
      align: "center",
      menuDisabled: true,
      sortable: false,
      items: [
        {
          icon: vconfig.getstyle + "icon/delete.ico",
          tooltip: "Cancel Dokumen",
          handler: function (xgrid, rowIndex, colIndex, e, a, rec) {
            try {
              xgrid.getSelectionModel().select(rowIndex);
              var vdt = rec.data;
              console.log(vdt);
              if (vdt.BC_TYPE !== null || vdt.BC_TYPE === "") {
                COMP.TipToast.toast("Error", "Dokumen tidak bisa dihapus ", { cls: "danger", delay: 2000 });
                return false;
              }
              Ext.MessageBox.confirm(
                "Konfirmasi",
                "Konfirmasi Hapus Sumber Data , Invoice No : " + vdt.INVOICE_NO,
                function (button) {
                  if (button === "yes") {
                    var params = Ext.encode({
                      method: "hapus_sumberdata",
                      vdata: Ext.encode(vdt),
                    });
                    var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_kurir20/sync_doc_kurir20", params, "POST", localStorage.getItem("ST_NJC_JWT"));
                    hasil.then(function (content) {
                      var val = Ext.decode(content, true)[0];
                      if (val.success == "true") {
                        COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
                        xgrid.getStore().load();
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
        },
      ],
    },
  ],
  bbar: {
    xtype: "pagingtoolbar",
    displayInfo: true,
    displayMsg: "Displaying topics {0} - {1} of {2}",
    emptyMsg: "No topics to display",
  },
  tbar: [
    { xtype: "tbspacer", width: 10 },
    {
      xtype: "button",
      pid: "btsync_sumberdata",
      text: "Synchronize Sumber Data",
      icon: vconfig.getstyle + "icon/update.ico",
      tooltip: "Synchronize Sumber Data",
      cls: "fontblack-button",
      handler: function () {
        try {
          var me = this;
          var GRIDsumberdokumen = me.up("grid[pid=GRIDsumberdokumen]");

          var params = Ext.encode({
            method: "process_upload",
            module: "",
            VINVOICE_NO: "",
          });
          var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_kurir20/sync_doc_kurir20", params, "POST", localStorage.getItem("ST_NJC_JWT"));
          hasil.then(function (content) {
            var val = Ext.decode(content, true)[0];
            if (val.success == "true") {
              COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
              GRIDsumberdokumen.getStore().load();
            } else {
              COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
            }
          }, this);
        } catch (ex) {
          COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
        }
      },
    },
    {
      xtype: "button",
      pid: "btlog_sumberdata",
      hidden: true,
      text: "Log Sumber Data",
      icon: vconfig.getstyle + "icon/database.ico",
      tooltip: "Log Sumber Data",
      cls: "fontblack-button",
      handler: function () {
        //
      },
    },
  ],
});
