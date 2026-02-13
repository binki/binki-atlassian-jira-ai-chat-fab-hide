// ==UserScript==
// @name binki-atlassian-jira-ai-chat-fab-hide
// @version 1.0.0
// @homepageURL https://github.com/binki/binki-atlassian-jira-ai-chat-fab-hide
// @match https://*.atlassian.net/*
// ==/UserScript==

(async () => {
  const style = document.createElement('style');
  style.textContent = `/* This is the entire container for FABs. */
  div[data-testid='layout-controller.ui.bottom-right-corner.container.styled-container'] {
    display: none;
  }
  `;
  document.head.append(style);
})();
