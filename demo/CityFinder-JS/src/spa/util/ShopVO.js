// JavaScript port of spa/util/ShopVO.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.


/**
 * <p>Title: CityFinder (SPA Demo Applet) </p>
 * <p>Description: ShopVO is a Value Object class that stores a shop-entity ID and one
 *                 of its property value in order to compare multiple entities by 
 * 				   their properties' value. When the ShopSAXReader instance received
 *                 a user request to sort the different business entities by
 *                 one of their property values, like price, the ShopSAXReader instance reads
 *                 the business entities' information from the XML data source, and
 *                 uses this class to store those entities' ID and one of their property
 *                 value for the further sorting. </p>
 *
 * <p>Copyright: Copyright (c) 2001-2004 Chon Chung.
 * @author Chon Chung
 * @version Demo 0.7
 * 
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 *
 */
export class ShopVO {

  /** default constructor.
   *  @param id     			business entity id
   *  @param propertyValue    	one of the business entity property value
   */
  constructor(id, propertyValue) {
    this.id = Number(id);
    this.propertyValue = Math.fround(propertyValue);
    this.sortRank = 0;
  }
  /** Get id.
   * @return id */
  getId() { return this.id; }
  /**
   * Set the business store id.
   * @param id    business store id
   */
  setId(id) { this.id = id; }
  /**
   * Get Property value
   * @return property value
   */
  getPropertyValue() { return this.propertyValue; }
  /**
   * Set the property value.
   * @param _propertyValue    property value
   */
  setPropertyValue(value) { this.propertyValue = Math.fround(value); }
  /**
   * Get the sorted rank.
   * @return sortRank the sorted rank in a group
   */
  getSortRank() { return this.sortRank; }
  /**
   * When we sort multiple BizVO objects, if more than one BizVO objects have
   * the same property values, we should give them the same rank value to indicate it.
   *
   * @param sortRank the sorted rank in a group
   */
  setSortRank(rank) { this.sortRank = rank; }
}
