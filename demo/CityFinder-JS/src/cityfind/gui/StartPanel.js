// JavaScript port of cityfind/gui/StartPanel.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { I_MsgDisplay } from "./I_MsgDisplay.js";

/**
 * <p>Title: CityFinder</p>
 * <p>Description: This start panel contains a start button of this application. </p>
 * <p>Copyright: Copyright (c) 2002 Chon Chung</p>
 * <p>Company: </p>
 * @author Chon Chung
 * @version Demo 0.6
 */
export class StartPanel extends I_MsgDisplay {

  constructor(parent) { super(parent.el('message')); this.parent = parent; }
  /** Returns the status text. */
  getText() { return this.element.textContent; }
  /** Enables the start Button by making it to visible. */
  enableStartButton() {
    this.parent.el('reset').disabled = false;
    this.parent.el('reset').onclick = () => this.parent.actionPerformed('Start');
  }
  /** Prints out the message String on the TextArea. */
  appendText(msg) { super.appendText(msg); }
  /** Prints out error message on the TextArea. */
  printError(msg) { super.printError(msg); }
}
