Ext.define("TDK.dashboard.fgdashboard.no_exbc_sto_rm", {
  extend: "Ext.form.Panel",
  alias: "widget.no_exbc_sto_rm",
  reference: "no_exbc_sto_rm",
  frame: false,
  border: true,
  autoscroll: true, 
  flex: 1, 
  title : "STO with No ExBc RM", 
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
      pid: "GRIDno_exbc_sto_rm",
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
            method: "no_exbc_sto_rm",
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
        { header: "RM CODE", dataIndex: "RM_CODE", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "RM NAME", dataIndex: "RM_NAME", sortable: true, width: 350, filter: { xtype: "textfield" } },
        { header: "QTY_STO", dataIndex: "STO_QTY", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "CONVERTION", dataIndex: "RECEIVING_CONVERTION_QTY", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "QTY_SUPPLIED", dataIndex: "QTY_SUPPLIED", sortable: true, width: 150, filter: { xtype: "textfield" } },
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
              var GRID = Ext.ComponentQuery.query("no_exbc_sto_rm grid[pid=GRIDno_exbc_sto]")[0];
              GRID.getStore().load();
            },
          },
          "->",
          {
            html: "<b>List STO RM/WIP yang belum memiliki exBC </b>", 
            align: "right",
          }
        ],
        // other options....
      },],
    },
  ],
});
