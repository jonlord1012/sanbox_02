var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.INVENTORY_AW.inv_fg_control_aw.FRMifc_list_bom_aw", {
  extend: "Ext.window.Window",
  alias: "widget.FRMifc_list_bom_aw",
  reference: "FRMifc_list_bom_aw",
  title: "Bill Of Material",
  modal: true,
  closeAction: "hide",
  centered: true,
  controller: "Cinv_fg_control_aw",
  //y: -110,
  width: mainpanel.getWidth() * 0.92,
  height: mainpanel.getHeight() * 0.8,
  layout: { type: "hbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  bodyBorder: false,
  items: [

    {

      title: "Stock by Scan In WMS",
      region: "east",
      collapsible: false,
      width: 800,
      layout: { type: "vbox", pack: "start", align: "stretch" },
      items: [
        {
          xtype: "grid",
          pid: "GRIDstock",
          emptyText: "No Matching Records",
          autoScroll: true,
          flex: 1,
          plugins: ["filterfield"],
          viewConfig: {
            enableTextSelection: true,
          },
          features: [
            {
              ftype: "summary",
              dock: "bottom",
            },
          ],
          store: {
            autoLoad: true,
            remoteSort: true,
            remoteFilter: true,
            pageSize: 25,
            fields: [
              { name: "ARTICLE_CODE", type: "string" },
              { name: "BASE_BOM", type: "string" },
              { name: "PROD_QTY", type: "string" },
              { name: "PART_GROUP", type: "string" },
              { name: "PART_CATEGORY", type: "string" },
              { name: "IN_QTY", type: "float" },
              { name: "OUT_QTY", type: "float" },
              { name: "STOCK_QTY", type: "float" },
              { name: "TOTAL", type: "float" },
            ],
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "inv_fg_control_aw/inv_fg_control_aws",
              extraParams: {
                method: "list_stock_for_bom",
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
              text: "STOCK ",
              columns: [
                { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 150, filter: { xtype: "textfield" } },
                { header: "FINISH GOOD", dataIndex: "BASE_BOM", sortable: true, width: 250, filter: { xtype: "textfield" } },
                { header: "MPQ", dataIndex: "MPQ", sortable: true, width: 80, filter: { xtype: "textfield" } },
                {
                  header: "TOTAL", dataIndex: "TOTAL", renderer: "formatAmount", align: "right", sortable: true, width: 100, filter: { xtype: "textfield" },
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                  },
                },
              ]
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
    },
    /* SPACER FOR REGION */
    {
      title: "BOM Consumption by Pabean",
      region: "center",
      floatable: false,
      flex: 1,
      layout: { type: "vbox", pack: "start", align: "stretch" },
      items: [
        {
          xtype: "grid",
          pid: "GRIDBom_consumption",
          emptyText: "No Matching Records",
          autoScroll: true,
          flex: 1,
          plugins: ["filterfield"],
          viewConfig: {
            enableTextSelection: true,
          },
          features: [
            {
              ftype: "summary",
              dock: "bottom",
            },
          ],
          store: {
            autoLoad: false,
            remoteSort: true,
            remoteFilter: true,
            pageSize: 25,
            fields: [
              { name: "ARTICLE_CODE", type: "string" },
              { name: "BASE_BOM", type: "string" },
              { name: "PART_CODE", type: "string" },
              { name: "BOM_QTY", type: "float" },
              { name: "TOTAL_USAGE", type: "float" },
              { name: "TOTAL_COIL", type: "float" },
            ],
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "inv_fg_control_aw/inv_fg_control_aws",
              extraParams: {
                method: "stock_lot_by_fgin_no",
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
                  var GRIDstock = Ext.ComponentQuery.query("FRMifc_list_bom_aw grid[pid=GRIDstock]")[0];
                  var vdt = GRIDstock.getSelectionModel().getSelection()[0];
                  if (vdt) {
                    operation.setParams({
                      method: "list_bom_consumption",
                      ARTICLE_CODE: vdt.data.ARTICLE_CODE,
                    });
                  }
                } catch (ex) {
                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                }
              },
            },
          },
          columns: [
            //
            { xtype: "rownumberer", width: 50 },
            { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 120, filter: { xtype: "textfield" } },
            { header: "BASE BOM", dataIndex: "BASE_BOM", sortable: true, width: 180, filter: { xtype: "textfield" } },
            { header: "MPQ", dataIndex: "MPQ", sortable: true, width: 80, filter: { xtype: "textfield" } },
            { header: "RM CODE", dataIndex: "PART_CODE", sortable: true, width: 90, filter: { xtype: "textfield" } },
            { header: "RM NAME", dataIndex: "PART_NAME", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "BOM QTY", dataIndex: "BOM_QTY", renderer: "formatAmountBom", align: "right", sortable: true, width: 90, },
            { header: "CONVERTION", dataIndex: "CONVERTION", align: "right", sortable: true, width: 90, },
            { header: "BOM TOTAL", dataIndex: "TOTAL_USAGE", renderer: "formatAmountBom", align: "right", sortable: true, flex: 1 },

            { width: 20 },
          ],
          bbar: {
            xtype: "pagingtoolbar",
            displayInfo: true,
            displayMsg: "Displaying topics {0} - {1} of {2}",
            emptyMsg: "No topics to display",
          },
        },],
    },
  ],
  dockedItems: [
    {
      xtype: "toolbar",
      height: 30,
      dock: "top",
      items: [
        //
        { xtype: "tbspacer", width: 10, text: "-" },
        {
          xtype: "button", text: "Refresh", pid: "FRMifc_list_bom_aw_btrefresh", icon: vconfig.getstyle + "icon/update.ico", tooltip: "Refresh Data",
          handler: function (btn) {
            var GRIDstock = Ext.ComponentQuery.query("FRMifc_list_bom_aw grid[pid=GRIDstock]")[0];
            var GRIDBom_consumption = Ext.ComponentQuery.query("FRMifc_list_bom_aw grid[pid=GRIDBom_consumption]")[0];
            GRIDstock.getStore().load();
            GRIDstock.getView().refresh();
            GRIDBom_consumption.getStore().clear();
            GRIDBom_consumption.getView().refresh();
          }

        },
      ],
    },
  ],
  listeners: {
    afterlayout: function (cmp) {
      try {
        //
      } catch (ex) {
        COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
      }
    },
  },
});
