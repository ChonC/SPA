// JavaScript port of cityfind/gui/OneClickStatusPanel.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { I_MsgDisplay } from "./I_MsgDisplay.js";

/**
 * <p>Title: CityFinder</p>
 * <p>Description: A panel to display the current one click automation process 
 *                 status. </p>
 * <p>Copyright: Copyright (c) 2002 Chon Chung</p>
 * <p>Company: </p>
 * @author Chon Chung
 * @version Demo 0.6
 */
export class OneClickStatusPanel extends I_MsgDisplay {

  constructor(parent) {
    const area = document.createElement('div');
    super(area);
    area.className = 'replay';
    this.progress = document.createElement('progress');
    this.progress.max = 100;
    this.progress.value = 0;
    parent.el('body').replaceChildren(this.progress, area);
  }
  /** Sets the TextArea text for displaying the progress status. */
  appendText(line) {
    const item = document.createElement('p');
    item.textContent = line;
    this.element.append(item);
  }
  /** Prints out error messages on the TextArea. */
  printError(msg) { super.printError(msg); }
  /** Increase the progress bar size-value. */
  increaseProgressBar(increment) { this.progress.value += increment; }
  /** Displays the final message text. */
  displayFinalText() { this.progress.value = 100; }
}
