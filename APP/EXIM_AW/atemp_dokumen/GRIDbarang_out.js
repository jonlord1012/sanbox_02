Ext.define("TDK.EXIM_AW.atemp_dokumen.GRIDbarang_out", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDbarang_out",
  pid: "GRIDbarang_out",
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
      { name: "ASURANSI", type: "float" },
      { name: "CIF", type: "float" },
      { name: "CIF_RUPIAH", type: "float" },
      { name: "DISKON", type: "float" },
      { name: "FLAG_KENDARAAN", type: "string" },
      { name: "FOB", type: "float" },
      { name: "FREIGHT", type: "float" },
      { name: "HARGA_BARANG_LDP", type: "float" },
      { name: "HARGA_INVOICE", type: "float" },
      { name: "HARGA_PENYERAHAN", type: "float" },
      { name: "HARGA_SATUAN", type: "float" },
      { name: "JENIS_KENDARAAN", type: "string" },
      { name: "JUMLAH_BAHAN_BAKU", type: "float" },
      { name: "JUMLAH_KEMASAN", type: "float" },
      { name: "JUMLAH_SATUAN", type: "float" },
      { name: "KATEGORI_BARANG", type: "string" },
      { name: "KODE_ASAL_BARANG", type: "string" },
      { name: "KODE_BARANG", type: "string" },
      { name: "KODE_FASILITAS_DOKUMEN", type: "string" },
      { name: "KODE_GUNA", type: "string" },
      { name: "KODE_JENIS_NILAI", type: "string" },
      { name: "KODE_KEMASAN", type: "string" },
      { name: "KODE_NEGARA_ASAL", type: "string" },
      { name: "KODE_SATUAN", type: "string" },
      { name: "KODE_STATUS", type: "string" },
      { name: "KONDISI_BARANG", type: "string" },
      { name: "MERK", type: "string" },
      { name: "NETTO", type: "float" },
      { name: "NILAI_INCOTERM", type: "float" },
      { name: "NILAI_PABEAN", type: "float" },
      { name: "POS_TARIF", type: "string" },
      { name: "SERI_BARANG", type: "int" },
      { name: "SERI_IJIN", type: "string" },
      { name: "SERI_POS_TARIF", type: "string" },
      { name: "SPESIFIKASI_LAIN", type: "string" },
      { name: "TAHUN_PEMBUATAN", type: "string" },
      { name: "TIPE", type: "string" },
      { name: "UKURAN", type: "string" },
      { name: "URAIAN", type: "string" },
      { name: "VOLUME", type: "string" },
      { name: "mode_source", type: "string" },
      { name: "invoice_no", type: "string" },
      { name: "EDS_NOMOR_AJU", type: "string" },
      { name: "ISIPERKEMASAN", type: "string" },
      { name: "KODEDOKUMEN", type: "string" },
      { name: "NILAITAMBAH", type: "string" },
      { name: "NDPBM", type: "float" },
      { name: "HARGAPEROLEHAN", type: "float" },
      { name: "KODEASALBAHANBAKU", type: "string" },
      { name: "BRUTO", type: "float" },
      { name: "ID_COMPANY", type: "string" },
      { name: "CREATE_USER", type: "string" },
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
      sortable: true,
      hidden: false,
      filter: { xtype: "textfield" },
      menuDisabled: true,
    },
    items: [
      { xtype: "rownumberer", width: 40, filter: false },
      { header: "SERI BARANG", dataIndex: "SERI_BARANG", width: 100, hidden: false },
      { header: "ASURANSI", dataIndex: "ASURANSI", width: 80, hidden: false, align: "right" },
      { header: "CIF", dataIndex: "CIF", renderer: "formatAmount", width: 100, hidden: false, align: "right" },
      { header: "CIF RUPIAH", dataIndex: "CIF_RUPIAH", renderer: "formatAmount", width: 100, hidden: false, align: "right" },
      { header: "NDPBM", dataIndex: "NDPBM", renderer: "formatAmount", width: 80, hidden: false },
      { header: "JUMLAH SATUAN", dataIndex: "JUMLAH_SATUAN", renderer: "formatAmount", width: 110, hidden: false, align: "right" },
      { header: "JUMLAH KEMASAN", dataIndex: "JUMLAH_KEMASAN", renderer: "formatAmount", width: 120, hidden: false, align: "right" },
      { header: "NEGARA ASAL", dataIndex: "KODE_NEGARA_ASAL", width: 100, hidden: false },
      { header: "HARGA PENYERAHAN", dataIndex: "HARGA_PENYERAHAN", renderer: "formatAmount", width: 130, hidden: false, align: "right" },
      { header: "HARGA PEROLEHAN", dataIndex: "HARGA_PEROLEHAN", renderer: "formatAmount", width: 130, hidden: false, align: "right" },
      { header: "POS TARIF", dataIndex: "POS_TARIF", renderer: "formatAmount", width: 100, hidden: false },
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
