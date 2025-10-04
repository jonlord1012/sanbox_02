var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.MASTERS.mst_fg_inj.FRMmst_fg_inj", {
  extend: "Ext.window.Window",
  alias: "widget.FRMmst_fg_inj",
  reference: "FRMmst_fg_inj",
  title: "Master FinishGood",
  modal: true,
  closeAction: "destroy",
  centered: true,
  autoScroll: true,
  controller: "Cmst_fg_inj",
  //y: -110,
  bodyPadding: "5 5 5 5",
  flex: 1,
  height: mainpanel.getHeight() * 0.375,
  width: mainpanel.getWidth() * 0.55,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  items: [
    {
      xtype: "form",
      bodyPadding: "5 5 5 5",
      fieldDefaults: {
        labelAlign: "left",
        labelWidth: 70,
        margin: "0 10 5 0",
      },
      border: false,
      layout: { type: "hbox", pack: "start", align: "stretch" },
      items: [
        {
          xtype: "container",
          layout: "vbox",
          flex: 1,
          items: [
            {
              xtype: "container",
              flex: 1,
              layout: "vbox",
              items: [
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    { xtype: "textfield", labelWidth: 100, width: 280, fieldLabel: "ARTICLE CODE", name: "CODEING", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "ARTICLE CODE" },
                    { xtype: "textfield", labelWidth: 100, width: 280, fieldLabel: "ID", name: "ID", fieldCls: "fieldlock", readOnly: true, hidden: true, },

                  ],
                },
                { xtype: "textfield", labelWidth: 100, width: 300, fieldLabel: "FG NAME", name: "STOCKNM", fieldCls: "fieldlock", readOnly: false, enforceMaxLength: true, emptyText: "FG_NAME" },
                { xtype: "textfield", labelWidth: 100, width: 300, fieldLabel: "KIND-SIZE", name: "CODEING3", fieldCls: "fieldlock", readOnly: false, enforceMaxLength: true, emptyText: "KINDSIZE" },
                { xtype: "textfield", labelWidth: 100, width: 300, fieldLabel: "KIND", name: "KIND", fieldCls: "fieldlock", readOnly: false, enforceMaxLength: true, emptyText: "KIND" },
                //{ xtype: "textfield", labelWidth: 100, width: 250, fieldLabel: "NOMOR HS", name: "NOMOR_HS", fieldCls: "fieldlock", readOnly: false },
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    { xtype: "textfield", labelWidth: 100, width: 280, fieldLabel: "NOMOR HS", name: "NOMOR_HS", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "NOMOR HS" },
                    {
                      xtype: "button",
                      pid: "btsearch",
                      module: "module_nomorhs",
                      popupwidth: 900,
                      tofield: {
                        NOMOR_HS: "NOMOR_HS",
                      },
                      icon: vconfig.getstyle + "icon/search.ico",
                      tooltip: "search",
                    },
                  ],
                },
              ],
            },
          ],
        },
        { xtype: "tbspacer", width: 5 },
        {
          xtype: "container",
          layout: "vbox",
          flex: 1,
          items: [
            { xtype: "textfield", labelWidth: 100, width: 300, fieldLabel: "YAZAKI P/N", name: "CODE_AW", fieldCls: "fieldlock", readOnly: false, enforceMaxLength: true, emptyText: "YAZAKI_P_N" },
            { xtype: "textfield", labelWidth: 100, width: 300, fieldLabel: "ORIGINAL_KIND", name: "ORIGINAL_KIND", fieldCls: "fieldlock", readOnly: false, enforceMaxLength: true, emptyText: "CATEGORY" },
            {
              xtype: "container",
              layout: "hbox",
              flex: 1,
              items: [
                { xtype: "textfield", labelWidth: 100, width: 180, fieldLabel: "COLOUR/SIZE", name: "COLOR", fieldCls: "fieldlock", readOnly: false, enforceMaxLength: true, emptyText: "COLOUR" },
                { xtype: "textfield", width: 100, name: "WSIZE", fieldCls: "fieldlock", readOnly: false, enforceMaxLength: true, emptyText: "SIZE" },
              ]
            },
            {
              xtype: "container",
              layout: "hbox",
              flex: 1,
              items: [
                { xtype: "textfield", labelWidth: 100, width: 180, fieldLabel: "MPQ/UOM", name: "MPQ", fieldCls: "fieldlock", readOnly: false, enforceMaxLength: true, emptyText: "PART MPQ" },
              ]
            },

          ],
        },
      ],
    },
    { xtype: "tbspacer", height: 10 },

  ],
  dockedItems: [
    {
      xtype: "toolbar",
      height: 30,
      dock: "top",
      items: [
        { xtypeL: "tbspacer", width: 5 },
        { xtype: "button", text: "Input Baru", pid: "btnew_input", icon: vconfig.getstyle + "icon/docshow.png", tooltip: "Proses Reset Form Input" },
        { xtype: "button", text: "Simpan", pid: "btsimpan_draft", icon: vconfig.getstyle + "icon/save.gif", tooltip: "Proses Simpan Data" },
        //{ xtype: "button", text: "Hapus", pid: "bthapus_draft", icon: vconfig.getstyle + "icon/delete.png", tooltip: "Proses Hapus Data" },
      ],
      // other options....
    },
  ],
});
