var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.SYNCHRONIZE.sync_doc_sa.FRMsync_doc_sa", {
  extend: "Ext.window.Window",
  alias: "widget.FRMsync_doc_sa",
  reference: "FRMsync_doc_sa",
  modal: true,
  closeAction: "destroy",
  centered: true,
  //y: -110,
  title: "Draft Dokumen SA",
  width: mainpanel.getWidth() * 0.98,
  height: mainpanel.getHeight() * 0.9,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  bodyBorder: false,
  items: [
    {
      xtype: "form",
      layout: { type: "vbox", pack: "start", align: "stretch" },
      height: 120,
      border: false,
      frame: false,
      fieldDefaults: {
        labelAlign: "left",
        labelWidth: 65,
        margin: "5 10 0 5",
      },
      items: [
        {
          xtype: "panel",
          border: false,
          frame: false,
          layout: { type: "hbox", pack: "start", align: "stretch" },
          flex: 1,
          items: [
            {
              xtype: "panel",
              border: false,
              frame: false,
              flex: 1,
              items: [
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    {
                      xtype: "combobox",
                      name: "CBO_BCNO",
                      fieldLabel: "BC No",
                      width: 150,
                      displayField: "DEFNAME",
                      valueField: "DEFCODE",
                      fieldCls: "fieldinput",
                      allowBlank: false,
                      queryMode: "local",
                      forceSelection: true,
                      typeAhead: true,
                      minChars: 0,
                      anyMatch: true,
                      value: "0",
                      store: new Ext.data.Store({
                        data: [
                          { DEFCODE: "25", DEFNAME: "25" },
                          { DEFCODE: "30", DEFNAME: "30" },
                          { DEFCODE: "27", DEFNAME: "27" },
                        ],
                        fields: ["DEFCODE", "DEFNAME"],
                      }),
                    },
                    { xtype: "textfield", fieldLabel: "Dok SA No", name: "DOK_NO", width: 300, fieldCls: "fieldinput", readOnly: true, fieldCls: "fieldlock", emptyText: "Select SA No" },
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
                    { xtype: "textfield", fieldLabel: "SA Date", name: "DOK_DATE", width: 200, fieldCls: "fieldinput", readOnly: true, fieldCls: "fieldlock", emptyText: "ETD PEMI" },
                  ],
                },
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    //
                    { xtype: "textfield", fieldLabel: "Invoice Type", name: "SA_INVTYPE", width: 200, fieldCls: "fieldinput", readOnly: true, fieldCls: "fieldlock", emptyText: "Invoice Type" },
                    { xtype: "textfield", fieldLabel: "Qty", labelWidth: 50, name: "SA_INVQTY", width: 100, fieldCls: "fieldinput", readOnly: true, fieldCls: "fieldlock", emptyText: "Qty" },
                  ],
                },
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    //
                    { xtype: "textfield", fieldLabel: "Customer", name: "SA_CUSTOMER", width: 200, fieldCls: "fieldinput", readOnly: true, fieldCls: "fieldlock", emptyText: "Customer" },
                  ],
                },
              ],
            },
            { xtype: "tbspacer", height: 5 },
          ],
        },
      ],
    },
    {
      xtype: "panel",
      border: false,
      frame: false,
      layout: "fit",
      flex: 1,
      items: [
        {
          xtype: "tabpanel",
          flex: 1,
          plain: true,
          items: [
            {
              title: "HEADER",
              layout: { type: "vbox", pack: "start", align: "stretch", margin: "5 0 0 0" },
              items: [
                {
                  xtype: "grid",
                  pid: "GRIDsync_doc_sa_PAB_HEADER",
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
                      url: vconfig.service_api + "sync_doc_sa/sync_doc_sas",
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
                          var FRM = Ext.ComponentQuery.query("FRMsync_doc_sa form")[0];
                          var dtform = FRM.getValues(false, false, false, true);
                          operation.setParams({
                            method: "read_PAB_HEADER",
                            DOK_NO: dtform.DOK_NO,
                          });
                        } catch (ex) {
                          COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                        }
                      },
                    },
                  },
                  plugins: ["filterfield"],
                  columns: [
                    { header: "ASALDATA", dataIndex: "ASALDATA", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "ASURANSI", dataIndex: "ASURANSI", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "BIAYAPENGURANG", dataIndex: "BIAYAPENGURANG", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "BIAYATAMBAHAN", dataIndex: "BIAYATAMBAHAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "BRUTO", dataIndex: "BRUTO", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "CIF", dataIndex: "CIF", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "DISCLAIMER", dataIndex: "DISCLAIMER", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "FOB", dataIndex: "FOB", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "FREIGHT", dataIndex: "FREIGHT", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "HARGAPENYERAHAN", dataIndex: "HARGAPENYERAHAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "IDPENGGUNA", dataIndex: "IDPENGGUNA", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "JABATANTTD", dataIndex: "JABATANTTD", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "JUMLAHKONTAINER", dataIndex: "JUMLAHKONTAINER", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEASURANSI", dataIndex: "KODEASURANSI", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODECARABAYAR", dataIndex: "KODECARABAYAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEDOKUMEN", dataIndex: "KODEDOKUMEN", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEINCOTERM", dataIndex: "KODEINCOTERM", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEJENISEKSPOR", dataIndex: "KODEJENISEKSPOR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEJENISIMPOR", dataIndex: "KODEJENISIMPOR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEJENISTPB", dataIndex: "KODEJENISTPB", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEKANTOR", dataIndex: "KODEKANTOR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEKANTORBONGKAR", dataIndex: "KODEKANTORBONGKAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEKANTORTUJUAN", dataIndex: "KODEKANTORTUJUAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEKENAPAJAK", dataIndex: "KODEKENAPAJAK", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODELOKASIBAYAR", dataIndex: "KODELOKASIBAYAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEPELBONGKAR", dataIndex: "KODEPELBONGKAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEPELMUAT", dataIndex: "KODEPELMUAT", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEPELTRANSIT", dataIndex: "KODEPELTRANSIT", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEPEMBAYAR", dataIndex: "KODEPEMBAYAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODETPS", dataIndex: "KODETPS", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODETUJUANPEMASUKAN", dataIndex: "KODETUJUANPEMASUKAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODETUJUANPENGIRIMAN", dataIndex: "KODETUJUANPENGIRIMAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODETUJUANTPB", dataIndex: "KODETUJUANTPB", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODETUTUPPU", dataIndex: "KODETUTUPPU", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEVALUTA", dataIndex: "KODEVALUTA", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KOTATTD", dataIndex: "KOTATTD", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "NAMATTD", dataIndex: "NAMATTD", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "NDPBM", dataIndex: "NDPBM", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "NETTO", dataIndex: "NETTO", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "NIK", dataIndex: "NIK", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "NILAIBARANG", dataIndex: "NILAIBARANG", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "NILAIJASA", dataIndex: "NILAIJASA", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "NOMORDAFTAR", dataIndex: "NOMORDAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "NOMORAJU", dataIndex: "NOMORAJU", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "NOMORBC11", dataIndex: "NOMORBC11", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "POSBC11", dataIndex: "POSBC11", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "PPNBMPAJAK", dataIndex: "PPNBMPAJAK", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "PPNPAJAK", dataIndex: "PPNPAJAK", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "SERI", dataIndex: "SERI", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "SUBPOSBC11", dataIndex: "SUBPOSBC11", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "TANGGALAJU", dataIndex: "TANGGALAJU", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "TANGGALBC11", dataIndex: "TANGGALBC11", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "TANGGALTIBA", dataIndex: "TANGGALTIBA", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "TANGGALTTD", dataIndex: "TANGGALTTD", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "TANGGALDAFTAR", dataIndex: "TANGGALDAFTAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "TARIFPPNBMPAJAK", dataIndex: "TARIFPPNBMPAJAK", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "TARIFPPNPAJAK", dataIndex: "TARIFPPNPAJAK", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "UANGMUKA", dataIndex: "UANGMUKA", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "USERPORTAL", dataIndex: "USERPORTAL", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "VD", dataIndex: "VD", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "VOLUME", dataIndex: "VOLUME", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "CEISA40_ID_HEADER", dataIndex: "CEISA40_ID_HEADER", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "CESIA40_NOMOR_AJU", dataIndex: "CESIA40_NOMOR_AJU", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "FLAGCURAH", dataIndex: "FLAGCURAH", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "FLAGMIGAS", dataIndex: "FLAGMIGAS", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODECARADAGANG", dataIndex: "KODECARADAGANG", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEJENISNILAI", dataIndex: "KODEJENISNILAI", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEJENISPROSEDUR", dataIndex: "KODEJENISPROSEDUR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEKANTOREKSPOR", dataIndex: "KODEKANTOREKSPOR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEKANTORMUAT", dataIndex: "KODEKANTORMUAT", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEKANTORPERIKSA", dataIndex: "KODEKANTORPERIKSA", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEKATEGORIEKSPOR", dataIndex: "KODEKATEGORIEKSPOR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODELOKASI", dataIndex: "KODELOKASI", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODENEGARATUJUAN", dataIndex: "KODENEGARATUJUAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEPELEKSPOR", dataIndex: "KODEPELEKSPOR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODEPELTUJUAN", dataIndex: "KODEPELTUJUAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "NILAIMAKLON", dataIndex: "NILAIMAKLON", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "TANGGALEKSPOR", dataIndex: "TANGGALEKSPOR", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "TANGGALPERIKSA", dataIndex: "TANGGALPERIKSA", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "TOTALDANASAWIT", dataIndex: "TOTALDANASAWIT", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "MODE_SOURCE", dataIndex: "MODE_SOURCE", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "EDS_NOMOR_AJU", dataIndex: "EDS_NOMOR_AJU", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "EDS_SA_NO", dataIndex: "EDS_SA_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "EDS_ID_HEADER", dataIndex: "EDS_ID_HEADER", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "ID_COMPANY", dataIndex: "ID_COMPANY", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "CREATE_USER", dataIndex: "CREATE_USER", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "CREATE_DATE", dataIndex: "CREATE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "UPDATE_USER", dataIndex: "UPDATE_USER", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "UPDATE_DATE", dataIndex: "UPDATE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
                  ],
                  dockedItems: [
                    {
                      xtype: "toolbar",
                      dock: "top",
                      items: [
                        //
                        { xtype: "button", pid: "btdraft", text: "Draft", icon: vconfig.getstyle + "icon/edit.png", tooltip: "Edit Dokumen Header", handler: "btedit_dokumen_header_click" },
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
            {
              title: "ENTITAS",
              layout: { type: "vbox", pack: "start", align: "stretch" },
              items: [
                {
                  xtype: "grid",
                  pid: "GRIDinvoice_entitas",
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
                      url: vconfig.service_api + "sync_doc_scrap_draft_aw/sync_doc_scrap_draft_aws",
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
                          var vsano = Ext.ComponentQuery.query("FRMsync_doc_scrap_draft_aw_draft textfield[name=SANO]")[0];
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
                  plugins: ["filterfield"],
                  columns: [
                    { xtype: "rownumberer", width: 40 },
                    { header: "ALAMAT ENTITAS", dataIndex: "alamatEntitas", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "KODE ENTITAS", dataIndex: "kodeEntitas", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "KODE JENIS API", dataIndex: "kodeJenisApi", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "KODE JENIS IDENTITAS", dataIndex: "kodeJenisIdentitas", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "KODE STATUS", dataIndex: "kodeStatus", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "NAMA ENTITAS", dataIndex: "namaEntitas", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "NIP ENTITAS", dataIndex: "nipEntitas", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "NIB ENTITAS", dataIndex: "nibEntitas", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "NOMOR IDENTITAS", dataIndex: "nomorIdentitas", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "NOMOR IJIN ENTITAS", dataIndex: "nomorIjinEntitas", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "TANGGAL IJIN ENTITAS", dataIndex: "tanggalIjinEntitas", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "SERI ENTITAS", dataIndex: "seriEntitas", sortable: true, width: 130, filter: { xtype: "textfield" } },
                  ],
                  tbar: [
                    "-",
                    //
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
            {
              title: "BARANG",
              layout: { type: "vbox", pack: "start", align: "stretch" },
              items: [
                {
                  xtype: "grid",
                  pid: "GRIDinvoice_barang",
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
                      url: vconfig.service_api + "sync_doc_scrap_draft_aw/sync_doc_scrap_draft_aws",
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
                          var vsano = Ext.ComponentQuery.query("FRMsync_doc_scrap_draft_aw_draft textfield[name=SANO]")[0];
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
                  plugins: ["filterfield"],
                  columns: [
                    { xtype: "rownumberer", width: 40 },
                    { header: "ASAL DATA", dataIndex: "asalData", sortable: true, width: 90, filter: { xtype: "textfield" } },
                    { header: "BRUTO", dataIndex: "bruto", sortable: true, width: 70, filter: { xtype: "textfield" } },
                    { header: "CIF", dataIndex: "cif", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "DISCLAIMER", dataIndex: "disclaimer", sortable: true, width: 80, filter: { xtype: "textfield" } },
                    { header: "KODE JENIS TPB", dataIndex: "kodeJenisTpb", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "HARGA PENYERAHAN", dataIndex: "hargaPenyerahan", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "ID PENGGUNA", dataIndex: "idPengguna", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "JABATAN TTD", dataIndex: "jabatanTtd", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "JUMLAH KONTAINER", dataIndex: "jumlahKontainer", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "KODE CARA BAYAR", dataIndex: "kodeCaraBayar", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "KODE DOKUMEN", dataIndex: "kodeDokumen", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODE KANTOR", dataIndex: "kodeKantor", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KODE LOKASI BAYAR", dataIndex: "kodeLokasiBayar", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "KODE TUJUAN PENGIRIMAN", dataIndex: "kodeTujuanPengiriman", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "KODE VALUTA", dataIndex: "kodeValuta", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "KOTA TTD", dataIndex: "kotaTtd", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "NAMA TTD", dataIndex: "namaTtd", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "NDPBM", dataIndex: "ndpbm", sortable: true, width: 80, filter: { xtype: "textfield" } },
                    { header: "NETTO", dataIndex: "netto", sortable: true, width: 80, filter: { xtype: "textfield" } },
                    { header: "NOMOR AJU", dataIndex: "nomorAju", sortable: true, width: 80, filter: { xtype: "textfield" } },
                    { header: "SERI", dataIndex: "seri", sortable: true, width: 80, filter: { xtype: "textfield" } },
                    { header: "TANGGAL AJU", dataIndex: "tanggalAju", sortable: true, width: 80, filter: { xtype: "textfield" } },
                    { header: "TANGGAL TTD", dataIndex: "tanggalTtd", sortable: true, width: 80, filter: { xtype: "textfield" } },
                    { header: "VOLUME", dataIndex: "volume", sortable: true, width: 80, filter: { xtype: "textfield" } },
                    { header: "PPN PAJAK", dataIndex: "ppnPajak", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "PPNBM PAJAK", dataIndex: "ppnbmPajak", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "TARIF PPN PAJAK", dataIndex: "tarifPpnPajak", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "TARIF PPNBM PAJAK", dataIndex: "tarifPpnbmPajak", sortable: true, width: 130, filter: { xtype: "textfield" } },
                  ],
                  tbar: [
                    "-",
                    //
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
            {
              title: "DOKUMEN",
              layout: { type: "vbox", pack: "start", align: "stretch" },
              items: [
                {
                  xtype: "grid",
                  pid: "GRIDinvoice_dokumen",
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
                      url: vconfig.service_api + "sync_doc_scrap_draft_aw/sync_doc_scrap_draft_aws",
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
                          var vsano = Ext.ComponentQuery.query("FRMsync_doc_scrap_draft_aw_draft textfield[name=SANO]")[0];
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
                  plugins: ["filterfield"],
                  columns: [
                    { xtype: "rownumberer", width: 40 },
                    { header: "ID DOKUMEN", dataIndex: "idDokumen", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "KODE DOKUMEN", dataIndex: "kodeDokumen", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "NOMOR DOKUMEN", dataIndex: "nomorDokumen", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "SERI DOKUMEN", dataIndex: "seriDokumen", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "TANGGAL DOKUMEN", dataIndex: "tanggalDokumen", sortable: true, width: 110, filter: { xtype: "textfield" } },
                  ],
                  tbar: [
                    "-",
                    //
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
            {
              title: "PENGANGKUT",
              layout: { type: "vbox", pack: "start", align: "stretch" },
              items: [
                {
                  xtype: "grid",
                  pid: "GRIDinvoice_pengangkut",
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
                      url: vconfig.service_api + "sync_doc_scrap_draft_aw/sync_doc_scrap_draft_aws",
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
                          var vsano = Ext.ComponentQuery.query("FRMsync_doc_scrap_draft_aw_draft textfield[name=SANO]")[0];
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
                  plugins: ["filterfield"],
                  columns: [
                    { xtype: "rownumberer", width: 40 },
                    { header: "NAMA PENGANGKUT", dataIndex: "namaPengangkut", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "NOMOR PENGANGKUT", dataIndex: "nomorPengangkut", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "KODE CARAANGKUT", dataIndex: "kodeCaraAngkut", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "SERI PENGANGKUT", dataIndex: "seriPengangkut", sortable: true, width: 110, filter: { xtype: "textfield" } },
                  ],
                  tbar: [
                    "-",
                    //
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
            {
              title: "KONTAINER",
              layout: { type: "vbox", pack: "start", align: "stretch" },
              items: [
                {
                  xtype: "grid",
                  pid: "GRIDinvoice_kontainer",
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
                      url: vconfig.service_api + "sync_doc_scrap_draft_aw/sync_doc_scrap_draft_aws",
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
                          var vsano = Ext.ComponentQuery.query("FRMsync_doc_scrap_draft_aw_draft textfield[name=SANO]")[0];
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
                  plugins: ["filterfield"],
                  columns: [
                    { xtype: "rownumberer", width: 40 },
                    { header: "ASAL DATA", dataIndex: "asalData", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "BRUTO", dataIndex: "bruto", sortable: true, width: 70, filter: { xtype: "textfield" } },
                    { header: "CIF", dataIndex: "cif", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "DISCLAIMER", dataIndex: "disclaimer", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "KODE JENIS TPB", dataIndex: "kodeJenisTpb", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "HARGA PENYERAHAN", dataIndex: "hargaPenyerahan", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "ID PENGGUNA", dataIndex: "idPengguna", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "JABATAN TTD", dataIndex: "jabatanTtd", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "JUMLAH KONTAINER", dataIndex: "jumlahKontainer", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "KODE CARA BAYAR", dataIndex: "kodeCaraBayar", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "KODE DOKUMEN", dataIndex: "kodeDokumen", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "KODE KANTOR", dataIndex: "kodeKantor", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "KODE LOKASI BAYAR", dataIndex: "kodeLokasiBayar", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "KODE TUJUAN PENGIRIMAN", dataIndex: "kodeTujuanPengiriman", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "KODE VALUTA", dataIndex: "kodeValuta", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "KOTA TTD", dataIndex: "kotaTtd", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "NAMA TTD", dataIndex: "namaTtd", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "NDPBM", dataIndex: "ndpbm", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "NETTO", dataIndex: "netto", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "NOMOR AJU", dataIndex: "nomorAju", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "SERI", dataIndex: "seri", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "TANGGAL AJU", dataIndex: "tanggalAju", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "TANGGAL TTD", dataIndex: "tanggalTtd", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "VOLUME", dataIndex: "volume", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "PPN PAJAK", dataIndex: "ppnPajak", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "PPNBM PAJAK", dataIndex: "ppnbmPajak", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "TARIF PPN PAJAK", dataIndex: "tarifPpnPajak", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "TARIF PPNBM PAJAK", dataIndex: "tarifPpnbmPajak", sortable: true, width: 110, filter: { xtype: "textfield" } },
                  ],
                  tbar: [
                    "-",
                    //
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
            {
              title: "KEMASAN & PETI KEMAS",
              layout: { type: "vbox", pack: "start", align: "stretch" },
              items: [
                {
                  xtype: "grid",
                  pid: "GRIDinvoice_kemasan",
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
                      url: vconfig.service_api + "sync_doc_scrap_draft_aw/sync_doc_scrap_draft_aws",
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
                          var vsano = Ext.ComponentQuery.query("FRMsync_doc_scrap_draft_aw_draft textfield[name=SANO]")[0];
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
                  plugins: ["filterfield"],
                  columns: [
                    { xtype: "rownumberer", width: 40 },
                    { header: "JUMLAH KEMASAN", dataIndex: "jumlahKemasan", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "KODE JENIS KEMASAN", dataIndex: "kodeJenisKemasan", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "MERK KEMASAN", dataIndex: "merkKemasan", sortable: true, width: 110, filter: { xtype: "textfield" } },
                  ],
                  tbar: [
                    "-",
                    //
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
            {
              title: "BARANG TARIF",
              layout: { type: "vbox", pack: "start", align: "stretch" },
              items: [
                {
                  xtype: "grid",
                  pid: "GRIDinvoice_barang_tarif",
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
                      url: vconfig.service_api + "sync_doc_scrap_draft_aw/sync_doc_scrap_draft_aws",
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
                          var vsano = Ext.ComponentQuery.query("FRMsync_doc_scrap_draft_aw_draft textfield[name=SANO]")[0];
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
                  plugins: ["filterfield"],
                  columns: [
                    { xtype: "rownumberer", width: 40 },
                    { header: "SERI BARANG", dataIndex: "seriBarang", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "KODE JENIS TARIF", dataIndex: "kodeJenisTarif", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "JUMLAH SATUAN", dataIndex: "jumlahSatuan", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "KODE FASILITAS TARIF", dataIndex: "kodeFasilitasTarif", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "KODE SATUAN BARANG", dataIndex: "kodeSatuanBarang", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "KODE JENIS PUNGUTAN", dataIndex: "kodeJenisPungutan", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "NILAI BAYAR", dataIndex: "nilaiBayar", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "NILAI FASILITAS", dataIndex: "nilaiFasilitas", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "NILAI SUDAH DILUNASI", dataIndex: "nilaiSudahDilunasi", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "TARIF", dataIndex: "tarif", sortable: true, width: 110, filter: { xtype: "textfield" } },
                    { header: "TARIF FASILITAS", dataIndex: "tarifFasilitas", sortable: true, width: 150, filter: { xtype: "textfield" } },
                  ],
                  tbar: [
                    "-",
                    //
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
            {
              title: "BAHAN BAKU TARIF",
              layout: { type: "vbox", pack: "start", align: "stretch" },
              items: [
                {
                  xtype: "grid",
                  pid: "GRIDinvoice_bahan_baku_tarif",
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
                      url: vconfig.service_api + "sync_doc_scrap_draft_aw/sync_doc_scrap_draft_aws",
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
                          var vsano = Ext.ComponentQuery.query("FRMsync_doc_scrap_draft_aw_draft textfield[name=SANO]")[0];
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
                  plugins: ["filterfield"],
                  columns: [
                    { xtype: "rownumberer", width: 40 },
                    { header: "KODE JENIS TARIF", dataIndex: "kodeJenisTarif", sortable: true, width: 120, filter: { xtype: "textfield" } },
                    { header: "JUMLAH SATUAN", dataIndex: "jumlahSatuan", sortable: true, width: 120, filter: { xtype: "textfield" } },
                    { header: "KODE FASILITAS TARIF", dataIndex: "kodeFasilitasTarif", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "KODE JENIS PUNGUTAN", dataIndex: "kodeJenisPungutan", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "NILAI BAYAR", dataIndex: "nilaiBayar", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "NILAI FASILITAS", dataIndex: "nilaiFasilitas", sortable: true, width: 120, filter: { xtype: "textfield" } },
                    { header: "NILAI SUDAH DILUNASI", dataIndex: "nilaiSudahDilunasi", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "SER BAHAN BAKU", dataIndex: "seriBahanBaku", sortable: true, width: 120, filter: { xtype: "textfield" } },
                    { header: "TARIF", dataIndex: "tarif", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "TARIF FASILITAS", dataIndex: "tarifFasilitas", sortable: true, width: 120, filter: { xtype: "textfield" } },
                  ],
                  tbar: [
                    "-",
                    //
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
            {
              title: "BAHAN BAKU",
              layout: { type: "vbox", pack: "start", align: "stretch", margin: "5 0 0 0" },
              items: [
                {
                  xtype: "grid",
                  pid: "GRIDinvoice_bahan_baku",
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
                      url: vconfig.service_api + "sync_doc_scrap_draft_aw/sync_doc_scrap_draft_aws",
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
                          var vsano = Ext.ComponentQuery.query("FRMsync_doc_scrap_draft_aw_draft textfield[name=SANO]")[0];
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
                  plugins: ["filterfield"],
                  columns: [
                    { xtype: "rownumberer", width: 40 },
                    { header: "CIF", dataIndex: "cif", sortable: true, width: 90, filter: { xtype: "textfield" } },
                    { header: "CIF RUPIAH", dataIndex: "cifRupiah", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "HARGA PENYERAHAN", dataIndex: "hargaPenyerahan", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "HARGA PEROLEHAN", dataIndex: "hargaPerolehan", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "JUMLAH SATUAN", dataIndex: "jumlahSatuan", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "KODE SATUAN BARANG", dataIndex: "kodeSatuanBarang", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "KODE ASAL BAHAN BAKU", dataIndex: "kodeAsalBahanBaku", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "KODE BARANG", dataIndex: "kodeBarang", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "KODE DOK ASAL", dataIndex: "kodeDokAsal", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "KODE KANTOR", dataIndex: "kodeKantor", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "NOMOR AJUKAN DOK ASAL", dataIndex: "nomorAjukanDokAsal", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "NOMOR DAFTAR DOK ASAL", dataIndex: "nomorDaftarDokAsal", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "POS TARIF", dataIndex: "posTarif", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "SERI BAHAN BAKU", dataIndex: "seriBahanBaku", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "SERI BARANG", dataIndex: "seriBarang", sortable: true, width: 130, filter: { xtype: "textfield" } },
                    { header: "SERI BARANG DOK ASAL", dataIndex: "seriBarangDokAsal", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "SERI IJIN", dataIndex: "seriIjin", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "SPESIFIKASI LAIN BARANG", dataIndex: "spesifikasiLainBarang", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "TANGGAL DAFTAR DOK ASAL", dataIndex: "tanggalDaftarDokAsal", sortable: true, width: 170, filter: { xtype: "textfield" } },
                    { header: "TIPE BARANG", dataIndex: "tipeBarang", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "UKURAN BARANG", dataIndex: "ukuranBarang", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "URAIAN BARANG", dataIndex: "uraianBarang", sortable: true, width: 100, filter: { xtype: "textfield" } },
                  ],
                  tbar: [
                    "-",
                    //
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
            {
              title: "BARANG DOKUMEN",
              layout: { type: "vbox", pack: "start", align: "stretch", margin: "5 0 0 0" },
              items: [
                {
                  xtype: "grid",
                  pid: "GRIDinvoice_barang_dokumen",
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
                      url: vconfig.service_api + "sync_doc_scrap_draft_aw/sync_doc_scrap_draft_aws",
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
                          var vsano = Ext.ComponentQuery.query("FRMsync_doc_scrap_draft_aw_draft textfield[name=SANO]")[0];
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
                  plugins: ["filterfield"],
                  columns: [
                    { xtype: "rownumberer", width: 40 },
                    { header: "SERI DOKUMEN", dataIndex: "seriDokumen", sortable: true, width: 90, filter: { xtype: "textfield" } },
                    { header: "SERI IJIN", dataIndex: "seriIjin", sortable: true, width: 70, filter: { xtype: "textfield" } },
                    { header: "SERI BARANG", dataIndex: "seriBarang", sortable: true, width: 110, filter: { xtype: "textfield" } },
                  ],
                  tbar: [
                    "-",
                    //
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
            {
              title: "BAHAN BAKU DOKUMEN",
              layout: { type: "vbox", pack: "start", align: "stretch", margin: "5 0 0 0" },
              items: [
                {
                  xtype: "grid",
                  pid: "GRIDinvoice_bahan_baku_dokumen",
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
                      url: vconfig.service_api + "sync_doc_scrap_draft_aw/sync_doc_scrap_draft_aws",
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
                          var vsano = Ext.ComponentQuery.query("FRMsync_doc_scrap_draft_aw_draft textfield[name=SANO]")[0];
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
                  plugins: ["filterfield"],
                  columns: [
                    { xtype: "rownumberer", width: 40 },
                    { header: "SERI DOKUMEN", dataIndex: "seriDokumen", sortable: true, width: 120, filter: { xtype: "textfield" } },
                    { header: "SERI BAHAN BAKU", dataIndex: "SeriBahanBaku", sortable: true, width: 120, filter: { xtype: "textfield" } },
                  ],
                  tbar: [
                    "-",
                    //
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
        },
      ],
    },
  ],
  tbar: [
    //
    "-",
    { xtype: "button", pid: "btsave", text: "Save", icon: vconfig.getstyle + "icon/save.ico", tooltip: "Save Data", handler: "btsave_click" },
    { xtype: "button", pid: "btdelete", text: "Delete", icon: vconfig.getstyle + "icon/delete.ico", tooltip: "Delete data", handler: "btdelete_click" },
    "-",
    { xtype: "button", pid: "btfromexcel", text: "Load From Excel", icon: vconfig.getstyle + "icon/excel.ico", tooltip: "Delete data", handler: "btfromexcel_click" },
  ],
  listeners: {
    close: "FRMsync_doc_sa_close",
  },
});
