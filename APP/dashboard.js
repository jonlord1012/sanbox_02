var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.dashboard", {
  extend: "Ext.form.Panel",
  alias: "widget.dashboard",
  reference: "dashboard",
  title: "dashboard",
  controller: "Cdashboard",
  layout: { type: "border", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  bodyPadding: '2 2 2 2',

  items:[
    {
      title: "",
      region: "west",
      layout: "accordion",
      frame: false,
      border: false,
      width: 200,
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
                      text: "EXIM",
                      expanded: true,
                      children: [
                        { leaf: true, text: "Outstanding Receipt", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "outstanding_receipt", modulename: "eximdashboard" },
                        { leaf: true, text: "Portal File", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "portalfile", modulename: "eximdashboard" },
                        { leaf: true, text: "Supplier", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "unmapped_supplier", modulename: "eximdashboard" },
                        { leaf: true, text: "Part", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "unmapped_item", modulename: "eximdashboard" },
                        { leaf: true, text: "BPB", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "no_bpb", modulename: "eximdashboard" },
                        { leaf: true, text: "INVOICE", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "no_bicc", modulename: "eximdashboard" },
                      ],
                    },
					{
                      text: "FINISH GOOD",
                      expanded: true,
                      children: [
                        { leaf: true, text: "BOM", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "no_bom", modulename: "fgdashboard" },
                        { leaf: true, text: "Ex BC", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "no_exbc", modulename: "fgdashboard" },
                        { leaf: true, text: "SA", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "no_scanin", modulename: "fgdashboard" },
                        { leaf: true, text: "Double LOT", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "double_lot", modulename: "fgdashboard" },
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
      frame: false,
      border: true,
      activeTab: 0,
      items: [],
    },
  ],
});
