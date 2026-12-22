// Opens the GoHighLevel (LeadConnector) chat widget from any [data-open-chat] button.
document.addEventListener('click', function (e) {
  var btn = e.target.closest('[data-open-chat]');
  if (!btn) return;
  e.preventDefault();
  try {
    if (window.leadConnector && window.leadConnector.chatWidget && window.leadConnector.chatWidget.openWidget) {
      window.leadConnector.chatWidget.openWidget();
      return;
    }
  } catch (err) {}
  // Fallback: click the widget's own launcher if the API isn't ready yet.
  var host = document.querySelector('chat-widget');
  var launcher = host && host.shadowRoot && host.shadowRoot.querySelector('button, .lc_text-widget--bubble, [class*="bubble"]');
  if (launcher) { launcher.click(); return; }
  window.location.href = 'tel:+19188012322';
});
