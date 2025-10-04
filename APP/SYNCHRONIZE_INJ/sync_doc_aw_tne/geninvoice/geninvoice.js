var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.SYNCHRONIZE.sync_doc_aw_tne.geninvoice.geninvoice", {
  extend: "Ext.window.Window",
  id: "aw_geninvoice",
  alias: "widget.aw_geninvoice",
  reference: "aw_geninvoice",
  title: "Pembuatan Invoice",
  modal: true,
  closeAction: "destroy",
  autoDestroy: true,
  centered: true,
  autoScroll: true,
  width: mainpanel.getWidth() * 0.95,
  height: mainpanel.getHeight() * 0.9,
  requires: ["TDK.SYNCHRONIZE.sync_doc_aw_tne.geninvoice.FRMgeninvoice", "TDK.SYNCHRONIZE.sync_doc_aw_tne.geninvoice.Cgeninvoice"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Cgeninvoice",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panel_aw_geninvoice",
      layout: "card",
      frame: false,
      border: false,
      items: [
        {
          xtype: "FRMgeninvoice",
        },
      ],
    });

    this.callParent(arguments);
  },
});
