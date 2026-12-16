// JavaScript port of cityfind/gasfind/sax/GasXMLTag.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { ShopXMLTag } from "../../../spa/sax/ShopXMLTag.js";

/**
 * Title:        GasXMLTag
 * 
 * Description:  GasXMLTag contains the gas-station XML tag information (tag name and key)
 *               for the GasSAXReader to read the XML data.  By utilizing this class,
 *               the GasSAXReader can identify a gas-station XML tags 
 *               during its reading process.
 * 
 * Copyright:    Copyright (c) 2001-2004 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.5
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */
export class GasXMLTag extends ShopXMLTag {
  /** constant for a XML tag Id. Gas Brand tag */
  static TAG_BRAND = 10;
  /** constant for a XML tag Id. Unlead tag */
  static TAG_UNLEAD = 11;
  /** constant for a XML tag Id. Plus unlead tag */
  static TAG_PLUS_UNLEAD = 12;
  /** constant for a XML tag Id. Premium unlead tag */
  static TAG_PREMIUM_UNLEAD = 13;
  /** constant for a XML tag Id. Diesel tag. */
  static TAG_DIESEL = 14;
  /** Name of the tag-brand. */
  static NAME_TAG_BRAND = "brand";
  /** Name of the tag-unlead. */
  static NAME_TAG_UNLEAD = "unlead";
  /** Name of the tag-plus-unlead. */
  static NAME_TAG_PLUS_UNLEAD = "plus-unlead";
  /** Name of the tag-premium-unlead. */
  static NAME_TAG_PREMIUM_UNLEAD = "premium-unlead";
  /** Name of the tag-diesel. */
  static NAME_TAG_DIESEL = "diesel";
  static names = [...ShopXMLTag.names,'brand','unlead','plus-unlead','premium-unlead','diesel'];
  /** Returns the name of xml tag. */
  static getTagName(id) { return super.getTagName(id); }
  /** Returns the Id of the XML tag node. */
  static getTagId(name) { return super.getTagId(name); }
}
