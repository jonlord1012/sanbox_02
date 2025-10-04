Ext.define("TDK.SYNCHRONIZE.sync_doc_aw_tne.sumberdata.sumberdata", {
  extend: "Ext.form.Panel",
  alias: "widget.aw_sumberdata",
  reference: "aw_sumberdata",
  config: {},
  requires: ["TDK.SYNCHRONIZE.sync_doc_aw_tne.sumberdata.GRIDsumberdata", "TDK.SYNCHRONIZE.sync_doc_aw_tne.sumberdata.Csumberdata"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Csumberdata",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panel_aw_sumberdata",
      layout: "card",
      frame: false,
      border: false,
      items: [
        {
          xtype: "GRIDsumberdata",
        },
      ],
    });

    this.callParent(arguments);
  },
});
