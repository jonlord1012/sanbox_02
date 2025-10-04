Ext.define("TDK.SYNCHRONIZE.sync_doc_out_aw.dokumenpabean.dokumenpabean_bahan_baku", {
  extend: "Ext.form.Panel",
  alias: "widget.dokumenpabean_bahan_baku",
  reference: "dokumenpabean_bahan_baku",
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
      pid: "GRIDdokumenpabean_bahan_baku",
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
            method: "read_dokumenpabean_bahan_baku",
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
        { header: "CIF", dataIndex: "CIF", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "CIFRUPIAH", dataIndex: "CIFRUPIAH", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "HARGAPENYERAHAN", dataIndex: "HARGAPENYERAHAN", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "HARGAPEROLEHAN", dataIndex: "HARGAPEROLEHAN", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "JUMLAHSATUAN", dataIndex: "JUMLAHSATUAN", sortable: true, width: 85, filter: { xtype: "textfield" }, renderer: "formatQty" },
        { header: "KODEASALBAHANBAKU", dataIndex: "KODEASALBAHANBAKU", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "KODEBARANG", dataIndex: "KODEBARANG", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "KODEDOKASAL", dataIndex: "KODEDOKASAL", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "KODEDOKUMEN", dataIndex: "KODEDOKUMEN", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "KODEKANTOR", dataIndex: "KODEKANTOR", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "KODESATUANBARANG", dataIndex: "KODESATUANBARANG", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "MERKBARANG", dataIndex: "MERKBARANG", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "NDPBM", dataIndex: "NDPBM", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "NETTO", dataIndex: "NETTO", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatQty" },
        { header: "NILAIJASA", dataIndex: "NILAIJASA", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "NOMORAJUDOKASAL", dataIndex: "NOMORAJUDOKASAL", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "NOMORDAFTARDOKASAL", dataIndex: "NOMORDAFTARDOKASAL", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "POSTARIF", dataIndex: "POSTARIF", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "SERIBAHANBAKU", dataIndex: "SERIBAHANBAKU", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "SERIBARANG", dataIndex: "SERIBARANG", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "SERIBARANGDOKASAL", dataIndex: "SERIBARANGDOKASAL", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "SERIIJIN", dataIndex: "SERIIJIN", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "SPESIFIKASILAINBARANG", dataIndex: "SPESIFIKASILAINBARANG", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "TANGGALDAFTARDOKASAL", dataIndex: "TANGGALDAFTARDOKASAL", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "TIPEBARANG", dataIndex: "TIPEBARANG", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "UKURANBARANG", dataIndex: "UKURANBARANG", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "URAIANBARANG", dataIndex: "URAIANBARANG", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "EDS NOMOR AJU", dataIndex: "EDS_NOMOR_AJU", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "EDS SA NO", dataIndex: "EDS_SA_NO", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "ID COMPANY", dataIndex: "ID_COMPANY", sortable: true, width: 50, filter: { xtype: "textfield" } },
        { header: "CREATE USER", dataIndex: "CREATE_USER", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "CREATE DATE", dataIndex: "CREATE_DATE", sortable: true, width: 85, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "UPDATE USER", dataIndex: "UPDATE_USER", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "UPDATE DATE", dataIndex: "UPDATE_DATE", sortable: true, width: 85, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "BARANGTRANSID", dataIndex: "BARANGTRANSID", sortable: true, width: 85, filter: { xtype: "textfield" }, hidden: true },
        { header: "EDS ID HEADER", dataIndex: "EDS_ID_HEADER", sortable: true, width: 85, filter: { xtype: "textfield" }, hidden: true },

      ],
      bbar: [{
        xtype: "toolbar",
        height: 30,
        dock: "top",
        items: [
          "-",
          {
            xtype: "button",
            pid: "btrefresh",
            text: "Refresh",
            icon: vconfig.getstyle + "icon/update.ico",
            tooltip: "Refresh Data",
            handler: function () {
              var GRID = Ext.ComponentQuery.query("dokumenpabean_bahan_baku grid[pid=GRIDdokumenpabean_bahan_baku]")[0];
              GRID.getStore().load();
            },
          },
        ],
        // other options....
      },],
    },
  ],
});
