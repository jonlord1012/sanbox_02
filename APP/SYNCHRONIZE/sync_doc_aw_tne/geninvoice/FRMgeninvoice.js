Ext.define("TDK.SYNCHRONIZE.sync_doc_aw_tne.geninvoice.FRMgeninvoice", {
    extend: "Ext.form.Panel",
    alias: "widget.FRMgeninvoice",
    reference: "FRMgeninvoice",
    frame: false,
    border: true,
    autoScroll: true,
    width: mainpanel.getWidth() * 0.4,
    height: mainpanel.getHeight() * 0.4,
    bodyPadding: "5 5 5 5",
    layout: { type: "vbox", pack: "start", align: "stretch" },
    bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
    requires: [],
    flex:1, 
    items: [
      {
        xtype: "form",
        layout: { type: "vbox", pack: "start", align: "stretch" },
        flex:1, 
        fieldDefaults: {
          labelAlign: "left",
          labelWidth: 70,
          margin: "0 10 5 0",
        },
        border: false,
        items: [
          {
            xtype: "fieldset",
            title: "Cari Invoice",
            height: 50,
            items: [
              {
                xtype: "container",
                items: [
                  {
                    xtype: "container",
                    layout: "hbox",
                    items: [
                        { xtype: "textfield", labelWidth: 90, width: 350, fieldLabel: "Invoice Number", name: "INVOICE_NO", fieldCls: "fieldinput", readOnly: false },
                        
                        {
                            xtype: "button",
                            pid: "btsearch",
                            vdata: {
                                modulename: "INVOICE",
                                title: "Cari Invoice",
                                popupwidth: 0.8,
                                popupheight: 0.7,
                            },
                            icon: vconfig.getstyle + "icon/search.ico",
                            tooltip: "search",
                        },
                        {xtype : "tbspacer", width: 15},
                    ],
                  },
                ],
              },
            ],
          },
          { xtype: "tbspacer", width: 10 },
          { 
            xtype: "grid",
            pid: "GRIDinvoice_geninvoice",
            emptyText: "No Matching Records",
            autoScroll: true,
            flex: 1,
            plugins: ["filterfield"],
            viewConfig: {
              enableTextSelection: true,
            },

            columns: [
              { xtype: "rownumberer", width: 40 },
              { header: "INVOICE", dataIndex: "INVOICE_NO", sortable: true, width: 150, filter: { xtype: "textfield" } },
              { header: "DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "VENDOR", dataIndex: "KODE_VENDOR",sortable: true, width: 150, filter: { xtype: "textfield" }, },
              { header: "VENDOR NAME", dataIndex: "VENDOR_NAME",sortable: true, width: 350, filter: { xtype: "textfield" }, },
              { header: "KODE_BARANG", dataIndex: "KODE_BARANG",sortable: true, width: 150, filter: { xtype: "textfield" }, },
              { header: "URAIAN", dataIndex: "URAIAN",sortable: true, width: 350, filter: { xtype: "textfield" }, },
              { header: "JML SATUAN", dataIndex: "JUMLAH_SATUAN",sortable: true, width: 100, filter: { xtype: "textfield" }, },
              { header: "SATUAN", dataIndex: "KODE_SATUAN",sortable: true, width: 100, filter: { xtype: "textfield" }, },
              { header: "VALUTA", dataIndex: "KODE_VALUTA",sortable: true, width: 100, filter: { xtype: "textfield" }, },
              { header: "NDPBM", dataIndex: "NDPBM",sortable: true, width: 100, filter: { xtype: "textfield" }, },
              { header: "HARGA SATUAN", dataIndex: "HARGA_SATUAN",sortable: true, width: 150, filter: { xtype: "textfield" }, },
              { header: "CIF", dataIndex: "CIF",sortable: true, width: 100, filter: { xtype: "textfield" }, },
              { header: "CIF RUPIAH", dataIndex: "CIF_RUPIAH",sortable: true, width: 150, filter: { xtype: "textfield" }, },
              { header: "PENYERAHAN", dataIndex: "HARGA_PENYERAHAN",sortable: true, width: 150, filter: { xtype: "textfield" }, },
              { header: "JML KEMASAN", dataIndex: "JUMLAH_KEMASAN",sortable: true, width: 100, filter: { xtype: "textfield" }, },
              { header: "KEMASAN", dataIndex: "KODE_KEMASAN",sortable: true, width: 150, filter: { xtype: "textfield" }, },
              { header: "BC_TYPE", dataIndex: "BC_TYPE",sortable: true, width: 150, filter: { xtype: "textfield" }, },
              { header: "NOMOR AJU", dataIndex: "NOMOR_AJU",sortable: true, width: 200, filter: { xtype: "textfield" }, },
              { header: "TANGGAL AJU", dataIndex: "TANGGAL_AJU",sortable: true, width: 150, filter: { xtype: "textfield" }, },
              { header: "NODAFT", dataIndex: "NOMOR_DAFTAR",sortable: true, width: 150, filter: { xtype: "textfield" }, },
              { header: "TG DAFTAR", dataIndex: "TANGGAL_DAFTAR",sortable: true, width: 150, filter: { xtype: "textfield" }, },
            ],
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Total Data {2}",
              emptyMsg: "No topics to display",
            },
            tbar: ["-"],
          }
        ],
      }, 
    ],
    dockedItems: [
        {
          xtype: "toolbar",
          height: 40,
          dock: "top",
          items: [   
            { xtype: "tbspacer", width: 10 },
             "-",
            {
              xtype: "button",
              text: "Generate Invoice",
              border: true,
              pid: "FRMgeninvoice_save",
              icon: vconfig.getstyle + "icon/database-check.ico",
              tooltip: "Generate Invoice",
              handler: "FRMgeninvoice_save_click",
            },   
            "-",
          ],
        },
      ],
}); 