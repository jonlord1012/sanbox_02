Ext.define("TDK.SYNCHRONIZE.sync_doc_out_aw.receivingdata.receivingdata", {
  extend: "Ext.form.Panel",
  alias: "widget.aw_receivingdata_out",
  reference: "aw_receivingdata_out",
  config: {},
  requires: ["TDK.SYNCHRONIZE.sync_doc_out_aw.receivingdata.GRIDreceivingdata_out", "TDK.SYNCHRONIZE.sync_doc_out_aw.receivingdata.Creceivingdata_aw"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Creceivingdata_aw",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panel_aw_receivingdata_out",
      layout: "card",
      frame: false,
      border: false,
      items: [
        {
          xtype: "GRIDreceivingdata_out",
        },
      ],
    });

    this.callParent(arguments);
  },
});
