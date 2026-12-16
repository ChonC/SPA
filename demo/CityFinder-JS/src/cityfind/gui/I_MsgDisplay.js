// JavaScript port of cityfind/gui/I_MsgDisplay.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.


/**
 * Title:        CityFinder (SPA Demo Applet)
 * Description:  Displays error massages on the screen.
 *
 * Copyright:    Copyright (c) 2001-2003 Chon D. Chung.
 * @author       Chon D. Chung
 * @version      Demo 0.6
 */
export class I_MsgDisplay {

  constructor(element) { this.element = element; }
  /** Prints out the error message on the screen. */
  printError(msg) { this.element.textContent = msg; }
  /** Prints the appending message on the screen. */
  appendText(text) { this.element.append(document.createTextNode(text)); }
}
