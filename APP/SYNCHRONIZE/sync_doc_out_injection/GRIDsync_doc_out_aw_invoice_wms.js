Ext.define("TDK.SYNCHRONIZE.sync_doc_out_injection.GRIDsync_doc_out_injection_invoice_wms", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDsync_doc_out_injection_invoice_wms",
  pid: "GRIDsync_doc_out_injection_invoice_wms",
  emptyText: "No Matching Records",
  plugins: ["filterfield"],
  simpleSelect: true,
  flex: 1,
  viewConfig: {
    enableTextSelection: true,
  },
  columns: [
    { xtype: "rownumberer", width: 40 },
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
    displayMsg: "Total Data {2}",
    emptyMsg: "No topics to display",
 },
});
