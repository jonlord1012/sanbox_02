Ext.define("TDK.SYNCHRONIZE.sync_doc_aw_tne.receivingdata.receivingdata", {
  extend: "Ext.form.Panel",
  alias: "widget.aw_receivingdata",
  reference: "aw_receivingdata",
  config: {},
  requires: ["TDK.SYNCHRONIZE.sync_doc_aw_tne.receivingdata.GRIDreceivingdata", "TDK.SYNCHRONIZE.sync_doc_aw_tne.receivingdata.Creceivingdata_aw"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Creceivingdata_aw",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panel_aw_receivingdata",
      layout: "card",
      frame: false,
      border: false,
      items: [
        {
          xtype: "GRIDreceivingdata",
        },
      ],
    });

    this.callParent(arguments);
  },
});
