Ext.define("TDK.SYNCHRONIZE.sync_doc_aw_tne.sumberdata.GRIDsumberdata", {
  extend: "Ext.form.Panel",
  alias: "widget.GRIDsumberdata",
  reference: "GRIDsumberdata",
  frame: false,
  border: true,
  autoScroll: true,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  requires: [],
  items: [
    {
      xtype: "grid",
      pid: "GRIDsumberdata",
      emptyText: "No Matching Records",
      autoScroll: true,
      title: "",
      flex: 1,
      plugins: ["filterfield", "gridexporter"],
      viewConfig: {
        enableTextSelection: true,
      },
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
          url: vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tnes",
          extraParams: {
            method: "read_original",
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
              var GRID = Ext.ComponentQuery.query("sync_doc_aw_tne GRIDsync_doc_aw_tne grid[pid=GRIDsync_doc_aw_tne]")[0];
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
      columns: [
        { xtype: "rownumberer", width: 40 },
        { header: "VENDOR", dataIndex: "VENDOR", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "VENDOR NAME", dataIndex: "VENDOR_NAME", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "INVOICE NO", dataIndex: "INVOICE_NO", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "INVOICE DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 80, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "FAKTUR NO", dataIndex: "FAKTUR_NO", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "FAKTUR DATE", dataIndex: "FAKTUR_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "GR NUMBER", dataIndex: "GR_NUMBER", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "GR DATE", dataIndex: "GR_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "GR SUPPLIERNO", dataIndex: "GR_SUPPLIERNO", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "GR SUPPLIER DATE", dataIndex: "GR_SUPPLIER_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "PO NUMBER", dataIndex: "PO_NUMBER", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "PO DATE", dataIndex: "PO_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "LOT NO", dataIndex: "LOT_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "PART CODE", dataIndex: "PART_CODE", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "BC CODE", dataIndex: "BC_CODE", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "ITEM NAME", dataIndex: "PART_NUMBER", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "PART UNIT", dataIndex: "PART_UNIT", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "GR QTY", dataIndex: "GR_QTY", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatQty" },
        { header: "CONVERTION", dataIndex: "RECEIVE_CONVERTION", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatQty" },
        { header: "CONV. UNIT", dataIndex: "RECEIVE_UOM", sortable: true, width: 100, filter: { xtype: "textfield" }, },
        { header: "HARGA", dataIndex: "HARGA", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "CURRENCY", dataIndex: "CURRENCY", sortable: true, width: 100, filter: { xtype: "textfield" }, },
        { header: "NDPBM", dataIndex: "NDPBM", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "CARA BAYAR", dataIndex: "CARA_BAYAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "CIF", dataIndex: "CIF", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "NETTO", dataIndex: "NETTO", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatQty" },
        { header: "BRUTO", dataIndex: "BRUTO", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatQty" },
        { header: "JUMLAH KEMASAN", dataIndex: "JUMLAH_KEMASAN", sortable: true, width: 100, filter: { xtype: "textfield" }, },
        { header: "JENIS KEMASAN", dataIndex: "JENIS_KEMASAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
      ],
      bbar: {
        xtype: "pagingtoolbar",
        displayInfo: true,
        displayMsg: "Total Data {2}",
        emptyMsg: "No topics to display",
      },
    },
  ],
  dockedItems: [
    {
      xtype: "toolbar",
      height: 30,
      dock: "top",
      items: [
        "-",
        "->",
        {
          xtype: "button",
          text: "Download",
          pid: "btsumberdata_download",
          icon: vconfig.getstyle + "icon/excel.ico",
          tooltip: "Download Data",
          handler: "btsumberdata_download",
          cfg: {
            type: "excel07",
            ext: "xlsx",
          },
        },
      ],
      // other options....
    },
  ],
});
