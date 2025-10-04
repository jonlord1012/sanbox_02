Ext.define("TDK.SYNCHRONIZE.sync_doc_out_injection.mappingdata.GRIDmappingdata_out", {
  extend: "Ext.form.Panel",
  alias: "widget.GRIDmappingdata_out",
  reference: "GRIDmappingdata_out",
  frame: false,
  border: true,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  requires: [],
  items: [
    {
      xtype: "grid",
      pid: "GRIDmappingdata_out_customer",
      emptyText: "No Matching Records",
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
          url: vconfig.service_api + "sync_doc_out_injection/sync_doc_out_injections",
          extraParams: {
            method: "read_mappingdata_supplier",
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
        { header: "CUSTOMER", dataIndex: "CUST_CODE", sortable: true, width: 100 },
        { header: "SA NO", dataIndex: "SA_NO", sortable: true, width: 100 },
        { header: "SA DATE", dataIndex: "SA_DATE", sortable: true, width: 100, renderer: "formatDate" },
        { header: "INV NO", dataIndex: "INVOICE_NO", sortable: true, width: 100 },
        { header: "INV DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 100, renderer: "formatDate" },
        { header: "CUST CODE", dataIndex: "GUEST_CODE", sortable: true, width: 80 },
        { header: "NAME", dataIndex: "GUEST_NAME", sortable: true, width: 200 },
        { header: "ADDRESS", dataIndex: "ADDRESS", sortable: true, width: 350 },
        { header: "NPWP", dataIndex: "NPWP", sortable: true, width: 200 },
        { header: "COUNTRY", dataIndex: "COUNTRY_CODE", sortable: true, width: 80 },
        { header: "CUST CODE1", dataIndex: "CUST_ORA", sortable: true, width: 50 },
        { header: "CUST CODE2", dataIndex: "CUST_ORA2", sortable: true, width: 50 },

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
      pid: "GRIDmappingdata_out_customer",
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
            method: "read_mappingdata_part",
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
        {
          text: "INVOICE DATA",
          columns: [
            { xtype: "rownumberer", width: 40 },
            { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 120, align: "right", filter: { xtype: "textfield" } },
            { header: "PART CODE", dataIndex: "PART_CODE", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "CUST CODE", dataIndex: "CUST_PART_CODE", sortable: true, width: 150, filter: { xtype: "textfield" } },
            { header: "KIND", dataIndex: "KIND", sortable: true, width: 80, align: "right", filter: { xtype: "textfield" } },
            { header: "SIZE", dataIndex: "WSIZE", sortable: true, width: 80, align: "right", filter: { xtype: "textfield" } },
            { header: "MPQ", dataIndex: "MPQ", sortable: true, width: 80, align: "right", renderer: "formatqty", filter: { xtype: "textfield" } },
            { header: "TOTAL COIL", dataIndex: "COIL", sortable: true, width: 80, align: "right", renderer: "formatqty", filter: { xtype: "textfield" } },
            { header: "NETTO", dataIndex: "WEIGHT", sortable: true, width: 90, filter: { xtype: "textfield" } },
            { header: "BOX", dataIndex: "TOTAL_BOX", sortable: true, width: 60, align: "right", filter: { xtype: "textfield" } },
            { header: "PALLET", dataIndex: "TOTAL_PALLET", sortable: true, width: 60, align: "right", filter: { xtype: "textfield" } },
          ],
        },
        {
          text: "STOCK MASTER",
          columns: [
            { header: "CODE", dataIndex: "CODE_AW", sortable: true, width: 100, filter: { xtype: "textfield" }, tdCls: "fieldinput" },
            { header: "ARTICLE", dataIndex: "CODEING", sortable: true, width: 120, filter: { xtype: "textfield" }, tdCls: "fieldinput" },
            { header: "PART CODE", dataIndex: "CODEING3", sortable: true, width: 180, filter: { xtype: "textfield" }, tdCls: "fieldinput" },
            { header: "NAME", dataIndex: "STOCKNM", sortable: true, width: 200, filter: { xtype: "textfield" }, tdCls: "fieldinput" },
            { header: "ORIGINAL", dataIndex: "ORIGINAL_KIND", sortable: true, width: 100, filter: { xtype: "textfield" }, tdCls: "fieldinput" },
            { header: "KIND", dataIndex: "KIND", sortable: true, width: 50, filter: { xtype: "textfield" }, tdCls: "fieldinput" },
            { header: "WSIZE", dataIndex: "WSIZE", sortable: true, width: 50, filter: { xtype: "textfield" }, tdCls: "fieldinput" },
            { header: "COLOR", dataIndex: "COLOR", sortable: true, width: 50, filter: { xtype: "textfield" }, tdCls: "fieldinput" },
          ],
        },
        {
          text: "Part HS",
          columns: [
            { header: "NOMOR_HS", dataIndex: "NOMOR_HS", sortable: true, width: 100, filter: { xtype: "textfield" }, tdCls: "fieldlock" },
            { header: "BM", dataIndex: "TARIF_BM", sortable: true, width: 65, filter: { xtype: "textfield" }, tdCls: "fieldlock" },
            { header: "CUKAI", dataIndex: "TARIF_CUKAI", sortable: true, width: 65, filter: { xtype: "textfield" }, tdCls: "fieldlock" },
            { header: "PPH", dataIndex: "TARIF_PPH", sortable: true, width: 65, filter: { xtype: "textfield" }, tdCls: "fieldlock" },
            { header: "PPN", dataIndex: "TARIF_PPN", sortable: true, width: 65, filter: { xtype: "textfield" }, tdCls: "fieldlock" },
            { header: "PPNBM", dataIndex: "TARIF_PPNBM", sortable: true, width: 65, filter: { xtype: "textfield" }, tdCls: "fieldlock" },
          ],
        },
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
