Ext.define("TDK.STOCK_OPNAME.sto_periode.GRIDsto_periode", {
  extend: "Ext.form.Panel",
  alias: "widget.GRIDsto_periode",
  reference: "GRIDsto_periode",
  frame: false,
  border: false,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  requires: [],
  items: [
    {
      xtype: "grid",
      pid: "GRIDsto_periode",
      emptyText: "No Matching Records",
      autoScroll: true,
      flex: 1,
      plugins: ["filterfield"],
      viewConfig: {
        enableTextSelection: true,
        getRowClass: function (record) {
          return record.get("IS_ACTIVE") === 1 || record.get("IS_ACTIVE") === 1 ? "gridrow-green" : "";
        },
      },
      store: "",
      columns: [
        { xtype: "rownumberer", width: 50 },
        { header: "TYPE", dataIndex: "STO_TYPE", align: "right", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "PERIODE", dataIndex: "STO_PERIODE", align: "right", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "START DATE", dataIndex: "STO_START_DATE", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "END DATE", dataIndex: "STO_END_DATE", sortable: true, width: 150, filter: { xtype: "textfield" } },
        { header: "POSTED", dataIndex: "IS_POSTED", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "STATUS", dataIndex: "IS_ACTIVE", sortable: true, width: 100, filter: { xtype: "textfield" } },
      ],
      bbar: {
        xtype: "pagingtoolbar",
        displayInfo: true,
        displayMsg: "Displaying topics {0} - {1} of {2}",
        emptyMsg: "No topics to display",
      },
    }
  ],
  listeners: {
    afterrender: "GRIDsto_periode_load",
  },

});
