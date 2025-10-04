Ext.define("TDK.dashboard.fgdashboard", {
  extend: "Ext.form.Panel",
  alias: "widget.fgdashboard",
  reference: "fgdashboard",
  config: {},
  requires: ["TDK.dashboard.fgdashboard.Cfgdashboard"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Cfgdashboard",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panel_aw_fgdashboard",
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