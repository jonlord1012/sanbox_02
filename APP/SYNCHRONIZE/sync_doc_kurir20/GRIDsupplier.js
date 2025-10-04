Ext.define("TDK.SYNCHRONIZE.sync_doc_kurir20.GRIDsupplier", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDsupplier",
  pid: "GRIDsupplier",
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
      url: vconfig.service_api + "sync_doc_kurir20/sync_doc_kurir20s",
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
          operation.setParams({
            method: "read_supplier_draft",
          });
        } catch (ex) {
          COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
        }
      },
    },
  },
  plugins: ["filterfield"],
  columns: [
    { xtype: "rownumberer", width: 40 },
    { header: "VENDOR", dataIndex: "VENDOR", sortable: true, width: 100, filter: { xtype: "textfield" } },
    { header: "KODE_INTERNAL", dataIndex: "KODE_INTERNAL", sortable: true, width: 100, filter: { xtype: "textfield" } },
    { header: "NAMA", dataIndex: "NAMA", sortable: true, width: 300, filter: { xtype: "textfield" } },
    { header: "ALAMAT", dataIndex: "ALAMAT", sortable: true, flex: 1, filter: { xtype: "textfield" } },
    { header: "KODE NEGARA", dataIndex: "KODE_NEGARA", sortable: true, width: 100, filter: { xtype: "textfield" } },
  ],
  bbar: {},
});
