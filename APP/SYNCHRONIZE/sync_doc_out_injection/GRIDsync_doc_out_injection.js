Ext.define("TDK.SYNCHRONIZE.sync_doc_out_injection.GRIDsync_doc_out_injection", {
  extend: "Ext.form.Panel",
  alias: "widget.GRIDsync_doc_out_injection",
  reference: "GRIDsync_doc_out_injection",
  requires: ["Ext.grid.feature.Grouping"],
  frame: false,
  border: false,
  autoScroll: true,
  layout: { type: "hbox", pack: "start", align: "stretch" },
  requires: [],
  items: [
    {
      xtype: "grid",
      pid: "GRIDsync_doc_out_injection",
      emptyText: "No Matching Records",
      autoScroll: true,
      flex: 1,
      store: {
        autoLoad: true,
        remoteSort: true,
        remoteFilter: true,
        pageSize: 20,
        proxy: {
          type: "ajax",
          disableCaching: false,
          noCache: false,
          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
          actionMethods: { read: "POST" },
          url: vconfig.service_api + "sync_doc_out_injection/sync_doc_out_injections",
          extraParams: {
            method: "read_data",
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
              var CBO_FILTERKEY = Ext.ComponentQuery.query("sync_doc_out_injection combobox[name=CBO_FILTERKEY]")[0];
              operation.setParams({
                cbo_filterkey: CBO_FILTERKEY.getValue(),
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
        getRowClass: function (record) {
          if (record.get("MAPPED_CUSTOMER") === null || record.get("MAPPED_CUSTOMER") === '') {
            return "gridrow-red";
          }
          if (record.get("NOMOR_AJU") === null || record.get("NOMOR_AJU") === '') {
            return "gridrow-green";
          }
        },
      },
      columns: [
        { xtype: "rownumberer", width: 40 },
        {
          xtype: "actioncolumn",
          width: 35,
          align: "center",
          menuDisabled: true,
          sortable: false,
          items: [
            {
              icon: vconfig.getstyle + "icon/grid.png",
              handler: "btdetail_rows_click",
              tooltip: "Detail Dokumen",
            },
          ],
        },
        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "CUSTOMER", dataIndex: "MAPPED_CUSTOMER" },
        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "SA NUMBER", dataIndex: "SA_NO" },
        { sortable: true, width: 80, filter: { xtype: "textfield" }, renderer: "formatDate", header: "SA DATE", dataIndex: "SA_DATE" },
        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "INV NUMBER", dataIndex: "INVOICE_NO" },
        { sortable: true, width: 80, filter: { xtype: "textfield" }, renderer: "formatDate", header: "INV DATE", dataIndex: "INVOICE_DATE" },
        { sortable: true, width: 60, filter: { xtype: "textfield" }, header: "BC TYPE", dataIndex: "BC_TYPE" },
        { sortable: true, width: 180, filter: { xtype: "textfield" }, header: "NOMOR AJU", dataIndex: "NOMOR_AJU" },
        { sortable: true, width: 80, filter: { xtype: "textfield" }, renderer: "formatDate", header: "TGL AJU", dataIndex: "TANGGAL_AJU" },
        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "NOMOR DAFTAR", dataIndex: "NOMOR_DAFTAR" },
        { sortable: true, width: 80, filter: { xtype: "textfield" }, renderer: "formatDate", header: "TGL DAFTAR", dataIndex: "TANGGAL_DAFTAR" },

        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "STATUS", dataIndex: "FLAG01" },
        { sortable: true, width: 90, filter: { xtype: "textfield" }, header: "CUST CODE", dataIndex: "CUST_CODE" },
        { sortable: true, width: 250, filter: { xtype: "textfield" }, header: "CUSTOMER NAME", dataIndex: "CUST_NAME" },
        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "TO AW?", dataIndex: "IS_KIRIMBALIK" },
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
