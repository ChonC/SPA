// JavaScript port of spa/sax/ShopXMLTag.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.


/**
 * Title:        ShopXMLTag
 * Description:  ShopXMLTag provides the Shop-XML-tag information for ShopSAXParser class
 *               to read a XML data file.  By using this class,
 *               the ShopSAXManager can identify the shop XML tags 
 *               during its reading process. <br/><br/>
 *
 *               This is the super class that provides the structural foundation 
 *               for its subclasses.
 *
 * Copyright:    Copyright (c) 2001-2004 Chon Chung.
 *
 * @author       Chon Chung
 * @version      Demo 0.5
 *
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */
export class ShopXMLTag {
  /** Unknown tag-Id. */
  static TAG_ID_UNKNOWN = -1;
  /** Store(Shop) tag-Id. */
  static TAG_ID_STORE = 0;
  /** Name tag-Id. */
  static TAG_ID_NAME = 1;
  /** ID tag-Id. */
  static TAG_ID_ID = 2;
  /** Phone tag-Id. */
  static TAG_ID_PHONE = 3;
  /** Address tag-Id. */
  static TAG_ID_ADDRESS = 4;
  /** Distance tag-Id. */
  static TAG_ID_DISTANCE = 5;
  /** latitude tag-Id. */
  static TAG_ID_LATITUDE = 6;
  /** longitude tag-Id. */
  static TAG_ID_LONGITUDE = 7;
  /** X location tag-Id. */
  static TAG_ID_X = 8;
  /** Y location tag-Id. */
  static TAG_ID_Y = 9;
  /** Name of the tag-unknown. */
  static NAME_TAG_UNKNOWN = "unknown";
  /** Name of the tag-store. */
  static NAME_TAG_STORE = "store";
  /** Name of the tag-name. */
  static NAME_TAG_NAME = "name";
  /** Name of the tag-id. */
  static NAME_TAG_ID = "id";
  /** Name of the tag-phone. */
  static NAME_TAG_PHONE = "phone";
  /** Name of the tag-address. */
  static NAME_TAG_ADDRESS = "address";
  /** Name of the tag-distance. */
  static NAME_TAG_DISTANCE = "distance";
  /** Name of the tag-latitude. */
  static NAME_TAG_LATITUDE = "latitude";
  /** Name of the tag-longitude. */
  static NAME_TAG_LONGITUDE = "longitude";
  /** Name of the tag-x. */
  static NAME_TAG_X = "x";
  /** Name of the tag-y. */
  static NAME_TAG_Y = "y";
  static names = ['store','name','id','phone','address','distance','latitude','longitude','x','y'];
  /** Returns the name of the selected XML tag element.*/
  static getTagName(id) { return this.names[id] ?? this.NAME_TAG_UNKNOWN; }
  /** Returns the Id of the XML tag node state.*/
  static getTagId(name) { return this.names.indexOf(name); }
}
