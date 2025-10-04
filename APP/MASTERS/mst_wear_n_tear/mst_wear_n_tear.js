Ext.define("TDK.MASTERS.mst_wear_n_tear.mst_wear_n_tear", {
  extend: "Ext.form.Panel",
  alias: "widget.mst_wear_n_tear",
  reference: "mst_wear_n_tear",
  config: {},
  requires: ["TDK.MASTERS.mst_wear_n_tear.GRIDmst_wear_n_tear", "TDK.MASTERS.mst_wear_n_tear.Cmst_wear_n_tear"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Cmst_wear_n_tear",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panelmst_wear_n_tear",
      layout: "card",
      frame: false,
      border: false,
      items: [{ xtype: "GRIDmst_wear_n_tear" }],
      dockedItems: [
        {
          xtype: "toolbar",
          height: 30,
          dock: "top",
          items: [
            { xtype: "button", text: "New Input Part/Item", pid: "btnew", icon: vconfig.getstyle + "icon/add.png", tooltip: "New" },
            { xtype: "button", text: "Synchronize with BICC", pid: "btsync", icon: vconfig.getstyle + "icon/table_refresh.png", tooltip: "Synchronize" },
            "->",
            {
              xtype: "button_download",
              nvdata: {
                modelpath: "mst_wear_n_tear/mst_wear_n_tear",
                method: "download_file",
                title: "Download WNT",
                grid_pid: "GRIDmst_wear_n_tear",
              },
            },

            // {
            //   xtype: "button",
            //   text: "Export to",
            //   menu: {
            //     defaults: {
            //       handler: "exportTo",
            //     },
            //     items: [
            //       {
            //         text: "Excel xlsx",
            //         icon: vconfig.getstyle + "icon/exceldownload.png",
            //         cfg: {
            //           type: "excel07",
            //           ext: "xlsx",
            //         },
            //       },
            //     ],
            //   },
            // },

          ],
          // other options....
        },
      ],
    });

    this.callParent(arguments);
  },
});
