Ext.define("TDK.SYNCHRONIZE.sync_doc_out_aw.dokumenpabean.dokumenpabean_entitas_out", {
  extend: "Ext.form.Panel",
  alias: "widget.dokumenpabean_entitas_out",
  reference: "dokumenpabean_entitas_out",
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
      pid: "GRIDdokumenpabean_entitas_out",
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
            method: "read_dokumenpabean_entitas_out",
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
        { header: "ID", dataIndex: "ID", sortable: true, width: 150, filter: { xtype: "textfield" }, hidden: true },
        { header: "ALAMATENTITAS", dataIndex: "ALAMATENTITAS", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "KODEENTITAS", dataIndex: "KODEENTITAS", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "KODEJENISAPI", dataIndex: "KODEJENISAPI", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "KODEJENISIDENTITAS", dataIndex: "KODEJENISIDENTITAS", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "KODESTATUS", dataIndex: "KODESTATUS", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "NAMAENTITAS", dataIndex: "NAMAENTITAS", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "NIBENTITAS", dataIndex: "NIBENTITAS", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "NOMORIDENTITAS", dataIndex: "NOMORIDENTITAS", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "NOMORIJINENTITAS", dataIndex: "NOMORIJINENTITAS", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "SERIENTITAS", dataIndex: "SERIENTITAS", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "TANGGALIJINENTITAS", dataIndex: "TANGGALIJINENTITAS", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "KODEDOKUMEN", dataIndex: "KODEDOKUMEN", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "KODENEGARA", dataIndex: "KODENEGARA", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "IDTABLESOURCE", dataIndex: "IDTABLESOURCE", sortable: true, width: 100, filter: { xtype: "textfield" }, hidden: true },
        { header: "EDS NOMOR AJU", dataIndex: "EDS_NOMOR_AJU", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "EDS SA NO", dataIndex: "EDS_SA_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "EDS ID HEADER", dataIndex: "EDS_ID_HEADER", sortable: true, width: 100, filter: { xtype: "textfield" }, hidden: true },
        { header: "ID COMPANY", dataIndex: "ID_COMPANY", sortable: true, width: 100, filter: { xtype: "textfield" }, hidden: true },
        { header: "CREATE USER", dataIndex: "CREATE_USER", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "CREATE DATE", dataIndex: "CREATE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "UPDATE USER", dataIndex: "UPDATE_USER", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "UPDATE DATE", dataIndex: "UPDATE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },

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
