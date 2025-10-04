var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.Xdashboard", {
  extend: "Ext.form.Panel",
  alias: "widget.Xdashboard",
  reference: "Xdashboard",
  title: "Xdashboard",
  controller: "Cdashboard",
  layout: { type: "hbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  bodyPadding: '2 2 2 2',
  items:[
    {
      title: "Dashboard",
      region: "west",
      layout: "accordion",
      frame: false,
      border: false,
      width: 250,
      items: [
        {
          title: "Dashboard Information",
          icon: vconfig.basepath + "style/icon/folder.gif",
          items: [
            {
              xtype: "treepanel",
              rootVisible: false,
              border: false,
              store: {
                type: "tree",
                data: {
                  expanded: false,
                  children: [
                    {
                      text: "<b>EXIM</b>",
                      expanded: true,
                      children: [
                        { leaf: true, text: "Outstanding Receipt", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "outstanding_receipt", modulename: "eximdashboard" },
                        { leaf: true, text: "Portal File (CEISA 4.0)", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "portalfile", modulename: "eximdashboard" },
                        { leaf: true, text: "Supplier", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "unmapped_supplier", modulename: "eximdashboard" },
                        { leaf: true, text: "Part", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "unmapped_item", modulename: "eximdashboard" },
                        { leaf: true, text: "BPB (BICC-BPB)", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "no_bpb", modulename: "eximdashboard" },
                        { leaf: true, text: "Draft Kedatangan (BICC)", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "no_bicc", modulename: "eximdashboard" },
                      ],
                    },
					{
                      text: "<b>FINISH GOOD</b>",
                      expanded: true,
                      children: [
                        { leaf: true, text: "NO BOM", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "no_bom", modulename: "fgdashboard" },
                        { leaf: true, text: "Ex BC SA", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "no_exbc_sa", modulename: "fgdashboard" },
                        { leaf: true, text: "Ex BC STOCK", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "no_exbc_stock", modulename: "fgdashboard" },
                        { leaf: true, text: "Ex BC STO RM", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "no_exbc_sto_rm", modulename: "fgdashboard" },
                        { leaf: true, text: "Ex BC STO FG", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "no_exbc_sto_fg", modulename: "fgdashboard" },
                        { leaf: true, text: "NO SCAN IN (SA - WMS)", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "no_scan_in", modulename: "fgdashboard" },
                        { leaf: true, text: "Double LOT (SCAN IN - WMS)", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "double_lot_in", modulename: "fgdashboard" },
                        { leaf: true, text: "Double LOT (SCAN OUT/SA - WMS)", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "double_lot_out", modulename: "fgdashboard" },
                      ],
                    },
                  ],
                },
              },
              listeners: {
                itemclick: "dashboard_link_click",
              },
            },
          ],
        },
      ],
    },
    {
      collapsible: false,
      region: "center",
      xtype: "tabpanel",
      pid: "dashboard_tabpanel",
	  flex: 1 ,
      frame: false,
      border: true,
      activeTab: 0,
      items: [],
    },
  ],
});
