// JavaScript port of spa/util/TimeTool.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.


/**
* TimeTool utility. */
export class TimeTool {

  /** Return the current time in "MMM dd,yyyy HH:mm:ss" format. */
  static getCurrentTime() { return new Date().toLocaleString(); }
  setStartTime() { this.startTime = performance.now(); }
  setFinishTime() { this.finishTime = performance.now(); }
  /** Returns the elapsed(finishTime - startTime) time in this format("mm:ss:SSS") */
  getElapsedTime() {
    const ms = Math.floor(this.finishTime-this.startTime);
    return new Date(ms).toISOString().slice(14,23).replace('.',':');
  }
  static main() { console.log(this.getCurrentTime()); }
}
