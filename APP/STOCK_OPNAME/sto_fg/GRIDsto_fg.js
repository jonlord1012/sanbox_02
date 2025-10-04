Ext.define("TDK.STOCK_OPNAME.sto_fg.GRIDsto_fg", {
  extend: "Ext.form.Panel",
  alias: "widget.GRIDsto_fg",
  reference: "GRIDsto_fg",
  frame: false,
  border: false,
  autoScroll: true,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  requires: [],
  items: [
    {
      xtype: "grid",
      pid: "GRIDsto_fg",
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
        proxy: {
          type: "ajax",
          disableCaching: false,
          noCache: false,
          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
          actionMethods: { read: "POST" },
          url: vconfig.service_api + "sto_fg/sto_fgs",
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

      },
      columns: [
        { xtype: "rownumberer", width: 50 },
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
              tooltip: "Detail Data",
            },
          ],
        },
        { header: "PERIODE", dataIndex: "STO_PERIODE", align: "right", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "STO DATE", dataIndex: "STO_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate" },
        { header: "STATUS", dataIndex: "IS_POSTED", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "FG CODE", dataIndex: "FG_CODE", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "FG NAME", dataIndex: "FG_NAME", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "QTY", dataIndex: "STO_QTY", sortable: true, width: 150, filter: { xtype: "textfield" }, renderer: "formatAmount" },
        { header: "UOM", dataIndex: "UOM", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "LOCATION", dataIndex: "LOCATION", sortable: true, width: 250, filter: { xtype: "textfield" } },
      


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
      items: [{ xtype: "button", text: "New Input", pid: "btnew", icon: vconfig.getstyle + "icon/add.png", tooltip: "New" }],
      // other options....
    },
  ],
  listeners: {
    //afterrender: "GRIDsto_fg_load",
  },
});
