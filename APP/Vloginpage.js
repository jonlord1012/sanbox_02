Ext.define("TDK.Vloginpage", {
  extend: "Ext.form.Panel",
  alias: "widget.Vloginpage",
  reference: "Vloginpage",
  layout: {
    type: "hbox",
    pack: "start",
    align: "stretch",
  },
  border: false,
  bodyPadding: 5,
  items: [
    { xtype: "tbspacer", flex: 1 },
    {
      width: 800,
      frame: false,
      border: false,
      layout: "vbox",
      items: [
        {
          xtype: "panel",
          margin: "10 0 10 0",
          layout: "center",
          border: false,
          frame: false,
          items: [
            {
              xtype: "container",
              layout: "hbox",
              items: [
                {
                  xtype: "image",
                  src: vconfig.basepath + "style/logo/pemi.png",
                  height: 209 * 0.18,
                  width: 417 * 0.18,
                },
                {
                  xtype: "container",
                  layout: "vbox",
                  items: [
                    {
                      xtype: "label",
                      margin: "-10 0 0 3",
                      style: "color: #757575; font-weight: bold; font-size: 26px;font-family:Arial Black;font-weight: bold;",
                      html: "YAZAKI",
                    },
                    {
                      xtype: "label",
                      margin: "0 0 0 3",
                      style: "color: #757575; font-weight: bold; font-size: 10px",
                      html: "PT. EDS MANUFACTURING INDONESIA",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          width: 800,
          height: 400,
          html: ['<video controls width="800" >', "<source src=" + vconfig.basepath + 'video/sample.mp4 type="video/mp4"></source>', "</video>"],
        },
      ],
    },
    { xtype: "tbspacer", flex: 1 },
    {
      width: 300,
      items: false,
      border: false,
      layout: "center",
      items: [
        {
          title: "Login Application",
          frame: false,
          height: 200,
          bodyPadding: 10,
          items: [
            {
              xtype: "textfield",
              name: "UserLogin",
              fieldLabel: "User Login",
              allowBlank: false,
              labelAlign: "left",
              emptyText: "user Login",
            },
            {
              xtype: "textfield",
              name: "UserPassword",
              fieldLabel: "Password",
              allowBlank: false,
              labelAlign: "left",
              emptyText: "password",
              inputType: "password",
            },
          ],

          buttons: [{ text: "Login", pid: "btlogin" }],
        },
      ],
    },
    { xtype: "tbspacer", width: "2%" },
  ],
});
