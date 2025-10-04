Ext.onReady(function () {
  Ext.Loader.setConfig({ enabled: true });
  Ext.Loader.setPath("COMP", "components");
  Ext.Loader.setPath("APP_PATH", "APP");
  Ext.Loader.setPath("Ext.ux", "js/ux");
  Ext.define("servicePath", {
    singleton: true,
    servicepath: Ext.getWin().dom.location.href + "dummyservice/",
  });
  Ext.define("vconfig", {
    singleton: true,
    LOG: {},
    verify: {},
    setting: {},
    getstyle: Ext.getWin().dom.location.href + "style/",
    basepath: Ext.getWin().dom.location.href,
    /*service_url: 'https://develop.binjava.online/auth/',*/
    /*service_data: 'https://develop.binjava.online/dummyservice/home/module/',*/
    /*service_api: 'https://develop.binjava.online'*/
    /*
    service_url: 'http://66.42.62.29/auth/',
    service_data: 'http://66.42.62.29/front/dummyservice/home/module/',
    service_api: 'http://66.42.62.29/front/'
  */
/*
    service_main: "http://202.169.40.219:81/trial/dummyservice/home/",
    service_url: "http://202.169.40.219:81/trial/dummyservice/home/auth/",
    service_api: "http://202.169.40.219:81/trial/dummyservice/home/api/",
    service_report: "http://202.169.40.219:81/trial/dummyservice/report/api/",
    service_portal: "http://202.169.40.219:81/trial/dummyservice/portalapi/",
*/
	service_main: servicePath.servicepath + "home/",
    service_url: servicePath.servicepath + "home/auth/",
    service_api: servicePath.servicepath + "home/api/",
    service_portal: servicePath.servicepath + "portalapi/",
    service_report: servicePath.servicepath + "report/api/",

    /*
     service_main: "http://localhost/portal/dummyservice/home/",
     service_url: "http://localhost/portal/dummyservice/home/auth/",
     service_api: "http://localhost/portal/dummyservice/home/api/",
     service_report: "http://localhost/portal/dummyservice/report/api/",
     service_portal: "http://localhost/portal/dummyservice/portalapi/",
     */

    /*	
      service_main: "http://10.62.144.14/dummyservice/home/",
        service_url: "http://10.62.144.14/dummyservice/home/auth/",
        service_api: "http://10.62.144.14/dummyservice/home/api/",
    */
  });

  Ext.application({
    name: "TDK",
    appFolder: "APP",
    autoCreateViewport: "TDK.mainpage",
    requires: ["vconfig"],
    launch: function () { },
  });
});
