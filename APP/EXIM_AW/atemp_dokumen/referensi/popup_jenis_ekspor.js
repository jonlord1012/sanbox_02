var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.EXIM_AW.atemp_dokumen.referensi.popup_jenis_ekspor", {
  extend: "Ext.window.Window",
  alias: "widget.popup_jenis_ekspor",
  reference: "popup_jenis_ekspor",
  title: "Daftar Ekspor",
  closeAction: "destroy",
  modal: true,
  centered: true,
  bodyPadding: "5 5 5 5",
  width: mainpanel.getWidth() * 0.35,
  height: mainpanel.getHeight() * 0.7,
  layout: "fit",
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  items: [
    {
      xtype: "grid",
      pid: "popup_jenis_ekspor",
      emptyText: "No Matching Records",
      autoScroll: true,
      flex: 1,
      store: {
        autoLoad: true,
        remoteSort: true,
        remoteFilter: true,
        pageSize: 15,
        proxy: {
          type: "ajax",
          disableCaching: false,
          noCache: false,
          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
          actionMethods: { read: "POST" },
          url: vconfig.service_api + "referensi_ekspor/referensi_ekspors",
          reader: {
            type: "json",
            rootProperty: "Rows",
            totalProperty: "TotalRows",
            successProperty: "success",
          },
        },
        listeners: {
          //
        },
      },
      plugins: ["filterfield"],
      columns: [
        { xtype: "rownumberer", width: 40 },
        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "Kode", dataIndex: "KODE_JENIS_EKSPOR" },
        { sortable: true, flex: 1, filter: { xtype: "textfield" }, header: "Nama", dataIndex: "URAIAN_EKSPOR" },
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
