var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.SYNCHRONIZE.sync_doc_kurir20.FRMsync_doc_kurir20_mapping", {
  extend: "Ext.window.Window",
  alias: "widget.FRMsync_doc_kurir20_mapping",
  reference: "FRMsync_doc_kurir20_mapping",
  title: "Proses Mapping Data",
  modal: true,
  closeAction: "destroy",
  centered: true,
  autoScroll: true,
  //y: -110,
  controller: "Csync_doc_kurir20",
  width: mainpanel.getWidth() * 0.9,
  height: mainpanel.getHeight() * 0.9,
  layout: { type: "hbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  bodyPadding: "5 5 5 5",
  items: [
    {
      xtype: "panel",
      width: 400,
      border: false,
      frame: false,
      layout: { type: "vbox", pack: "start", align: "stretch" },
      items: [
        {
          xtype: "fieldset",
          title: "Dokumen Invoice yang belum di Mapping",
          flex: 1,
          layout: { type: "vbox", pack: "start", align: "stretch" },
          padding: "30 5 5 5",
          items: [
            {
              xtype: "grid",
              pid: "FRMsync_doc_kurir20_mapping_supplier",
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
                  url: vconfig.service_api + "sync_doc_kurir20/sync_doc_kurir20s",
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
                      operation.setParams({
                        method: "read_vendor_belum_mapping",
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
                      icon: vconfig.getstyle + "icon/magnifier.ico",
                      handler: "btmapping_item_supplier_click",
                      tooltip: "Proses Mapping Supplier",
                    },
                  ],
                },
                { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "VENDOR", dataIndex: "VENDOR" },
                { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "INVOICE_NO", dataIndex: "INVOICE_NO" },
                { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "INV DATE", dataIndex: "INVOICE_DATE" },
              ],
              bbar: {
                xtype: "pagingtoolbar",
                displayInfo: true,
                displayMsg: "Displaying topics {0} - {1} of {2}",
                emptyMsg: "No topics to display",
              },
            },
          ],
        },
      ],
    },
    { xtype: "tbspacer", width: 10 },
    {
      xtype: "panel",
      flex: 1,
      border: false,
      frame: false,
      layout: { type: "vbox", pack: "start", align: "stretch" },
      items: [
        {
          xtype: "fieldset",
          title: "Dokumen Item/Part Material yang belum di mapping",
          flex: 1,
          layout: { type: "vbox", pack: "start", align: "stretch" },
          padding: "30 5 5 5",
          items: [
            {
              xtype: "grid",
              pid: "FRMsync_doc_kurir20_mapping_itempart",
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
                  url: vconfig.service_api + "sync_doc_kurir20/sync_doc_kurir20s",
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
                      operation.setParams({
                        method: "read_part_belum_mapping",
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
                      icon: vconfig.getstyle + "icon/magnifier.ico",
                      handler: "btmapping_item_part_click",
                      tooltip: "Proses Mapping Item Part",
                    },
                  ],
                },
                { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "ITEM NUMBER", dataIndex: "ITEM_NUMBER" },
                { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "DESCRIPTION", dataIndex: "DESCRIPTION" },
                { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "INVOICE_NO", dataIndex: "INVOICE_NO" },
                { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "INV DATE", dataIndex: "INVOICE_DATE" },
                { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "SUPPLIER", dataIndex: "VENDOR" },
                { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "NAMA SUPPLIER", dataIndex: "NAMA" },
              ],
              bbar: {
                xtype: "pagingtoolbar",
                displayInfo: true,
                displayMsg: "Displaying topics {0} - {1} of {2}",
                emptyMsg: "No topics to display",
              },
            },
          ],
        },
      ],
    },
  ],
  dockedItems: [
    {
      xtype: "toolbar",
      dock: "top",
      items: [
        //
        { xtype: "button", pid: "btmapping_dokumen", text: "Auto Mapping (Supplier & Item/Part)", icon: vconfig.getstyle + "icon/show_all.png", tooltip: "Mapping Auto Dokumen", handler: "btmapping_all_click", cls: "fontblack-button" },
        "-",
      ],
      // other options....
    },
  ],
});
