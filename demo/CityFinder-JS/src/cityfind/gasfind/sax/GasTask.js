// JavaScript port of cityfind/gasfind/sax/GasTask.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { ShopTask } from "../../../spa/sax/ShopTask.js";

/*
 * Gas SAX task class.  GasSAXManager uses this to set the task and 
 * pass this to GasSAXParser to perform SAX XML data reading task.  
 * Then, GasSAXParser stores the result-data into this, and 
 * returns this to GasSAXManager. 
 * 
 * @author       Chon Chung
 * 
 */
export class GasTask extends ShopTask {

  constructor() { super(); this.reset(); }
  reset() { this.lastShopList = null; this.theCurrentTagId = 0; this.gasShopInfo = null; }
  /**
   * For debugging only.
   */
  toString() { return super.toString(); }
}
