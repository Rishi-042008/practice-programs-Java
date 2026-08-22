/**
 * SIDSS - Main Entry Point
 * Student Intelligence & Decision Support System
 */

function doGet(e) {
  var page = (e && e.parameter && e.parameter.page) ? e.parameter.page : 'login';
  var template;
  if (page === 'app') {
    template = HtmlService.createTemplateFromFile('Index');
  } else {
    template = HtmlService.createTemplateFromFile('Login');
  }
  return template.evaluate()
    .setTitle('SIDSS - College ERP')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function getAppUrl() {
  return ScriptApp.getService().getUrl();
}
