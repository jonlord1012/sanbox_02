Ext.define("TDK.SYNCHRONIZE.sync_doc_out_aw.GRIDsync_doc_out_aw_invoice_wms", {
  extend: "Ext.grid.Panel",
  alias: "widget.GRIDsync_doc_out_aw_invoice_wms",
  reference: "GRIDsync_doc_out_aw_invoice_wms",
  requires: ["Ext.grid.feature.Grouping"],
  frame: false,
  border: false,
  flex: 1,
  layout: { type: "hbox", pack: "start", align: "stretch" },
  requires: [],
  /*items: [
    {*/
      xtype: "GRIDsync_doc_out_aw_invoice_wms",
      pid: "GRIDsync_doc_out_aw_invoice_wms",
      emptyText: "No Matching Records",
      /*store: {
        autoLoad: true,
        remoteSort: true,
        remoteFilter: true,
        //pageSize: 20,
        autoScroll: true,
        proxy: {
          type: "ajax",
          disableCaching: false,
          noCache: false,
          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
          actionMethods: { read: "POST" },
          url: vconfig.service_api + "sync_doc_out_aw/sync_doc_out_aws",
          extraParams: {
            method: "view_invoice_wms",
            module: "aw",
          },
          reader: {
            type: "json",
            rootProperty: "Rows",
            totalProperty: "TotalRows",
            successProperty: "success",
          },
        },

      },*/
      plugins: ["filterfield"],
      viewConfig: {
        enableTextSelection: true,
      },
      columns: [
        { xtype: "rownumberer", width: 40 },
        /*{
          xtype: "actioncolumn",
          width: 35,
          align: "center",
          menuDisabled: true,
          sortable: false,
          items: [
            {
              icon: vconfig.getstyle + "icon/grid.png",
              handler: "btdetail_invoice_click",
              tooltip: "Detail Dokumen",
            },
          ],
        },*/
        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "SA NUMBER", dataIndex: "SA_NO" },
        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "SA DATE", dataIndex: "SA_DATE" },
        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "INV NUMBER", dataIndex: "SA_NO" },
        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "INV DATE", dataIndex: "SA_DATE" },
        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "TANGGAL KIRIM", dataIndex: "TANGGAL_KIRIM" },
        { sortable: true, width: 250, filter: { xtype: "textfield" }, header: "CUSTOMER NAME", dataIndex: "CUST_NAME" },
        { sortable: true, width: 180, filter: { xtype: "textfield" }, header: "TOTAL PALLET", dataIndex: "TOTAL_PALLET" },
        { sortable: true, width: 90, filter: { xtype: "textfield" }, header: "JUMLAH KEMASAN", dataIndex: "JUMLAH_KEMASAN" },
        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "FROM PLB", dataIndex: "FROM_PLB" },

      ],
      bbar: {
        xtype: "pagingtoolbar",
        displayInfo: true,
        displayMsg: "Displaying topics {0} - {1} of {2}",
        emptyMsg: "No topics to display",
      },
    /*},
  ],*/
});
