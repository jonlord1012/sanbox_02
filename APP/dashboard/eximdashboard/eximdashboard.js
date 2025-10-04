Ext.define("TDK.dashboard.eximdashboard", {
  extend: "Ext.form.Panel",
  alias: "widget.eximdashboard",
  reference: "eximdashboard",
  config: {},
  requires: ["TDK.dashboard.eximdashboard.Ceximdashboard"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Ceximdashboard",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panel_aw_eximdashboard",
      layout: "card",
      frame: false,
      border: false,
      items: [
        {
          
        },
      ],
    });

    this.callParent(arguments);
  },
});