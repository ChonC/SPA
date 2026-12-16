// JavaScript port of cityfind/gasfind/sax/GasSAXManager.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { GasXMLTag } from "./GasXMLTag.js";
import { GasTask } from "./GasTask.js";
import { ShopSAXManager } from "../../../spa/sax/ShopSAXManager.js";
import { GasSAXParser } from "./GasSAXParser.js";

/**
 * <p>Title:        CityFinder (SPA Demo Applet)</p> *
 * <p><b>
 * Description:</b> GasSAXManager provides
 *                  the following search methods to find the gas stations
 *                  from the XML data-source based on the each Decision Factor.<br>
 *
 *                  findBrandStore(DF: brandName): finds all the stations with the Brand.<br>
 *                  findStoreHasGas(DF: Type of Gas): finds all the stations have the Type of gas.<br>
 *                  sortLowestGas(DF: price): sort the gas stations list from the lowest
 *                                            gas price to highest. <br>
 *                  sortShortestDistance(DF: distance): sort the gas stations list from the nearest one
 *                                                      to the farthest one. </p>
 *
 *                  This class extends 'spa.sax.ShopSAXManager' class and
 *                  shows how to extend and utilize the 'spa' package and its classes.
 *
 * <p><b>
 * Idea:</b>        As you see in this class, it is quite simple because the
 *                  super class (ShopSAXManager), which provides all the SPA
 *                  functionalities.  This class just simply provides the
 *                  instructions for the super class methods to do the work.
 *                  Because of its simplicity, we might be able to further develop
 *                  encapsulate all the complexities.  So, a simple XML instruction
 *                  would define each SPA module characteristic to perform
 *                  many different SPA processes.</p> 
 *                  
 *                  <p>
 *                  This XML instruction capability would bring new
 *                  possibilities.  Since XML is easy to develop and manage by
 *                  using a GUI window, a non-programmer might be able to develop
 *                  the SPA XML instruction by using the GUI.  Even a non programmer
 *                  might be able to program SPA application by simply using
 *                  the GUI windows.   </p>
 *					<p>
 *                  Moreover, there are several advantages using a SAX parser.  
 *                  It do not have to store the whole XML data in a local memory,
 *                  so a small computing device can use it.  Also, it can handle unlimited data, and 
 *                  can be in a use real-time data discovery application.  
 *                  </p>
 *
 * <p>
 * TODO             1. For the networking application, it needs to implement the Thread-runnerable,
 *                  wait(), and notify() for validating the network xml-parsing process.<br>
 *                  2. In the 'endOfDocument()' method, it should use java-thread to notify 
 *                   the finish process event to the called class.</p> 
 * 
 * <p>Copyright:    Copyright (c) 2001-2002 Chon Chung.</p>
 * <p>@author       Chon Chung</p>
 * <p>@version      Demo 0.5</p>
 * 
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 *
 */
export class GasSAXManager extends ShopSAXManager {

  /** Constructor, it calls the super.constructor to initialize its
   *  instance.
   *
   *
   * @param _xmlSource  the XML data file source.
   * @param _shopNode    The main business entity XML node. i.e. '<store/>'
   */
  constructor(xmlSource, shopNode = GasXMLTag.NAME_TAG_STORE, process = null) {
    super(xmlSource);
    this.process = process;
    this.setTask(new GasTask(), shopNode);
    this.gasSAXParser = new GasSAXParser(null, xmlSource, this.task);
    this.readXML_data();
  }
  /** Resets this class instance with the given XML data-source.  This method
   *  is used to conduct a new search from the given new XML data-source.
   *
   * @param xmlSource  the XML data file source.
   * @param shopNode    The main business entity XML node. i.e. '<store/>' */
  reset(xmlSource, shopNode = GasXMLTag.NAME_TAG_STORE) {
    this.resetForNewSearch(xmlSource, shopNode);
    this.gasSAXParser.reset(null, xmlSource);
    this.task.reset();
    this.readXML_data();
  }
  /** Finds all the stores that sell the given gas type.
   *
   *  Implementation detail: First, by calling the super.entityHasElement() method, it sets the
   *  the search terms (Finds all the elements that have the tagetNode(gas-type)),
   *  then activates readXML_data(), which calls GasSAXParser's inherited read() method.
   *  During the reading,
   *  the SAX-parser finds the shops, those match with the search terms,
   *  and stores their id to the  shopList.
   *
   *  For example, when the parser find the gas-station
   *  IDs, it stores them to the shopList.
   *
   * @param gasType   The name of gas type. i.e. 'unlead'
   * @return    	  A string array of gas-station IDs.
   */
  findShopHasGas(gasType, ids = null) {
    this.entityHasNode(gasType, ids);
    this.readXML_data();
    return this.task.shopList.slice();
  }
  /** Finds stores with a certain brand. ex) Chevron, Exxon, Shell, or Texaco */
  findBrandShops(brandName, ids = null) {
    this.entityHasNodeWithValue('brand', brandName, ids);
    this.readXML_data();
    return this.task.shopList.slice();
  }
  /** Sorts the gas stations lists from the lowest gas price 
   *  to the highest price. */
  sortLowestGas(gasType, ids = null) {
    this.entitySort(gasType, true, ids);
    this.readXML_data();
    return this.getShopList_idValuesArray();
  }
  /** Finds and sorts gas stations lists from the shortest distance to the longest one. */
  sortShortestDistance(ids = null) { return this.sortLowestGas('distance', ids); }
  getShopList_idValuesArray() { return this.task.shopList_IdValues.map(v => String(v.getId())); }
  /** Extract the shop information from the XML source. */
  getGasShopInfo(shopId) {
    this.task.gasShopInfo = null;
    this.entityInfo(shopId);
    this.readXML_data();
    return this.task.gasShopInfo?.toString() ?? '';
  }
  /** Extract the shops' information from the XML source. 
   *
   * @param _shopIdList        shop-id-list to get the each shopElememt information
   * @return ShopElement[]  	Returns ShopElement[] or null */
  getShopListInfo(ids) { return super.getShopListInfo(ids); }
  /**
   *  Activate a gasSAXParser to read the business XML data from
   *  the specified file location.
   *  */
  readXML_data() { this.gasSAXParser.read(); }
}
