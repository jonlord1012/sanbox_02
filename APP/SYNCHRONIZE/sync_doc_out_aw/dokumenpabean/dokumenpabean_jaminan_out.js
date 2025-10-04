Ext.define("TDK.SYNCHRONIZE.sync_doc_out_aw.dokumenpabean.dokumenpabean_jaminan_out", {
  extend: "Ext.form.Panel",
  alias: "widget.dokumenpabean_jaminan_out",
  reference: "dokumenpabean_jaminan_out",
  frame: false,
  border: true,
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
      pid: "GRIDdokumenpabean_jaminan_out",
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
            method: "read_dokumenpabean_jaminan_out",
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
        { header: "IDJAMINAN", dataIndex: "IDJAMINAN", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "KODEJENISJAMINAN", dataIndex: "KODEJENISJAMINAN", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "NILAIJAMINAN", dataIndex: "NILAIJAMINAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "NOMORBPJ", dataIndex: "NOMORBPJ", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "NOMORJAMINAN", dataIndex: "NOMORJAMINAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "PENJAMIN", dataIndex: "PENJAMIN", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "TANGGALBPJ", dataIndex: "TANGGALBPJ", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "TANGGALJAMINAN", dataIndex: "TANGGALJAMINAN", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "TANGGALJATUHTEMPO", dataIndex: "TANGGALJATUHTEMPO", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "EDS NOMOR AJU", dataIndex: "EDS_NOMOR_AJU", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "EDS SA NO", dataIndex: "EDS_SA_NO", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "EDS ID HEADER", dataIndex: "EDS_ID_HEADER", sortable: true, width: 100, filter: { xtype: "textfield" }, hidden: true },
        { header: "ID COMPANY", dataIndex: "ID_COMPANY", sortable: true, width: 100, filter: { xtype: "textfield" }, hidden: true },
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
              var GRID = Ext.ComponentQuery.query("dokumenpabean_jaminan_out grid[pid=GRIDdokumenpabean_jaminan_out]")[0];
              GRID.getStore().load();
            },
          },
        ],
        // other options....
      },],
    },
  ],
});
