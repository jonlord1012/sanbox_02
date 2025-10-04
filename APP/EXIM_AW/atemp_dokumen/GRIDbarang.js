Ext.define("TDK.EXIM_AW.atemp_dokumen.GRIDbarang", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDbarang",
  pid: "GRIDbarang",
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
      { name: "SERIBARANG", type: "string" },
      { name: "EDS_NOMOR_AJU", type: "string" },
      { name: "ASURANSI", type: "float" },
      { name: "NETTO", type: "float" },
      { name: "BRUTO", type: "float" },
      { name: "CIF", type: "float" },
      { name: "CIFRUPIAH", type: "float" },
      { name: "DISKON", type: "float" },
      { name: "FOB", type: "float" },
      { name: "FREIGHT", type: "float" },
      { name: "HARGAEKSPOR", type: "float" },
      { name: "HARGAPENYERAHAN", type: "float" },
      { name: "HARGAPEROLEHAN", type: "float" },
      { name: "HARGASATUAN", type: "float" },
      { name: "ISIPERKEMASAN", type: "float" },
      { name: "JUMLAHKEMASAN", type: "int" },
      { name: "JUMLAHSATUAN", type: "float" },
      { name: "KODEASALBARANG", type: "string" },
      { name: "KODEBARANG", type: "string" },
      { name: "KODEDOKUMEN", type: "string" },
      { name: "KODEGUNABARANG", type: "string" },
      { name: "KODEKEMASAN", type: "string" },
      { name: "KATEGORIBARANG", type: "string" },
      { name: "KONDISIBARANG", type: "string" },
      { name: "KODENEGARAASAL", type: "string" },
      { name: "KODEPERHITUNGAN", type: "string" },
      { name: "KODESATUAN", type: "string" },
      { name: "MERK", type: "string" },
      { name: "NDPBM", type: "float" },
      { name: "HARGAINVOICE", type: "float" },
      { name: "NILAITAMBAH", type: "float" },
      { name: "POSTARIF", type: "float" },
      { name: "SPESIFIKASILAIN", type: "string" },
      { name: "TIPE", type: "string" },
      { name: "UKURAN", type: "string" },
      { name: "URAIAN", type: "string" },
      { name: "VOLUME", type: "float" },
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
        try {
          var FRMmain = store.grid.up("window");
          operation.setParams({
            method: "read_dokumen_barang",
            vdata: Ext.encode(FRMmain.nvdata),
          });
        } catch (ex) {
          COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
        }
      },
    },
  },
  plugins: [
    "filterfield",

    {
      ptype: "cellediting",
      clicksToEdit: 1,
    },
  ],
  columns: {
    defaults: {
      hidden: false,
      filter: { xtype: "textfield" },
      menuDisabled: true,
    },
    items: [
      { header: "SERI", dataIndex: "SERIBARANG", width: 60 },
      { header: "NOMOR AJU", dataIndex: "EDS_NOMOR_AJU", width: 200 },
      {
        header: "ASURANSI",
        dataIndex: "ASURANSI",
        width: 100,
        align: "right",

        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "NETTO",
        dataIndex: "NETTO",
        width: 100,
        align: "right",
        editor: {
          xtype: "numberfield",
          allowBlank: false,
          minValue: 0,
          hideTrigger: true,
        },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "BRUTO",
        dataIndex: "BRUTO",
        align: "right",
        editor: {
          xtype: "numberfield",
          allowBlank: false,
          minValue: 0,
          hideTrigger: true,
        },
        width: 100,
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "CIF",
        dataIndex: "CIF",
        width: 100,
        align: "right",

        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "CIF RUPIAH",

        dataIndex: "CIFRUPIAH",
        width: 100,
        align: "right",
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "DISKON",
        dataIndex: "DISKON",
        align: "right",

        width: 100,
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "FOB",
        dataIndex: "FOB",
        width: 100,
        align: "right",

        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "FREIGHT",
        dataIndex: "FREIGHT",
        width: 100,
        align: "right",

        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "HARGA EKSPOR",
        dataIndex: "HARGAEKSPOR",
        width: 100,
        align: "right",

        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "HARGA PENYERAHAN",
        dataIndex: "HARGAPENYERAHAN",
        width: 120,
        align: "right",

        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "HARGA PEROLEHAN",
        dataIndex: "HARGAPEROLEHAN",
        width: 120,
        align: "right",
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "HARGA SATUAN",
        dataIndex: "HARGASATUAN",
        width: 100,
        align: "right",
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "ISI PERKEMASAN",
        dataIndex: "ISIPERKEMASAN",
        width: 100,
        align: "right",
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "JUMLAH KEMASAN",
        dataIndex: "JUMLAHKEMASAN",
        width: 100,
        align: "right",

        width: 100,
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "JUMLAH SATUAN",
        dataIndex: "JUMLAHSATUAN",
        align: "right",

        width: 100,
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      { header: "KODE ASAL BARANG", dataIndex: "KODEASALBARANG", width: 120 },
      { header: "KODE BARANG", dataIndex: "KODEBARANG", width: 100 },
      { header: "KODE DOKUMEN", dataIndex: "KODEDOKUMENASAL", width: 100 },
      { header: "KODE GUNA BARANG", dataIndex: "KODEGUNABARANG", width: 120 },
      { header: "KODE JENIS KEMASAN", dataIndex: "KODEKEMASAN", width: 120 },
      { header: "KODE KATEGORI BARANG", dataIndex: "KODEKATEGORIBARANG", width: 140 },
      { header: "KODE KONDISI BARANG", dataIndex: "KODEKONDISIBARANG", width: 140 },
      { header: "KODE NEGARA ASAL", dataIndex: "KODENEGARAASAL", width: 120 },
      { header: "KODE PERHITUNGAN", dataIndex: "KODEPERHITUNGAN", width: 120 },
      { header: "KODE SATUAN BARANG", dataIndex: "KODESATUAN", width: 120 },
      { header: "MERK", dataIndex: "MEREK", width: 100 },
      {
        header: "NDPBM",
        dataIndex: "NDPBM",
        width: 100,
        align: "right",

        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },

      {
        header: "NILAI BARANG",
        dataIndex: "HARGAINVOICE",
        align: "right",
        width: 100,
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "NILAI TAMBAH",
        align: "right",
        dataIndex: "NILAITAMBAH",
        width: 100,
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "POS TARIF",
        align: "right",
        dataIndex: "POSTARIF",
        width: 100,
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      { header: "SPESIFIKASI LAIN", dataIndex: "SPESIFIKASILAIN", width: 100 },
      { header: "TIPE", dataIndex: "TIPE", width: 100 },
      { header: "UKURAN", dataIndex: "UKURAN", width: 100 },
      { header: "URAIAN", dataIndex: "URAIAN", width: 100 },
      {
        header: "VOLUME",
        dataIndex: "VOLUME",
        align: "right",
        width: 100,
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        xtype: "actioncolumn",
        itemId: "actioncolumn",
        width: 25,
        filter: false,
        hidden: true,
        items: [],
      },
    ],
  },
  listeners: {
    afterrender: function (grid) {
      try {
        grid.getStore().grid = grid;
      } catch (ex) {
        COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
      }
    },
  },
});
