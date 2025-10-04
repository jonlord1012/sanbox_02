Ext.define("TDK.SYNCHRONIZE.sync_doc_out_injection.mapping_supplier.FRMmapping_supplier_out", {
  extend: "Ext.form.Panel",
  alias: "widget.FRMmapping_supplier_out",
  reference: "FRMmapping_supplier_out",
  frame: false,
  border: true,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  requires: [],
  items: [
    {
      xtype: "grid",
      pid: "GRIDmappingdata_supplier",
      emptyText: "No Matching Records",
      autoScroll: true,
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
            method: "read_invoice_mapping_supplier",
            module: "aw",
          },
          reader: {
            type: "json",
            rootProperty: "Rows",
            totalProperty: "TotalRows",
            successProperty: "success",
          },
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
              icon: vconfig.getstyle + "icon/search.ico",
              handler: "btpilihsupplier_mapping",
              tooltip: "Pilih Customer",
            },
          ],
        },
        { header: "CUSTOMER", dataIndex: "CUST_CODE", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "CUSTOMER", dataIndex: "CUST_NAME", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "INVOICE_NO", dataIndex: "INVOICE_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "INVOICE_DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 100 },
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
      items: ["-", { xtype: "button", pid: "btautomapping", text: "Auto Mapping Supplier", icon: vconfig.getstyle + "icon/search.ico", tooltip: "Auto Supplier/Vendor" }],
      // other options....
    },
  ],
});
