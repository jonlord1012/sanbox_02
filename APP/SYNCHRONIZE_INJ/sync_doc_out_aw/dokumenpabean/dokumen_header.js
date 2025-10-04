Ext.define("TDK.SYNCHRONIZE.sync_doc_out_aw.dokumenpabean.dokumen_header_out", {
  extend: "Ext.form.Panel",
  alias: "widget.dokumen_header_out",
  reference: "dokumen_header_out",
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
      pid: "GRIDdokumen_header_out",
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
          url: vconfig.service_api + "sync_doc_out_aw/sync_doc_out_aws",
          extraParams: {
            method: "read_dokumenpabean_header",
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
        { sortable: true, width: 300, filter: { xtype: "textfield" }, header: "NAMA KOLOM", dataIndex: "FIELDNAME" },
        { sortable: true, flex: 1, filter: { xtype: "textfield" }, header: "VALUE", dataIndex: "VALUENAME" },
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
            var GRID = Ext.ComponentQuery.query("dokumenpabean dokumen_header_out grid[pid=GRIDdokumen_header_out]")[0];
            GRID.getStore().load();
          },
        },
      ],
      // other options....
    },
  ],
});
