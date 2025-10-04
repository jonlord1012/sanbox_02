var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.MASTERS.mst_fg_bom_aw.FRMmst_fg_bom_aw", {
  extend: "Ext.window.Window",
  alias: "widget.FRMmst_fg_bom_aw",
  reference: "FRMmst_fg_bom_aw",
  title: "Master FG Bill Of Material",
  modal: true,
  closeAction: "destroy",
  centered: true,
  autoScroll: true,
  controller: "Cmst_fg_bom_aw",
  //y: -110,
  bodyPadding: "5 5 5 5",
  flex: 1,
  height: mainpanel.getHeight() * 0.9,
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
                    {
                      xtype: "button",
                      pid: "btsearch",
                      module: "mst_fg_aw",
                      popupwidth: 900,
                      tofield: {
                        CODEING: "CODEING",
                        STOCKNM: "STOCKNM",
                        CODEING3: "CODEING3",
                        KIND: "KIND",
                        CODE_AW: "CODE_AW",
                        COLOR: "COLOR",
                        WSIZE: "WSIZE",
                        MPQ: "MPQ",
                        ORIGINAL_KIND: "ORIGINAL_KIND",
                        BINLOC_ID: "BINLOC_ID",
                        MYID: "MYID"
                      },
                      icon: vconfig.getstyle + "icon/search.ico",
                      tooltip: "search",
                    },
                  ],
                },
                { xtype: "textfield", labelWidth: 100, width: 300, fieldLabel: "FG NAME", name: "STOCKNM", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "FG_NAME" },
                { xtype: "textfield", labelWidth: 100, width: 300, fieldLabel: "KIND-SIZE", name: "CODEING3", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "KINDSIZE" },
                { xtype: "textfield", labelWidth: 100, width: 200, fieldLabel: "KIND", name: "KIND", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "KIND" },
                //{ xtype: "checkbox", labelWidth: 100, width: 250, fieldLabel: "Active", name: "ACTIVE", fieldCls: "checkbox", readOnly: false },
                { xtype: "textfield", labelWidth: 100, width: 200, fieldLabel: "BINLOC_ID", name: "BINLOC_ID", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "BINLOC_ID" },
                { xtype: "textfield", labelWidth: 100, width: 180, fieldLabel: "BOM ID", name: "MYID", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "BOM ID" },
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
            { xtype: "textfield", labelWidth: 100, width: 200, fieldLabel: "YAZAKI P/N", name: "CODE_AW", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "YAZAKI_P_N" },
            { xtype: "textfield", labelWidth: 100, width: 200, fieldLabel: "CATEGORY", name: "ORIGINAL_KIND", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "CATEGORY" },
            {
              xtype: "container",
              layout: "hbox",
              flex: 1,
              items: [
                { xtype: "textfield", labelWidth: 100, width: 200, fieldLabel: "COLOUR/SIZE", name: "COLOR", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "COLOUR" },
                { xtype: "textfield", width: 100, name: "WSIZE", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "WSIZE" },
              ]
            },
            {
              xtype: "container",
              layout: "hbox",
              flex: 1,
              items: [
                { xtype: "textfield", labelWidth: 100, width: 180, fieldLabel: "MPQ/UOM", name: "MPQ", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "PART MPQ" },
                //{ xtype: "textfield", width: 100, name: "UOM", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "UOM" },
              ]
            },
            //{ xtype: "textfield", labelWidth: 100, width: 400, fieldLabel: "REMARKS", name: "FLAG01", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "REMARKS" },

          ],
        },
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
          pid: "GRIDFRMmst_fg_bom_aw_part",
          emptyText: "No Matching Records",
          flex: 1,
          store: {
            autoLoad: true,
            autoSync: false,
            remoteSort: false,
            remoteFilter: false,
            fields: [
              { name: "RM_CODE", type: "string" },
              { name: "RM_NAME", type: "string" },
              { name: "BOM_UOM", type: "string" },
              { name: "QTY", type: "float" },
              { name: "CONVERTION", type: "float" },
              { name: "IS_ACTIVE", type: "int" },
              { name: "ARTICLE_CODE_DETAIL", type: "string" },
              { name: "FG_NAME_DETAIL", type: "string" },
              { name: "MYID", type: "string" },
              { name: "MYID_DETAIL", type: "string" },
            ],
          },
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
              text: "List Material",
              columns: [
                { sortable: true, width: 160, filter: { xtype: "textfield" }, header: "RM CODE", dataIndex: "RM_CODE" },
                { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "RM NAME", dataIndex: "RM_NAME" },
                { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "UOM", dataIndex: "BOM_UOM" },
                {
                  sortable: true, width: 80, filter: { xtype: "textfield" }, header: "CONVERTION", dataIndex: "CONVERTION", renderer: "formatqty",
                  editor: {
                    xtype: "numberfield",
                    hidetriger: true,
                    margin: "0 0 0 0",
                    name: "INPDESC",
                    allowBlank: false,
                  },
                },
                {
                  filter: { xtype: "textfield" },
                  header: "QTY",
                  dataIndex: "QTY",
                  sortable: true,
                  width: 80,
                  tdCls: "fieldinput",
                  align: "right",
                  renderer: "formatqty",
                  editor: {
                    xtype: "numberfield",
                    hidetriger: true,
                    margin: "0 0 0 0",
                    name: "INPDESC",
                    allowBlank: false,
                  },
                },
                { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "SUB ASSY", dataIndex: "ARTICLE_CODE_DETAIL" },
                { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "FG_NAME", dataIndex: "FG_NAME_DETAIL" },
                { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "MYID", dataIndex: "MYID", hidden: true },
                { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "MYID_DETAIL", dataIndex: "MYID_DETAIL", hidden: false },
                {
                  header: "IS ACTIVE",
                  dataIndex: "IS_ACTIVE",
                  sortable: true,
                  width: 80,
                  renderer: function (val, metaData) {
                    var combo = metaData.column.getEditor();
                    var index = combo.store.findExact(combo.valueField, val);
                    if (index != -1) {
                      return combo.store.getAt(index).get(combo.displayField);
                    }
                  },
                  editor: {
                    xtype: "combo",
                    triggerAction: "all",
                    displayField: 'display',
                    valueField: 'value',
                    store: new Ext.data.Store({
                      fields: ['value', 'display'],
                      data: [[1, "ACTIVE"],
                      [0, "NOT-ACTIVE"],
                      ],
                    }),
                  },
                },


              ],
            },
          ],
          /*
          bbar: {
            xtype: "pagingtoolbar",
            displayInfo: true,
            displayMsg: "Displaying topics {0} - {1} of {2}",
            emptyMsg: "No topics to display",
          },*/
          tbar: [
            {
              xtype: "button",
              text: "Add Part Item",
              pid: "btsearchitem",
              module: "mst_item",
              icon: vconfig.getstyle + "icon/add.png",
              tooltip: "Proses Pilih Part Item",
              popupwidth: 900,
              tofield: {
                RM_CODE: "RM_CODE",
                RM_NAME: "RM_NAME",
                BOM_UOM: "BOM_UOM",
                QTY: "QTY",
              },
              tooltip: "search",
            },
            "->",
            // {
            //   xtype: "checkbox",
            //   boxLabel: "Select All Item/Part",
            //   name: "select_all_item",
            //   hideLabel: true,
            //   checked: false,
            //   handler: "select_all_item_change",
            // },
          ],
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
        { xtype: "button", text: "Simpan", pid: "btsimpan_draft", icon: vconfig.getstyle + "icon/save.gif", tooltip: "Proses Simpan Data" },
        { xtype: "button", text: "Hapus", pid: "bthapus_draft", icon: vconfig.getstyle + "icon/delete.png", tooltip: "Proses Hapus Data" },
      ],
      // other options....
    },
  ],
});
