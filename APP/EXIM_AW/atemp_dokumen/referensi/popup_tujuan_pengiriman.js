var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.EXIM_AW.atemp_dokumen.referensi.popup_tujuan_pengiriman", {
  extend: "Ext.window.Window",
  alias: "widget.popup_tujuan_pengiriman",
  reference: "popup_tujuan_pengiriman",
  title: "Daftar Tujuan Pengiriman",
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
      pid: "popup_tujuan_pengiriman",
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
          url: vconfig.service_api + "referensi_tujuan_pengiriman/referensi_tujuan_pengirimans",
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
        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "Kode Dokumen", dataIndex: "KODE_DOKUMEN" },
        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "Kode", dataIndex: "KODE_TUJUAN_PENGIRIMAN" },
        { sortable: true, flex: 1, filter: { xtype: "textfield" }, header: "Uraian", dataIndex: "URAIAN_TUJUAN_PENGIRIMAN" },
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
