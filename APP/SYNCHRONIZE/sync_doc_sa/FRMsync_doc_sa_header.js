var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.SYNCHRONIZE.sync_doc_sa.FRMsync_doc_sa_header", {
  extend: "Ext.window.Window",
  alias: "widget.FRMsync_doc_sa_header",
  reference: "FRMsync_doc_sa_header",
  modal: true,
  title: "Input Data Header",
  closeAction: "hide",
  centered: true,
  //y: -110,
  width: mainpanel.getWidth() * 0.9,
  height: mainpanel.getHeight() * 0.8,
  layout: "fit",
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  bodyBorder: false,
  items: [
    {
      xtype: "form",
      layout: { type: "vbox", pack: "start", align: "stretch" },
      border: false,
      frame: false,
      fieldDefaults: {
        labelAlign: "left",
        labelWidth: 85,
        margin: "5 5 0 5",
      },
      items: [
        {
          xtype: "fieldset",
          title: "PAB Header",
          layout: { type: "hbox", pack: "start", align: "stretch" },
          flex: 1,
          margin: "2 2 2 2",
          padding: "2 2 2 2",
          items: [
            {
              xtype: "panel",
              flex: 1,
              border: false,
              frame: false,
              items: [
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    { xtype: "textfield", fieldLabel: "Asal Data", name: "ASALDATA", width: 120, fieldCls: "fieldlock", readOnly: true, value: "S" },
                    { xtype: "textfield", fieldLabel: "Kode Dokumen", name: "KODEDOKUMEN", width: 120, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "textfield", fieldLabel: "Seri", name: "SERI", labelWidth: 30, width: 80, fieldCls: "fieldlock", readOnly: true },
                  ],
                },
                { xtype: "textfield", fieldLabel: "Nomor Aju", name: "NOMORAJU", width: 300, fieldCls: "fieldlock", readOnly: true },
                { xtype: "datefield", fieldLabel: "Tanggal Aju", name: "TANGGALAJU", width: 200, fieldCls: "fieldinput", readOnly: false, format: "Y-m-d" },
                {
                  xtype: "combobox",
                  name: "DISCLAIMER",
                  fieldLabel: "Disclaimer",
                  width: 250,
                  displayField: "GROUP",
                  valueField: "KODE",
                  fieldCls: "fieldinput",
                  allowBlank: false,
                  queryMode: "local",
                  forceSelection: true,
                  typeAhead: true,
                  triggerAction: "all",
                  minChars: 0,
                  anyMatch: true,
                  matchFieldWidth: false,
                  store: new Ext.data.Store({
                    fields: [
                      { name: "KODE", type: "string" },
                      { name: "KETERANGAN", type: "string" },
                      {
                        name: "GROUP",
                        type: "string",
                        calculate: function (vdt) {
                          return vdt.KODE + " - " + vdt.KETERANGAN;
                        },
                      },
                    ],
                    data: [
                      { KODE: "1", KETERANGAN: "TUNAI/BIASA" },
                      { KODE: "2", KETERANGAN: "BERKALA" },
                      { KODE: "3", KETERANGAN: "JAMINAN" },
                      { KODE: "9", KETERANGAN: "GABUNGAN" },
                    ],
                  }),
                },
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    { xtype: "textfield", fieldLabel: "Kode Kantor", name: "KODE_KANTOR", width: 120, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "textfield", name: "KODE_KANTOR_KETERANGAN", width: 150, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "button", margin: "5 0 0 0", pid: "btsearch_kodekantor", icon: vconfig.getstyle + "icon/search.ico", tooltip: "Search Kode Kantor", handler: "btsearch_kodekantor_click" },
                  ],
                },
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    { xtype: "textfield", fieldLabel: "Kode Jenis TPB", name: "KODE_JENIS_TPB", width: 120, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "textfield", name: "KODE_JENIS_TPB_KETERANGAN", width: 150, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "button", margin: "5 0 0 0", pid: "btsearch_kodejenistpb", icon: vconfig.getstyle + "icon/search.ico", tooltip: "Search Kode Jenis TPB", handler: "btsearch_kodejenistpb_click" },
                  ],
                },
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    { xtype: "textfield", margin: "0 5 0 5", fieldLabel: "Kode Tujuan Pengiriman", name: "KODE_TUJUAN_PENGIRIMAN", width: 120, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "textfield", margin: "5 0 0 5", name: "KODE_TUJUAN_PENGIRIMAN_KETERANGAN", width: 150, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "button", margin: "5 0 0 5", pid: "btsearch_kodetujuanpengiriman", icon: vconfig.getstyle + "icon/search.ico", tooltip: "Search Kode Tujuan Pengiriman", handler: "btsearch_kodetujuanpengiriman_click" },
                  ],
                },
                { xtype: "numberfield", fieldLabel: "Jml Kontainer", name: "JUMLAHKONTAINER", width: 120, fieldCls: "fieldlock", readOnly: true },
              ],
            },
            {
              xtype: "panel",
              flex: 1,
              border: false,
              frame: false,
              items: [
                {
                  xtype: "combobox",
                  name: "KODELOKASIBAYAR",
                  fieldLabel: "Lokasi Bayar",
                  width: 250,
                  displayField: "MERGE",
                  valueField: "KODELOKASIBAYAR",
                  fieldCls: "fieldinput",
                  allowBlank: false,
                  queryMode: "local",
                  forceSelection: true,
                  typeAhead: true,
                  triggerAction: "all",
                  minChars: 0,
                  anyMatch: true,
                  matchFieldWidth: false,
                  store: new Ext.data.Store({
                    data: [
                      { KODELOKASIBAYAR: "1", TUJUAN: "BANK", MERGE: "1 - BANK" },
                      { KODELOKASIBAYAR: "2", TUJUAN: "POS", MERGE: "2 - POS" },
                      { KODELOKASIBAYAR: "3", TUJUAN: "KANTOR PABEAN", MERGE: "3 - KANTOR PABEAN" },
                      { KODELOKASIBAYAR: "4", TUJUAN: "NTPN", MERGE: "4 - NTPN" },
                    ],
                  }),
                },
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    { xtype: "textfield", fieldLabel: "Kode Valuta", name: "KODE_VALUTA", width: 140, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "textfield", fieldLabel: "NDPBM", name: "NDPBM", labelWidth: 60, width: 180, fieldCls: "fieldlock", readOnly: true },
                  ],
                },
                { xtype: "textfield", fieldLabel: "Harga Penyerahan", name: "HARGAPENYERAHAN", width: 250, fieldCls: "fieldinput", readOnly: false },
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    { xtype: "textfield", fieldLabel: "Bruto", name: "BRUTO", width: 150, fieldCls: "fieldinput", readOnly: false },
                    { xtype: "textfield", fieldLabel: "NETTO", name: "NETTO", labelWidth: 65, width: 130, fieldCls: "fieldinput", readOnly: false },
                  ],
                },
                { xtype: "textfield", fieldLabel: "Cif", name: "CIF", width: 250, fieldCls: "fieldinput", readOnly: false },
              ],
            },
            {
              xtype: "panel",
              flex: 1,
              items: [
                { xtype: "textfield", fieldLabel: "ID Pengguna", name: "IDPENGGUNA", width: 250, fieldCls: "fieldinput", readOnly: false },
                { xtype: "textfield", fieldLabel: "Jabatan Ttd", name: "JABATANTTD", width: 250, fieldCls: "fieldlock", readOnly: true, value: "KUASA DIREKSI" },
                { xtype: "textfield", fieldLabel: "Nama Ttd", name: "NAMATTD", width: 250, fieldCls: "fieldinput", readOnly: false },
                { xtype: "textfield", fieldLabel: "Kota Ttd", name: "KOTATTD", width: 250, fieldCls: "fieldinput", readOnly: false },
                { xtype: "datefield", fieldLabel: "Tanggal TTD", name: "TANGGALTTD", format: "Y-m-d", labelWidth: 90, width: 200, fieldCls: "fieldinput", readOnly: false },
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
        { xtype: "button", text: "Save", pid: "btsave", icon: vconfig.getstyle + "icon/save.ico", tooltip: "Save data", handler: "btsave_click" },
        "-",
        "->",
      ],
      // other options....
    },
  ],
  listeners: {
    show: "FRMsync_doc_sa_header_load",
    hide: "FRMsync_doc_sa_header_close",
  },
});
