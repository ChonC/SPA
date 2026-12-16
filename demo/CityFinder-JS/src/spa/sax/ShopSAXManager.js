// JavaScript port of spa/sax/ShopSAXManager.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { ShopSAX_Command } from "./ShopSAX_Command.js";

/**
 * Title:        ShopSAXManager<br/>
 *
 * Description:  ShopSAXManager provides search methods 
 *               to find business shops, which met the user decision-answer-choice, from
 *               a XML data file.  This is the class you can plug in 
 *               the specific handling functions of your search functions. <br/><br/>
 *               
 *               
 * Implementation detail:
 *               When a CityFinder mobile application
 *               requests a search task, the device would sends its current GPS 
 *               location to a remote server.
 *               Based on the GPS location, the remote server system
 *               queries data of all the nearby available shops from a database, 
 *               and caches the data in an XML format in its (remote server's) local memory. 
 *               The remote server
 *               then informs CityFinder the availability of the XML data.  
 *               By using this class, 
 *               the CityFinder searches all appropriate business shops from 
 *               the remote target data file, and only stores their ID numbers 
 *               in a local memory (to save memory space in a mobile computer).
 *               The CityFinder continues to use the previous ID list to refine a search and
 *               narrows down the list.<br/><br/>
 * 
 *               This class call a ShopSAXParser for reading 
 *               an XML data source.  In addition to the original SAX methods, 
 *               this class provides additional, refined SPA-specific methods 
 *               to search, compare, and select business entity information from 
 *               an XML data source.<br/><br/>     
 *
 *				 <p>
 *               Moreover, there are several advantages using a SAX parser.  
 *               It does not have to store the whole XML data in a local memory,
 *               so a small computing device can use it.  Also, it can handle unlimited data, and 
 *               can be used in a real-time data discovery application.  
 *               </p>
 *
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.1
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */
export class ShopSAXManager {

  /** Constructor.   
   * @Param _xmlSource the XML source file location.
   * @Param _shopNode the main shop entity XML tag name.  "<store>"*/
  constructor(xmlSource) { this.xmlSource = xmlSource; }
  setTask(task, shopNode) {
    this.task = task;
    this.task.shopMainNode = shopNode;
    this.entityTotalShops();
  }
  /** Resets this class instance with a different XML data source.  This method
   *  is used to conduct a new search from a different XML data source.
   * */
  resetForNewSearch(xmlSource, shopNode) {
    this.xmlSource = xmlSource;
    this.task.resetForNewSearch(shopNode);
    this.entityTotalShops();
  }
  /** Resets this properties to their default values for the next search from the same XML data source.
   *
   *  Note: It does not reset selectedShopList because it searches from the last searched list.
   *  If you want do fresh-search, use resetForFreshSearch() method.
   **/
  resetForNextSearch() { this.task.resetForNextSearch(); }
  /** Resets this properties to their default values for the fresh new search from the same XML data source.
   *  It also reset selectedShopList (last searched list).
   **/
  resetForFreshSearch() { this.task.resetForFreshSearch(); }
  getShopList() { return this.task.shopList; }
  getXmlSource() { return this.xmlSource; }
  getSelectedShopList() { return this.task.selectedShopList; }
  getFindCriteria() { return this.task.findCriteria; }
  getShopNode() { return this.task.shopMainNode; }
  getCurrentID() { return this.task.currentID; }
  getTargetNode() { return this.task.targetNode; }
  getTargetValue() { return this.task.targetValue; }
  getValueType() { return this.task.valueType; }
  getMatchingCriteria() { return this.task.matchingCriteria; }
  getTotalEntity() { return this.task.totalEntity; }
  getEntityIndex() { return this.task.entityIndex; }
  getTargetIndex() { return this.task.targetIndex; }
  isFindLowest() { return this.task.b_FindLowest; }
  isTargetEntity() { return this.task.b_TargetEntity; }
  isTargetNode() { return this.task.b_TargetNode; }
  isUseShopList() { return this.task.b_UsingLastShopList; }
  getShopListValues() { return this.task.shopList_IdValues; }
  prepare(command, ids = null) {
    this.resetForFreshSearch();
    this.task.findCriteria = command;
    this.task.selectedShopList = ids;
    this.task.b_UsingLastShopList = ids !== null;
  }
  /**
   * <p>
   * Finds the total number of shop-elements from the XML data file.
   *
   * Implementation detail: It sets the "ShopTask.findCriteria" property value to indicate the
   * current task, which is finding the total number of shop ('store') elements from a XML data.
   * <p>
   * A Search method (give a search term/direction).</p>
   * <p>
   *
   * Implementation detail:
   * First, Sub class (GasSAXManager) method calls a ShopSAXManager search method
   * to set the search terms.  Then the sub-class-method calls readXML() method
   * to start XML file reading process to find the Shops.
   *
   *
   * <p><b>
   * Check the 'gasfind.sax.GasSAXManager' class's methods for the
   * usage examples.</p>
   *
   * @see gasfind.sax.GasSAXManager
   */
  entityTotalShops() { this.prepare(ShopSAX_Command.C_FIND_TOTAL); }
  /**
   * It reads the given entity (element) information from the XML data source.<br><br>
   *
   * A search method(give a search term/direction).
   */
  entityInfo(id) { this.prepare(ShopSAX_Command.C_FIND_INFO); this.task.targetValue = String(id); }
  /**
   * From the given elements ID list, search/read the each elements properties' information from the XML data source.
   * Stores them as ShopElement[], and put into the ShopSAXManager.shopList.
   *
   * A search method(give a search term/direction).
   */
  entityListInfo(ids) { this.prepare(ShopSAX_Command.C_FIND_SHOPLIST_INFO, ids); }
  /** Get Shop-Element of the List, and their properties' information. 
   *  Given the stores' ID list, it should return ShopElement objects, which have
   *  the store contact information such as name, address, phone number,
   *  and etc.  This method should be used to present the stores' contact
   *  information to a user.  It should further implement the
   *  'entityListInfo()' method for ease of use.
   *
   * @param _storeIdList        store-id-list to get the each shopElememt information
   * @return ShopElement[]  	Returns ShopElement[] or null
   *
   * TODO test this method ***************************************************************************************
   *  */
  getShopListInfo(ids) {
    this.entityListInfo(ids);
    this.readXML_data();
    return this.getShopList().slice();
  }
  /**
   * Finds all the elements that have the tagetNode.<br><br>
   *
   *
   * A search method(give a search term/direction).
   *
   * For example, by using this method, we should be able to find all the Gas-stations,
   * which has '<diesel>' gas.
   *
   * @Param targetNode the target XML node for searching
   */
  entityHasNode(node, ids = null) {
    this.prepare(ShopSAX_Command.C_FIND_ELEMENT, ids);
    this.task.targetNode = node;
  }
  /**
   * Set the class parameters to find the elements
   * that have the element node with the specified target-Value.<br><br>
   *
   * A search method(give a search term/direction).<br><br>
   *
   * For example, by using this method, we should be able to find all the Gas-stations,
   * which have <brand> tag value equal to "Texaco".<br><br>
   *
   * @Param targetNode the target XML node for searching
   * @Param targetValue the value to match
   */
  entityHasNodeWithValue(node, value, type = null, match = ShopSAX_Command.C_VALUE_EXACT, ids = null) {
    if (Array.isArray(type)) { ids = type; type = null; }
    this.prepare(ShopSAX_Command.C_FIND_ELEMENT_VALUE, ids);
    Object.assign(this.task, {targetNode:node, targetValue:value, valueType:type, matchingCriteria:match});
  }
  /**
   * Set the Task properties to find the all elements
   * that have the item, and sort the elements based on the item value.
   * The elements' list will be either ascending or descending order based
   * on the 'findLowest' parameter value.<br><br>
   *
   *
   * A search method(give a search term/direction).<br><br>
   *
   * Implementation detail: when the SAX parser reached the end of document, the 'endDocument()' method
   * will be invoked and the method will initiate the sorting process to sort the
   * elements' list based on the item value.<br><br>
   *
   * i.e. By using this method, we should be able to find a list of
   * all the Gas-stations, and sort them from the lowest to highest gas prices.
   *
   * @param item 			the elements' target item
   * @param b_FindLowest 	indicates to sort the elements' list from the lowest value.
   */
  entitySort(item, lowest, ids = null) {
    this.prepare(ShopSAX_Command.C_FIND_SORTED, ids);
    this.task.targetNode = item;
    this.task.b_FindLowest = lowest;
  }
  fatalError(error) { throw error; }
  /**
   *TODO Must override this method in a sub class.
   *
   *  Activate a SAXParser class to read a XML data.
   *  */
  readXML_data() { throw new Error('Override readXML_data() in a subclass.'); }
}
