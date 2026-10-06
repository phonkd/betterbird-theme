// Load profile UI styling and use the Apple Mail style three-pane view.
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);
user_pref("mail.pane_config.dynamic", 2);
user_pref("mail.threadpane.listview", 0);
user_pref("mail.threadpane.cardsview.rowcount", 3);
// Show new folders as a plain message list, without date group headings.
user_pref("mailnews.default_view_flags", 0);
