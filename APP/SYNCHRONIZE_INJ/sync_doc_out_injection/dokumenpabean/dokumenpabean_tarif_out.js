Ext.define("TDK.SYNCHRONIZE.sync_doc_out_aw.dokumenpabean.dokumenpabean_tarif_out", {
  extend: "Ext.form.Panel",
  alias: "widget.dokumenpabean_tarif_out",
  reference: "dokumenpabean_tarif_out",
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
      pid: "GRIDdokumenpabean_tarif_out",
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
            method: "read_dokumenpabean_tarif_out",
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
        { header: "JUMLAHKEMASAN", dataIndex: "JUMLAHKEMASAN", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "JUMLAHSATUAN", dataIndex: "JUMLAHSATUAN", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "KODEASALBAHANBAKU", dataIndex: "KODEASALBAHANBAKU", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "KODEFASILITASTARIF", dataIndex: "KODEFASILITASTARIF", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "KODEJENISPUNGUTAN", dataIndex: "KODEJENISPUNGUTAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "KODEJENISTARIF", dataIndex: "KODEJENISTARIF", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "KODESATUANBARANG", dataIndex: "KODESATUANBARANG", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "NILAIBAYAR", dataIndex: "NILAIBAYAR", sortable: true, width: 200, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "NILAIFASILITAS", dataIndex: "NILAIFASILITAS", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "NILAISUDAHDILUNASI", dataIndex: "NILAISUDAHDILUNASI", sortable: true, width: 200, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "SERIBAHANBAKU", dataIndex: "SERIBAHANBAKU", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "SERIBARANG", dataIndex: "SERIBARANG", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "TARIF", dataIndex: "TARIF", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "TARIFFASILITAS", dataIndex: "TARIFFASILITAS", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "BARANGTRANSID", dataIndex: "BARANGTRANSID", sortable: true, width: 85, filter: { xtype: "textfield" }, hidden: true },
        { header: "EDS NOMOR AJU", dataIndex: "EDS_NOMOR_AJU", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "EDS SA NO", dataIndex: "EDS_SA_NO", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "EDS ID HEADER", dataIndex: "EDS_ID_HEADER", sortable: true, width: 100, filter: { xtype: "textfield" }, hidden: true },
        { header: "ID COMPANY", dataIndex: "ID_COMPANY", sortable: true, width: 85, filter: { xtype: "textfield" }, hidden: true },
        { header: "CREATE USER", dataIndex: "CREATE_USER", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "CREATE DATE", dataIndex: "CREATE_DATE", sortable: true, width: 85, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "UPDATE USER", dataIndex: "UPDATE_USER", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "UPDATE DATE", dataIndex: "UPDATE_DATE", sortable: true, width: 85, filter: { xtype: "textfield" }, renderer: "formatDate" },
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
              var GRID = Ext.ComponentQuery.query("dokumenpabean_tarif_out grid[pid=GRIDdokumenpabean_tarif_out]")[0];
              GRID.getStore().load();
            },
          },
        ],
        // other options....
      },],
    },
  ],
});
