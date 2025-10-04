var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.SYNCHRONIZE.sync_doc_out_aw.dokumen_draft.dokumen_draft_out", {
  extend: "Ext.window.Window",
  id: "aw_dokumen_out_draft",
  alias: "widget.aw_dokumen_out_draft",
  reference: "aw_dokumen_out_draft",
  title: "Pembuatan Draft Dokumen",
  modal: true,
  closeAction: "destroy",
  autoDestroy: true,
  centered: true,
  autoScroll: true,
  width: mainpanel.getWidth() * 0.95,
  height: mainpanel.getHeight() * 0.9,
  requires: ["TDK.SYNCHRONIZE.sync_doc_out_aw.dokumen_draft.FRMdokumen_draft_out", "TDK.SYNCHRONIZE.sync_doc_out_aw.dokumen_draft.Cdokumen_draft_out"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Cdokumen_draft_out",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panel_aw_dokumen_out_draft",
      layout: "card",
      frame: false,
      border: false,
      items: [
        {
          xtype: "FRMdokumen_draft_out",
        },
      ],
    });

    this.callParent(arguments);
  },
});
