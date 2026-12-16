// JavaScript port of cityfind/gasfind/sax/GasSAXParser.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { GasSAX_Command } from "./GasSAX_Command.js";
import { GasXMLTag } from "./GasXMLTag.js";
import { ShopSAXParser } from "../../../spa/sax/ShopSAXParser.js";
import { GasElement } from "../GasElement.js";

/** 
 * GasSAXParser provides tools to read a XML file, 
 * and update the GasSAXManager properties based on the XML data. 
 * 
 * 
 * By calling 'read()' method, it will start reading XML data file.  
 * During the reading, if this parser encounter a new tag node 'startElement()' will be invoked.  
 * If the parser is reading between a tag node (tag value), 'characters()' will be invoked. 
 * 
 * GasSAXManager sets the search terms 
 * (e.g. findShopHasGas() search term = Finds all the shops that have the tagetNode(gas-type = plus-unlead)), 
 * and calls GasSAXManager.readXML_data(), which calls this (GasSAXParser) class’s 
 * inherited read() method. 
 * 
 * During the reading XML data, 
 * startElement() finds the shops, those matched with the search terms, 
 * and it inserts the store id to the GasSAXManager.shopList.  And characters() method 
 * stores one of the shop’s property value (like Gas-price).  
 **/
export class GasSAXParser extends ShopSAXParser {

  /** Constructor.  
   *  @param _url        the URL for a remote XML data file location
   *  @param _xmlSource the XML source file location.
   *  @param _task  task reference*/
  constructor(url, xmlSource, task) { super(url, xmlSource, task); }
  /** Resets url and xmlSource for a new search.
   *
   *  @param _url        the URL for a remote XML data file location
   *  @Param xmlSource the XML source file location. */
  reset(url, xmlSource) { super.reset(url, xmlSource); }
  startDocument() {
    super.startDocument();
    this.t.lastShopList = this.t.shopList.slice();
  }
  /**
   * SAX parser built in method. <br>
   * Receives an event at the end of a document.
   *
   * <p><b>
   * Note:  This method can be use to notify the called-searching method to wake up from a thread sleep. </p>
   * </p>
   */
  endDocument() { super.endDocument(); }
  /**
   * SAX parser built in method. Receive a beginning of a tag element event.
   * At the beginning of reading each element(node) tag, this method will be executed.
   *
   * It finds the shops, those matched with the search terms,
   * and stores their id to the GasSAXManager.shopList.
   */
  startElement(namespaceURI, localName, qName, atts) {
    super.startElement(namespaceURI, localName, qName, atts);
    const t = this.t;
    if (!t.b_TargetEntity) return;
    if (t.findCriteria !== GasSAX_Command.C_FIND_INFO &&
        t.findCriteria !== GasSAX_Command.C_FIND_SHOPLIST_INFO) return;
    if (qName === t.shopMainNode) {
      this.current = new GasElement();
      this.current.setId(t.currentID);
      if (t.findCriteria === GasSAX_Command.C_FIND_INFO) t.gasShopInfo = this.current;
      else t.shopList.push(this.current);
    }
    t.theCurrentTagId = GasXMLTag.getTagId(qName);
  }
  /**
   * SAX parser built in method. Receives a beginning of each tag value event.
   * At each element(node) value, the SAX parser invokes this method.
   *
   * It stores one of the shop’s property value (like Gas-price).
   * Note: 1. characters() method maybe called several times in a single node element,
   *       so we have to sum the values together to get the whole value.
   *       2. do not use "if(gm.isTargetNode())" condition here, FIND_SHOPLIST_INFO task needs to store every nodes' value.
   *
   *
   */
  characters(ch, start, length) { super.characters(ch, start, length); }
  /**
   * SAX parser built in method. <br>
   * Receives an event at the end of each tag element.
   *
   * If the tag value matches with the current searching criterion, this method
   * stores the entity ID and value for the further analysis.
   *
   * Also, t reaches the end of the </store>, it resets the targetEntity property
   * value to the default value for a next search.
   *
   *
   * @status: under development
   * @Todo 1. (matchingCriteria != VALUE_EXACT ) needs implementation
   *       2. There is a Java SAX Bug, which calls endElement() twice at the last "<y>" tag.
   *	   	  Find what cause the bug.
   *
   * @param namespaceURI
   * @param localName
   * @param qName
   * @throws SAXException
   */
  endElement(namespaceURI, localName, qName) {
    const text = this.charValue.trim();
    if (this.current && text && this.currentTagName === qName)
      this.current.setElementValue(this.t.theCurrentTagId, text);
    if (qName === this.t.shopMainNode) this.current = null;
    super.endElement(namespaceURI, localName, qName);
  }
}
