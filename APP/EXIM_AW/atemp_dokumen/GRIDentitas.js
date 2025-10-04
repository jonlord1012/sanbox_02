Ext.define("TDK.EXIM_AW.atemp_dokumen.GRIDentitas", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDentitas",
  pid: "GRIDentitas",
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
      { name: "KODEENTITAS", type: "string" },
      { name: "KODEJENISENTITAS", type: "string" },
      { name: "NOMORIDENTITAS", type: "string" },
      { name: "NAMAENTITAS", type: "string" },
      { name: "ALAMATENTITAS", type: "string" },
      { name: "NIBENTITAS", type: "string" },
      { name: "KODEJENISAPI", type: "string" },
      { name: "KODESTATUS", type: "string" },
      { name: "KODEIJINENTITAS", type: "string" },
      { name: "TANGGALIJINENTITAS", type: "string" },
      { name: "KODENEGARA", type: "string" },
      { name: "NIPERENTITAS", type: "string" },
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
          method: "read_entitas",
          vdata: Ext.encode(FRMmain.nvdata),
        });
      },
    },
  },
  columns: {
    defaults: {
      sortable: false,
      menuDisabled: true,
    },
    items: [
      {
        xtype: "actioncolumn",
        itemId: "actioncolumn",
        width: 1,
        hidden: true,
        items: [],
      },
      { header: "SERI", dataIndex: "SERI", width: 50 },
      { header: "KODE", dataIndex: "KODEENTITAS", width: 50, editor: { xtype: "textfield" } },
      { header: "KODE JENIS", dataIndex: "KODEJENISENTITAS", width: 75, editor: { xtype: "textfield" } },
      { header: "KODE STATUS", dataIndex: "KODESTATUS", width: 80, editor: { xtype: "textfield" } },
      { header: "NAMA", dataIndex: "NAMAENTITAS", width: 250 },
      { header: "ALAMAT", dataIndex: "ALAMATENTITAS", width: 250 },
      { header: "KODE NEGARA", dataIndex: "KODENEGARA", width: 90 },
      { header: "NOMOR IJIN", dataIndex: "KODEJENISENTITAS", width: 130 },
      {
        header: "TANGGAL IJIN",
        dataIndex: "TANGGALIJINENTITAS",
        width: 90,
        renderer: function (value) {
          var text = value ?? "";
          text = text === "" ? null : moment(value).format("YYYY-MM-DD");
          return text;
        },
      },
      { header: "NIB", dataIndex: "NIBENTITAS", width: 110 },
      { header: "KODE API", dataIndex: "KODEJENISAPI", width: 75 },
      { header: "NOMOR IDENTITAS", dataIndex: "NOMORIDENTITAS", width: 120 },
    ],
  },
  listeners: {
    afterrender: function (grid) {
      grid.getStore().grid = grid;
    },
  },
});
