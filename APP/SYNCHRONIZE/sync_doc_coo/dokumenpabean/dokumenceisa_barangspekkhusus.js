Ext.define("TDK.SYNCHRONIZE.sync_doc_coo.dokumenpabean.dokumenceisa_barangspekkhusus", {
    extend: "Ext.form.Panel",
    alias: "widget.dokumenceisa_barangspekkhusus",
    reference: "dokumenceisa_barangspekkhusus",
    frame: false,
    border: true,
    autoScroll: true,
    layout: { type: "vbox", pack: "start", align: "stretch" },
    requires: [],
    fieldDefaults: {
      labelAlign: "left",
      labelWidth: 90,
      margin: "0 10 5 0",
    },
    items: [
      {
        xtype: "grid",
        pid: "GRIDdokumenceisa_barangspekkhusus",
        emptyText: "No Matching Records",
        autoScroll: true,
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
            url: vconfig.service_api + "sync_doc/sync_docs",
            extraParams: {
              method: "read_dokumenpabean_header",
              module: "coo",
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
                var GRID = Ext.ComponentQuery.query("sync_doc_coo GRIDsync_doc_coo grid[pid=GRIDsync_doc_coo]")[0];
                var vdt = GRID.getSelectionModel().getSelection()[0].data;
                operation.setParams({
                  INVOICE_NO: vdt.INVOICE_NO,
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
          { header: "INVOICE_NO", dataIndex: "INVOICE_NO", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "INVOICE_DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "SERIBARANG", dataIndex: "SERIBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "NOMORAJU", dataIndex: "NOMORAJU", sortable: true, width: 200, hidden: false, filter: { xtype: "textfield" } },
          { header: "IDBARANG", dataIndex: "IDBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "ASURANSI", dataIndex: "ASURANSI", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "BRUTO", dataIndex: "BRUTO", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "CIF", dataIndex: "CIF", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "CIFRUPIAH", dataIndex: "CIFRUPIAH", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "DISKON", dataIndex: "DISKON", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "FLAG4TAHUN", dataIndex: "FLAG4TAHUN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "FOB", dataIndex: "FOB", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "FREIGHT", dataIndex: "FREIGHT", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "HARGAEKSPOR", dataIndex: "HARGAEKSPOR", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "HARGAPENYERAHAN", dataIndex: "HARGAPENYERAHAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "HARGAPEROLEHAN", dataIndex: "HARGAPEROLEHAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "HARGASATUAN", dataIndex: "HARGASATUAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "ISIPERKEMASAN", dataIndex: "ISIPERKEMASAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "JUMLAHKEMASAN", dataIndex: "JUMLAHKEMASAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "JUMLAHREALISASI", dataIndex: "JUMLAHREALISASI", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "JUMLAHSATUAN", dataIndex: "JUMLAHSATUAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "KODEASALBAHANBAKU", dataIndex: "KODEASALBAHANBAKU", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "KODEASALBARANG", dataIndex: "KODEASALBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "KODEBARANG", dataIndex: "KODEBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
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
          { header: "NETTO", dataIndex: "NETTO", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "NILAIBARANG", dataIndex: "NILAIBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "NILAIJASA", dataIndex: "NILAIJASA", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "NILAITAMBAH", dataIndex: "NILAITAMBAH", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "POSTARIF", dataIndex: "POSTARIF", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "SPESIFIKASILAIN", dataIndex: "SPESIFIKASILAIN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "TIPE", dataIndex: "TIPE", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "UANGMUKA", dataIndex: "UANGMUKA", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "UKURAN", dataIndex: "UKURAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "URAIAN", dataIndex: "URAIAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "VOLUME", dataIndex: "VOLUME", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "HARGAPATOKAN", dataIndex: "HARGAPATOKAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "KODEDAERAHASAL", dataIndex: "KODEDAERAHASAL", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "NILAIDANASAWIT", dataIndex: "NILAIDANASAWIT", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "BARANGTRANSID", dataIndex: "BARANGTRANSID", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
        ],
        bbar: ["-"],
      },
    ],
    dockedItems: [
      {
        xtype: "toolbar",
        height: 30,
        dock: "top",
        items: [
          "-",
          {
            xtype: "button",
            pid: "btrefresh",
            icon: vconfig.getstyle + "icon/update.ico",
            tooltip: "Refresh Data",
            handler: function () {
              var me = this;
              console.log(me);
              var GRID = Ext.ComponentQuery.query("dokumenpabean dokumenceisa_barangspekkhusus grid[pid=GRIDdokumenceisa_barangspekkhusus]")[0];
              GRID.getStore().load();
            },
          },
        ],
        // other options....
      },
    ],
  });
  