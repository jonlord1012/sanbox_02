Ext.define("TDK.dashboard.eximdashboard.unmapped_supplier", {
  extend: "Ext.form.Panel",
  alias: "widget.unmapped_supplier",
  reference: "unmapped_supplier",
  frame: false,
  border: true,
  autoscroll: true, 
  flex: 1, 
  title : "Unmapped Supplier", 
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
      pid: "GRIDunmapped_supplier",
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
            method: "nmapped_supplier",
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
        { header: "ID", dataIndex: "ID", sortable: true, width: 150, filter: { xtype: "textfield" }, hidden: true },
        { header: "INVOICE NO", dataIndex: "INVOICE_NO", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "INVOICE DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate"  },
        { header: "SUPPLIER", dataIndex: "SUPPLIER", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "NOMOR AJU", dataIndex: "NOMOR_AJU", sortable: true, width: 180, filter: { xtype: "textfield" } },
        { header: "TGL AJU", dataIndex: "TANGGAL_AJU", sortable: true, width: 100, filter: { xtype: "textfield" } , renderer: "formatDate" },
        { header: "NOMOR DAFTAR", dataIndex: "NOMOR_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "TGL DAFTAR", dataIndex: "TANGGAL_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate"  },
        { header: "FILE PORTAL", dataIndex: "DOWNLOADED", sortable: true, width: 150, filter: { xtype: "textfield" } },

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
              var GRID = Ext.ComponentQuery.query("unmapped_supplier grid[pid=GRIDunmapped_supplier]")[0];
              GRID.getStore().load();
            },
          },
          "->",
          {
            html: "<b>List Supplier yang belum dimapped </b>", 
            align: "right",
          }
        ],
        // other options....
      },],
    },
  ],
});
