Ext.define("TDK.EXIM_AW.atemp_dokumen.GRIDkemasan", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDkemasan",
  pid: "GRIDkemasan",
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
      { name: "JUMLAH_KEMASAN", type: "int" },
      { name: "SERI_KEMASAN", type: "int" },
      { name: "KODE_KEMASAN", type: "string" },
      { name: "MEREK", type: "string" },
      { name: "ID", type: "int" },
      { name: "EDS_NOMOR_AJU", type: "int" },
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
          method: "read_kemasan",
          vdata: Ext.encode(FRMmain.nvdata),
        });
      },
    },
  },
  columns: {
    default: {
      sortable: true,
    },
    items: [
      { header: "SERI", dataIndex: "SERI", width: 80 },
      { header: "JUMLAH", dataIndex: "JUMLAH_KEMASAN", width: 80, editor: { xtype: "textfield" } },
      {
        header: "KODE",
        dataIndex: "KODE_KEMASAN",
        width: 90,
        editor: {
          xtype: "combo_kode_kemasan",
          name: "CBO_KODE_KEMASAN",
          displayField: "CGROUP",
          valueField: "KODE_KEMASAN",
          fieldCls: "fieldinput",
          allowBlank: false,
          queryMode: "local",
          forceSelection: true,
          typeAhead: true,
          triggerAction: "all",
          minChars: 0,
          anyMatch: true,
          matchFieldWidth: false,
        },
      },
      { header: "MERK", dataIndex: "MEREK", flex: 1, editor: { xtype: "textfield" } },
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
    ],
  },
  listeners: {
    afterrender: function (grid) {
      grid.getStore().grid = grid;
    },
  },
});
