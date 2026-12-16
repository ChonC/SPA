// JavaScript port of cityfind/gasfind/GasDecisionProcess.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { DPHwriter } from "../../spa/dph/DPHwriter.js";
import { DecisionProcess } from "../../spa/DecisionProcess.js";
import { Sort } from "../../spa/util/Sort.js";
import { GasXMLTag } from "./sax/GasXMLTag.js";
import { GasSAXManager } from "./sax/GasSAXManager.js";
import { Q1_GasType } from "./que/Q1_GasType.js";
import { Q2_AskBrand } from "./que/Q2_AskBrand.js";
import { Q3_ChooseBrands } from "./que/Q3_ChooseBrands.js";
import { Q4_PriceDistance } from "./que/Q4_PriceDistance.js";
import { QP1_GasType } from "../gui/gasfind/que/panel/QP1_GasType.js";
import { QP2_AskBrand } from "../gui/gasfind/que/panel/QP2_AskBrand.js";
import { QP3_ChooseBrands } from "../gui/gasfind/que/panel/QP3_ChooseBrands.js";
import { QP4_PriceDistance } from "../gui/gasfind/que/panel/QP4_PriceDistance.js";

/**
 *<p>
 *Title: GasDecisionProcess
 *
 *<p>Description:  GasDecisionProcess is a SPA-DecisionProcess class 
 *	to find Gas-stations near the user location.  This class provides 
 *	functions for recording a Gas-stations-search Decision-Processes 
 *  for one-click automation.<br/><br/>
 *                
 *	This class displays 4 decision questions and asks a user his/her decision choices.
 *	It extends the super DecisionProcess class, which provides the framework and 
 *	base functions.
 *<p>
 *	The task to find the best gas stations has
 *	4 decision factors (DFs): gas type, gas-company-brand, price, and distance.  
 *	This provides 4 questions for the each decision factor (DF).
 *	Based on his/her decision choices, it presents 
 *	the matching gas stations list as a result, and records 
 *	the user's decisions for the one-click automation.
 *
 *<p>Copyright: Copyright (c) 2001-2013 Chon Chung.
 *<p>@author	Chon Chung
 *<p>@version	Demo 0.7
 *
 *
 * <p>          License: Lesser General Public License (LGPL)
 * 
 * TODO	This class might need to handle concurrent requests, 
 * 		therefore it should store each user request task (GasTask instance)
 *  	in a session like HashMap or ThreadLocal. 
 */
export class GasDecisionProcess extends DecisionProcess {

  static QueStatus = Object.freeze({Q1_GAS_TYPE:1, Q2_ASK_BRAND:2, Q3_CHOOSE_BRANDS:3, Q4_PRICE_OR_DISTANCE:4});
  /** the main entity node of business XML data. i.e. <store> */
  static ELEMENT_MAIN_NODE = GasXMLTag.NAME_TAG_STORE;
  /**
   * Constructor
   *
   * @param xmlSource  the XML data file source.*/
  constructor(xmlSource, version = '0.7') {
    super();
    this.id_GDP = 'GasDecisionProcess::demo-' + version + '::12-9-2001';
    this.userDPH = DPHwriter.newDPH(this.id_GDP);
    this.maxShopListSize = 5;
    this.nextQuestion = GasDecisionProcess.QueStatus.Q1_GAS_TYPE;
    this.gasSAXManager = new GasSAXManager(xmlSource, GasDecisionProcess.ELEMENT_MAIN_NODE, this);
  }
  /** Resets this with a different XML data source to conduct a new search with a different set of data.     *  
   *  It could be used for an automation search.
   *
   * @param xmlSource  the XML data-file source.*/
  reset(xmlSource) {
    super.resetForAuto();
    this.maxShopListSize = 5;
    this.nextQuestion = GasDecisionProcess.QueStatus.Q1_GAS_TYPE;
    this.gasSAXManager.reset(xmlSource, GasDecisionProcess.ELEMENT_MAIN_NODE);
  }
  /** Sets the next question. */
  setNextQuestion(next) { this.nextQuestion = next; }
  /** Returns the next question reference.  The Decision Question are logically placed in this method.  */
  getNextQuestion() {
    const type = [Q1_GasType,Q2_AskBrand,Q3_ChooseBrands,Q4_PriceDistance][this.nextQuestion-1];
    return new type(this.gasSAXManager);
  }
  /** Returns the next question panel for the Java Web Start Demo
   *  application.  This method is for the Demo application only.
   *
   *  TODO For a real application, we should have a generic question panel
   *  that is able to dynamically display the each question with a different layout.
   */
  getNextPanelQuestion() {
    const panel = [QP1_GasType,QP2_AskBrand,QP3_ChooseBrands,QP4_PriceDistance][this.nextQuestion-1];
    return new panel(this.getNextQuestion());
  }
  /** Returns the gas-station contact information (id, address, phone, distance, etc) as a String */
  getShopInfo(storeId) { return this.gasSAXManager.getGasShopInfo(storeId); }
  /** Returns an array of ShopElement[], which contains name,
   *  id, address, phone, distance, and other stop contact information. The ShopElement[] is
   *  usually used for displaying the stores' contact information on the screen.
   *
   * @return ShopElement[]  	Returns ShopElement[] or null */
  getShopListInfo() {
    // Since a SAX XML parser reads a file from the beginning to end,
    // we need to sort the current shopList array in ascending order to read the XML file.
    const ids = this.getShopListCopy();
    if (this.isSorted()) Sort.sortArray(ids);
    const rows = this.gasSAXManager.getShopListInfo(ids);
    const byID = new Map(rows.map(shop => [shop.id, shop]));
    return this.shopListArr.map(id => byID.get(id));
  }
  /**
   *  Checks the final data-set condition.
   *
   *  The data-set should be either sorted or be less than a certain
   *  size for a person, so he can comprehend it.
   *
   *  If the final data-set fails to meet the condition, we should do additional interactive processes.
   *
   *  TODO: If more than one shop-entities have the same values, find a way to display them.
   */
  isQualified() { return super.isQualified(); }
  /** Returns the description of this SPA process as a String. */
  toString() { return 'GasDecision Process SPA(' + this.id_GDP + '): finds the gas-stations based on your decision choices.'; }
  /** For testing, prints the shopList to the outPut-Screen. */
  printShopList() { super.printShopList(this.id_GDP); }
}
