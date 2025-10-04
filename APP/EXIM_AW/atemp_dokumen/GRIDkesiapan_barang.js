Ext.define("TDK.EXIM_AW.atemp_dokumen.GRIDkesiapan_barang", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDkesiapan_barang",
  pid: "GRIDkesiapan_barang",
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
      { name: "NAMA_PIC", type: "string" },
      { name: "NOMOR_PIC", type: "string" },
      { name: "ALAMAT", type: "string" },
      { name: "KODE_JENIS_GUDANG", type: "string" },
      { name: "TANGGAL_PKB", type: "date" },
      { name: "KODE_LOKASI", type: "string" },
      { name: "LOKASI_PERIKSA", type: "string" },
      { name: "TANGGAL_PERIKSA", type: "date" },
      { name: "WAKTU_PERIKSA", type: "string" },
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
          method: "read_kesiapan_barang",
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
    { header: "NAMA PIC", dataIndex: "NAMA_PIC", sortable: true, width: 200, editor: { xtype: "textfield" } },
    { header: "NOMOR PIC", dataIndex: "NOMOR_PIC", sortable: true, width: 120, editor: { xtype: "textfield" } },
    { header: "ALAMAT", dataIndex: "ALAMAT", sortable: true, width: 150, editor: { xtype: "textfield" } },
    { header: "JENIS GUDANG", dataIndex: "KODE_JENIS_GUDANG", sortable: true, width: 100, editor: { xtype: "textfield" } },
    {
      header: "TANGGAL PKB",
      dataIndex: "TANGGAL_PKB",
      sortable: true,
      width: 110,
      editor: {
        xtype: "datefield",
        format: "Y-m-d",
        allowBlank: false
      },
      renderer: function (val) {
        return moment(val).format("YYYY-MM-DD");
      },
    },
    { header: "KODE LOKASI", dataIndex: "KODE_LOKASI", sortable: true, width: 80, editor: { xtype: "textfield" } },
    { header: "LOKASI PERIKSA", dataIndex: "LOKASI_PERIKSA", sortable: true, width: 110, editor: { xtype: "textfield" } },
    {
      header: "TANGGAL PERIKSA",
      dataIndex: "TANGGAL_PERIKSA",
      sortable: true,
      width: 110,
      editor: {
        xtype: "datefield",
        format: "Y-m-d",
        allowBlank: false
      },
      renderer: function (val) {
        return moment(val).format("YYYY-MM-DD");
      },
    },
    { header: "WAKTU PERIKSA", dataIndex: "WAKTU_PERIKSA", sortable: true, width: 110, editor: { xtype: "textfield" } },
  ],
  listeners: {
    afterrender: function (grid) {
      grid.getStore().grid = grid;
    },
  },
});
