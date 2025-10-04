Ext.define("TDK.EXIM_AW.atemp_dokumen.GRIDbarang_tarif", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDbarang_tarif",
  pid: "GRIDbarang_tarif",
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
      { name: "NOMOR_AJU", type: "string" },
      { name: "SERI_BARANG", type: "string" },
      { name: "KODE_ASAL_BAHAN_BAKU", type: "string" },
      { name: "KODE_PUNGUTAN", type: "string" },
      { name: "KODE_TARIF", type: "string" },
      { name: "TARIF", type: "float" },
      { name: "KODE_FASILITAS", type: "string" },
      { name: "TARIF_FASILITAS", type: "float" },
      { name: "NILAI_BAYAR", type: "float" },
      { name: "NILAI_FASILITAS", type: "float" },
      { name: "NILAI_SUDAH_DILUNASI", type: "float" },
      { name: "KODE_SATUAN", type: "string" },
      { name: "JUMLAH_SATUAN", type: "float" },
      { name: "FLAG_BMT_SEMENTARA", type: "string" },
      { name: "KODE_KOMODITI_CUKAI", type: "string" },
      { name: "KODE_SUB_KOMODITI_CUKAI", type: "string" },
      { name: "FLAG_TIS", type: "string" },
      { name: "FLAG_PELEKATAN", type: "string" },
      { name: "KODE_KEMASAN", type: "string" },
      { name: "KODE_SUB_KOMODITI_CUKAI1", type: "string" },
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
        try {
          var FRMmain = store.grid.up("window");
          operation.setParams({
            method: "read_dokumen_barang_tarif",
            vdata: Ext.encode(FRMmain.nvdata),
          });
        } catch (ex) {
          COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
        }
      },
    },
  },
  plugins: ["filterfield"],
  columns: {
    defaults: {
      hidden: false,
      filter: { xtype: "textfield" },
      menuDisabled: true,
    },

    items: [
      { header: "SERI BARANG", dataIndex: "SERI_BARANG", width: 80 },
      { header: "KODE PUNGUTAN", dataIndex: "KODE_PUNGUTAN", width: 100 },
      { header: "KODE TARIF", dataIndex: "KODE_TARIF", width: 100 },
      {
        header: "TARIF",
        dataIndex: "TARIF",
        width: 100,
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
        editor: { xtype: "numberfield" },
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "NILAI FASILITAS",
        dataIndex: "NILAI_FASILITAS",
        width: 120,
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      {
        header: "NILAI SUDAH DILUNASI",
        dataIndex: "NILAI_SUDAH_DILUNASI",
        width: 150,
        editor: { xtype: "numberfield" },
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      { header: "KODE SATUAN", dataIndex: "KODE_SATUAN", width: 100 },
      {
        header: "JUMLAH SATUAN",
        dataIndex: "JUMLAH_SATUAN",
        width: 100,
        editor: { xtype: "numberfield" },
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      { header: "FLAG BMT SEMENTARA", dataIndex: "FLAG_BMT_SEMENTARA", width: 150 },
      { header: "KODE KOMODITI CUKAI", dataIndex: "KODE_KOMODITI_CUKAI", width: 150 },
      { header: "KODE SUB KOMODITI CUKAI", dataIndex: "KODE_SUB_KOMODITI_CUKAI", width: 180 },
      { header: "FLAG TIS", dataIndex: "FLAG_TIS", width: 100 },
      { header: "FLAG PELEKATAN", dataIndex: "FLAG_PELEKATAN", width: 120 },
      { header: "KODE KEMASAN", dataIndex: "KODE_KEMASAN", width: 100 },
      { header: "KODE SUB KOMODITI CUKAI1", dataIndex: "KODE_SUB_KOMODITI_CUKAI1", width: 180 },
      { header: "FLAG TIS1", dataIndex: "FLAG_TIS1", width: 100 },
      { header: "FLAG PELEKATAN1", dataIndex: "FLAG_PELEKATAN1", width: 120 },
      { header: "KODE KEMASAN1", dataIndex: "KODE_KEMASAN1", width: 100 },
      {
        header: "JUMLAH KEMASAN",
        dataIndex: "JUMLAH_KEMASAN",
        width: 100,
        editor: { xtype: "numberfield" },
        align: "right",
        editor: { xtype: "numberfield" },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        },
      },
      { header: "NOMOR AJU", dataIndex: "EDS_NOMOR_AJU", width: 80 },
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
