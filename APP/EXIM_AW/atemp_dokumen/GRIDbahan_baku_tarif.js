Ext.define("TDK.EXIM_AW.atemp_dokumen.GRIDbahan_baku_tarif", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDbahan_baku_tarif",
  pid: "GRIDbahan_baku_tarif",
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
      { name: "NOMORAJU", type: "string" },
      { name: "SERIBARANG", type: "string" },
      { name: "SERIBAHANBAKU", type: "string" },
      { name: "KODEASALBAHANBAKU", type: "string" },
      { name: "KODEPUNGUTAN", type: "string" },
      { name: "KODETARIF", type: "string" },
      { name: "TARIF", type: "float" },
      { name: "KODEFASILITAS", type: "string" },
      { name: "TARIFFASILITAS", type: "float" },
      { name: "NILAIBAYAR", type: "float" },
      { name: "NILAIFASILITAS", type: "float" },
      { name: "NILAISUDAHDILUNASI", type: "float" },
      { name: "KODESATUAN", type: "string" },
      { name: "JUMLAHSATUAN", type: "float" },
      { name: "FLAGBMTSEMENTARA", type: "string" },
      { name: "KODEKOMODITICUKAI", type: "string" },
      { name: "KODESUBKOMODITICUKAI", type: "string" },
      { name: "FLAGTIS", type: "string" },
      { name: "FLAGPELEKATAN", type: "string" },
      { name: "KODEKEMASAN", type: "string" },
      { name: "KODESUBKOMODITI_CUKAI1", type: "string" },
      { name: "FLAG_TIS1", type: "string" },
      { name: "FLAG_PELEKATAN1", type: "string" },
      { name: "KODE_KEMASAN1", type: "string" },
      { name: "JUMLAH_KEMASAN", type: "float" },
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
          method: "read_dokumen_bahan_baku_tarif",
          vdata: Ext.encode(FRMmain.nvdata),
        });
      },
    },
  },
  columns: {
    defaults: {
      sortable: true,
      editor: { xtype: "textfield" },
    },
    items: [
      {
        xtype: "actioncolumn",
        itemId: "actioncolumn",
        width: 25,
        hidden: true,
        items: [],
      },
      { header: "SERI BARANG", dataIndex: "SERI_BARANG", width: 80 },
      { header: "SERI BAHAN BAKU", dataIndex: "SERI_BAHAN_BAKU", width: 100 },
      { header: "KODE PUNGUTAN", dataIndex: "KODE_PUNGUTAN", width: 100 },
      { header: "KODE TARIF", dataIndex: "KODE_TARIF", width: 100 },
      {
        header: "TARIF",
        dataIndex: "TARIF",
        width: 100,
        editor: { xtype: "numberfield" },
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      { header: "KODE FASILITAS", dataIndex: "KODE_FASILITAS", width: 120 },
      {
        header: "TARIF FASILITAS",
        dataIndex: "TARIF_FASILITAS",
        width: 120,
        editor: { xtype: "numberfield" },
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "NILAI BAYAR",
        dataIndex: "NILAI_BAYAR",
        width: 120,
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      { header: "NOMOR AJU", dataIndex: "EDS_NOMOR_AJU", width: 200 },
    ],
  },

  listeners: {
    afterrender: function (grid) {
      grid.getStore().grid = grid;
    },
  },
});
