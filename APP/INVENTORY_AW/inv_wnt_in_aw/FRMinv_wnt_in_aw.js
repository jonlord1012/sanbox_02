var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.INVENTORY_AW.inv_wnt_in_aw.FRMinv_wnt_in_aw", {
  extend: "Ext.window.Window",
  alias: "widget.FRMinv_wnt_in_aw",
  reference: "FRMinv_wnt_in_aw",
  title: "Receiving WNT",
  modal: true,
  closeAction: "destroy",
  centered: true,
  //y: -110,
  bodyPadding: "5 5 5 5",
  width: mainpanel.getWidth() * 0.9,
  height: mainpanel.getHeight() * 0.9,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  controller: "Cinv_wnt_in_aw",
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
              layout: "vbox",
              items: [
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    { xtype: "textfield", labelWidth: 150, width: 400, fieldLabel: "Receiving No", name: "RECEIPT_NO", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "Nomor Receiving Auto" },
                    { xtype: "datefield", labelWidth: 90, width: 220, fieldLabel: "Tgl Receipt", name: "RECEIPT_DATE", fieldCls: "fieldinput", readOnly: false, format: "Y-m-d", value: new Date() },
                  ],
                },
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    { xtype: "textfield", labelWidth: 150, width: 400, fieldLabel: "Invoice / BPB Number", name: "INVOICE_NO", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "Nomor Invoice" },

                    { xtype: "textfield", width: 190, name: "BPB_NO", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "Nomor BPB" },
                    {
                      xtype: "button",
                      pid: "btsearch_invoice",
                      icon: vconfig.getstyle + "icon/search.ico",
                      handler: "btsearch_invoice_click",
                      tooltip: "search",
                    },
                  ]
                },
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    { xtype: "textfield", labelWidth: 150, width: 280, fieldLabel: "Supplier", name: "KODE_INTERNAL", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "Kode" },
                    { xtype: "textfield", width: 340, name: "NAMA_VENDOR", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "Nama Supplier" },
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
            {
              xtype: "container",
              layout: "hbox",
              items: [
                { xtype: "datefield", labelWidth: 100, width: 220, fieldLabel: "Tgl & No Aju", name: "TANGGAL_AJU", fieldCls: "fieldlock", readOnly: true, format: "Y-m-d" },
                { xtype: "textfield", width: 250, name: "NOMOR_AJU", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "Nomor Aju" },
              ],
            },
            {
              xtype: "container",
              layout: "hbox",
              items: [
                { xtype: "datefield", labelWidth: 100, width: 220, fieldLabel: "Tgl & No Daftar", name: "TANGGAL_DAFTAR", fieldCls: "fieldlock", readOnly: true, format: "Y-m-d" },
                { xtype: "textfield", width: 170, name: "NOMOR_DAFTAR", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "Nomor Daftar" },
                { xtype: "textfield", width: 70, name: "BC_TYPE", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "BC TYPE" },
              ],
            },

            {
              xtype: "container",
              layout: "hbox",
              items: [
                { xtype: "textfield", labelWidth: 100, width: 300, fieldLabel: "Sumber Data", name: "VP_NO", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, emptyText: "Kode" },
                { xtype: "textfield", width: 100, name: "POSTINGSTATUS", fieldCls: "fieldlock", readOnly: true, enforceMaxLength: true, value: "OPEN" },
              ],
            },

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
          pid: "GRIDFRMinv_wnt_in_aw",
          emptyText: "No Matching Records",
          flex: 1,
          plugins: [
            "filterfield",
            {
              ptype: "cellediting",
              clicksToEdit: 1,
            },
          ],
          viewConfig: {
            enableTextSelection: true,
          },
          store: {
            autoLoad: true,
            remoteSort: false,
            remoteFilter: false,
            field: [
              { name: "RECEIPT_NO", type: "string" },
              { name: "INVOICE_NO", type: "string" },
              { name: "INVOICE_DATE", type: "string" },
              { name: "PART_NO", type: "string" },
              { name: "MAPP_PARTNO", type: "string" },
              { name: "PART_NAME", type: "string" },
              { name: "SERI_BARANG", type: "int" },
              { name: "INVOICE_QTY", type: "float" },
              { name: "IN_QTY", type: "float" },
              { name: "SISA_QTY", type: "float" },
              { name: "NOMOR_AJU", type: "string" },
              { name: "TANGGAL_AJU", type: "string" },
              { name: "NOMOR_DAFTAR", type: "string" },
              { name: "TANGGAL_DAFTAR", type: "string" },
              { name: "KODE_INTERNAL", type: "string" },
              { name: "NAMA_VENDOR", type: "string" },
              { name: "MODE_SOURCE", type: "string" },
              { name: "BC_TYPE", type: "string" },
              { name: "NOMOR_FAKTUR", type: "string" },
              { name: "TANGGAL_FAKTUR", type: "string" },
              { name: "INPUT_QTY", type: "float" },
              { name: "GROUP_ITEM", type: "string" },
              { name: "BPB_NO", type: "string" },
              { name: "VP_NO", type: "string" },
              { name: "DESCRIPTION_BPB", type: "string" },

            ],
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "inv_wnt_in_aw/inv_wnt_in_aws",
              extraParams: {
                method: "load_grid",
              },
              listeners: {
                beforeload: function (store, operation, eOpts) {
                  try {
                    var FRM = Ext.ComponentQuery.query("FRMinv_wnt_in_aw form")[0];
                    var dtval = FRM.getValues(false, false, false, true);
                    operation.setParams({
                      INVOICE_NO: dtval.getValue(),
                    });
                    console.log(INVOICE_NO);
                  } catch (ex) {
                    COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                  }
                },
              },
              reader: {
                type: "json",
                rootProperty: "Rows",
                totalProperty: "TotalRows",
                successProperty: "success",
              },
            },
          },
          columns: [
            { xtype: "rownumberer", width: 50 },
            { sortable: true, width: 75, filter: { xtype: "textfield" }, header: "SERI", dataIndex: "SERI_BARANG" },
            { sortable: true, width: 120, filter: { xtype: "textfield" }, header: "INVOICE", dataIndex: "INVOICE_NO", hidden: true },
            { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "INVOICE DATE", dataIndex: "INVOICE_DATE", hidden: true },
            { sortable: true, width: 130, filter: { xtype: "textfield" }, header: "MAPP PART", dataIndex: "MAPP_PARTNO" },
            { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "PART NO", dataIndex: "PART_NO" },
            { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "BC CODE", dataIndex: "BC_CODE" },
            { sortable: true, width: 300, filter: { xtype: "textfield" }, header: "PART NAME", dataIndex: "DESCRIPTION_BPB" },
            { sortable: true, width: 120, filter: { xtype: "textfield" }, header: "BPB NUMBER", dataIndex: "BPB_NO" },
            { sortable: true, width: 120, filter: { xtype: "textfield" }, header: "VP NUMBER", dataIndex: "VP_NO" },
            {
              sortable: true,
              width: 100,
              align: "right",
              header: "QTY",
              dataIndex: "INVOICE_QTY",
              renderer: function (value) {
                var text = Ext.util.Format.number(value, "0,000.00/i");
                return text;
              },
            },
            {
              sortable: true,
              width: 100,
              align: "right",
              header: "RECEIPT",
              dataIndex: "RECEIPT_QTY",
              renderer: function (value) {
                var text = Ext.util.Format.number(value, "0,000.00/i");
                return text;
              },
            },
            {
              sortable: true,
              width: 100,
              align: "right",
              header: "SISA",
              dataIndex: "SISA_QTY",
              renderer: function (value) {
                var text = Ext.util.Format.number(value, "0,000.00/i");
                return text;
              },
            },
            {
              sortable: true,
              width: 100,
              align: "right",
              header: "QTY Receive",
              dataIndex: "INPUT_QTY",
              renderer: 'nullValue',
              editor: {
                xtype: "numberfield",
                margin: "0 0 0 0",
                name: "INPUT_QTY",
                allowBlank: false,
                minValue: 0,
                hideTrigger: true,
              },
            },
            { sortable: true, width: 10 },
          ],
          listeners: {
            edit: function (cmp, e) {
              try {
                var val = e.record.data;
                switch (e.field) {
                  case "INPUT_QTY":
                    if (val.RECEIPT_QTY < val.INPUT_QTY) {
                      COMP.TipToast.toast("Error", "Nilai input tidak bisa melebihi RECEIPT Qty", { cls: "danger", delay: 2000 });
                      e.record.reject();
                    } else {
                      e.record.commit();
                    }
                    break;
                  default:
                    e.record.commit();
                    break;
                }
              } catch (ex) {
                COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
              }
            },
          },
          bbar: [
            //
            { xtype: "tbspacer", height: 20 },
          ],
          tbar: [
            { xtype: "tbspacer", width: 5 },
            {
              xtype: "button",
              text: "Set Auto Qty",
              pid: "btauto",
              icon: vconfig.getstyle + "icon/bulb.ico",
              tooltip: "Input Qty sesuai dengan sisa Qty",
              cls: "fontblack-button",
              handler: function (cmp) {
                try {
                  var FRM = cmp.up("window");
                  var GRID = FRM.query("grid[pid=GRIDFRMinv_wnt_in_aw]")[0];
                  GRID.getStore()
                    .getDataSource()
                    .each(function (rec) {
                      rec.set("INPUT_QTY", rec.data.SISA_QTY);
                    });
                  GRID.getStore().commitChanges();
                  console.log(GRID.getStore());
                } catch (ex) {
                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                }
              },
            },
            "->",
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
        //
        { xtype: "tbspacer", width: 5 },
        { xtype: "button", text: "Simpan Proses Penerimaan", pid: "btsave", icon: vconfig.getstyle + "icon/save.gif", tooltip: "Save Data", cls: "fontblack-button", handler: "btsave_inputitem" },
        { xtype: "button", text: "Kunci Perubahan", pid: "btlock", handler: "btlock_click", icon: vconfig.getstyle + "icon/lock.png", tooltip: "Save Data", cls: "fontblack-button" },
        { xtype: "button", text: "Hapus/Cancel Penerimaan", pid: "btcancel", icon: vconfig.getstyle + "icon/delete.ico", tooltip: "Hapus/Cancel Penerimaan", cls: "fontblack-button" },
        "-",
        /* {
           xtype: "button",
           text: "Lihat Dokumen Pabean",
           pid: "btshow_dokumen",
           icon: vconfig.getstyle + "icon/paperclip.ico",
           tooltip: "Lihat Dokumen Pabean",
           cls: "fontblack-button",
           handler: function (cmp) {
             try {
               var FRMmain = cmp.up("window");
               var FRM = FRMmain.query("form")[0];
               var dtval = FRM.getValues(false, false, false, true);
               if (dtval.NOMOR_AJU === "" || dtval.BC_TYPE === "") {
                 COMP.TipToast.toast("Error", "Parameter Nomor Aju,Mode Source, BC Type harus ada", { cls: "danger", delay: 2000 });
                 return false;
               }
 
               var popup = Ext.create("TDK.EXIM_AW.bcin_23.FRMbcin_23", {
           rec: [data => [{
             NOMOR_AJU: dtval.NOMOR_AJU,
             MODE_SOURCE: 'BICC',
           }],]
         });
       popup.query("toolbar[pid=toolbar_FRMbcin_23]")[0].setHidden(true);
       var FRMdokumen = popup.query("form")[0];
       //var nfield = FRMdokumen.query("textfield");
       var nbutton = FRMdokumen.query("button");
 
       Ext.each(nbutton, function (btn) {
         btn.setHidden(true);
       });
       console.log(dtval);
       return popup.show();
     } catch(ex) {
       COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
     }
 },
         },*/
      ],
    },
  ],
});
