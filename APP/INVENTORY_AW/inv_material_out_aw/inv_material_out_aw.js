Ext.define("TDK.INVENTORY_AW.inv_material_out_aw.inv_material_out_aw", {
  extend: "Ext.form.Panel",
  alias: "widget.inv_material_out_aw",
  reference: "inv_material_out_aw",
  config: {},
  requires: ["TDK.INVENTORY_AW.inv_material_out_aw.GRIDinv_material_out_aw", "TDK.INVENTORY_AW.inv_material_out_aw.Cinv_material_out_aw"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Cinv_material_out_aw",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panelinv_material_out_aw",
      layout: "card",
      frame: false,
      border: false,
      items: [{ xtype: "GRIDinv_material_out_aw" }],
      dockedItems: [
        {
          xtype: "toolbar",
          height: 30,
          dock: "top",
          items: [
            "-", //
            { xtype: "component", html: "Refresh" },
            { xtype: "button", pid: "btrefresh_main", icon: vconfig.getstyle + "icon/update.ico", tooltip: "Refresh Data" },
            "-",
          ],
          // other options....
        },
      ],
    });

    this.callParent(arguments);
  },
});
