Ext.define("TDK.EXIM_AW.atemp_dokumen.GRIDpengangkut", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDpengangkut",
  pid: "GRIDpengangkut",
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
      { name: "SERI", type: "string" },
      { name: "KODE_CARA_ANGKUT", type: "string" },
      { name: "NAMA_PENGANGKUT", type: "string" },
      { name: "NOMOR_PENGANGKUT", type: "string" },
      { name: "KODE_BENDERA", type: "string" },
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
          method: "read_pengangkut",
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
      { header: "SERI", dataIndex: "SERI", width: 50 },
      {
        header: "KODE",
        dataIndex: "KODE_CARA_ANGKUT",
        width: 120,
        editor: {
          xtype: "combo",
          typeAhead: true,
          triggerAction: "all",
          store: [
            ["1", "DARAT"],
            ["3", "LAUT"],
            ["4", "UDARA"],
          ],
        },
      },
      { header: "NAMA", dataIndex: "NAMA_PENGANGKUT", flex: 1, editor: { xtype: "textfield" } },
      { header: "NOMOR", dataIndex: "NOMOR_PENGANGKUT", width: 120, editor: { xtype: "textfield" } },
      {
        header: "BENDERA",
        dataIndex: "KODE_BENDERA",
        width: 120,
        editor: {
          xtype: "combo_bendera",
          name: "CBO_KODE_NEGARA",
          displayField: "CGROUP",
          valueField: "KODE_NEGARA",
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
        items: [],
      },
    ],
  },
  listeners: {
    afterrender: function (grid) {
      grid.getStore().grid = grid;
    },
  },
});
