var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.INVENTORY_AW.inv_fg_control_aw.FRMifc_stock_mutasi_fg", {
  extend: "Ext.window.Window",
  alias: "widget.FRMifc_stock_mutasi_fg",
  reference: "FRMifc_stock_mutasi_fg",
  title: "Stock Product",
  modal: true,
  closeAction: "destroy",
  centered: true,
  controller: "Cinv_fg_control_aw",
  //y: -110,
  width: mainpanel.getWidth() * 0.98,
  height: mainpanel.getHeight() * 0.98,
  layout: { type: "border", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  bodyBorder: false,
  items: [
    {
      title: "Stock Detail",
      region: "east",
      floatable: false,
      width: 600,
      layout: { type: "vbox", pack: "start", align: "stretch" },
      items: [
        {
          xtype: "grid",
          pid: "GRIDstock_bydocument_in",
          emptyText: "No Matching Records",
          flex: 1,
          autoScroll: true,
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
            remoteSort: false,
            remoteFilter: false,
            pageSize: 0,
            fields: [
              //
              { name: "STOCK_QTY_IN", type: "float" },
              { name: "STOCK_BY_COIL", type: "float" },
            ],
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "inv_fg_control_aw/inv_fg_control_aws",
              reader: {
                type: "json",
                rootProperty: "Rows",
                totalProperty: "TotalRows",
                successProperty: "success",
              },
            },
            listeners: {
            //  itemdblclick: "FRMifc_stock_mutasi_fg_GRIDstock_bydocument_inclick",
              beforeload: function (store, operation, eOpts) {
                try {
                  var GRIDmutasi_stock = Ext.ComponentQuery.query("FRMifc_stock_mutasi_fg grid[pid=GRIDmutasi_stock]")[0];
                  var vdt = GRIDmutasi_stock.getSelectionModel().getSelection()[0];
                  if (vdt) {
                    operation.setParams({
                      method: "stockproduct_bydocument_in",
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
            {
              header: "QTY_IN",
              dataIndex: "STOCK_QTY_IN",
              renderer: "formatAmount",
              align: "right",
              sortable: true,
              width: 100,
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
              },
            },
            {
              header: "by COIL",
              dataIndex: "STOCK_BY_COIL",
              renderer: "formatAmount",
              align: "right",
              sortable: true,
              width: 80,
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
              },
            },
            {
              xtype: "actioncolumn",
              width: 35,
              align: "center",
              sortable: false,
              items: [
                {
                  icon: vconfig.getstyle + "icon/search.ico",
                  handler: "fgin_no_click",
                  tooltip: "Lihat Detail Transaksi",
                },
              ],
            },
            { header: "TRANS NO", dataIndex: "FGIN_NO", sortable: true,  width: 150, filter: { xtype: "textfield" } },
            { header: "PROD DATE", dataIndex: "PROD_DATE", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "MPQ", dataIndex: "MPQ", sortable: true, flex: 1, filter: { xtype: "textfield" }, renderer: "formatAmount", align: "right", },

          ],

        },
        {
          xtype: "grid",
          pid: "GRIDstock_bydocument_out",
          emptyText: "No Matching Records",
          flex: 1,
          autoScroll: true,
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
            remoteSort: false,
            remoteFilter: false,
            pageSize: 0,
            fields: [
              //
              { name: "STOCK_QTY_OUT", type: "float" },
              { name: "STOCK_BY_COIL", type: "float" },
            ],
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "inv_fg_control_aw/inv_fg_control_aws",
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
                  var GRIDmutasi_stock = Ext.ComponentQuery.query("FRMifc_stock_mutasi_fg grid[pid=GRIDmutasi_stock]")[0];
                  var vdt = GRIDmutasi_stock.getSelectionModel().getSelection()[0];
                  if (vdt) {
                    operation.setParams({
                      method: "stockproduct_bydocument_out",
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
            {
              header: "QTY_OUT",
              dataIndex: "STOCK_QTY_OUT",
              renderer: "formatAmount",
              align: "right",
              sortable: true,
              width: 100,
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
              },
            },
            {
              header: "by COIL ",
              dataIndex: "STOCK_BY_COIL",
              renderer: "formatAmount",
              align: "right",
              sortable: true,
              width: 80,
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
              },
            },
            {
              xtype: "actioncolumn",
              width: 35,
              align: "center",
              sortable: false,
              items: [
                {
                  icon: vconfig.getstyle + "icon/search.ico",
                  handler: "fgout_no_click",
                  tooltip: "Lihat Detail Transaksi",
                },
              ],
            },
            { header: "DO NUMBER", dataIndex: "DELIVERY_NO", sortable: true, width: 150, filter: { xtype: "textfield" } },
            { header: "DO DATE", dataIndex: "DELIVERY_DATE", sortable: true, width: 80, filter: { xtype: "textfield" } },
            { header: "SA / INVOICE", dataIndex: "SA_NO", sortable: true, width: 120, filter: { xtype: "textfield" } },
            { header: "CUST", dataIndex: "CODE_CUSTOMER", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "BC", dataIndex: "KODEDOKUMEN", sortable: true, width: 60, filter: { xtype: "textfield" } },
            { header: "NO DAFTAR", dataIndex: "NOMORDAFTAR", sortable: true, width: 90, filter: { xtype: "textfield" } },
            { header: "NO AJU", dataIndex: "NOMORAJU", sortable: true, width: 180, filter: { xtype: "textfield" } },
            { header: "TGL AJU", dataIndex: "TANGGALAJU", sortable: true, width: 80, filter: { xtype: "textfield" } },
            { header: "TGL DAFTAR", dataIndex: "TANGGALDAFTAR", sortable: true, width: 80, filter: { xtype: "textfield" } },
          ],
        },
      ],
    },
    {
      title: "Mutasi Stock",
      collapsible: false,
      region: "center",
      layout: { type: "vbox", pack: "start", align: "stretch" },
      items: [
        {
          xtype: "grid",
          pid: "GRIDmutasi_stock",
          emptyText: "No Matching Records",
          flex: 1,
          autoScroll: true,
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
            remoteSort: false,
            remoteFilter: false,
            pageSize: 0,
            fields: [
              { name: "MAPP_PARTNO", type: "string" },
              { name: "PART_NAME", type: "string" },
              { name: "PART_GROUP", type: "string" },
              { name: "PART_CATEGORY", type: "string" },
              { name: "IN_QTY", type: "float" },
              { name: "OUT_QTY", type: "float" },
              { name: "STOCK_QTY", type: "float" },
              { name: "TOTAL_STOCK", type: "float" },
            ],
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "inv_fg_control_aw/inv_fg_control_aws",
              extraParams: {
                method: "read_mutasi_stock",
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
                { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 100, filter: { xtype: "textfield" } },
                { header: "FINISH GOOD", dataIndex: "FG_NAME", sortable: true, width: 150, filter: { xtype: "textfield" } },
                { header: "TOTAL", dataIndex: "TOTAL", renderer: "formatAmount", align: "right", sortable: true, width: 100, filter: { xtype: "textfield" }, summaryType: "sum",
                summaryRenderer: function (value, summaryData, dataIndex) {
                  return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                }, },
              ]
            },

            {
              text: "MUTASI",
              columns: [
                {
                  text: "INTERNAL",
                  columns: [
                    { header: "IN", dataIndex: "QTY_COIL_IN", renderer: "formatAmount", align: "right", sortable: true, width: 80,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex) {
                        return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                      },
                     },
                    { header: "OUT", dataIndex: "QTY_COIL_OUT_INT", renderer: "formatAmount", align: "right", sortable: true, width: 80, 
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex) {
                        return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                      },
                    },
                    { header: "STOCK", dataIndex: "TOTAL_INTERNAL", renderer: "formatAmount", align: "right", sortable: true, width: 80, 
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex) {
                        return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                      },
                    },
                  ],
                },
                {
                  text: "EXTERNAL",
                  columns: [
                    { header: "IN", dataIndex: "QTY_COIL_OUT_INT", renderer: "formatAmount", align: "right", sortable: true, width: 80, 
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex) {
                      return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                    },
                   },
                    { header: "OUT", dataIndex: "QTY_COIL_OUT_EXT", renderer: "formatAmount", align: "right", sortable: true, width: 80, 
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex) {
                      return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                    },
                   },
                    { header: "STOCK", dataIndex: "TOTAL_EXTERNAL", renderer: "formatAmount", align: "right", sortable: true, width: 80, 
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex) {
                      return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                    },
                   },
                  ],
                },
              ],
            },

            { width: 20 },
          ],
        },
      ],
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
          xtype: "button", text: "Refresh", pid: "FRMifc_stock_mutasi_fg_btrefresh", icon: vconfig.getstyle + "icon/update.ico", tooltip: "Refresh Data",
          handler: function (btn) {
            var GRIDmutasi_stock = Ext.ComponentQuery.query("FRMifc_stock_mutasi_fg grid[pid=GRIDmutasi_stock]")[0];
            var GRIDmutasi_stock_in = Ext.ComponentQuery.query("FRMifc_stock_mutasi_fg grid[pid=GRIDstock_bydocument_in]")[0];
            var GRIDmutasi_stock_out = Ext.ComponentQuery.query("FRMifc_stock_mutasi_fg grid[pid=GRIDstock_bydocument_out]")[0];
            GRIDmutasi_stock.getStore().load();
            GRIDmutasi_stock.getView().refresh();
            GRIDmutasi_stock_in.getStore().clear();
            GRIDmutasi_stock_in.getView().refresh();
            GRIDmutasi_stock_out.getStore().clear();
            GRIDmutasi_stock_out.getView().refresh();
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
