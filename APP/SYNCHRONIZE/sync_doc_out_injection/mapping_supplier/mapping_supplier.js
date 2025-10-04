var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.SYNCHRONIZE.sync_doc_out_injection.mapping_supplier.mapping_supplier", {
  extend: "Ext.window.Window",
  alias: "widget.aw_mapping_supplier",
  reference: "aw_mapping_supplier",
  title: "Proses Mapping Supplier",
  modal: true,
  closeAction: "destroy",
  centered: true,
  width: mainpanel.getWidth() * 0.5,
  height: mainpanel.getHeight() * 0.5,
  requires: ["TDK.SYNCHRONIZE.sync_doc_out_injection.mapping_supplier.FRMmapping_supplier_out", "TDK.SYNCHRONIZE.sync_doc_out_injection.mapping_supplier.Cmapping_supplier"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Cmapping_supplier",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panel_aw_mapping_supplier",
      layout: "card",
      frame: false,
      border: false,
      items: [
        {
          xtype: "FRMmapping_supplier_out",
        },
      ],
    });

    this.callParent(arguments);
  },
});
