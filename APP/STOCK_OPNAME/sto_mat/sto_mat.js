Ext.define("TDK.STOCK_OPNAME.sto_mat.sto_mat", {
  extend: "Ext.form.Panel",
  alias: "widget.sto_mat",
  reference: "sto_mat",
  config: {},
  requires: ["TDK.STOCK_OPNAME.sto_mat.GRIDsto_mat", "TDK.STOCK_OPNAME.sto_mat.Csto_mat"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Csto_mat",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panelsto_mat",
      layout: "card",
      frame: false,
      border: false,
      items: [{ xtype: "GRIDsto_mat" }],

      dockedItems: [
        {
          xtype: "toolbar",
          height: 30,
          dock: "top",
          items: [
            { xtype: "button", text: "New Input", pid: "btnew", icon: vconfig.getstyle + "icon/add.png", tooltip: "New" },
            { xtype: "tbspacer", width: 5 },
            { xtype: "button", text: "Get Exbc", pid: "btexbc", icon: vconfig.getstyle + "icon/insert_table.ico", tooltip: "Get ExBC" }
          ],
          // other options....
        },
      ],
    });

    this.callParent(arguments);
  },
});
