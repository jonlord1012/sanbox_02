Ext.define("TDK.INVENTORY_AW.inv_wip_out_aw.inv_wip_out_aw", {
  extend: "Ext.form.Panel",
  alias: "widget.inv_wip_out_aw",
  reference: "inv_wip_out_aw",
  config: {},
  requires: ["TDK.INVENTORY_AW.inv_wip_out_aw.GRIDinv_wip_out_aw", "TDK.INVENTORY_AW.inv_wip_out_aw.Cinv_wip_out_aw"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Cinv_wip_out_aw",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panelinv_wip_out_aw",
      layout: "card",
      frame: false,
      border: false,
      items: [{ xtype: "GRIDinv_wip_out_aw" }],
      dockedItems: [
        {
          xtype: "toolbar",
          height: 30,
          dock: "top",
          items: [
            "-", //
            { xtype: "component", html: "Refresh" },
            { xtype: "button", pid: "btrefresh_main", icon: vconfig.getstyle + "icon/update.ico", tooltip: "Refresh Data" },
            "-",
            {
              xtype: "splitbutton",
              text: "WIP Out Item/Part",
              icon: vconfig.getstyle + "icon/add.png",
              menu: [
                {
                  text: "Memo Scrap Item/Part",
                  pid: "out_to_memo_scrap",
                  icon: vconfig.getstyle + "icon/new.ico",
                  handler: "out_to_memo_scrap_click",
                },
                {
                  text: "Memo Selling",
                  pid: "out_to_memo_selling",
                  icon: vconfig.getstyle + "icon/new.ico",
                  handler: "out_to_memo_selling_click",
                },
              ],
            },
          ],
          // other options....
        },
      ],
    });

    this.callParent(arguments);
  },
});
