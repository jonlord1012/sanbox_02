var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.EXIM_AW.atemp_dokumen.FRMjson_layout_27", {
    extend: "Ext.window.Window",
    alias: "widget.FRMjson_layout_27",
    reference: "FRMjson_layout_27",
    closeAction: "destroy",
    modal: true,
    centered: true,
    width: mainpanel.getWidth() * 0.8,
    height: mainpanel.getHeight() * 0.9,
    autoScroll: false,
    layout: "fit",
    bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
    items: [],
    listeners: {
        afterrender: function (panel) {
            //var vdt = panel.nvdata;
            var me = this;
            var MAIN_FRM = Ext.ComponentQuery.query("FRMbcout_27")[0];
            var GRID = Ext.ComponentQuery.query("GRIDbcout_27 grid[pid=GRIDbcout_27]")[0];
            FRM = MAIN_FRM.query("form")[0];
            var vdt = FRM.getValues(false, false, false, true);


            var params = Ext.encode({
                method: "check_json",
                module: "SEND_PORTAL",
                NOMOR_AJU: vdt.NOMOR_AJU,
                VIDCOMPANY: vdt.ID_COMPANY,
                BCTYPE: vdt.KODE_DOKUMEN_PABEAN,
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "atemp_dokumen/atemp_dokumen", params, "POST", localStorage.getItem("ST_NJC_JWT"));
            hasil.then(function (content) {
                var val = Ext.decode(content, true);
                if (val.success === "true") {
                    var container = document.createElement("div");
                    container.style.height = "100%";
                    panel.body.dom.appendChild(container);
                    var editor = new JSONEditor(container, {
                        mode: "view",
                        search: true,
                    });
                    editor.set(Ext.decode(val.data.Declaration, true));
                    panel.jsonEditorInstance = editor;
                    console.log(val.data.Declaration);

                    COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
                } else {
                    COMP.TipToast.toast("false", val.message, { cls: "danger", delay: 3000 });
                }
            }, this);
        },
    },
});
