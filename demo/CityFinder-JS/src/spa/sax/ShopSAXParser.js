// JavaScript port of spa/sax/ShopSAXParser.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { ShopVO } from "../util/ShopVO.js";
import { ShopSAX_Command } from "./ShopSAX_Command.js";

/** ShopSAXParser provides tools to read a XML file, 
 *  and update the ShopSAXManager properties based on the XML data search result.  
 *  
 *  By calling 'read()' method, it will start reading XML data file.  
 *  During the reading, if this parser encounter a new tag node 'startElement()' will be invoked.  
 *  If the parser is reading between a tag node (tag value), 'characters()' will be invoked.    
 **/
export class ShopSAXParser {

  /** Constructor.  
   *  @param _url        the URL for a remote XML data file location
   *  @Param xmlSource the XML source file location. */
  constructor(url, xmlSource, task) {
    this.t = task;
    this.reset(url, xmlSource);
  }
  /** Resets url, saxParser and xmlSource for a new search.
   *
   *  @param _url        	the URL for a remote XML data file location
   *  @Param xmlSource 	the XML source file location. */
  reset(url, xmlSource) { this.url = url; this.xmlSource = xmlSource; }
  // JS adapter for CityFinder's two trusted XML resources and its own DPH strings.
  // Only the bundled vocabulary is used. No external entities, DTDs or network I/O.
  static parse(xml, handler) {
    const stack = [];
    handler.startDocument?.();
    const tokens = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<\/([\w-]+)\s*>|<([\w-]+)([^>]*?)\s*(\/?)>|[^<]+/gy;
    let offset = 0;
    while (offset < xml.length) {
      const token = tokens.exec(xml);
      if (!token) throw Error('Invalid XML at ' + offset);
      offset = tokens.lastIndex;
      const [raw, close, open, attrs, empty] = token;
      if (open) {
        const atts = Object.create(null);
        for (const [,key,,value] of attrs.matchAll(/([\w-]+)\s*=\s*(["'])(.*?)\2/g)) atts[key]=value;
        handler.startElement('',open,open,atts);
        if (empty) handler.endElement('',open,open);
        else stack.push(open);
      } else if (close) {
        if (stack.pop() !== close) throw Error('Unbalanced XML tag ' + close);
        handler.endElement('',close,close);
      } else if (!raw.startsWith('<')) {
        const chars = raw.replace(/&amp;/g, '&');
        handler.characters(chars, 0, chars.length);
      }
    }
    if (stack.length) throw Error('Incomplete XML');
    handler.endDocument?.();
  }
  /**
   * Reads a XML file.  It reads the XML file from a remote URL server, or a local
   * directory if network connection is not available (only for demo purpose)
   */
  read() { ShopSAXParser.parse(this.xmlSource, this); }
  /**
   * SAX parser built in method. Receives an event at the beginning of the document.
   */
  startDocument() {
    this.t.entityIndex = this.t.targetIndex = 0;
    this.selected = this.t.selectedShopList == null ? null : new Set(this.t.selectedShopList);
  }
  /**
   * SAX parser built in method. <br>
   * Receives an event at the end of a document.
   *
   * <p><b>
   * Note:  This method can be use to notify the called-searching method to wake up from a thread sleep. </p>
   * </p>
   */
  endDocument() {
    const t = this.t;
    if (t.findCriteria === ShopSAX_Command.C_FIND_TOTAL) t.totalEntity = t.entityIndex;
    if (t.findCriteria === ShopSAX_Command.C_FIND_SORTED) t.sortShopListValues();
  }
  /**
   * SAX parser built in method. <br>
   * Receive an event at the beginning of the each tag element.
   * If the XML tag is the target entity ID, this method changes the values of this class properties
   * to notify other methods (such as the characters()) to collect the entity's properties information.
   *
   * @Todo need to improve speed by rearranging the if-else statements and their orders
   */
  startElement(namespaceURI, localName, qName, atts) {
    const t = this.t;
    this.currentTagName = qName;
    this.charValue = '';
    if (qName === t.shopMainNode) {
      t.currentID = atts.id;
      t.entityIndex++;
      t.b_TargetEntity = t.findCriteria === ShopSAX_Command.C_FIND_INFO
        ? t.currentID === t.targetValue : !this.selected || this.selected.has(t.currentID);
      if (t.b_TargetEntity) t.targetIndex++;
    }
    t.b_TargetNode = t.b_TargetEntity && qName === t.targetNode;
    if (t.b_TargetNode && t.findCriteria === ShopSAX_Command.C_FIND_ELEMENT)
      t.addEntityToShopList(t.currentID);
  }
  /**
   * SAX parser built in method. <br>
   * Receives an event at the beginning of each tag value.
   * If the current tag matches with the current searching criterion, this method
   * stores the characters-value, which will be used in endElement() method.
   *
   * note: do not use "if(gm.isTargetNode())" condition here, FIND_SHOPLIST_INFO task needs to store every nodes' value.
   */
  characters(ch, start, length) { this.charValue += ch.slice(start, start+length); }
  /**
   * SAX parser built in method. <br>
   * Receives an event at the end of each tag element.
   *
   * If the tag value matches with the current searching criterion, this method
   * stores the entity ID and value for the further analysis.
   *
   * Also, if it reaches the end of the </store>, it resets the targetEntity property
   * value to the default value for a next search.
   *
   *
   * @status: under development
   * @Todo (matchingCriteria != VALUE_EXACT ) require further development
   * @Note if(findCriteria == FIND_INFO | findCriteria == FIND_SHOPLIST_INFO)  --> should
   *       implemented in the sub-SAXParser class based on the sub package requirement.
   *
   * @param namespaceURI
   * @param localName
   * @param qName
   * @throws SAXException
   */
  endElement(namespaceURI, localName, qName) {
    const t = this.t, value = this.charValue.trim();
    if (t.b_TargetNode && t.findCriteria === ShopSAX_Command.C_FIND_ELEMENT_VALUE) {
      if (t.matchingCriteria !== ShopSAX_Command.C_VALUE_EXACT) throw Error('Only exact matches are supported.');
      if (value === t.targetValue) t.addEntityToShopList(t.currentID);
    } else if (t.b_TargetNode && t.findCriteria === ShopSAX_Command.C_FIND_SORTED) {
      t.shopList_IdValues.push(new ShopVO(t.currentID, Number(value)));
    }
    if (qName === t.shopMainNode) t.b_TargetEntity = false;
    t.b_TargetNode = false;
    this.charValue = '';
  }
}
