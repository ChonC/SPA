// JavaScript port of spa/ShopElement.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.


/**
 * Title:        CityFinder (SPA Demo Applet)
 * 
 * Description:  ShopElement is a Value Object class to store a shop entity information. 
 *               such as the business contact information. 
 *               It is used by the ShopSAXManager.  When the ShopSAXManager 
 *               reads the near-by business stores XML information, and
 *               finds the business entities that meet
 *               the current searching criteria, the ShopSAXManager creates
 *               this class instances to store the shop entities' information.  
 *               So, they can be displayed on the user's computer screen.
 *               That is why this class has the exact same properties 
 *               as the entity in a XML data source in order to store
 *               the entity information.<br/><br/>               
 *     
 *               
 * @see cityfind.gasfind.GasElement
 *
 * Copyright:    Copyright (c) 2001-2004 Chon D. Chung.
 * @author Chon D. Chung
 * @version Demo 0.1
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */
export class ShopElement {

  name; id; address; phone; distance; latitude; longitude; x; y;
  /** 
   * Set the shop element's value from the xml element's content.
   *
   * @see cityfind.gasfind.GasElement for more information. */
  setElementValue(xmlTagId, value) { throw new Error("Override setElementValue()"); }
  /** Sets the ID. */
  setId(id) { this.id = id; }
  /** This method returns the stored shop entity information as in a readable String format. */
  toString() {
    return 'Store name: ' + this.name + '\n Address: ' + this.address +
      '\n Phone: ' + this.phone + '\n Distance: ' + this.distance + ' miles\n';
  }
}
