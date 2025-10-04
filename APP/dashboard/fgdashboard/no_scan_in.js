Ext.define("TDK.dashboard.fgdashboard.no_scan_in", {
  extend: "Ext.form.Panel",
  alias: "widget.no_scan_in",
  reference: "no_scan_in",
  frame: false,
  border: true,
  autoscroll: true, 
  flex: 1, 
  title : "Double Lot", 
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
      pid: "GRIDno_scan_in",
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
            method: "no_scan_in",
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
      },
      columns: [
        { xtype: "rownumberer", width: 50 },
		
        { header: "INVOICE", dataIndex: "INVOICE_NO", sortable: true, width: 150, filter: { xtype: "textfield" }, },
        { header: "INVOICE DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" },renderer: "formatDate" },
        { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "FG CODE", dataIndex: "FG_CODE", sortable: true, width: 150, filter: { xtype: "textfield" }, },
        { header: "FG NAME", dataIndex: "FG_NAME", sortable: true, width: 350, filter: { xtype: "textfield" } },
        { header: "LOT NO", dataIndex: "LOT_NO", sortable: true, width: 350, filter: { xtype: "textfield" } },
        { header: "SYNC DATE", dataIndex: "SYNC_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer:"formatDate" },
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
              var GRID = Ext.ComponentQuery.query("no_scan_in grid[pid=GRIDno_scan_in]")[0];
              GRID.getStore().load();
            },
          },
        ],
        // other options....
      },],
    },
  ],
});
