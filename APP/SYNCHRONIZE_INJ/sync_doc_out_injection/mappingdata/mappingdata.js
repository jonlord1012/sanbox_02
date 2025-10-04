Ext.define("TDK.SYNCHRONIZE.sync_doc_out_injection.mappingdata.mappingdata", {
  extend: "Ext.form.Panel",
  alias: "widget.aw_mappingdata",
  reference: "aw_mappingdata",
  config: {},
  requires: ["TDK.SYNCHRONIZE.sync_doc_out_injection.mappingdata.GRIDmappingdata_out", "TDK.SYNCHRONIZE.sync_doc_out_injection.mappingdata.Cmappingdata"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Cmappingdata",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panel_aw_mappingdata",
      layout: "card",
      frame: false,
      border: false,
      items: [
        {
          xtype: "GRIDmappingdata_out",
        },
      ],
    });

    this.callParent(arguments);
  },
});
