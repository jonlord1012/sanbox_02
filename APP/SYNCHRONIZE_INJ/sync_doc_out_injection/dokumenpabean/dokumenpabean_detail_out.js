Ext.define("TDK.SYNCHRONIZE.sync_doc_out_aw.dokumenpabean.dokumenpabean_detail_out", {
  extend: "Ext.form.Panel",
  alias: "widget.dokumenpabean_detail_out",
  reference: "dokumenpabean_detail_out",
  frame: false,
  border: true,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  requires: ["TDK.SYNCHRONIZE.sync_doc_out_aw.dokumenpabean.Cdokumenpabean"],
  controller: "Cdokumenpabean",
  fieldDefaults: {
    labelAlign: "left",
    labelWidth: 90,
    margin: "0 10 5 0",
  },
  items: [
    {
      xtype: "grid",
      pid: "GRIDdokumenpabean_detail_out",
      emptyText: "No Matching Records",
      flex: 1,
      store: {
        autoLoad: true,
        remoteSort: false,
        remoteFilter: false,
        pageSize: 0,
        proxy: {
          type: "ajax",
          disableCaching: false,
          noCache: false,
          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
          actionMethods: { read: "POST" },
          url: vconfig.service_api + "sync_doc_out_aw/sync_doc_out_aws",
          extraParams: {
            method: "read_dokumenpabean_detail_out",
            module: "aw",
          },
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
              var GRID = Ext.ComponentQuery.query("sync_doc_out_aw GRIDsync_doc_out_aw grid[pid=GRIDsync_doc_out_aw]")[0];
              var vdt = GRID.getSelectionModel().getSelection()[0].data;
              operation.setParams({
                NOMOR_AJU: vdt.NOMOR_AJU,
              });
            } catch (ex) {
              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
            }
          },
        },
      },

      plugins: ["filterfield"],
      viewConfig: {
        enableTextSelection: true,
      },
      columns: [
        { xtype: "rownumberer", width: 50 },
        { header: "ID", dataIndex: "ID", sortable: true, width: 20, filter: { xtype: "textfield" }, hidden: true },
        { header: "MAPP PARTNO", dataIndex: "MAPP_PARTNO", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "ASURANSI", dataIndex: "ASURANSI", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "BRUTO", dataIndex: "BRUTO", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "CIF", dataIndex: "CIF", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "CIFRUPIAH", dataIndex: "CIFRUPIAH", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "DISKON", dataIndex: "DISKON", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "FLAG4TAHUN", dataIndex: "FLAG4TAHUN", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "FOB", dataIndex: "FOB", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "FREIGHT", dataIndex: "FREIGHT", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "HARGAEKSPOR", dataIndex: "HARGAEKSPOR", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "HARGAPENYERAHAN", dataIndex: "HARGAPENYERAHAN", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "HARGAPEROLEHAN", dataIndex: "HARGAPEROLEHAN", sortable: true, width: 100, filter: { xtype: "textfield" }, hidden: true, renderer: "formatAmount" },
        { header: "HARGASATUAN", dataIndex: "HARGASATUAN", sortable: true, width: 100, filter: { xtype: "textfield" }, hidden: true, renderer: "formatAmount" },
        { header: "ISIPERKEMASAN", dataIndex: "ISIPERKEMASAN", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "JUMLAHKEMASAN", dataIndex: "JUMLAHKEMASAN", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "JUMLAHREALISASI", dataIndex: "JUMLAHREALISASI", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "JUMLAHSATUAN", dataIndex: "JUMLAHSATUAN", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "KODEASALBAHANBAKU", dataIndex: "KODEASALBAHANBAKU", sortable: true, width: 85, filter: { xtype: "textfield" }, hidden: true },
        { header: "KODEASALBARANG", dataIndex: "KODEASALBARANG", sortable: true, width: 85, filter: { xtype: "textfield" }, hidden: true },
        { header: "KODEBARANG", dataIndex: "KODEBARANG", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "KODEDOKASAL", dataIndex: "KODEDOKASAL", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "KODEDOKUMEN", dataIndex: "KODEDOKUMEN", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "KODEGUNABARANG", dataIndex: "KODEGUNABARANG", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "KODEJENISKEMASAN", dataIndex: "KODEJENISKEMASAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "KODEKATEGORIBARANG", dataIndex: "KODEKATEGORIBARANG", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "KODEKONDISIBARANG", dataIndex: "KODEKONDISIBARANG", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "KODENEGARAASAL", dataIndex: "KODENEGARAASAL", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "KODEPERHITUNGAN", dataIndex: "KODEPERHITUNGAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "KODESATUANBARANG", dataIndex: "KODESATUANBARANG", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "MERK", dataIndex: "MERK", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "NDPBM", dataIndex: "NDPBM", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "NETTO", dataIndex: "NETTO", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "NILAIBARANG", dataIndex: "NILAIBARANG", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "NILAIJASA", dataIndex: "NILAIJASA", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "NILAITAMBAH", dataIndex: "NILAITAMBAH", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "NOMORAJU", dataIndex: "NOMORAJU", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "POSTARIF", dataIndex: "POSTARIF", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "SERIBARANG", dataIndex: "SERIBARANG", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "SPESIFIKASILAIN", dataIndex: "SPESIFIKASILAIN", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "TIPE", dataIndex: "TIPE", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "UANGMUKA", dataIndex: "UANGMUKA", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "UKURAN", dataIndex: "UKURAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "URAIAN", dataIndex: "URAIAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "VOLUME", dataIndex: "VOLUME", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "HARGAPATOKAN", dataIndex: "HARGAPATOKAN", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "KODEDAERAHASAL", dataIndex: "KODEDAERAHASAL", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "NILAIDANASAWIT", dataIndex: "NILAIDANASAWIT", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "BARANGTRANSID", dataIndex: "BARANGTRANSID", sortable: true, width: 100, filter: { xtype: "textfield" }, hidden: true },
        { header: "EDS NOMOR AJU", dataIndex: "EDS_NOMOR_AJU", sortable: true, width: 101, filter: { xtype: "textfield" } },
        { header: "EDS SA NO", dataIndex: "EDS_SA_NO", sortable: true, width: 102, filter: { xtype: "textfield" } },
        { header: "EDS ID HEADER", dataIndex: "EDS_ID_HEADER", sortable: true, width: 85, filter: { xtype: "textfield" }, hidden: true },
        { header: "ID COMPANY", dataIndex: "ID_COMPANY", sortable: true, width: 85, filter: { xtype: "textfield" }, hidden: true },
        { header: "CREATE USER", dataIndex: "CREATE_USER", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "CREATE DATE", dataIndex: "CREATE_DATE", sortable: true, width: 85, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "UPDATE USER", dataIndex: "UPDATE_USER", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "UPDATE DATE", dataIndex: "UPDATE_DATE", sortable: true, width: 85, filter: { xtype: "textfield" }, renderer: "formatDate" },



      ],
      bbar: {
        xtype: "pagingtoolbar",
        displayInfo: true,
        displayMsg: "Displaying topics {0} - {1} of {2}",
        emptyMsg: "No topics to display",
      },
    },
  ],
});
