Ext.define("TDK.EXIM_AW.atemp_dokumen.GRIDkontainer", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDkontainer",
  pid: "GRIDkontainer",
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
      { name: "ID", type: "int" },
      { name: "SERI", type: "int" },
      { name: "KODE_UKURAN_KONTAINER", type: "int" },
      { name: "NOMOR_KONTAINER", type: "string" },
      { name: "KODE_TIPE_KONTAINER", type: "string" },
      { name: "KODE_JENIS_KONTAINER", type: "string" },
      { name: "EDS_NOMOR_AJU", type: "string" },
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
          method: "read_kontainer",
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
      { header: "SERI", dataIndex: "SERI", width: 60 },
      { header: "UKURAN", dataIndex: "KODE_UKURAN_KONTAINER", width: 60, editor: { xtype: "numberfield" } },
      { header: "NOMOR", dataIndex: "NOMOR_KONTAINER", flex: 1, editor: { xtype: "textfield" } },
      {
        header: "TIPE",
        dataIndex: "KODE_TIPE_KONTAINER",
        width: 140,
        editor: {
          xtype: "combo_tipe_kontainer",
          name: "CBO_KODE_TIPE_KONTAINER",
          displayField: "CGROUP",
          valueField: "KODE_TIPE_KONTAINER",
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
      {
        header: "JENIS",
        dataIndex: "KODE_JENIS_KONTAINER",
        width: 100,
        editor: {
          xtype: "combo_jenis_kontainer",
          name: "CBO_KODE_JENIS_KONTAINER",
          displayField: "CGROUP",
          valueField: "KODE_JENIS_KONTAINER",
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
