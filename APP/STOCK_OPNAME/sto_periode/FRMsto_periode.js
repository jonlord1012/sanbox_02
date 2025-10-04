var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.STOCK_OPNAME.sto_periode.FRMsto_periode", {
    extend: "Ext.window.Window",
    alias: "widget.FRMsto_periode",
    reference: "FRMsto_periode",
    title: "Master Stock Opaname",
    modal: true,
    centered: true,
    requires: [
        //
        "TDK.STOCK_OPNAME.sto_periode.Csto_periode",],
    controller: "Csto_periode",
    //y: -110,
    bodyPadding: "5 5 5 5",
    height: mainpanel.getHeight() * 0.25,
    width: mainpanel.getWidth() * 0.4,
    layout: { type: "vbox", pack: "start", align: "stretch" },
    bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
    items: [
        {
            xtype: "form",
            border: false,
            frame: false,
            autoScroll: true,
            bodyPadding: "5 5 5 5",
            fieldDefaults: {
                labelAlign: "left",
                labelWidth: 70,
                margin: "0 10 5 0",
            },
            items: [
                {
                    xtype: "container",
                    flex: 1,
                    layout: "vbox",
                    autoScroll: true,
                    id: "container-input-sto",
                    items: [
                        {
                            xtype: "container",
                            layout: "hbox",
                            items: [
                                { xtype: "textfield", labelWidth: 100, width: 280, fieldLabel: "PERIODE", name: "STO_PERIODE", fieldCls: "fieldlock", emptyText: "PERIODE", readOnly: false , id:"sto_periode_field"},
                                { xtype: "tbspacer", width: 30 },
                                { xtype: "textfield", width: 30, name:"openMode", hidden:true, id:"openMode"},
								
                                {
                                    xtype: "container",
                                    layout: "hbox",
                                    items: [
                                      { xtype: "textfield", labelWidth: 90, width: 280, fieldLabel: "STO TYPE", name: "STO_TYPE", fieldCls: "fieldinput", readOnly: true },
                                      {
                                        xtype: "button",
                                        pid: "btsearch",
                                        module: "module_stotype",
                                        popupwidth: 800,
                                        tofield: {
                                          STO_TYPE: "MODE_CODE",
                                        },
                                        icon: vconfig.getstyle + "icon/search.ico",
                                        tooltip: "search",
                                      },
                                    ],
                                },
                            ],
                        },
                        {
                            xtype: "container",
                            layout: "hbox",
                            items: [
                                { xtype: "datefield", labelWidth: 100, width: 300, fieldLabel: "START DATE", name: "STO_START_DATE", fieldCls: "fieldlock", format: "Y-m-d", readOnly: false },
                                { xtype: "tbspacer", width: 10 },
                                { xtype: "datefield", labelWidth: 90, width: 300, fieldLabel: "END DATE", name: "STO_END_DATE", fieldCls: "fieldlock", format: "Y-m-d", readOnly: false },
                            ],
                        },
                        {   
                            xtype:"container", 
                            layout: "hbox", 
                            items : [
                                { xtype: "checkbox", labelWidth: 100, width: 200, fieldLabel: "IS ACTIVE", name: "IS_ACTIVE", fieldCls: "checkbox", readOnly: false },
                            ], 

                        },
                        { xtype: "tbspacer", height: 25 },
                        { xtype: "container",
                            layout: "hbox",
                            flex: 1,
                            items: [
                                { xtype: "button", text: "POSTING", id: "btset_posting", pid: "btset_posting", icon: vconfig.getstyle + "icon/posted.ico", tooltip: "POSTING PERIODE" },
                                { xtype: "tbspacer", width: 5 },
                            ],
                        },
                    ],
                },
                { xtype: "tbspacer", width: 5 },
                
            ],
        },
    ],
    dockedItems: [
        {
            xtype: "toolbar",
            height: 30,
            pid: "toolbar_stoperiode",
            dock: "top",
            items: [
                { xtype: "tbspacer", width: 5 },
                { xtype: "button", text: "Input Baru", id: "btnew_input", pid: "btnew_input", icon: vconfig.getstyle + "icon/docshow.png", tooltip: "Proses Reset Form Input" },
                { xtype: "button", text: "Simpan", id: "btsimpan_draft", pid: "btsimpan_draft", icon: vconfig.getstyle + "icon/save.gif", tooltip: "Proses Simpan Data" },
                { xtype: "button", text: "Hapus", id: "bthapus_draft", pid: "bthapus_draft", icon: vconfig.getstyle + "icon/delete.png", tooltip: "Hapus Data", hidden:true },
            ],
            // other options....
        },
    ],
});