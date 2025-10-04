Ext.define("TDK.SYNCHRONIZE.sync_doc_coo.dokumenpabean.dokumenceisa_dokumen", {
  extend: "Ext.form.Panel",
  alias: "widget.dokumenceisa_dokumen",
  reference: "dokumenceisa_dokumen",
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
      pid: "GRIDdokumenceisa_dokumen",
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
          url: vconfig.service_api + "sync_doc_coo/sync_doc_coos",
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
                method: "read_dokumen_csv40",
                module: "ceisa",
                NOMOR_AJU: vdt.NOMOR_AJU,
                NTABLE: "_FROM_PORTAL40_DOKUMEN",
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
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "NOMOR AJU", dataIndex: "NOMOR AJU" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "SERI", dataIndex: "SERI" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "KODE DOKUMEN", dataIndex: "KODE DOKUMEN" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "NOMOR DOKUMEN", dataIndex: "NOMOR DOKUMEN" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "TANGGAL DOKUMEN", dataIndex: "TANGGAL DOKUMEN" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "KODE FASILITAS", dataIndex: "KODE FASILITAS" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "KODE IJIN", dataIndex: "KODE IJIN" },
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
          text: "Refresh",
          icon: vconfig.getstyle + "icon/update.ico",
          tooltip: "Refresh Data",
          handler: function () {
            var GRID = Ext.ComponentQuery.query("dokumenceisa_dokumen grid[pid=GRIDdokumenceisa_dokumen]")[0];
            GRID.getStore().load();
          },
        },
      ],
      // other options....
    },
  ],
});
