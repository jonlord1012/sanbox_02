var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.MASTERS.mst_item_hs.FRMmst_item_hs", {
  extend: "Ext.window.Window",
  alias: "widget.FRMmst_item_hs",
  reference: "FRMmst_item_hs",
  title: "Master Item/Part HS",
  modal: true,
  closeAction: "destroy",
  centered: true,
  autoScroll: true,
  controller: "Cmst_item_hs",
  //y: -110,
  bodyPadding: "5 5 5 5",
  width: 1000,
  height: mainpanel.getHeight() * 0.9,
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
      layout: { type: "vbox", pack: "start", align: "stretch" },
      items: [
        {
          xtype: "container",
          layout: "hbox",
          flex: 1,
          items: [
            {
              xtype: "container",
              layout: "vbox",
              flex: 1,
              items: [
                { xtype: "hidden", labelWidth: 100, width: 10, labelAlign: "left", fieldLabel: "ID", name: "ID", fieldCls: "fieldinput", readOnly: false },
                { xtype: "textfield", labelWidth: 100, width: 230, fieldLabel: "NOMOR HS", labelStyle: 'font-weight:bold;', name: "NOMOR_HS", fieldCls: "fieldinput  fieldinput-bold ", maxLength: 25, readOnly: false },
                { xtype: "numberfield", labelWidth: 100, width: 180, fieldLabel: "TARIF PPN", labelStyle: 'font-weight:bold;', name: "TARIF_PPN", fieldCls: "fieldinput  fieldinput-bold ", value: "11", minValue: 0, readOnly: false },

              ],
            },
            {
              xtype: "container",
              layout: "vbox",
              flex: 1,
              items: [
                {
                  xtype: "numberfield", labelWidth: 100, width: 180, fieldLabel: "TARIF BM",
                  labelStyle: 'font-weight:bold;', name: "TARIF_BM", fieldCls: "fieldinput fieldinput-bold ", value: "0", minValue: 0, readOnly: false
                },
                { xtype: "numberfield", labelWidth: 100, width: 180, fieldLabel: "TARIF CUKAI", name: "TARIF_CUKAI", fieldCls: "fieldinput", value: "0", minValue: 0, readOnly: false },
              ],
            },
            {
              xtype: "container",
              layout: { type: "vbox", pack: "start", align: "stretch" },
              flex: 1,
              items: [{
                xtype: "container",
                layout: "vbox",
                flex: 1,
                items: [
                  { xtype: "numberfield", labelWidth: 100, width: 180, fieldLabel: "TARIF PPH", labelStyle: 'font-weight:bold;', name: "TARIF_PPH", fieldCls: "fieldinput  fieldinput-bold ", value: "2.5", minValue: 0, readOnly: false },
                  { xtype: "numberfield", labelWidth: 100, width: 180, fieldLabel: "TARIF PPNBM", name: "TARIF_PPNBM", fieldCls: "fieldinput", value: "0", minValue: 0, readOnly: false },
                  { xtype: "hidden", labelWidth: 100, width: 180, fieldLabel: "ID COMPANY", name: "ID_COMPANY", fieldCls: "fieldinput", readOnly: false },

                ]

              }],
            },
          ]
        },
        { xtype: "tbspacer", height: 10 },
        { xtype: "textarea", labelWidth: 100, width: 50, height: 50, labelAlign: "left", fieldLabel: "DESCRIPTION", name: "DESCRIPTION", fieldCls: "fieldinput", readOnly: false },
      ],
    },

    { xtype: "tbspacer", height: 10 },
    {
      xtype: "container",
      layout: { type: "hbox", pack: "start", align: "stretch" },
      flex: 1,
      items: [
        {
          xtype: "grid",
          pid: "GRIDFRMmst_item_hs",
          emptyText: "No Matching Records",
          flex: 1,
          plugins: [
            "filterfield",
            {
              ptype: "cellediting",
              clicksToEdit: 1,
            },
          ],
          columns: [
            { xtype: "rownumberer", width: 50 },
            {
              text: "List Part/Item",
              columns: [
                { header: "PART NO", dataIndex: "PART_NO", sortable: true, width: 160, filter: { xtype: "textfield" } },
                { header: "ALIAS 1", dataIndex: "PART_SAPNO", sortable: true, width: 160, filter: { xtype: "textfield" } },
                { header: "ALIAS 2", dataIndex: "PART_ALIAS", sortable: true, width: 160, filter: { xtype: "textfield" } },
                { header: "PART NAME", dataIndex: "PART_NAME", sortable: true, width: 200, filter: { xtype: "textfield" } },
                { header: "PART DESCRIPTION", dataIndex: "PART_DESCRIPTION", sortable: true, width: 300, filter: { xtype: "textfield" } },
                { header: "PART UOM", dataIndex: "PART_UOM", sortable: true, width: 80, filter: { xtype: "textfield" } },
                { header: "PART GROUP", dataIndex: "PART_GROUP", sortable: true, width: 100, filter: { xtype: "textfield" } },
                { header: "PART CATEGORY", dataIndex: "PART_CATEGORY", sortable: true, width: 100, filter: { xtype: "textfield" } },
                { header: "PART TYPE", dataIndex: "PART_TYPE", sortable: true, width: 200, filter: { xtype: "textfield" } },
              ],
            },
          ],
          bbar: {
            xtype: "pagingtoolbar",
            displayInfo: true,
            displayMsg: "Displaying topics {0} - {1} of {2}",
            emptyMsg: "No topics to display",
          },
        },
      ],
    },
  ],
  dockedItems: [
    {
      xtype: "toolbar",
      height: 30,
      dock: "top",
      items: [
        { xtypeL: "tbspacer", width: 5 },
        { xtype: "button", text: "Input Baru", pid: "btnew_input", icon: vconfig.getstyle + "icon/docshow.png", tooltip: "Proses Reset Form Input" },
        { xtype: "button", text: "Simpan", pid: "btsimpan_draft", icon: vconfig.getstyle + "icon/save.gif", tooltip: "Proses Simpan Data Master Part/Item HS" },
        { xtype: "button", text: "Hapus", pid: "bthapus_draft", icon: vconfig.getstyle + "icon/delete.png", tooltip: "Proses Hapus Data Master Part/Item HS" },
      ],
      // other options....
    },
  ],
  listeners: {
    afterrender: "GRIDFRMmst_item_hs_load",
  },
});
