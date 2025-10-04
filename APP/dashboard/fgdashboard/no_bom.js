Ext.define("TDK.dashboard.fgdashboard.no_bom", {
  extend: "Ext.form.Panel",
  alias: "widget.no_bom",
  reference: "no_bom",
  frame: false,
  border: true,
  autoscroll: true, 
  flex: 1, 
  title : "No BOM", 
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
      pid: "GRIDno_bom",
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
            method: "no_bom",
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
        { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "FG CODE", dataIndex: "FG_CODE", sortable: true, width: 150, filter: { xtype: "textfield" }, },
        { header: "FG NAME", dataIndex: "FG NAME", sortable: true, width: 350, filter: { xtype: "textfield" } },
        { header: "STOCK QTY", dataIndex: "STOCK_QTY", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer:"formatAmount" },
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
              var GRID = Ext.ComponentQuery.query("no_bom grid[pid=GRIDno_bom]")[0];
              GRID.getStore().load();
            },
          },
        ],
        // other options....
      },],
    },
  ],
});
