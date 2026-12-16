// JavaScript port of spa/sax/ShopSAX_Command.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.


/**
 * ShopSAX_Command contains Shop-Find-task commands constant fields, which are 
 * used by ShopSAXManager class and its sub-classes. 
 * 
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.1
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */
export class ShopSAX_Command {
  /** Indicates the current task is finding the total number of elements (the number of available shops). */
  static C_FIND_TOTAL = 1;
  /** Indicates the current task is finding all the elements that contain the given XML tag. */
  static C_FIND_ELEMENT = 2;
  /** Indicates the current task is finding all the elements that contain the XML tag, and its value is equal to the given value. */
  static C_FIND_ELEMENT_VALUE = 3;
  /** Indicates the current task is sorting the elements based on one of their property value. */
  static C_FIND_SORTED = 4;
  /** Indicates the current task is reading the selected element information. */
  static C_FIND_INFO = 5;
  /** Indicates the current task is reading the information of all the given shop-elements in the lists. */
  static C_FIND_SHOPLIST_INFO = 6;
  /** Indicates the current task has been completed. */
  static C_FIND_DONE = 7;
  /** initial default value. */
  static C_FIND_NOTHING = -1;
  /**   Finding the all matching elements that have the exact value. */
  static C_VALUE_EXACT = 21;
  /**   Finding all matching elements that have bigger value. */
  static C_VALUE_BIGGER = 22;
  /**   Finding all matching nodes that have equal or bigger value. */
  static C_VALUE_EQUAL_OR_BIGGER = 23;
  /**   Finding all matching nodes that have smaller value. */
  static C_VALUE_SMALLER = 24;
  /**   Finding all matching nodes that have equal or smaller value. */
  static C_VALUE_EQUAL_OR_SMALLER = 25;
  /**   initial default value. */
  static C_VALUE_NULL = -21;
  /** Returns the name of the Find command name.*/
  static getC_FineCommandName(value) { return this.nameFor('C_FIND_', value); }
  /** Returns the name of the Matching command name.*/
  static getC_MatchingCommandName(value) { return this.nameFor('C_VALUE_', value); }
  static nameFor(prefix, value) {
    const key = Object.keys(ShopSAX_Command).find(k => k.startsWith(prefix) && this[k] === value);
    return key ? key.slice(2) : 'WRONG_COMMAND';
  }
}
