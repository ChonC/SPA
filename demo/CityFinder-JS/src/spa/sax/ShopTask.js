// JavaScript port of spa/sax/ShopTask.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { Sort } from "../util/Sort.js";
import { ShopSAX_Command } from "./ShopSAX_Command.js";

/**
 * Shop SAX task class.  ShopSAXManager uses this to set the task and 
 * pass this to ShopSAXParser to perform SAX XML data reading task.  Then, ShopSAXParser stores the result-data into this, and 
 * returns this to ShopSAXManager. 
 * 
 * @author Chon Chung
 *
 */
export class ShopTask {

  constructor() { this.resetForNewSearch('store'); }
  /** Resets this properties to conduct a new search from a different XML data source. . 
   * */
  resetForNewSearch(shopNode) {
    this.shopMainNode = shopNode;
    this.totalEntity = 0;
    this.resetForFreshSearch();
  }
  /** Resets this properties to their default values for the next search from the same XML data source.
   *
   **/
  resetForNextSearch() {
    this.findCriteria = ShopSAX_Command.C_FIND_NOTHING;
    this.shopList = [];
    this.currentID = this.targetNode = this.targetValue = this.valueType = null;
    this.targetIndex = this.entityIndex = 0;
    this.b_TargetEntity = this.b_TargetNode = this.b_UsingLastShopList = false;
    this.matchingCriteria = ShopSAX_Command.C_VALUE_NULL;
    this.b_FindLowest = true;
    this.shopList_IdValues = [];
  }
  /** Resets this properties to their default values for the fresh new search from the same XML data source.
   *  It also reset selectedShopList (last searched list).
   **/
  resetForFreshSearch() {
    this.selectedShopList = null;
    this.resetForNextSearch();
  }
  /**
   * Sorts the ShopList Vector.
   *
   * TODO  1. sort the array from the highest value to the lowest.
   *       2. Status: under construction: requires further implementation.
   *
   */
  sortShopListValues() {
    Sort.sortVector(this.shopList_IdValues);
    if (!this.b_FindLowest) this.shopList_IdValues.reverse();
  }
  /** Inserts the matching entity's ID to the 'shopList'.  When the search methods
   * find a matching business entity from the target data source of
   * a remote Web server, the search method stores the ID of
   * the business entity to the 'shopList' by using this method. */
  addEntityToShopList(id) { this.shopList.push(id); }
  toString() { return JSON.stringify(this); }
}
