var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.STOCK_OPNAME.sto_mat.FRMsto_mat", {
    extend: "Ext.window.Window",
    alias: "widget.FRMsto_mat",
    reference: "FRMsto_mat",
    title: "LIST Stock Opname",
    modal: true,
    centered: true,
    //y: -110,
    bodyPadding: "5 5 5 5",
    height: mainpanel.getHeight() * 0.6,
    width: mainpanel.getWidth() * 0.8,
    layout: { type: "vbox", pack: "start", align: "stretch" },
    bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
    items: [
        {
            xtype: "grid",
            pid: "GRIDsto_mat",
            emptyText: "No Matching Records",
            flex: 1,
            autoScroll: true,
            plugins: ["filterfield"],
            features: [
                {
                    ftype: "summary",
                    dock: "bottom",
                },
            ],
            store: {
                autoLoad: true,
                remoteSort: true,
                remoteFilter: true,
                pageSize: 20,
                proxy: {
                    type: "ajax",
                    disableCaching: false,
                    noCache: false,
                    headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                    actionMethods: { read: "POST" },
                    url: vconfig.service_api + "sto_mat/sto_mats",
                    extraParams: {
                        method: "get_detail",
                        module: "aw",
                    },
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
                            var GRID = Ext.ComponentQuery.query("sto_mat GRIDsto_mat grid[pid=GRIDsto_mat]")[0];
                            var vdt = GRID.getSelectionModel().getSelection()[0].data;
                            operation.setParams({
                                STO_PERIODE: vdt.STO_PERIODE,
                                RM_CODE: vdt.RM_CODE,
                            });
                        } catch (ex) {
                            COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                        }
                    },
                },
                fields: [
                    { name: "STO_QTY", type: "float" },
                    { name: "RECEIVING_CONVERTION", type: "float" },
                    { name: "FLAG01", type: "float" },
                ],
            },
            columns: [
                { xtype: "rownumberer", width: 50 },
                { header: "PERIODE", dataIndex: "STO_PERIODE", align: "right", sortable: true, width: 120, filter: { xtype: "textfield" } },
                 { header: "STO DATE", dataIndex: "STO_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
                { header: "STATUS", dataIndex: "IS_POSTED", sortable: true, width: 80, filter: { xtype: "textfield" } },
                { header: "RM CODE", dataIndex: "RM_CODE", sortable: true, width: 150, filter: { xtype: "textfield" } },
                { header: "RM NAME", dataIndex: "RM_NAME", sortable: true, width: 200, filter: { xtype: "textfield" } },
                { header: "STO_QTY", dataIndex: "STO_QTY", sortable: true, width: 150, filter: { xtype: "textfield" }, },
                {
                    header: "QTY_SUPPLIED", dataIndex: "FLAG01", sortable: true, width: 150, filter: { xtype: "textfield" },
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex) {
                        return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                    },
                },
                { header: "UOM", dataIndex: "UOM", sortable: true, width: 100, filter: { xtype: "textfield" } },
                { header: "CONVERTION", dataIndex: "RECEIVING_CONVERTION", sortable: true, width: 150, filter: { xtype: "textfield" } },
                { header: "NOMOR_AJU", dataIndex: "NOMOR_AJU", sortable: true, width: 250, filter: { xtype: "textfield" } },
                { header: "TANGGAL_AJU", dataIndex: "TANGGAL_AJU", sortable: true, width: 100, filter: { xtype: "textfield" } },
                { header: "NOMOR_DAFTAR", dataIndex: "NOMOR_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                { header: "TANGGAL_DAFTAR", dataIndex: "TANGGAL_DAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                { header: "BC_TYPE", dataIndex: "BC_TYPE", sortable: true, width: 80, filter: { xtype: "textfield" } },
                { header: "SERI", dataIndex: "SERI_BARANG", sortable: true, width: 80, filter: { xtype: "textfield" } },
            ],
            bbar: {
                xtype: "pagingtoolbar",
                displayInfo: true,
                displayMsg: "Displaying topics {0} - {1} of {2}",
                emptyMsg: "No topics to display",
            },
        },
    ],


    // dockedItems: [
    //     {
    //         xtype: "toolbar",
    //         height: 30,
    //         pid: "toolbar_stoperiode",
    //         dock: "top",
    //         items: [
    //             { xtype: "tbspacer", width: 5 },
    //             { xtype: "button", text: "Input Baru", id: "btnew_input", pid: "btnew_input", icon: vconfig.getstyle + "icon/docshow.png", tooltip: "Proses Reset Form Input" },
    //             { xtype: "button", text: "Simpan", id: "btsimpan_draft", pid: "btsimpan_draft", icon: vconfig.getstyle + "icon/save.gif", tooltip: "Proses Simpan Data" },
    //             //{ xtype: "button", text: "Hapus", id: "bthapus_draft", pid: "bthapus_draft", icon: vconfig.getstyle + "icon/delete.png", tooltip: "Proses Hapus Data" },
    //         ],
    //         // other options....
    //     },
    // ],
});