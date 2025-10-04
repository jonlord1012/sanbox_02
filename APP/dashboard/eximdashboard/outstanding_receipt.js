Ext.define("TDK.dashboard.eximdashboard.outstanding_receipt", {
  extend: "Ext.form.Panel",
  alias: "widget.outstanding_receipt",
  reference: "outstanding_receipt",
  frame: false,
  border: true,
  autoscroll: true, 
  flex: 1, 
  title : "outstanding_receipt", 
  layout: { type: "vbox", pack: "start", align: "stretch" },
  requires: [],
  fieldDefaults: {
    labelAlign: "left",
    labelWidth: 90,
    margin: "0 10 5 0",
  },
  items: [
    {
      xtype: "grid",
      pid: "GRIDoutstanding_receipt",
      emptyText: "No Matching Records",
      flex: 1,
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
          url: vconfig.service_api + "dashboard/dashboards",
          extraParams: {
            method: "outstanding_receipt",
            module: "dashboard",
          },
          reader: {
            type: "json",
            rootProperty: "Rows",
            totalProperty: "TotalRows",
            successProperty: "success",
          },
        },
        listeners: {
        },
      },

      plugins: ["filterfield"],
      viewConfig: {
        enableTextSelection: true,
		getRowClass: function (record) {
          if (record.get("DOWNLOADED") === 'NOT-DOWNLOADED' || record.get("DOWNLOADED") === '') {
            return "gridrow-red";
          }
          if (record.get("NOMOR_DAFTAR") === null || record.get("NOMOR_DAFTAR") === '') {
            return "gridrow-lowred";
          }
        },
      },
      columns: [
        { xtype: "rownumberer", width: 50 },
        { header: "ID", dataIndex: "ID", sortable: true, width: 150, filter: { xtype: "textfield" }, hidden: true },
        { header: "INVOICE NO", dataIndex: "INVOICE_NO", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "INVOICE DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate"  },
		{ header: "PART CODE", dataIndex: "PART_CODE", sortable: true, width: 110, filter: { xtype: "textfield" } },
		{ header: "PART NUMBER", dataIndex: "PART_NUMBER", sortable: true, width: 250, filter: { xtype: "textfield" } },
        { header: "SUPPLIER", dataIndex: "VENDOR", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "SUPPLIER", dataIndex: "VENDOR_NAME", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "NOMOR AJU", dataIndex: "NOMOR_AJU", sortable: true, width: 180, filter: { xtype: "textfield" } },
        { header: "TGL AJU", dataIndex: "TANGGAL_AJU", sortable: true, width: 100, filter: { xtype: "textfield" } , renderer: "formatDate" },
        { header: "NOMOR DAFTAR", dataIndex: "NOMOR_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "TGL DAFTAR", dataIndex: "TANGGAL_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate"  },
        { header: "FILE PORTAL", dataIndex: "DOWNLOADED", sortable: true, width: 180, filter: { xtype: "textfield" } },

      ],
      bbar: [{
        xtype: "toolbar",
        height: 30,
        dock: "top",
        items: [
          "-",
          {
            xtype: "button",
            pid: "btrefresh",
            text: "Refresh",
            icon: vconfig.getstyle + "icon/update.ico",
            tooltip: "Refresh Data",
            handler: function () {
              var GRID = Ext.ComponentQuery.query("outstanding_receipt grid[pid=GRIDoutstanding_receipt]")[0];
              GRID.getStore().load();
            },
          },
        ],
        // other options....
      },],
    },
  ],
});
