Ext.define("TDK.SYNCHRONIZE.sync_doc_out_aw.dokumenpabean.dokumenpabean_lampiran_out", {
  extend: "Ext.form.Panel",
  alias: "widget.dokumenpabean_lampiran_out",
  reference: "dokumenpabean_lampiran_out",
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
      pid: "GRIDdokumenpabean_lampiran_out",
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
            method: "read_dokumenpabean_lampiran_out",
            module: "ceisa",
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
        { header: "ID", dataIndex: "ID", sortable: true, width: 80, filter: { xtype: "textfield" }, hidden: true },
        { header: "IDDOKUMEN", dataIndex: "IDDOKUMEN", sortable: true, width: 80, filter: { xtype: "textfield" }, hidden: true },
        { header: "KODEDOKUMEN", dataIndex: "KODEDOKUMEN", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "KODEFASILITAS", dataIndex: "KODEFASILITAS", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "NOMORDOKUMEN", dataIndex: "NOMORDOKUMEN", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "SERIDOKUMEN", dataIndex: "SERIDOKUMEN", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "TANGGALDOKUMEN", dataIndex: "TANGGALDOKUMEN", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "EDS NOMOR AJU", dataIndex: "EDS_NOMOR_AJU", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "EDS SA NO", dataIndex: "EDS_SA_NO", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "EDS ID HEADER", dataIndex: "EDS_ID_HEADER", sortable: true, width: 80, filter: { xtype: "textfield" }, hidden: true },
        { header: "ID COMPANY", dataIndex: "ID_COMPANY", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "CREATE USER", dataIndex: "CREATE_USER", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "CREATE DATE", dataIndex: "CREATE_DATE", sortable: true, width: 80, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "UPDATE USER", dataIndex: "UPDATE_USER", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "UPDATE DATE", dataIndex: "UPDATE_DATE", sortable: true, width: 80, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "KODEIJIN", dataIndex: "KODEIJIN", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "URLDOKUMEN", dataIndex: "URLDOKUMEN", sortable: true, width: 100, filter: { xtype: "textfield" } },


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
              var GRID = Ext.ComponentQuery.query("dokumenpabean_lampiran_out grid[pid=GRIDdokumenpabean_lampiran_out]")[0];
              GRID.getStore().load();
            },
          },
        ],
        // other options....
      },],
    },
  ],
});
