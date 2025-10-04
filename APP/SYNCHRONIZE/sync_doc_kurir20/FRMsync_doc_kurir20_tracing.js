var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.SYNCHRONIZE.sync_doc_kurir20.FRMsync_doc_kurir20_tracing", {
  extend: "Ext.window.Window",
  alias: "widget.FRMsync_doc_kurir20_tracing",
  reference: "FRMsync_doc_kurir20_tracing",
  title: "Detail Dokumen ",
  modal: true,
  closeAction: "destroy",
  centered: true,
  autoScroll: true,
  controller: "Csync_doc_kurir20",
  //y: -110,
  width: mainpanel.getWidth() * 0.95,
  height: mainpanel.getHeight() * 0.95,
  layout: { type: "border", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  items: [
    {
      title: "",
      region: "west",
      layout: "accordion",
      frame: false,
      border: false,
      width: 200,
      items: [
        {
          title: "Tracing Detail Dokumen",
          icon: vconfig.basepath + "style/icon/folder.gif",
          autoScroll: true,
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
                      text: "<b>Orginal Data</b>",
                      expanded: true,
                      children: [
                        //
                        { leaf: true, text: "Sumber Data", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "sumberdata", modulename: "sumberdata" },
                      ],
                    },
                    {
                      text: "<b>Mapping</b>",
                      expanded: true,
                      children: [
                        //
                        { leaf: true, text: "Get Mapping Supplier & Item", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "mappingdata", modulename: "mappingdata" },
                      ],
                    },
                    {
                      text: "<b>Dokumen BC In</b>",
                      expanded: true,
                      children: [
                        { leaf: true, text: "Header", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_header", modulename: "dokumenpabean" },
                        { leaf: true, text: "Entitas", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_entitas", modulename: "dokumenpabean" },
                        { leaf: true, text: "Dokumen", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_dokumen", modulename: "dokumenpabean" },
                        { leaf: true, text: "Pengangkut", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_pengangkut", modulename: "dokumenpabean" },
                        { leaf: true, text: "Kemasan ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_kemasan", modulename: "dokumenpabean" },
                        { leaf: true, text: "Kontainer ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_kontainer", modulename: "dokumenpabean" },
                        { leaf: true, text: "Barang ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_barang", modulename: "dokumenpabean" },
                        { leaf: true, text: "Barang Tarif ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_barangtarif", modulename: "dokumenpabean" },
                        { leaf: true, text: "Barang Dokumen ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_barangdokumen", modulename: "dokumenpabean" },
                        { leaf: true, text: "Barang Entitas ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_barangentitas", modulename: "dokumenpabean" },
                        { leaf: true, text: "Barang spek khusus ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_barangspekkhusus", modulename: "dokumenpabean" },
                        { leaf: true, text: "Barang VD ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_barangvd", modulename: "dokumenpabean" },
                        { leaf: true, text: "Bahan Baku ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_bahanbaku", modulename: "dokumenpabean" },
                        { leaf: true, text: "Bahan Baku Tarif ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_bahanbakutarif", modulename: "dokumenpabean" },
                        { leaf: true, text: "Bahan Baku Dokumen ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_bahanbakudokumen", modulename: "dokumenpabean" },
                        { leaf: true, text: "Pungutan ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_pungutan", modulename: "dokumenpabean" },
                        { leaf: true, text: "Jaminan ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_jaminan", modulename: "dokumenpabean" },
                        { leaf: true, text: "Bank Devisa ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_bankdevisa", modulename: "dokumenpabean" },
                      ],
                    },
                    {
                      text: "<b>CSV Portal Ceisa 4.0</b>",
                      expanded: true,
                      children: [
                        { leaf: true, text: "Header", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_header", modulename: "dokumenceisa" },
                        { leaf: true, text: "Entitas", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_entitas", modulename: "dokumenceisa" },
                        { leaf: true, text: "Dokumen", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_dokumen", modulename: "dokumenceisa" },
                        { leaf: true, text: "Pengangkut", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_pengangkut", modulename: "dokumenceisa" },
                        { leaf: true, text: "Kemasan ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_kemasan", modulename: "dokumenceisa" },
                        { leaf: true, text: "Kontainer ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_kontainer", modulename: "dokumenceisa" },
                        { leaf: true, text: "Barang ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_barang", modulename: "dokumenceisa" },
                        { leaf: true, text: "Barang Tarif ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_barangtarif", modulename: "dokumenceisa" },
                        { leaf: true, text: "Barang Dokumen ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_barangdokumen", modulename: "dokumenceisa" },
                        { leaf: true, text: "Barang Entitas ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_barangentitas", modulename: "dokumenceisa" },
                        { leaf: true, text: "Barang spek khusus ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_barangspekkhusus", modulename: "dokumenceisa" },
                        { leaf: true, text: "Barang VD ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_barangvd", modulename: "dokumenceisa" },
                        { leaf: true, text: "Bahan Baku ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_bahanbaku", modulename: "dokumenceisa" },
                        { leaf: true, text: "Bahan Baku Tarif ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_bahanbakutarif", modulename: "dokumenceisa" },
                        { leaf: true, text: "Bahan Baku Dokumen ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_bahanbakudokumen", modulename: "dokumenceisa" },
                        { leaf: true, text: "Pungutan ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_pungutan", modulename: "dokumenceisa" },
                        { leaf: true, text: "Jaminan ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_jaminan", modulename: "dokumenceisa" },
                        { leaf: true, text: "Bank Devisa ", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "dokumenceisa_bankdevisa", modulename: "dokumenceisa" },
                      ],
                    },
                    {
                      text: "<b>Receiving</b>",
                      expanded: true,
                      children: [{ leaf: true, text: "Get Data Receiving", icon: vconfig.getstyle + "icon/doc.png", allowclick: true, controlname: "receivingdata" }],
                    },
                  ],
                },
              },
              listeners: {
                itemclick: function (cmp, dt) {
                  try {
                    var vdt = dt.data;
                    if (vdt.allowclick !== true) return;
                    var vmodulecontrol = vdt.controlname === "" ? vdt.text : vdt.controlname;
                    var vmodulename = vdt.modulename === "" ? vmodulecontrol : vdt.modulename;
                    var id = vmodulecontrol;
                    var cls = "TDK.SYNCHRONIZE.sync_doc_kurir20." + vmodulename + "." + vmodulecontrol;
                    var tabs = Ext.ComponentQuery.query("FRMsync_doc_kurir20_tracing tabpanel[pid=toproduction_tabpanel]")[0];
                    var tab = tabs.child("#" + id);
                    if (!tab) {
                      try {
                        tab = tabs.add(
                          Ext.create(cls, {
                            waitMsgTarget: true,
                            itemId: id,
                            closable: true,
                            frame: false,
                            border: false,
                            title: vdt.text,
                          })
                        );
                      } catch (err) {
                        COMP.TipToast.toast("Error", err.message, { cls: "danger", delay: 2000 });
                      }
                    }
                    tabs.setActiveTab(tab);
                  } catch (ex) {
                    COMP.TipToast.toast("Error", err.message, { cls: "danger", delay: 2000 });
                  }
                },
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
      pid: "toproduction_tabpanel",
      frame: false,
      border: true,
      activeTab: 0,
      items: [],
    },
  ],
  listeners: {
    afterrender: "FRMsync_doc_kurir20_load",
  },
});
