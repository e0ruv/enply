'use strict';

/*
 * ENPLY desktop bridge
 * -----------------------------------------------------------------------------
 * The window loads the ordinary ENPLY web page, so it needs nothing from this
 * file to work. All it adds is a read-only note that the page is running inside
 * the desktop app, which the page may use later (for example to hide a
 * "add to Home Screen" hint or to offer a keyboard shortcut list).
 *
 * Only plain values cross the bridge: no Node, no file system, no window access.
 */

const { contextBridge } = require('electron');

const info = Object.freeze({
  isDesktop: true,
  platform: process.platform
});

try {
  contextBridge.exposeInMainWorld('enplyDesktop', info);
} catch {
  /* a page that cannot take the bridge still runs as the plain web site */
}
