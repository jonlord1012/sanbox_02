var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.INVENTORY_AW.inv_material_control_aw.FRMimc_stock_item_aw", {
  extend: "Ext.window.Window",
  alias: "widget.FRMimc_stock_item_aw",
  reference: "FRMimc_stock_item_aw",
  title: "Stock RAW MATERIAL",
  modal: true,
  closeAction: "destroy",
  centered: true,
  controller: "Cinv_material_control_aw",
  //y: -110,
  width: mainpanel.getWidth() * 0.98,
  height: mainpanel.getHeight() * 0.98,
  layout: { type: "border", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  bodyBorder: false,
  items: [
    {
      title: "history In - Out",
      region: "south",
      height: 200,
      layout: { type: "hbox", pack: "start", align: "stretch" },
      items: [
        {
          xtype: "grid",
          pid: "GRIDitem_receiving",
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
            remoteSort: false,
            remoteFilter: false,
            pageSize: 0,
            fields: [
              //
              { name: "QTY_IN", type: "float" },
              { name: "QTY_OUT", type: "float" },
            ],
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "inv_material_control_aw/inv_material_control_aws",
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
                  var GRIDmutasi_stock = Ext.ComponentQuery.query("FRMimc_stock_item_aw grid[pid=GRIDmutasi_stock]")[0];
                  var vdt = GRIDmutasi_stock.getSelectionModel().getSelection()[0];
                  if (vdt) {
                    operation.setParams({
                      method: "stockitem_receipt_in",
                      PART_NO: vdt.data.PART_NO,
                    });
                  }
                } catch (ex) {
                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                }
              },
            },
          },
          columns: [
            { header: "TAHUN", dataIndex: "STOCK_YEAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "BULAN", dataIndex: "YEAR_MONTH", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "PART NO", dataIndex: "PART_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "PART ALIAS", dataIndex: "PART_NAME", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "UOM", dataIndex: "PART_UOM", sortable: true, width: 100, filter: { xtype: "textfield" } },
            {
              header: "IN",
              dataIndex: "QTY_IN",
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
              header: "OUT",
              dataIndex: "QTY_OUT",
              renderer: "formatAmount",
              align: "right",
              sortable: true,
              width: 80,
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
              },
            },

            { header: "CONVERTION", dataIndex: "CONVERTION", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "BC UOM", dataIndex: "BC_UOM", sortable: true, width: 100, filter: { xtype: "textfield" } },
          ],
        },
        {
          xtype: "tbspacer",
          width: 5,
        },
        {
          xtype: "grid",
          pid: "GRIDitem_out",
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
            remoteSort: false,
            remoteFilter: false,
            pageSize: 0,
            fields: [
              //
              { name: "OUT_TOPROD", type: "float" },
              { name: "OUT_TOSCRAP", type: "float" },
              { name: "OUT_TOSELLING", type: "float" },
              { name: "OUT_TOTAL", type: "float" },
            ],
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "inv_material_control_aw/inv_material_control_aws",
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
                  var GRIDmutasi_stock = Ext.ComponentQuery.query("FRMimc_stock_item_aw grid[pid=GRIDmutasi_stock]")[0];
                  var vdt = GRIDmutasi_stock.getSelectionModel().getSelection()[0];
                  if (vdt) {
                    operation.setParams({
                      method: "stockitem_out",
                      MAPP_PARTNO: vdt.data.PART_NO,
                    });
                  }
                } catch (ex) {
                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                }
              },
            },
          },
          columns: [
            { header: "TAHUN", dataIndex: "OUT_TAHUN", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "BULAN", dataIndex: "OUT_BULAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "PART NO", dataIndex: "MAPP_PARTNO", sortable: true, width: 100, filter: { xtype: "textfield" } },
            {
              header: "TO PROD",
              dataIndex: "OUT_TOPROD",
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
              header: "SCRAP",
              dataIndex: "OUT_TOSCRAP",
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
              header: "SELLING",
              dataIndex: "OUT_TOSELLING",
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
              header: "TOTAL",
              dataIndex: "OUT_TOTAL",
              renderer: "formatAmount",
              align: "right",
              sortable: true,
              width: 80,
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
              },
            },
          ],
        },
      ],
    },
    {
      title: "Stock by Document",
      region: "east",
      floatable: false,
      width: mainpanel.getWidth() * 0.30,
      layout: { type: "vbox", pack: "start", align: "stretch" },
      items: [
        {
          xtype: "grid",
          pid: "GRIDstock_bydocument",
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
            remoteSort: false,
            remoteFilter: false,
            pageSize: 0,
            fields: [
              //
              { name: "QTY_IN", type: "float" },
              { name: "QTY_BY_BC", type: "float" },
            ],
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "inv_material_control_aw/inv_material_control_aws",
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
                  var GRIDmutasi_stock = Ext.ComponentQuery.query("FRMimc_stock_item_aw grid[pid=GRIDmutasi_stock]")[0];
                  var vdt = GRIDmutasi_stock.getSelectionModel().getSelection()[0];
                  if (vdt) {
                    operation.setParams({
                      method: "stockitem_bydocument",
                      PART_NO: vdt.data.PART_NO,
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
              dataIndex: "QTY_IN",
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
              header: "QTY BC",
              dataIndex: "QTY_BY_BC",
              renderer: "formatAmount",
              align: "right",
              sortable: true,
              width: 100,
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
              },
            },



            { header: "INVOICE", dataIndex: "INVOICE_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
            {
              xtype: "actioncolumn",
              width: 35,
              align: "center",
              sortable: false,
              items: [
                {
                  icon: vconfig.getstyle + "icon/search.ico",
                  handler: "rmstock_view_trans",
                  tooltip: "Lihat Detail Transaksi",
                },
              ],
            },
            { header: "BC TYPE", dataIndex: "BC_TYPE", sortable: true, width: 60, filter: { xtype: "textfield" } },
            { header: "NO AJU", dataIndex: "NOMOR_AJU", sortable: true, width: 120, filter: { xtype: "textfield" } },
            { header: "TG AJU", dataIndex: "TANGGAL_AJU", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "NO DAFTAR", dataIndex: "NOMOR_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "TG DAFTAR", dataIndex: "TANGGAL_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
          ],
        },
      ],
    },
    {
      title: "Mutasi Stock",
      collapsible: false,
      region: "center",
      layout: { type: "vbox", pack: "start", align: "stretch" },
      width: mainpanel.getWidth() * 0.68,
      items: [
        {
          xtype: "grid",
          pid: "GRIDmutasi_stock",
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
            fields: [
              { name: "PART_NO", type: "string" },
              { name: "PART_NAME", type: "string" },
              { name: "PART_GROUP", type: "string" },
              { name: "PART_CATEGORY", type: "string" },
              { name: "PART_UOM", type: "string" },
              { name: "QTY_IN", type: "float" },
              { name: "QTY_OUT", type: "float" },
              { name: "SISA_QTY", type: "float" },
            ],
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "inv_material_control_aw/inv_material_control_aws",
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
            { xtype: "rownumberer", width: 50 },
            { header: "PART NO", dataIndex: "PART_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "NAME", dataIndex: "PART_NAME", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "GROUP", dataIndex: "PART_GROUP", sortable: true, width: 85, filter: { xtype: "textfield" } },
            { header: "CATEGORY", dataIndex: "PART_CATEGORY", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "TYPE", dataIndex: "PART_TYPE", sortable: true, width: 85, filter: { xtype: "textfield" } },
            { header: "UOM", dataIndex: "PART_UOM", sortable: true, width: 75, filter: { xtype: "textfield" } },
            {
              text: "STOCK",
              columns: [
                { header: "IN", dataIndex: "QTY_IN", renderer: "formatAmount", align: "right", sortable: true, width: 80 },
                { header: "OUT", dataIndex: "QTY_OUT", renderer: "formatAmount", align: "right", sortable: true, width: 80 },
                { header: "STOCK", dataIndex: "SISA_QTY", renderer: "formatAmount", align: "right", sortable: true, width: 80 },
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
        { xtype: "button", text: "Refresh", pid: "FRMimc_stock_item_aw_btrefresh", icon: vconfig.getstyle + "icon/update.ico", tooltip: "Refresh Data" },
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
