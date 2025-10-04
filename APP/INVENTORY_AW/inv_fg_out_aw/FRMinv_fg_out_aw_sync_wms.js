var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.INVENTORY_AW.inv_fg_out_aw.FRMinv_fg_out_aw_sync_wms", {
  extend: "Ext.window.Window",
  alias: "widget.FRMinv_fg_out_aw_sync_wms",
  reference: "FRMinv_fg_out_aw_sync_wms",
  title: "Synchronize Data WMS",
  modal: true,
  closeAction: "destroy",
  centered: true,
  controller: "Cinv_fg_out_aw",
  //y: -110,
  width: mainpanel.getWidth() * 0.6,
  height: mainpanel.getHeight() * 0.7,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  items: [
    {
      xtype: "grid",
      pid: "GRIDsync_wms",
      emptyText: "No Matching Records",
      autoScroll: true,
      flex: 1,
      plugins: ["filterfield"],
      store: {
        autoLoad: true,
        remoteSort: false,
        remoteFilter: false,
        pageSize: 0,
        proxy: {
          type: "ajax",
          disableCaching: false,
          noCache: false,
          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
          actionMethods: { read: "POST" },
          url: vconfig.service_api + "inv_fg_out_aw/inv_fg_out_aws",
          extraParams: {
            method: "callMySP",
          },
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
              var vproddate = Ext.ComponentQuery.query("FRMinv_fg_out_aw_sync_wms datefield[name=production_date]")[0];
              operation.setParams({
                proddate: moment(vproddate.getValue()).format("YYYY-MM-DD"),
                module: "list",
              });
            } catch (ex) {
              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
            }
          },
        },
      },
      columns: [
        { xtype: "rownumberer", width: 50 },
        { header: "DELIVERY NO", dataIndex: "DELIVERED_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },        
        { header: "NO URUT", dataIndex: "URUT2", sortable: true, width: 60, filter: { xtype: "textfield" } },
        { header: "PART_NAME", dataIndex: "PART_NAME", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "LOT NO", dataIndex: "KODE_LOT", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "MPQ", dataIndex: "MPQ", renderer: "formatAmount", align: "right", sortable: true, width: 80 },
        { header: "QTY", dataIndex: "DELIVERED_QTY", renderer: "formatAmount", align: "right", sortable: true, width: 80 },
        { header: "UOM", dataIndex: "UOM", align: "right", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "PROD DATE", dataIndex: "PROD_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
      ],
      bbar: {
        xtype: "pagingtoolbar",
        displayInfo: true,
        displayMsg: "Displaying topics {0} - {1} of {2}",
        emptyMsg: "No topics to display",
      },
    },
  ],
  dockedItems: [
    {
      xtype: "toolbar",
      dock: "top",
      items: [
        //
        "-",
        { xtype: "datefield", labelWidth: 90, fieldLabel: "Production Date", width: 190, name: "production_date", fieldCls: "fieldinput", format: "Y-m-d", readOnly: false, value: new Date() },
        "-",
        { xtype: "button", pid: "btrefresh", icon: vconfig.getstyle + "icon/update.ico", tooltip: "Refresh Data" },
        "-",
        {
          xtype: "button",
          text: "Proses Data",
          pid: "btproses_sync_wms",
          icon: vconfig.getstyle + "icon/two%20displays.ico",
          tooltip: "Proses Sinkronisasi",
          handler: "btproses_sync_wms_click",
        },
      ],
      // other options....
    },
  ],
});
