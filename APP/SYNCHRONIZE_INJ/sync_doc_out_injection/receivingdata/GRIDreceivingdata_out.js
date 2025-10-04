Ext.define("TDK.SYNCHRONIZE.sync_doc_out_injection.receivingdata.GRIDreceivingdata_out", {
  extend: "Ext.form.Panel",
  alias: "widget.GRIDreceivingdata_out",
  reference: "GRIDreceivingdata_out",
  frame: false,
  border: true,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  requires: [],
  items: [
    {
      xtype: "grid",
      pid: "GRIDreceivingdata_out_supplier",
      emptyText: "No Matching Records",
      title: "",
      height: 150,
      plugins: ["filterfield"],
      features: [
        {
          ftype: "summary",
          dock: "bottom",
        },
      ],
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
          url: vconfig.service_api + "sync_doc_out_injection/sync_doc_out_injections",
          extraParams: {
            method: "read_packing_list_header",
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
              var GRID = Ext.ComponentQuery.query("sync_doc_out_injection GRIDsync_doc_out_injection grid[pid=GRIDsync_doc_out_injection]")[0];
              var vdt = GRID.getSelectionModel().getSelection()[0].data;
              operation.setParams({
                SA_NO: vdt.SA_NO,
              });
            } catch (ex) {
              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
            }
          },
        },
      },
      columns: [
        { xtype: "rownumberer", width: 40 },
        { header: "INVOICE NO", dataIndex: "INVOICE_NO", sortable: true, width: 200 },
        { header: "INV DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 100, renderer: "formatDate" },
        { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 100 },
        { header: "PART CODE", dataIndex: "CUST_PART_CODE", sortable: true, width: 150 },
        { header: "TOTAL COIL", dataIndex: "COIL", sortable: true, width: 200,
        summaryType: "sum",
        summaryRenderer: function (value, summaryData, dataIndex) {
          return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
        },  },
      ],
      bbar: {
        xtype: "pagingtoolbar",
        displayInfo: true,
        displayMsg: "Total Data {2}",
        emptyMsg: "No topics to display",
      },
    },
    { xtype: "tbspacer", height: 5 },
    {
      xtype: "grid",
      pid: "GRIDreceivingdata_out_supplier",
      emptyText: "No Matching Records",
      autoScroll: true,
      title: "",
      flex: 1,
      plugins: ["filterfield"],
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
          url: vconfig.service_api + "sync_doc_out_injection/sync_doc_out_injections",
          extraParams: {
            method: "read_packing_list",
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
              var GRID = Ext.ComponentQuery.query("sync_doc_out_injection GRIDsync_doc_out_injection grid[pid=GRIDsync_doc_out_injection]")[0];
              var vdt = GRID.getSelectionModel().getSelection()[0].data;
              operation.setParams({
                SA_NO: vdt.SA_NO,
              });
            } catch (ex) {
              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
            }
          },
        },
      },
      columns: [
        { xtype: "rownumberer", width: 40 },
        { header: "SA ID", dataIndex: "SA_ID", sortable: true, width: 20, filter: { xtype: "textfield" }, hidden: true },
        { header: "SA NO", dataIndex: "SA_NO", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "SA DATE", dataIndex: "SA_DATE", sortable: true, width: 85, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "INVOICE NO", dataIndex: "INVOICE_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "INVOICE DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "ETD PORT", dataIndex: "ETD_PORT", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "CUST CODE", dataIndex: "CUST_CODE", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "CUST NAME", dataIndex: "CUST_NAME", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "COUNTRY CODE", dataIndex: "COUNTRY_CODE", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "NAMA PENGANGKUT", dataIndex: "NAMA_PENGANGKUT", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "NOMOR PENGANGKUT", dataIndex: "NOMOR_PENGANGKUT", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "TOTAL PALLET", dataIndex: "TOTAL_PALLET", sortable: true, width: 85, filter: { xtype: "textfield" }, renderer: "formatqty" },
        { header: "TOTAL BOX", dataIndex: "TOTAL_BOX", sortable: true, width: 85, filter: { xtype: "textfield" }, renderer: "formatqty" },
        { header: "PART CODE", dataIndex: "PART_CODE", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "CUST PART CODE", dataIndex: "CUST_PART_CODE", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "KIND", dataIndex: "KIND", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "WSIZE", dataIndex: "WSIZE", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "MPQ", dataIndex: "MPQ", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "KODE LOT", dataIndex: "KODE_LOT", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "QTY LOT", dataIndex: "QTY_LOT", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "QTY", dataIndex: "QTY", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "COIL", dataIndex: "COIL", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "PRICE", dataIndex: "PRICE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatqty" },
        { header: "AMOUNT", dataIndex: "AMOUNT", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatqty" },
        { header: "WEIGHT", dataIndex: "WEIGHT", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "GROSS WEIGHT", dataIndex: "GROSS_WEIGHT", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "NDPBM", dataIndex: "NDPBM", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatqty" },
        { header: "INVOICE PRICE", dataIndex: "INVOICE_PRICE", sortable: true, width: 200, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "INVOICE PRICE IDR", dataIndex: "INVOICE_PRICE_IDR", sortable: true, width: 200, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "SOURCE STOCKID", dataIndex: "SOURCE_STOCKID", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "SOURCE INVOICE ID", dataIndex: "SOURCE_INVOICE_ID", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "MAPPED GOODS", dataIndex: "MAPPED_GOODS", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "MAPPED CUSTOMER", dataIndex: "MAPPED_CUSTOMER", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "IS PROCESSED", dataIndex: "IS_PROCESSED", sortable: true, width: 20, filter: { xtype: "textfield" } },
        { header: "BC TYPE", dataIndex: "BC_TYPE", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "NOMOR AJU", dataIndex: "NOMOR_AJU", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "TANGGAL AJU", dataIndex: "TANGGAL_AJU", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "NOMOR DAFTAR", dataIndex: "NOMOR_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "TANGGAL DAFTAR", dataIndex: "TANGGAL_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "SERI BARANG", dataIndex: "SERI_BARANG", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "REMARK", dataIndex: "REMARK", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "FLAG01", dataIndex: "FLAG01", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "FLAG02", dataIndex: "FLAG02", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "FLAG03", dataIndex: "FLAG03", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "UPLOAD DATE", dataIndex: "UPLOAD_DATE", sortable: true, width: 85, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "UPLOAD USER", dataIndex: "UPLOAD_USER", sortable: true, width: 85, filter: { xtype: "textfield" } },
        { header: "UPDATE DATE", dataIndex: "UPDATE_DATE", sortable: true, width: 85, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "UPDATE USER", dataIndex: "UPDATE_USER", sortable: true, width: 85, filter: { xtype: "textfield" } },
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
      items: ["-", "->"],
      // other options....
    },
  ],
});
