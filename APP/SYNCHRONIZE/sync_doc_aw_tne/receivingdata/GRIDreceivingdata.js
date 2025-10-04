Ext.define("TDK.SYNCHRONIZE.sync_doc_aw_tne.receivingdata.GRIDreceivingdata", {
  extend: "Ext.form.Panel",
  alias: "widget.GRIDreceivingdata",
  reference: "GRIDreceivingdata",
  frame: false,
  border: true,
  autoScroll: true,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  requires: [],
  items: [
    {
      xtype: "grid",
      pid: "GRIDreceivingdata_supplier",
      emptyText: "No Matching Records",
      autoScroll: true,
      title: "",
      height: 150,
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
          url: vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tnes",
          extraParams: {
            method: "read_receivingdata_header",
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
        { header: "RECEIPT_NO", dataIndex: "RECEIPT_NO", sortable: true, width: 200 },
        { header: "RECEIPT_DATE", dataIndex: "RECEIPT_DATE", sortable: true, width: 100 },
        { header: "RECEIPT_USER", dataIndex: "RECEIPT_USER", sortable: true, width: 100 },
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
      pid: "GRIDreceivingdata_supplier",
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
          url: vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tnes",
          extraParams: {
            method: "read_receivingdata_detail",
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

        { header: "RECEIPT_DATE", dataIndex: "RECEIPT_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "RECEIPT_NO", dataIndex: "RECEIPT_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "INVOICE_NO", dataIndex: "INVOICE_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "PART_NO", dataIndex: "PART_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "PART_NO", dataIndex: "MAPP_PARTNO", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "RECEIPT_QTY", dataIndex: "RECEIPT_QTY", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "JUMLAH_SATUAN", dataIndex: "JUMLAH_SATUAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "RECEIVE_CONVERTION", dataIndex: "RECEIVE_CONVERTION", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "RECEIVE_UOM", dataIndex: "RECEIVE_UOM", sortable: true, width: 100, filter: { xtype: "textfield" } },

        /*
        { header: "KURS", dataIndex: "KURS", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "KURS_RATE", dataIndex: "KURS_RATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "KURS_PER_UNIT", dataIndex: "KURS_PER_UNIT", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "IDR_PER_UNIT", dataIndex: "IDR_PER_UNIT", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "USD", dataIndex: "USD", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "USD_RATE", dataIndex: "USD_RATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "USD_PER_UNIT", dataIndex: "USD_PER_UNIT", sortable: true, width: 100, filter: { xtype: "textfield" } },
*/
        { header: "SERI_BARANG", dataIndex: "SERI_BARANG", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "HSCODE", dataIndex: "HSCODE", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "BC_TYPE", dataIndex: "BC_TYPE", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "NOMOR_AJU", dataIndex: "NOMOR_AJU", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "TANGGAL_AJU", dataIndex: "TANGGAL_AJU", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "NOMOR_DAFTAR", dataIndex: "NOMOR_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "TANGGAL_DAFTAR", dataIndex: "TANGGAL_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "SUPPLIER_KODE_INTERNAL", dataIndex: "SUPPLIER_KODE_INTERNAL", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "SUPPLIER_NAME", dataIndex: "SUPPLIER_NAME", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "CREATE_USER", dataIndex: "CREATE_USER", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "CREATE_DATE", dataIndex: "CREATE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "UPDATE_USER", dataIndex: "UPDATE_USER", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "UPDATE_DATE", dataIndex: "UPDATE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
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
