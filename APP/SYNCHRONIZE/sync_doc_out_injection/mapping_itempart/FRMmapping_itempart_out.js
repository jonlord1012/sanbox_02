Ext.define("TDK.SYNCHRONIZE.sync_doc_out_injection.mapping_itempart.FRMmapping_itempart_out", {
  extend: "Ext.form.Panel",
  alias: "widget.FRMmapping_itempart_out",
  reference: "FRMmapping_itempart_out",
  frame: false,
  border: true,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  requires: [],
  items: [
    {
      xtype: "grid",
      pid: "GRIDmappingdata_itempart",
      emptyText: "No Matching Records",
      autoScroll: true,
      flex: 1,
      plugins: ["filterfield"],
      viewConfig: {
        enableTextSelection: true,
      },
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
            method: "read_invoice_mapping_itempart",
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
              handler: "btpilihpart_mapping",
              tooltip: "Pilih Item/Part Material",
            },
          ],
        },
        { header: "CUST CODE", dataIndex: "CUSTOMER", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "CUSTOMER", dataIndex: "CUST_NAME", sortable: true, width: 175, filter: { xtype: "textfield" } },
        { header: "INVOICE_NO", dataIndex: "INVOICE_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "PART", dataIndex: "PART_CODE", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "ARTICLE", dataIndex: "ARTICLE_CODE", sortable: true, width: 250, filter: { xtype: "textfield" } },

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
      items: ["-", { xtype: "button", pid: "btautomapping", text: "Auto Mapping Item/Part Material", icon: vconfig.getstyle + "icon/search.ico", tooltip: "Auto Mapping Item/Part Material" }],
      // other options....
    },
  ],
});
