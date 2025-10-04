Ext.define("TDK.MASTERS.mst_fg_inj.mst_fg_inj", {
  extend: "Ext.form.Panel",
  alias: "widget.mst_fg_inj",
  reference: "mst_fg_inj",
  config: {},
  requires: ["TDK.MASTERS.mst_fg_inj.GRIDmst_fg_inj", "TDK.MASTERS.mst_fg_inj.Cmst_fg_inj"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Cmst_fg_inj",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panelmst_fg_inj",
      layout: "card",
      frame: false,
      border: false,
      items: [{ xtype: "GRIDmst_fg_inj" }],
      dockedItems: [
        {
          xtype: "toolbar",
          height: 30,
          dock: "top",
          items: [
            { xtype: "button", pid: "btrefresh_main", icon: vconfig.getstyle + "icon/update.ico", tooltip: "Refresh Data" },
            '-',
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
