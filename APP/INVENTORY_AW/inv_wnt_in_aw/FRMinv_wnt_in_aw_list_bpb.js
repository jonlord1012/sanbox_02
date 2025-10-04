var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.INVENTORY_AW.inv_wnt_in_aw.FRMinv_wnt_in_aw_list_bpb", {
   extend: "Ext.window.Window",
   alias: "widget.FRMinv_wnt_in_aw_list_bpb",
   reference: "FRMinv_wnt_in_aw_list_bpb",
   title: "BPB List Search",
   modal: true,
   closeAction: "destroy",
   centered: true,
   width: mainpanel.getWidth() * 0.8,
   height: mainpanel.getHeight() * 0.8,
   layout: { type: "vbox", pack: "start", align: "stretch" },
   bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
   items: [
      {
         xtype: "grid",
         pid: "GRIDinv_wnt_in_aw_list_bpb",
         emptyText: "No Matching Records",
         viewConfig: {
            enableTextSelection: true,
            columnLines: true,
         },
         plugins: ["filterfield", { ptype: "cellediting", clicksToEdit: 1 }],
         flex: 1,
         height: 200,
         store: {
            autoLoad: true,
            remoteSort: true,
            remoteFilter: true,
            pageSize: 17,
            field: [{ dataIndex: "POSTINGSTATUS", type: "string" }],
            proxy: {
               type: "ajax",
               disableCaching: false,
               noCache: false,
               headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
               actionMethods: { read: "POST" },
               url: vconfig.service_api + "inv_wnt_in_aw/inv_wnt_in_aws",
               extraParams: {
                  method: "SP_AW_GET_BPB_LIST_WNT",
               },
               reader: {
                  type: "json",
                  rootProperty: "Rows",
                  totalProperty: "TotalRows",
                  successProperty: "success",
               },
            },
         },
         columns: {
            defaults: {
               sortable: true,
               menuDisable: false,
               filter: { xtype: "textfield" },
               width: 100,
            },
            items: [
               { xtype: "rownumberer", width: 35, filter: false },
               { header: "INVOICE NO", dataIndex: "INVOICE_NO", width: 150 },
               { header: "INVOICE DATE", dataIndex: "INVOICE_DATE" },
               { header: "BPB NO", dataIndex: "NO_BPB", width: 150 },
               { header: "TGL BPB", dataIndex: "TGL_BPB", width: 100 },
               { header: "BL NO", dataIndex: "BL_NO", width: 150 },
               { header: "BL DATE", dataIndex: "BL_DATE", width: 100 },
               { header: "VP NO", dataIndex: "VP_NO", width: 150 },
               { header: "CODE SUPPLIER", dataIndex: "CODE_SUPPLIER", width: 100 },
               { header: "SUPPLIER", dataIndex: "SUPPLIER", flex: 1 },
               { header: "SECTION", dataIndex: "SECTION", width: 80 },
               { header: "BUDGET", dataIndex: "BUDGET", width: 80 },
            ],
         },
         tbar: [
            {
               xtype: "button",
               pid: "btrefresh_main",
               text: "Refresh",
               icon: vconfig.getstyle + "icon/update.ico",
               tooltip: "Refresh Data",
               cls: "fontblack-button",
               handler: function (btn) {
                  try {
                     var FRMmain = btn.up("window");
                     var GRID = FRMmain.query("grid")[0];
                     GRID.getStore().load();
                  } catch (ex) {
                     COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                  }
               },
            },
         ],
         bbar: {
            xtype: "pagingtoolbar",
            displayInfo: true,
            displayMsg: "Displaying BC {0} - {1} of {2}",
            emptyMsg: "No Document to display",
         },
      },
   ],
});
