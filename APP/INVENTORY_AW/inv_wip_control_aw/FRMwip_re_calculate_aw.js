var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.INVENTORY_AW.inv_wip_control_aw.FRMwip_re_calculate_aw", {
  extend: "Ext.window.Window",
  alias: "widget.FRMwip_re_calculate_aw",
  reference: "FRMwip_re_calculate_aw",
  title: "Recalculate (Menampilkan hasil produksi yang belum ada dokumen BC)",
  modal: true,
  closeAction: "hide",
  centered: true,
  autoScroll: true,
  controller: "Cinv_wip_control_aw",
  //y: -110,
  width: mainpanel.getWidth() * 0.7,
  height: mainpanel.getHeight() * 0.8,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  bodyBorder: false,
  items: [
    {
      xtype: "grid",
      pid: "GRIDcalculate",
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
        pageSize: 25,
        fields: [
          { name: "OUT_DATE", type: "string" },
          { name: "MAPP_PARTNO", type: "string" },
          { name: "PART_NAME", type: "string" },
          { name: "ASSY_PRODUCTION", type: "string" },
          { name: "MPQ", type: "float" },
        ],
        proxy: {
          type: "ajax",
          disableCaching: false,
          noCache: false,
          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
          actionMethods: { read: "POST" },
          url: vconfig.service_api + "inv_wip_control_aw/inv_wip_control_aws",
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
                method: "list_calculate",
              });
            } catch (ex) {
              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
            }
          },
        },
      },
      columns: [
        { xtype: "rownumberer", width: 50 },
        { header: "OUT DATE", dataIndex: "OUT_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "ARTICLE_CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "FG NAME ", dataIndex: "STOCKNM", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "QTY LOT", dataIndex: "QTY_LOT", renderer: "formatAmount", align: "right", sortable: true, width: 65 },
        { header: "MAPP PART", dataIndex: "MAPP_PARTNO", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "PART NAME", dataIndex: "PART_NAME", sortable: true, width: 300, filter: { xtype: "textfield" } },
        { header: "BOM CONSUMED", dataIndex: "QTY_CONSUMED", renderer: "formatAmount", align: "right", sortable: true, width: 65 },
      ],
      bbar: {
        xtype: "pagingtoolbar",
        displayInfo: true,
        displayMsg: "Displaying topics {0} - {1} of {2}",
        emptyMsg: "No topics to display",
      },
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
        { xtype: "button", text: "Refresh", pid: "FRMwip_re_calculate_aw_btrefresh", icon: vconfig.getstyle + "icon/update.ico", tooltip: "Refresh Data" },
        "-",
        { xtype: "button", text: "Calculate Data", pid: "FRMwip_re_calculate_aw_btcalculate", icon: vconfig.getstyle + "icon/two%20displays.ico", tooltip: "Calculate Data" },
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
