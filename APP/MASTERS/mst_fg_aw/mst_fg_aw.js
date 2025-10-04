Ext.define("TDK.MASTERS.mst_fg_aw.mst_fg_aw", {
  extend: "Ext.form.Panel",
  alias: "widget.mst_fg_aw",
  reference: "mst_fg_aw",
  config: {},
  requires: ["TDK.MASTERS.mst_fg_aw.GRIDmst_fg_aw", "TDK.MASTERS.mst_fg_aw.Cmst_fg_aw"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Cmst_fg_aw",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panelmst_fg_aw",
      layout: "card",
      frame: false,
      border: false,
      items: [{ xtype: "GRIDmst_fg_aw" }],
      dockedItems: [
        {
          xtype: "toolbar",
          height: 30,
          dock: "top",
          items: [
            { xtype: "button", text: "New Input Finish Good", pid: "btnew", icon: vconfig.getstyle + "icon/add.png", tooltip: "New" },
            '-',
            { xtype: "button", text: "Synchronize Master", pid: "btsync_wms", icon: vconfig.getstyle + "icon/down.png", tooltip: "Sync" },
            "->",
            {
              xtype: "button",
              text: "Export to",
              menu: {
                defaults: {
                  handler: "exportTo",
                },
                items: [
                  {
                    text: "Excel xlsx",
                    icon: vconfig.getstyle + "icon/exceldownload.png",
                    cfg: {
                      type: "excel07",
                      ext: "xlsx",
                    },
                  },
                ],
              },
            },
          ],
          // other options....
        },
      ],
    });

    this.callParent(arguments);
  },
});
