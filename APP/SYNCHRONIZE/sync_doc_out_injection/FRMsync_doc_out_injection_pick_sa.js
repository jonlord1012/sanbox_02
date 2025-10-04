var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.SYNCHRONIZE.sync_doc_out_injection.FRMsync_doc_out_injection_pick_sa", {
    extend: "Ext.window.Window",
    alias: "widget.FRMsync_doc_out_injection_pick_sa",
    reference: "FRMsync_doc_out_injection_pick_sa",
    title: "Download Data Invoice WMS ",
    modal: true,
    closeAction: "destroy",
    centered: true,
    controller: "Csync_doc_out_injection",
    //y: -110,
    width: 600,
    height: 100,
    layout: { type: "border", pack: "start", align: "stretch" },
    bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
    items: [
        {
            xtype: "form",
            layout: { type: "vbox", pack: "start", align: "stretch" },
            border: false,
            frame: false,
            flex: 1,
            fieldDefaults: {
                labelAlign: "right",
                labelWidth: 70,
                margin: "5 10 0 0",
            },
            items: [
                {
                    xtype: "container",
                    flex: 1,
                    layout: { type: "vbox", pack: "start", align: "stretch" },
                    items: [
                        {
                            xtype: "container",
                            layout: { type: "vbox", pack: "start", align: "stretch" },
                            items: [
                                {
                                    xtype: "container",
                                    layout: "box",
                                    items: [
                                        { xtype: "textfield", fieldLabel: "Invoice Number", width: 310, labelWidth: 150, name: "SA_NO", fieldCls: "fieldinput" },
                                        { xtype: "button", pid: "btpick", text: "Download Nomor Invoice", icon: vconfig.getstyle + "icon/table_refresh.png", tooltip: "Sinkronisasi Data Invoice" },
                                    ]
                                }],
                        }],
                }],
        }
    ],
});