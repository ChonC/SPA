// JavaScript port of cityfind/gasfind/GasElement.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { ShopElement } from "../../spa/ShopElement.js";
import { GasXMLTag } from "./sax/GasXMLTag.js";

/**
 * Title:        GasElement
 * Description:  GasElement is used to store a Gas Shop (station) information. 
 *               It is used by the GasSAXManager to store a gas station contact information.  
 *               When the GasSAXManager reads the near by gas stations XML information
 *               and finds the station that met the current searching criteria, 
 *               the GasSAXManager creates this GasElement instance to store the station 
 *               information.  Then the stored information can be displayed on the 
 *               user computer screen.
 *
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author Chon Chung
 * @version Demo 0.1
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */
export class GasElement extends ShopElement {

  brand; unlead; plusUnlead; premiumUnlead; diesel;
  static properties = [null,'name','id','phone','address','distance','latitude','longitude',
    'x','y','brand','unlead','plusUnlead','premiumUnlead','diesel'];
  /** Sets the gas station element's value from the XML element's content. */
  setElementValue(xmlTagId, value) {
    const prop = GasElement.properties[xmlTagId];
    if (prop) this[prop] = value;
  }
  priceFor(tag) { return this[GasElement.properties[GasXMLTag.getTagId(tag)]]; }
  /** Returns the stored Gas-station information as in a readable String format. */
  toString() {
    const lines = ['Name: '+this.name+' (id: '+this.id+')','Address: '+this.address,
      'Phone: '+this.phone,'Brand: '+this.brand,'Distance: '+this.distance+' miles'];
    for (const tag of GasXMLTag.names.slice(11)) {
      if (this.priceFor(tag)) lines.push(tag+': $ '+this.priceFor(tag));
    }
    return lines.join('\n');
  }
}
