Ext.define("TDK.EXIM_AW.atemp_dokumen.GRIDpungutan", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDpungutan",
  pid: "GRIDpungutan",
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
      { name: "KODE_JENIS_PUNGUTAN", type: "string" },
      { name: "NILAI_PUNGUTAN", type: "float" },
      { name: "KODE_FASILITAS_TARIF", type: "string" },
      { name: "ID", type: "int" },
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
          method: "read_pungutan",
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
      { header: "JENIS", dataIndex: "KODE_JENIS_PUNGUTAN", width: 80 },
      { header: "FASILITAS TARIF", dataIndex: "KODE_FASILITAS_TARIF", width: 100 },
      {
        header: "NILAI",
        dataIndex: "NILAI_PUNGUTAN",
        flex: 1,
        align: "right",
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        xtype: "actioncolumn",
        itemId: "actioncolumn",
        width: 1,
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
