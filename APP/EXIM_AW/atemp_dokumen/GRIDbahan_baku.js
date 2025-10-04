Ext.define("TDK.EXIM_AW.atemp_dokumen.GRIDbahan_baku", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDbahan_baku",
  pid: "GRIDbahan_baku",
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
      { name: "KODEPUNGUTAN", type: "string" },
      { name: "URAIAN", type: "string" },
      { name: "KODEASALBAHANBAKU", type: "string" },
      { name: "HS", type: "string" },
      { name: "KODEBARANG", type: "string" },
      { name: "MEREK", type: "string" },
      { name: "TIPE", type: "string" },
      { name: "UKURAN", type: "string" },
      { name: "SPESIFIKASILAIN", type: "string" },
      { name: "KODESATUAN", type: "string" },
      { name: "JUMLAHSATUAN", type: "float" },
      { name: "KODEKEMASAN", type: "string" },
      { name: "JUMLAHKEMASAN", type: "float" },
      { name: "KODEDOKUMENASAL", type: "string" },
      { name: "KODEKANTORASAL", type: "string" },
      { name: "NOMORDAFTARDOKASAL", type: "string" },
      { name: "TANGGALDAFTARDOKASAL", type: "date" },
      { name: "NOMORAJUDOKASAL", type: "string" },
      { name: "SERIBARANGDOKASAL", type: "string" },
      { name: "NETTO", type: "float" },
      { name: "BRUTO", type: "float" },
      { name: "VOLUME", type: "float" },
      { name: "CIF", type: "float" },
      { name: "CIFRUPIAH", type: "float" },
      { name: "NDPBM", type: "float" },
      { name: "HARGAPENYERAHAN", type: "float" },
      { name: "HARGAPEROLEHAN", type: "float" },
      { name: "NILAIJASA", type: "float" },
      { name: "SERIIZIN", type: "string" },
      { name: "VALUTA", type: "string" },
      { name: "KODEBKC", type: "string" },
      { name: "KODEKOMODITIBKC", type: "string" },
      { name: "KODESUBKOMODITIBKC", type: "string" },
      { name: "FLAGTIS", type: "string" },
      { name: "ISIPERKEMASAN", type: "float" },
      { name: "JUMLAHDILEKATKAN", type: "float" },
      { name: "JUMLAHPITACUKAI", type: "float" },
      { name: "HJECUKAI", type: "float" },
      { name: "TARIF_CUKAI", type: "float" },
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
          method: "read_dokumen_bahan_baku",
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
        width: 1,
        hidden: true,
        items: [],
      },
      { header: "SERI BARANG", dataIndex: "SERIBARANG", width: 80 },
      { header: "SERI BAHAN BAKU", dataIndex: "SERIBAHANBAKU", width: 80 },
      { header: "KODE ASAL BAHAN BAKU", dataIndex: "KODEASALBAHANBAKU", width: 120 },
      { header: "HS", dataIndex: "HS", width: 80 },
      { header: "KODE BARANG", dataIndex: "KODEBARANG", width: 120 },
      { header: "TIPE", dataIndex: "TIPE", width: 100 },

      { header: "KODE SATUAN", dataIndex: "KODESATUAN", width: 100 },
      { header: "MEREK", dataIndex: "MEREK", width: 100 },
      {
        header: "JUMLAH SATUAN",
        dataIndex: "JUMLAHSATUAN",
        width: 100,
        editor: { xtype: "numberfield" },
        align: "right",

        width: 100,
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      { header: "KODE KEMASAN", dataIndex: "KODEKEMASAN", width: 100 },
      { header: "KODE PUNGUTAN", dataIndex: "KODEPUNGUTAN", width: 200 },
      { header: "UKURAN", dataIndex: "UKURAN", width: 100 },
      { header: "SPESIFIKASI LAIN", dataIndex: "SPESIFIKASILAIN", width: 150 },
      { header: "URAIAN", dataIndex: "URAIAN", width: 200 },
      {
        header: "JUMLAH KEMASAN",
        dataIndex: "JUMLAHKEMASAN",
        width: 100,
        editor: { xtype: "numberfield" },
        align: "right",

        width: 100,
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      { header: "KODE DOKUMEN ASAL", dataIndex: "KODEDOKUMENASAL", width: 150 },
      { header: "KODE KANTOR ASAL", dataIndex: "KODEKANTORASAL", width: 150 },
      { header: "NOMOR DAFTAR ASAL", dataIndex: "NOMORDAFTARDOKASAL", width: 150 },
      { header: "TANGGAL DAFTAR ASAL", dataIndex: "TANGGALDAFTARDOKASAL", width: 120, renderer: "formatDate", editor: { xtype: "datefield" } },
      { header: "NOMOR AJU ASAL", dataIndex: "NOMORAJUDOKASAL", width: 120 },
      { header: "SERI BARANG ASAL", dataIndex: "SERIBARANGASAL", width: 120 },
      {
        header: "NETTO",
        dataIndex: "NETTO",
        width: 100,
        editor: { xtype: "numberfield" },
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "BRUTO",
        dataIndex: "BRUTO",
        width: 100,
        editor: { xtype: "numberfield" },
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "VOLUME",
        dataIndex: "VOLUME",
        width: 100,
        editor: { xtype: "numberfield" },
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "CIF",
        dataIndex: "CIF",
        width: 100,
        editor: { xtype: "numberfield" },
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "CIF RUPIAH",
        dataIndex: "CIFRUPIAH",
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
        header: "NDPBM",
        dataIndex: "NDPBM",
        width: 100,
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "HARGA PENYERAHAN",
        dataIndex: "HARGAPENYERAHAN",
        width: 150,
        editor: { xtype: "numberfield" },
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "HARGA PEROLEHAN",
        dataIndex: "HARGAPEROLEHAN",
        width: 150,
        editor: { xtype: "numberfield" },
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "NILAI JASA",
        dataIndex: "NILAIJASA",
        width: 120,
        editor: { xtype: "numberfield" },
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      { header: "SERI IZIN", dataIndex: "SERIIZIN", width: 100 },
      { header: "VALUTA", dataIndex: "VALUTA", width: 80 },
      { header: "KODE BKC", dataIndex: "KODEBKC", width: 100 },
      { header: "KODE KOMODITI BKC", dataIndex: "KODEKOMODITIBKC", width: 150 },
      { header: "KODE SUB KOMODITI BKC", dataIndex: "KODESUBKOMODITIBKC", width: 150 },
      { header: "FLAG TIS", dataIndex: "FLAGTIS", width: 100 },
      {
        header: "ISI PER KEMASAN",
        dataIndex: "ISIPERKEMASAN",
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
        header: "JUMLAH DILEKATKAN",
        dataIndex: "JUMLAHDILEKATKAN",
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
        header: "JUMLAH PITA CUKAI",
        dataIndex: "JUMLAHPITACUKAI",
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
        header: "HJE CUKAI",
        dataIndex: "HJECUKAI",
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
        header: "TARIF CUKAI",
        dataIndex: "TARIFCUKAI",
        width: 120,
        editor: { xtype: "numberfield" },
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      { header: "NOMOR AJU", dataIndex: "EDS_NOMOR_AJU", width: 150 },
    ],
  },
  listeners: {
    afterrender: function (grid) {
      grid.getStore().grid = grid;
    },
  },
});
