var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
var internalWidth = mainpanel.getWidth() * 0.6 ; 
Ext.define("TDK.SYNCHRONIZE.sync_doc_sa_aw.FRMsync_doc_sa_aw_draft", {
  extend: "Ext.window.Window",
  alias: "widget.FRMsync_doc_sa_aw_draft",
  reference: "FRMsync_doc_sa_aw_draft",
  modal: true,
  title: "DRAFT SA",
  closeAction: "hide",
  centered: true,
  autoScroll: true,
  controller: "Csync_doc_sa_aw",
  //y: -110,
  width: mainpanel.getWidth() * 1,
  height: mainpanel.getHeight() * 1,
  layout: { type: "hbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  bodyBorder: false,
  bodyPadding: "5 5 5 5",
  items: [
    {
      xtype: "panel",
      layout: { type: "vbox", pack: "start", align: "stretch" },
      border: false,
      frame: false,
      width: 500,
      items: [
        {
          xtype: "form",
          border: false,
          frame: false,
          fieldDefaults: {
            labelAlign: "right",
            labelWidth: 65,
            margin: "5 10 0 0",
          },
          items: [
            {
              xtype: "container",
              layout: "hbox",
              items: [
                {
                  xtype: "combobox",
                  name: "BC_TYPE",
                  fieldLabel: "Dokumen BC",
                  width: 200,
                  displayField: "MODE_NAME",
                  valueField: "MODE_CODE",
                  fieldCls: "fieldinput",
                  allowBlank: false,
                  queryMode: "local",
                  forceSelection: true,
                  typeAhead: true,
                  minChars: 0,
                  anyMatch: true,
                  store: {
                    autoLoad: true,
                    remoteSort: true,
                    remoteFilter: true,
                    pageSize: 17,
                    data: [
                      { MODE_CODE: "41", MODE_NAME: "41" },
                      { MODE_CODE: "25", MODE_NAME: "25" },
                      { MODE_CODE: "27", MODE_NAME: "27" },
                      { MODE_CODE: "30", MODE_NAME: "30" },
                    ],
                    fields: ["MODE_CODE", "MODE_NAME"],
                    
                  },
                },
              ],
            },
            {
              xtype: "container",
              layout: "hbox",
              items: [
                { xtype: "textfield", width: 400, fieldLabel: "SA No", name: "DELIVERY_NO", fieldCls: "fieldinput", readOnly: true },
                {
                  xtype: "button",
                  pid: "btsearch_sa_list",
                  margin: "5 0 0 0",
                  icon: vconfig.getstyle + "icon/search.ico",
                  handler: "btsearch_sa_list_click",
                  tooltip: "search",
                },
              ],
            },
            {
              xtype: "container",
              layout: "hbox",
              items: [
                //
                { xtype: "textfield", width: 200, fieldLabel: "ETD Date", name: "ETDPEMI", fieldCls: "fieldinput", readOnly: true },
                { xtype: "textfield", width: 200, fieldLabel: "SA Date", name: "DELIVERY_DATE", fieldCls: "fieldinput", readOnly: true },
              ],
            },
            {
              xtype: "container",
              layout: "hbox",
              items: [
                { xtype: "textfield", width: 150, fieldLabel: "Customer", name: "CUSTOMER_CODE", fieldCls: "fieldinput", readOnly: true },
                { xtype: "textfield", width: 300, name: "CUSTOMER_NAME", fieldCls: "fieldinput", readOnly: true },
              ],
            },
            /*{
              xtype: "container",
              layout: "hbox",
              items: [
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    //
                    { xtype: "textfield", width: 250, fieldLabel: "Jenis Angkut", name: "SHIPPING_NAME", fieldCls: "fieldinput", readOnly: true },
                  ],
                },
              ],
            },*/
          ],
        },
        { xtype: "tbspacer", height: 10 },
        {
          xtype: "grid",
          pid: "GRIDinvoice_header",
          emptyText: "No Matching Records",
          autoScroll: true,
          flex: 1,
          viewConfig: {
            enableTextSelection: true,
          },
          store: {
            autoLoad: false,
            remoteSort: false,
            remoteFilter: false,
            pageSize: 0,
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "sync_doc_sa_aw/sync_doc_sa_aws",
              reader: {
                type: "json",
                rootProperty: "Rows",
                totalProperty: "TotalRows",
                successProperty: "success",
              },
            },
            listeners: {
              beforeload: function (store, operation, eOpts) {
                try {
                  var vsano = Ext.ComponentQuery.query("FRMsync_doc_sa_aw_draft textfield[name=SANO]")[0];
                  operation.setParams({
                    method: "process_data",
                    vmodule: "show_invoice",
                    vheader: vsano.getValue(),
                    vdetail: "",
                  });
                } catch (ex) {
                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                }
              },
            },
          },
          columns: [
            { xtype: "rownumberer", width: 40 },
            { header: "INVOICE NO", dataIndex: "INVOICE_NO", sortable: true, width: 90, filter: { xtype: "textfield" } },
            { header: "DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 70, filter: { xtype: "textfield" } },
            { header: "CUSTOMER NAME", dataIndex: "CUSTOMER_CODE", sortable: true, width: 50, filter: { xtype: "textfield" } },
            { header: "TOTAL ITEM", dataIndex: "TOTAL_ITEM", sortable: true, width: 50, filter: { xtype: "textfield" } },
          ],
          tbar: [
            "-",
            //
          ],
        },
      ],
    },
    { xtype: "tbspacer", width: 10 },
    {
      xtype: "tabpanel",
      flex: 1,
      defaults: {
        bodyPadding: 2,
        scrollable: true,
        border: false,
      },
      margin: "5 0 5 0",
      items: [
        {
          title: "HEADER",
          layout: { type: "vbox", pack: "start", align: "stretch", margin: "5 0 0 0", },
          items: [
            {
              xtype: "container",
              layout: "vbox",
              items: [
                
                { xtype: "tbspacer", width: 10 },
                {
                  xtype: "fieldset",
                  title: "PENGAJUAN",
                  layout: "vbox",
                  flex: 1,
                  height: 80,
                  width: internalWidth,
                  margin: "5 0 0 0",
                  items: [
                    {
                      xtype: "container",
                      layout: "hbox",
                      items: [{ xtype: "textfield", labelWidth: 150, width: 350, labelAlign: "left", fieldLabel: "Nomor Pengajuan", name: "NOMOR_AJU", fieldCls: "fieldlock", readOnly: true }],
                    },
                  ],
                },
                { xtype: "tbspacer", height: 10 },
                {
                  xtype: "fieldset",
                  title: "KANTOR PABEAN",
                  layout: "vbox",
                  flex: 1,
                  height: 100,
                  width: internalWidth,
                  items: [
                    {
                      xtype: "container",
                      layout: "hbox",                   
                      items: [
                        { xtype: "textfield", labelWidth: 150, width: 200, fieldLabel: "KANTOR PABEAN", name: "KODE_KANTOR", fieldCls: "fieldinput", readOnly: true , margin: "0 5 0 0",},
                        { xtype: "textfield", width: 200, name: "NAMA_KANTOR", fieldCls: "fieldinput", readOnly: true , margin: "0 5 0 0",},
                        {
                          xtype: "button",
                          pid: "btsearch",
                          vdata: {
                            popupwidth: 0.3,
                            popupheight: 0.6,
                            margin: "0 5 0 0",
                            modulename: "kantor_pabean",
                          },
                          icon: vconfig.getstyle + "icon/search.ico",
                          tooltip: "search",
                        },
                      ],
                    },
                  ],

                }, 
                
                { xtype: "tbspacer", height: 10 },
                {
                  xtype: "fieldset",
                  title: "KETERANGAN LAIN",
                  layout: "vbox",
                  flex: 1,
                  height: 100,
                  width: internalWidth,
                  items: [
                    {
                      xtype: "container",
                      layout: "hbox",
                      margin: "5 0 5 0",
                      items: [
                        { xtype: "textfield", labelWidth: 150, width: 200, fieldLabel: "JENIS TPB", name: "KODE_JENIS_TPB", fieldCls: "fieldinput", readOnly: true, margin: "0 5 0 0",},
                        { xtype: "textfield", width: 200, name: "NAMA_JENIS_TPB", fieldCls: "fieldinput", readOnly: true, margin: "0 5 0 0", },
                        {
                          xtype: "button",
                          pid: "btsearch",
                          vdata: {
                            popupwidth: 0.3,
                            popupheight: 0.6,
                            margin: "0 5 0 0",
                            modulename: "jenis_tpb",
                          },
                          icon: vconfig.getstyle + "icon/search.ico",
                          tooltip: "search",
                        },
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox",
                      items: [
                        { xtype: "textfield", labelWidth: 150, width: 200, fieldLabel: "TUJUAN PENGIRIMAN", name: "KODE_TUJUAN_PENGIRIMAN", fieldCls: "fieldinput", readOnly: true, margin: "0 5 0 0", },
                        { xtype: "textfield", width: 200, name: "NAMA_TUJUAN_PENGIRIMAN", fieldCls: "fieldinput", readOnly: true, margin: "0 5 0 0", },
                        {
                          xtype: "button",
                          pid: "btsearch",
                          vdata: {
                            popupwidth: 0.3,
                            popupheight: 0.6,
                            margin: "0 5 0 0",
                            modulename: "tujuan_pengiriman",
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
            { xtype: "tbspacer", height: 5},
            {
              xtype: "container", 
              layout: "hbox",
              width: internalWidth,
              align : "right", 
              items : [
                { xtype: "tbspacer", width: internalWidth - 150},
                {
                  xtype: "button",
                  pid: "btsave_header",
                  align: "right",
                  icon: vconfig.getstyle + "icon/save.ico",
                  tooltip: "Save",
                  height: 30,
                  width: 150,
                  html: "Simpan & Lanjut",
                },
              ],
            },
          ],
        },
        {
          title: "ENTITAS",
          layout: { type: "vbox", pack: "start", align: "stretch" },
          items: [
            {
              xtype: "container",
              layout: "hbox",              
              margin: "5 5 5 0", 
              items: [
                { xtype: "tbspacer", height: 10 },
                {
                  xtype: "fieldset",
                  title: "Pengusaha TPB / Pengusaha Kena Pajak",
                  layout: "vbox",
                  flex: 1,
                  width: internalWidth,
                  margin: "5 0 10 0",
                  items: [
                    {
                      xtype: "container",
                      layout: "hbox",   
                      margin: "5 5 0 0",       
                      items: [
                        { xtype: "textfield", labelWidth: 150, width: 450, fieldLabel: "NPWP", name: "NPWP_PENGUSAHA", fieldCls: "fieldinput", readOnly: true , margin: "0 5 0 0",},
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox", 
                      margin: "5 5 0 0", 
                      items: [
                        { xtype: "textfield", labelWidth: 150, fieldLabel: "NAMA PENGUSAHA", width: 450, name: "NAMA_PENGUSAHA", fieldCls: "fieldinput", readOnly: true , margin: "5 5 0 0",},
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox", 
                      margin: "5 5 0 0", 
                      items: [
                       { xtype: "textarea", labelWidth: 150, width: 450, labelAlign: "left", fieldLabel: "ALAMAT PENGUSAHA", name: "ALAMAT_PENGUSAHA", fieldCls: "fieldlock", readOnly: true , margin: "5 5 0 0"},
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox", 
                      margin: "5 5 0 0", 
                      items: [
                        { xtype: "textfield", labelWidth: 150, fieldLabel: "NOMOR IJIN TPB", width: 295, name: "NOMOR_IJIN_TPB", fieldCls: "fieldinput", readOnly: true , margin: "5 5 0 0",},
                        { xtype: "textfield", width: 150, name: "TANGGAL_IJIN_TPB", fieldCls: "fieldinput", readOnly: true , margin: "5 5 0 0",}, 
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox", 
                      margin: "5 5 0 0", 
                      items: [
                        { xtype: "textfield", labelWidth: 150, fieldLabel: "NIB PENGUSAHA", width: 450, name: "NIB_PENGUSAHA", fieldCls: "fieldinput", readOnly: true , margin: "5 5 0 0",},
                      ],
                    },
                    { xtype: "container", layout:"hbox", height: 5 ,margin: "5 5 5 0",  items:[{ xtype: "tbspacer", width:  150},], },
                  ],
                }, 
               
              ],
            },
            {
              xtype: "container",
              layout: "hbox",              
              margin: "5 5 0 0",
              items: [
                { xtype: "tbspacer", height: 10 },
                {
                  xtype: "fieldset",
                  title: "Penerima Barang / Pembeli Barang Kena Pajak / Penerima Jasa Kena Pajak",
                  layout: "vbox",
                  flex: 1,
                  width: internalWidth,
                  margin: "5 0 10 0",
                  items: [
                    {
                      xtype: "container",
                      layout: "hbox",   
                      margin: "5 5 0 0",       
                      items: [
                        { xtype: "textfield", labelWidth: 150, width: 450, fieldLabel: "NPWP", name: "NPWP_PEMBELI", fieldCls: "fieldinput", readOnly: true , margin: "0 5 0 0",},
                        {
                          xtype: "button",
                          pid: "btsearch",
                          vdata: {
                            popupwidth: 0.3,
                            popupheight: 0.6,
                            margin: "0 5 0 0",
                            modulename: "referensi_pembeli",
                          },
                          icon: vconfig.getstyle + "icon/search.ico",
                          tooltip: "search",
                        },
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox", 
                      margin: "5 5 0 0", 
                      items: [
                        { xtype: "textfield", labelWidth: 150, fieldLabel: "NAMA PEMBELI", width: 450, name: "NAMA_PEMBELI", fieldCls: "fieldinput", readOnly: true , margin: "5 5 0 0",},
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox", 
                      margin: "5 5 0 0", 
                      items: [
                        { xtype: "textarea", labelWidth: 150, width: 450, labelAlign: "left", fieldLabel: "ALAMAT PEMBELI", name: "ALAMAT_PEMBELI", fieldCls: "fieldlock", readOnly: true , margin: "5 5 0 0"},
                      ],
                    },
                    { xtype: "container", layout:"hbox", height: 5 ,margin: "5 5 5 0",  items:[{ xtype: "tbspacer", width:  150},], },
                  ],
                }, 
              ],
            },
            {
              xtype: "container",
              layout: "hbox",              
              margin: "5 5 0 0",
              items: [
                { xtype: "tbspacer", height: 10 },
                {
                  xtype: "fieldset",
                  title: "Pemilik Barang",
                  layout: "vbox",
                  flex: 1,
                  width: internalWidth,
                  margin: "5 0 10 0",
                  items: [
                    {
                      xtype: "container",
                      layout: "hbox",   
                      margin: "5 5 0 0",       
                      items: [
                        { xtype: "textfield", labelWidth: 150, width: 450, fieldLabel: "NPWP", name: "NPWP_PEMILIK", fieldCls: "fieldinput", readOnly: true , margin: "0 5 0 0",},
                        {
                          xtype: "button",
                          pid: "btsearch",
                          vdata: {
                            popupwidth: 0.3,
                            popupheight: 0.6,
                            margin: "0 5 0 0",
                            modulename: "referensi_pemilik",
                          },
                          icon: vconfig.getstyle + "icon/search.ico",
                          tooltip: "search",
                        },
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox", 
                      margin: "5 5 0 0", 
                      items: [
                        { xtype: "textfield", labelWidth: 150, fieldLabel: "NAMA PEMILIK", width: 450, name: "NAMA_PEMILIK", fieldCls: "fieldinput", readOnly: true , margin: "5 5 0 0",},
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox", 
                      margin: "5 5 0 0", 
                      items: [
                        { xtype: "textarea", labelWidth: 150, width: 450, labelAlign: "left", fieldLabel: "ALAMAT PEMILIK", name: "ALAMAT_PEMILIK", fieldCls: "fieldlock", readOnly: true , margin: "5 5 0 0"},
                      ],
                    },
                    { xtype: "container", layout:"hbox", height: 5 ,margin: "5 5 5 0",  items:[{ xtype: "tbspacer", width:  150},], },
                  ],
                }, 
              ],
            },
            {
              xtype: "container", 
              layout: "hbox",
              width: internalWidth,
              align : "right", 
              margin: "5 5 0 0", 
              items : [
                { xtype: "tbspacer", width: internalWidth -55},
        
                {
                  xtype: "button",
                  pid: "btsave_header",
                  align: "right",
                  icon: vconfig.getstyle + "icon/save.ico",
                  tooltip: "Save",
                  height: 30,
                  width: 150,
                  html: "Simpan & Lanjut",
                },
              ],
            },
          ],

        },
        {
          title: "DOKUMEN",
          layout: { type: "vbox", pack: "start", align: "stretch" },
          items: [
            {
              xtype: "container",
              layout: "hbox",
              items: [
                {

                }, 
              ],
            },
          ],

        },
        {
          title: "PENGANGKUT",
          layout: { type: "vbox", pack: "start", align: "stretch" },
          items: [
            {
              xtype: "container",
              layout: "hbox",
              items: [
                { xtype: "tbspacer", height: 10 },
                {
                  xtype: "fieldset",
                  title: "Pengangkutan",
                  layout: "vbox",
                  flex: 1,
                  width: internalWidth,
                  margin: "5 0 10 0",
                  items: [
                    {
                      xtype: "container",
                      layout: "hbox",   
                      margin: "5 5 0 0",       
                      items: [
                        { xtype: "textfield", labelWidth: 150, width: 450, fieldLabel: "JENIS SARANA PENGANGKUT", name: "NAMA_PENGANGKUT", fieldCls: "fieldinput", readOnly: true , margin: "0 5 0 0",},
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox", 
                      margin: "5 5 0 0", 
                      items: [
                        { xtype: "textfield", labelWidth: 150, fieldLabel: "NOMOR PENGANGKUT", width: 450, name: "NOMOR_PENGANGKUT", fieldCls: "fieldinput", readOnly: true , margin: "5 5 0 0",},
                      ],
                    },
                    { xtype: "container", layout:"hbox", height: 5 ,margin: "5 5 5 0",  items:[{ xtype: "tbspacer", width:  150},], },
                  ],
                },  
              ],
            },
            {
              xtype: "container", 
              layout: "hbox",
              width: internalWidth,
              align : "right", 
              margin: "5 5 0 0", 
              items : [
                { xtype: "tbspacer", width: internalWidth -55},
                {
                  xtype: "button",
                  pid: "btsave_header",
                  align: "right",
                  icon: vconfig.getstyle + "icon/save.ico",
                  tooltip: "Save",
                  height: 30,
                  width: 150,
                  html: "Simpan & Lanjut",
                },
              ],
            },
          ],

        },
        {
          title: "KEMASAN & PETI KEMAS",
          layout: { type: "vbox", pack: "start", align: "stretch" },
          items: [
            {
              xtype: "container",
              layout: "hbox",
              items: [
                {
                  xtype: "container",
                  layout: "hbox",
                  flex: 1,
                  items: [
                    {
                      xtype: "fieldset",
                      title: "28. Nomor, Ukuran, dan Tipe Peti Kemas",
                      layout: "vbox",
                      flex: 1,
                      bodyPadding: "5 0 0 0",
                      items: [
                        {
                          xtype: "grid",
                          pid: "GRIDdokumen_draft_kontainer",
                          emptyText: "No Matching Records",
                          width: 495,
                          height: 200,
                          plugins: {
                            cellediting: {
                              clicksToEdit: 1,
                            },
                          },
                          store: new Ext.data.Store({
                            data: [],
                            fields: ["NOMOR_KONTAINER", "KODE_UKURAN_KONTAINER", "KODE_TIPE_KONTAINER", "KETERANGAN"],
                          }),
                          columns: [
                            { header: "ID", dataIndex: "ID", sortable: true, width: 65, filter: { xtype: "textfield" }, hidden: true, align: "center" },
                            { xtype: "rownumberer", width: 40 },
                            {
                              header: "No Kontainer",
                              dataIndex: "NOMOR_KONTAINER",
                              sortable: true,
                              width: 120,
                              editor: {
                                xtype: "textfield",
                                allowBlank: false,
                              },
                            },
                            {
                              header: "Ukuran",
                              dataIndex: "KODE_UKURAN_KONTAINER",
                              sortable: true,
                              width: 100,
                              editor: {
                                xtype: "combo",
                                typeAhead: true,
                                triggerAction: "all",
                                store: [
                                  ["20", "20 FEET"],
                                  ["40", "40 FEET"],
                                  ["45", "45 FEET"],
                                ],
                              },
                            },
                            {
                              header: "Type",
                              dataIndex: "KODE_TIPE_KONTAINER",
                              sortable: true,
                              width: 100,
                              editor: {
                                xtype: "combo",
                                typeAhead: true,
                                triggerAction: "all",
                                store: [["F", "FCL"]],
                              },
                            },
                            {
                              header: "Keterangan",
                              dataIndex: "KETERANGAN",
                              sortable: true,
                              flex: 1,
                              editor: {
                                xtype: "textfield",
                                allowBlank: false,
                              },
                            },
                            {
                              xtype: "actioncolumn",
                              width: 25,
                              menuDisabled: true,
                              sortable: false,
                              items: [
                                {
                                  icon: vconfig.getstyle + "icon/delete.ico",
                                  handler: function (grid, rowIndex, colIndex) {
                                    grid.getStore().removeAt(rowIndex);
                                  },
                                },
                              ],
                            },
                          ],
                          tbar: [
                            {
                              xtype: "button",
                              pid: "btinput_kontainer",
                              text: "input",
                              icon: vconfig.getstyle + "icon/new.ico",
                              tooltip: "Input Data Kontainer",
                              handler: function () {
                                var GRID = Ext.ComponentQuery.query("FRMsync_doc_sa_aw_draft grid[pid=GRIDdokumen_draft_kontainer]")[0];
                                var rec = {
                                  NOMOR_KONTAINER: "XXXX1234",
                                  KODE_UKURAN_KONTAINER: "",
                                  KODE_TIPE_KONTAINER: "F",
                                  KETERANGAN: "",
                                };
                                GRID.getStore().insert(0, rec);
                                GRID.getStore().commitChanges();
                              },
                            },
                          ],
                        },
                      ],
                    },
                    {
                      xtype: "container",
                      width: 5,
                    },
                    {
                      xtype: "fieldset",
                      title: "29. Jumlah dan jenis kemasan",
                      layout: "vbox",
                      flex: 1,
                      bodyPadding: "5 0 0 0",
                      items: [
                        {
                          xtype: "grid",
                          pid: "GRIDdokumen_draft_kemasan",
                          emptyText: "No Matching Records",
                          width: 495,
                          height: 200,
                          plugins: {
                            cellediting: {
                              clicksToEdit: 1,
                            },
                          },
                          store: new Ext.data.Store({
                            data: [],
                            fields: ["JUMLAH_KEMASAN", "KODE_JENIS_KEMASAN", "KETERANGAN", "MERK_KEMASAN"],
                          }),
                          columns: [
                            { xtype: "rownumberer", width: 40 },
                            {
                              header: "Jumlah",
                              dataIndex: "JUMLAH_KEMASAN",
                              sortable: true,
                              width: 80,
                              editor: {
                                xtype: "textfield",
                                allowBlank: false,
                              },
                            },
                            {
                              header: "Keterangan",
                              dataIndex: "KETERANGAN",
                              sortable: true,
                              width: 200,
                              editor: {
                                xtype: "combo",
                                reference: "cbo_keterangan",
                                publishes: "value",
                                typeAhead: true,
                                valueField: "URAIAN_KEMASAN",
                                displayField: "URAIAN_KEMASAN",
                                queryMode: "local",
                                anchor: "-15",
                                store: {
                                  autoLoad: true,
                                  remoteSort: false,
                                  remoteFilter: false,
                                  pageSize: 0,
                                  proxy: {
                                    type: "ajax",
                                    disableCaching: false,
                                    noCache: false,
                                    headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                                    actionMethods: { read: "POST" },
                                    url: vconfig.service_api + "referensi_kemasan/referensi_kemasans",
                                    reader: {
                                      type: "json",
                                      rootProperty: "Rows",
                                      totalProperty: "TotalRows",
                                      successProperty: "success",
                                    },
                                  },
                                },
                                listeners: {
                                  select: function (cmp, rec) {
                                    var GRID = Ext.ComponentQuery.query("FRMsync_doc_sa_aw_draft grid[pid=GRIDdokumen_draft_kemasan]")[0];
                                    var sm = GRID.getSelectionModel();
                                    var rs = sm.getSelection()[0];
                                    rs.set({
                                      KODE_JENIS_KEMASAN: rec.data.KODE_KEMASAN,
                                    });
                                    rs.commit();
                                  },
                                },
                              },
                            },
                            {
                              header: "Kode",
                              dataIndex: "KODE_JENIS_KEMASAN",
                              sortable: true,
                              width: 50,
                            },
                            {
                              header: "Merk",
                              dataIndex: "MERK_KEMASAN",
                              sortable: true,
                              flex: 1,
                              editor: {
                                xtype: "textfield",
                                allowBlank: false,
                              },
                            },
                            {
                              xtype: "actioncolumn",
                              width: 25,
                              menuDisabled: true,
                              sortable: false,
                              items: [
                                {
                                  icon: vconfig.getstyle + "icon/delete.ico",
                                  handler: function (grid, rowIndex, colIndex) {
                                    grid.getStore().removeAt(rowIndex);
                                  },
                                },
                              ],
                            },
                          ],
                          tbar: [
                            {
                              xtype: "button",
                              pid: "btinput_kemasan",
                              text: "input",
                              icon: vconfig.getstyle + "icon/new.ico",
                              tooltip: "Input Data Kemasan",
                              handler: function () {
                                var GRID = Ext.ComponentQuery.query("FRMsync_doc_sa_aw_draft grid[pid=GRIDdokumen_draft_kemasan]")[0];
                                var rec = {
                                  JUMLAH_KEMASAN: "",
                                  KODE_JENIS_KEMASAN: "",
                                  KETERANGAN: "",
                                  MERK_KEMASAN: "",
                                };
                                GRID.getStore().insert(0, rec);
                                GRID.getStore().commitChanges();
                              },
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],

        },
        {
          title: "TRANSAKSI",
          layout: { type: "vbox", pack: "start", align: "stretch" },
          items: [
            {
              xtype: "container",
              layout: "hbox",
              items: [
                {

                }, 
              ],
            },
          ],

        },
        {
          title: "BARANG",
          layout: { type: "vbox", pack: "start", align: "stretch" },
          items: [
            {
              xtype: "container",
              layout: "hbox",
              items: [
                {
                  xtype: "grid",
                  pid: "GRIDSAAW_BARANG",
                  emptyText: "No Matching Records",
                  autoScroll: true,
                  flex: 1,
                  plugins: ["filterfield"],
                  viewConfig: {
                    enableTextSelection: true,
                    getRowClass: function (record) {
                      return record.get("NOMOR_AJU") === null || record.get("NOMOR_DAFTAR") === null ? "gridrow-red" : "";
                    },
                  },
                  columns: [
                    { xtype: "rownumberer", width: 50 },
                    {
                      xtype: "actioncolumn",
                      width: 35,
                      align: "center",
                      menuDisabled: true,
                      sortable: false,
                      items: [
                        {
                          icon: vconfig.getstyle + "icon/grid.png",
                          handler: "btdetail_rows_click",
                          tooltip: "Detail Barang",
                        },
                      ],
                    },
                    { sortable: true, width: 50, filter: { xtype: "textfield" }, header: "SERI", dataIndex: "SERI_BARANG" },
                    { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "HS", dataIndex: "HS" },
                    { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "KODE BARANG", dataIndex: "PART_NO" },
                    { sortable: true, width: 250, filter: { xtype: "textfield" }, header: "URAIAN", dataIndex: "URAIAN" },
                    { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "HARGA PENYERAHAN", dataIndex: "HARGA_PENYERAHAN" },
                    { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "JUMLAH SATUAN", dataIndex: "JUMLAH_SATUAN" },
                    { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "JENIS SATUAN", dataIndex: "KODE_SATUAN" },
                    
                  ],
                  bbar: {
                    xtype: "pagingtoolbar",
                    displayInfo: true,
                    displayMsg: "Displaying topics {0} - {1} of {2}",
                    emptyMsg: "No topics to display",
                  },
                  listeners: {
                    afterrender: "GRIDSAAW_BARANG",
                  },

                }, 
              ],
            },
          ],

        },
        
        {
          title: "PERYANTAAN",
          layout: { type: "vbox", pack: "start", align: "stretch" },
          items: [
            {
              xtype: "label", 
              html: "<h1 style='padding:10px !important; margin: 10px !important; background:#6eb4ff !important; border-radius:5px;'> Dengan ini saya menyatakan bertanggung jawab atas kebenaran hal-hal yang diberitahukan dalam dokumen ini dan keabsahan dokumen pelengkap pabean yang menjadi dasar pembuatan dokumen ini</h1>",
            }, 
            {
              xtype: "container",
              layout: "hbox",
              items: [
                { xtype: "tbspacer", height: 10 },
                {
                  xtype: "fieldset",
                  title: "TEMPAT & TANGGAL",
                  layout: "vbox",
                  flex: 1,
                  width: internalWidth /2 ,
                  margin: "5 0 10 0",
                  items: [
                    {
                      xtype: "container",
                      layout: "hbox",   
                      margin: "5 5 0 0",       
                      items: [
                        { xtype: "textfield", labelWidth: 150, width: 450, fieldLabel: "KOTA PERNYATAAN", name: "KOTA_PERNYATAAN", fieldCls: "fieldinput", readOnly: true , margin: "0 5 0 0",},
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox", 
                      margin: "5 5 0 0", 
                      items: [
                        { xtype: "textfield", labelWidth: 150, fieldLabel: "TANGGAL PERNYATAAN", width: 450, name: "TANGGAL_PERNYATAAN", fieldCls: "fieldinput", readOnly: true , margin: "5 5 0 0",},
                      ],
                    },
                    { xtype: "container", layout:"hbox", height: 5 ,margin: "5 5 5 0",  items:[{ xtype: "tbspacer", width:  150},], },
                  ],
                },
                { xtype: "tbspacer", width: 10 },
                {
                  xtype: "fieldset",
                  title: "PERNYATAAN",
                  layout: "vbox",
                  flex: 1,
                  width: internalWidth / 2 ,
                  margin: "5 0 10 0",
                  items: [
                    {
                      xtype: "container",
                      layout: "hbox",   
                      margin: "5 5 0 0",       
                      items: [
                        { xtype: "textfield", labelWidth: 150, width: 450, fieldLabel: "NAMA PERNYATAAN", name: "NAMA_PERNYATAAN", fieldCls: "fieldinput", readOnly: true , margin: "0 5 0 0",},
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox", 
                      margin: "5 5 0 0", 
                      items: [
                        { xtype: "textfield", labelWidth: 150, fieldLabel: "JABATAN PERNYATAAN", width: 450, name: "JABATAN_PERNYATAAN", fieldCls: "fieldinput", readOnly: true , margin: "5 5 0 0",},
                      ],
                    },
                    { xtype: "container", layout:"hbox", height: 5 ,margin: "5 5 5 0",  items:[{ xtype: "tbspacer", width:  150},], },
                  ],
                },
              ],
            },
            
            {
              xtype: "container", 
              layout: "hbox",
              width: internalWidth,
              align : "right", 
              margin: "5 5 0 0", 
              items : [
                { xtype: "tbspacer", width: internalWidth -55},
                {
                  xtype: "button",
                  pid: "btsave_header",
                  align: "right",
                  icon: vconfig.getstyle + "icon/save.ico",
                  tooltip: "Save",
                  height: 30,
                  width: 150,
                  html: "Simpan & Lanjut",
                },
              ],
            },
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
        { xtype: "tbspacer", width: 10 },
        "-",
        { xtype: "button", pid: "btsave", text: "Save", icon: vconfig.getstyle + "icon/save.ico", tooltip: "Save Data" },
      ],
      // other options....
    },
  ],
  listeners: {
    afterlayout: function (cmp) {
      try {
        var FRM = cmp.query("form")[0];
        FRM.getForm().reset();
        var GRIDinvoice_header = cmp.query("grid[pid=GRIDinvoice_header]")[0];
        GRIDinvoice_header.getStore().removeAll();
        GRIDinvoice_header.getStore().commitChanges();
      } catch (ex) {
        COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
      }
    },
  },
});
