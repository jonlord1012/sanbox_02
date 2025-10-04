Ext.define("TDK.EXIM_AW.atemp_dokumen.GRIDbank_devisa", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDbank_devisa",
  pid: "GRIDbank_devisa",
  emptyText: "No Matching Records",
  autoScroll: true,
  viewConfig: {
    enableTextSelection: true,
  },
  flex: 1,
  store: {
    autoLoad: true,
    remoteSort: false,
    remoteFilter: false,
    pageSize: 0,
    fields: [
      { name: "SERIBANK", type: "string" },
      { name: "KODEBANK", type: "string" },
      { name: "NAMABANK", type: "string" },
    ],
    proxy: {
      type: "ajax",
      disableCaching: false,
      noCache: false,
      headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
      actionMethods: { read: "POST" },
      url: vconfig.service_api + "atemp_dokumen/atemp_dokumens",
      reader: {
        type: "json",
        rootProperty: "Rows",
        totalProperty: "TotalRows",
        successProperty: "success",
      },
    },
    listeners: {
      beforeload: function (store, operation, eOpts) {
        var FRMmain = store.grid.up("window");
        operation.setParams({
          method: "read_bank_devisa",
          vdata: Ext.encode(FRMmain.nvdata),
        });
      },
    },
  },
  columns: [
    {
      xtype: "actioncolumn",
      itemId: "actioncolumn",
      width: 25,
      hidden: true,
      items: [
        {
          icon: vconfig.getstyle + "icon/delete.ico",
          handler: function (grid, rowIndex, colIndex) {
            grid.getStore().removeAt(rowIndex);
          },
        },
      ],
    },
    { header: "SERI BANK", dataIndex: "SERIBANK", sortable: true, width: 80 },
    { header: "KODE BANK", dataIndex: "KODEBANK", sortable: true, width: 80, editor: { xtype: "textfield" } },
    { header: "NAMA BANK", dataIndex: "NAMABANK", sortable: true, width: 200, editor: { xtype: "textfield" } },
  ],
  listeners: {
    afterrender: function (grid) {
      grid.getStore().grid = grid;
    },
  },
});
