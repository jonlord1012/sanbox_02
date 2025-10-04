Ext.define("TDK.dashboard.fgdashboard.no_exbc_sto_fg", {
  extend: "Ext.form.Panel",
  alias: "widget.no_exbc_sto_fg",
  reference: "no_exbc_sto_fg",
  frame: false,
  border: true,
  autoscroll: true, 
  flex: 1, 
  title : "STO with No ExBc FG", 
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
      pid: "GRIDno_exbc_sto_fg",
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
            method: "no_exbc_sto_fg",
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
		
        { header: "STO CODE", dataIndex: "STO_PERIODE", sortable: true, width: 150, filter: { xtype: "textfield" }, },
        { header: "STO DATE", dataIndex: "STO_DATE", sortable: true, width: 100, filter: { xtype: "textfield" },renderer: "formatDate" },
        { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "FG CODE STO", dataIndex: "FG_CODE_STO", sortable: true, width: 150, filter: { xtype: "textfield" }, },
        { header: "FG NAME", dataIndex: "FG_NAME", sortable: true, width: 350, filter: { xtype: "textfield" } },
        { header: "LOT NO", dataIndex: "LOT_NO", sortable: true, width: 350, filter: { xtype: "textfield" } },
        { header: "PROD DATE", dataIndex: "PROD_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer:"formatDate" },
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
              var GRID = Ext.ComponentQuery.query("no_exbc_sto_fg grid[pid=GRIDno_exbc_sto_fg]")[0];
              GRID.getStore().load();
            },
          },
          "->",
          {
            html: "<b>List STO FG yang belum memiliki exBC</b>", 
            align: "right",
          }
        ],
        // other options....
      },],
    },
  ],
});
