Ext.define("TDK.EXIM_AW.bcout_41.GRIDbarang", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDbarang",
  pid: "GRIDbarang",
  emptyText: "No Matching Records",
  //layout: { type: "hbox", pack: "start", align: "stretch" },
  autoscroll: true,
  viewConfig: {
    enableTextSelection: true,
  },
  flex: 1,
  requires: [
    //
    "TDK.EXIM_AW.bcout_41.Cbcout_41",
  ],
  controller: "Cbcout_41",
  store: {
    autoLoad: true,
    remoteSort: false,
    remoteFilter: false,
    pageSize: 0,
    fields: [
      { name: "ID", type: "string" },
      { name: "IDBARANG", type: "string" },
      { name: "ASURANSI", type: "string" },
      { name: "BRUTO", type: "float" },
      { name: "CIF", type: "float" },
      { name: "CIFRUPIAH", type: "float" },
      { name: "DISKON", type: "float" },
      { name: "FLAG4TAHUN", type: "string" },
      { name: "FOB", type: "float" },
      { name: "FREIGHT", type: "float" },
      { name: "HARGAEKSPOR", type: "float" },
      { name: "HARGAPENYERAHAN", type: "float" },
      { name: "HARGAPEROLEHAN", type: "float" },
      { name: "HARGASATUAN", type: "float" },
      { name: "ISIPERKEMASAN", type: "float" },
      { name: "JUMLAHKEMASAN", type: "float" },
      { name: "JUMLAHREALISASI", type: "float" },
      { name: "JUMLAHSATUAN", type: "float" },
      { name: "KODEASALBAHANBAKU", type: "string" },
      { name: "KODEASALBARANG", type: "string" },
      { name: "KODEBARANG", type: "string" },
      { name: "KODEDOKASAL", type: "string" },
      { name: "KODEDOKUMEN", type: "string" },
      { name: "KODEGUNABARANG", type: "string" },
      { name: "KODEJENISKEMASAN", type: "string" },
      { name: "KODEKATEGORIBARANG", type: "string" },
      { name: "KODEKONDISIBARANG", type: "string" },
      { name: "KODENEGARAASAL", type: "string" },
      { name: "KODEPERHITUNGAN", type: "string" },
      { name: "KODESATUANBARANG", type: "string" },
      { name: "MERK", type: "string" },
      { name: "NDPBM", type: "float" },
      { name: "NETTO", type: "float" },
      { name: "NILAIBARANG", type: "float" },
      { name: "NILAIJASA", type: "float" },
      { name: "NILAITAMBAH", type: "float" },
      { name: "NOMORAJU", type: "string" },
      { name: "POSTARIF", type: "string" },
      { name: "SERIBARANG", type: "string" },
      { name: "SPESIFIKASILAIN", type: "string" },
      { name: "TIPE", type: "string" },
      { name: "UANGMUKA", type: "float" },
      { name: "UKURAN", type: "string" },
      { name: "URAIAN", type: "string" },
      { name: "VOLUME", type: "string" },
      { name: "HARGAPATOKAN", type: "float" },
      { name: "KODEDAERAHASAL", type: "string" },
      { name: "NILAIDANASAWIT", type: "float" },
      { name: "BARANGTRANSID", type: "string" },
      { name: "INVOICE_NO", type: "string" },
      { name: "INVOICE_DATE", type: "string" },
    ],
    proxy: {
      type: "ajax",
      disableCaching: false,
      noCache: false,
      headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
      actionMethods: { read: "POST" },
      url: vconfig.service_api + "bcout_41/bcout_41s",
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
          var FRM = Ext.ComponentQuery.query("FRMbcout_41 form")[0];
          var vdt = FRM.getValues(false, false, false, true);
          operation.setParams({
            method: "read_dokumen_barang",
            NOMOR_AJU: vdt.NOMOR_AJU,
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
      ptype: "rowwidget",
      pluginId: "rowwidgetPlugin",
      selectRowOnExpand: true,
      widget: {

        xtype: "grid",
        title: "Barang Tarif",

        //layout: { type: "hbox", pack: "start", align: "stretch" },
        autoscroll: true,
        viewConfig: {
          enableTextSelection: true,
        },
        store: {
          autoLoad: true,
          remoteSort: false,
          remoteFilter: false,
          pageSize: 0,
          fields: [
            //
            { name: "ID", type: "float" },
            { name: "JUMLAHKEMASAN", type: "float" },
            { name: "JUMLAHSATUAN", type: "float" },
            { name: "KODEASALBAHANBAKU", type: "string" },
            { name: "KODEFASILITASTARIF", type: "string" },
            { name: "KODEJENISPUNGUTAN", type: "string" },
            { name: "KODEJENISTARIF", type: "string" },
            { name: "KODESATUANBARANG", type: "string" },
            { name: "NILAIBAYAR", type: "float" },
            { name: "NILAIFASILITAS", type: "float" },
            { name: "NILAISUDAHDILUNASI", type: "float" },
            { name: "SERIBAHANBAKU", type: "string" },
            { name: "SERIBARANG", type: "string" },
            { name: "TARIF", type: "float" },
            { name: "TARIFFASILITAS", type: "float" },
            { name: "BARANGTRANSID", type: "string" },
            { name: "EDS_NOMOR_AJU", type: "string" },
            { name: "EDS_SA_NO", type: "string" },
            { name: "EDS_ID_HEADER", type: "string" },
            { name: "ID_COMPANY", type: "string" },
            { name: "INVOICE_NO", type: "string" },
          ],
          proxy: {
            type: "ajax",
            disableCaching: false,
            noCache: false,
            headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
            actionMethods: { read: "POST" },
            url: vconfig.service_api + "bcout_41/bcout_41s",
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
                var FRM = Ext.ComponentQuery.query("FRMbcout_41 form")[0];
                var GRIDbarang = Ext.ComponentQuery.query("GRIDbarang")[0];
                var sm = GRIDbarang.getSelectionModel();
                var rs = sm.getSelection()[0].data;
                var vdt = FRM.getValues(false, false, false, true);
                operation.setParams({
                  method: "read_dokumen_bahan_baku",
                  NOMOR_AJU: vdt.NOMOR_AJU,
                  INVOICE_NO: rs.INVOICE_NO,
                  SERIBARANG: rs.SERIBARANG,
                });
              } catch (ex) {
                COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
              }
            },
          },
        },
        plugins: ["filterfield"],
        columns: [
          { header: "SERIBARANG", dataIndex: "SERIBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "SERIBAHANBAKU", dataIndex: "SERIBAHANBAKU", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "KODEBARANG", dataIndex: "KODEBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "URAIANBARANG", dataIndex: "URAIANBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "NOMORAJUDOKASAL", dataIndex: "NOMORAJUDOKASAL", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "NOMORDAFTARDOKASAL", dataIndex: "NOMORDAFTARDOKASAL", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "JUMLAHSATUAN", dataIndex: "JUMLAHSATUAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "KODEASALBAHANBAKU", dataIndex: "KODEASALBAHANBAKU", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "KODEFASILITASTARIF", dataIndex: "KODEFASILITASTARIF", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "KODEJENISPUNGUTAN", dataIndex: "KODEJENISPUNGUTAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "KODEJENISTARIF", dataIndex: "KODEJENISTARIF", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "KODESATUANBARANG", dataIndex: "KODESATUANBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "NILAIBAYAR", dataIndex: "NILAIBAYAR", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "NILAIFASILITAS", dataIndex: "NILAIFASILITAS", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "NILAISUDAHDILUNASI", dataIndex: "NILAISUDAHDILUNASI", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "SERIBAHANBAKU", dataIndex: "SERIBAHANBAKU", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "TARIF", dataIndex: "TARIF", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "TARIFFASILITAS", dataIndex: "TARIFFASILITAS", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "BARANGTRANSID", dataIndex: "BARANGTRANSID", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "EDS_NOMOR_AJU", dataIndex: "EDS_NOMOR_AJU", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "EDS_SA_NO", dataIndex: "EDS_SA_NO", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "EDS_ID_HEADER", dataIndex: "EDS_ID_HEADER", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "ID_COMPANY", dataIndex: "ID_COMPANY", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "INVOICE_NO", dataIndex: "INVOICE_NO", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
        ],

      },
    },
  ],
  columns: [
    { header: "INVOICE_NO", dataIndex: "INVOICE_NO", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "INVOICE_DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "SERIBARANG", dataIndex: "SERIBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "NOMORAJU", dataIndex: "NOMORAJU", sortable: true, width: 200, hidden: false, filter: { xtype: "textfield" } },
    { header: "KODEBARANG", dataIndex: "KODEBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "URAIAN", dataIndex: "URAIAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "TIPE", dataIndex: "TIPE", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "SPESIFIKASILAIN", dataIndex: "SPESIFIKASILAIN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "JUMLAHSATUAN", dataIndex: "JUMLAHSATUAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "HARGASATUAN", dataIndex: "HARGASATUAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },

    { header: "HARGAPENYERAHAN", dataIndex: "HARGAPENYERAHAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },

    { header: "CIF", dataIndex: "CIF", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "CIFRUPIAH", dataIndex: "CIFRUPIAH", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "POSTARIF", dataIndex: "POSTARIF", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "BRUTO", dataIndex: "BRUTO", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "NETTO", dataIndex: "NETTO", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },

    { header: "DISKON", dataIndex: "DISKON", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "FLAG4TAHUN", dataIndex: "FLAG4TAHUN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "FOB", dataIndex: "FOB", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "FREIGHT", dataIndex: "FREIGHT", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "HARGAEKSPOR", dataIndex: "HARGAEKSPOR", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },

    { header: "HARGAPEROLEHAN", dataIndex: "HARGAPEROLEHAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "ISIPERKEMASAN", dataIndex: "ISIPERKEMASAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "JUMLAHKEMASAN", dataIndex: "JUMLAHKEMASAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "JUMLAHREALISASI", dataIndex: "JUMLAHREALISASI", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },

    { header: "IDBARANG", dataIndex: "IDBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "ASURANSI", dataIndex: "ASURANSI", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },

    { header: "KODEASALBAHANBAKU", dataIndex: "KODEASALBAHANBAKU", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "KODEASALBARANG", dataIndex: "KODEASALBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },

    { header: "KODEDOKASAL", dataIndex: "KODEDOKASAL", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "KODEDOKUMEN", dataIndex: "KODEDOKUMEN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "KODEGUNABARANG", dataIndex: "KODEGUNABARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "KODEJENISKEMASAN", dataIndex: "KODEJENISKEMASAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "KODEKATEGORIBARANG", dataIndex: "KODEKATEGORIBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "KODEKONDISIBARANG", dataIndex: "KODEKONDISIBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "KODENEGARAASAL", dataIndex: "KODENEGARAASAL", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "KODEPERHITUNGAN", dataIndex: "KODEPERHITUNGAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "KODESATUANBARANG", dataIndex: "KODESATUANBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "MERK", dataIndex: "MERK", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "NDPBM", dataIndex: "NDPBM", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "NILAIBARANG", dataIndex: "NILAIBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "NILAIJASA", dataIndex: "NILAIJASA", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "NILAITAMBAH", dataIndex: "NILAITAMBAH", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },


    { header: "UANGMUKA", dataIndex: "UANGMUKA", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "UKURAN", dataIndex: "UKURAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },

    { header: "VOLUME", dataIndex: "VOLUME", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "HARGAPATOKAN", dataIndex: "HARGAPATOKAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "KODEDAERAHASAL", dataIndex: "KODEDAERAHASAL", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "NILAIDANASAWIT", dataIndex: "NILAIDANASAWIT", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
    { header: "BARANGTRANSID", dataIndex: "BARANGTRANSID", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
  ],
  bbar: {
    xtype: "pagingtoolbar",
    displayInfo: true,
    displayMsg: "Displaying topics {0} - {1} of {2}",
    emptyMsg: "No topics to display",
  },
});
