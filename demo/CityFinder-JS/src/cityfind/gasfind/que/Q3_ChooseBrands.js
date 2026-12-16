// JavaScript port of cityfind/gasfind/que/Q3_ChooseBrands.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { DPHreader } from "../../../spa/dph/DPHreader.js";
import { Question } from "../../../spa/question/Question.js";

/**
 * Title:        CityFinder (SPA Demo Applet)
 *
 * Description:  Q3_ChooseBrands is a question class, which implements Question
 *               interface.  It holds the following question:<br><br>
 *
 *               Choose Brands.                               <br>
 *               1) Chevron                                   <br>
 *               2) Exxon                                     <br>
 *               2) Shell                                     <br>
 *               2) Texaco                                    <br>
 *
 *
 *
 *
 * @toDo:  1. Coding should be independent from the brand names such as chevron,
 *            shell, and others because different city has different brands.  <br><br>
 *
 *         2. For the next time, we should have a general question package that has
 *            all different question and answers Interfaces, which provide basic structure
 *            and functionalities.  So, each Question class can simply implements them.
 *
 *
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.1
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */
export class Q3_ChooseBrands extends Question {
  /** Decision Factor for the question */
  static DF = "Brand";
  static QUESTION = "3/4 Choose Brands:";
  static ID = 3;
  static CHEVRON = 1;
  static EXXON = 2;
  static SHELL = 3;
  static TEXACO = 4;
  static CHEVRON_STR = "Chevron";
  static EXXON_STR = "Exxon";
  static SHELL_STR = "Shell";
  static TEXACO_STR = "Texaco";
  static options = [this.CHEVRON_STR, this.EXXON_STR, this.SHELL_STR, this.TEXACO_STR];
  isUserResponded = false;
  isChevron = false;
  isExxon = false;
  isShell = false;
  isTexaco = false;
  /** returns ID */
  getID() { return Q3_ChooseBrands.ID; }
  setIsChevron(value) { this.isChevron = value; }
  setIsExxon(value) { this.isExxon = value; }
  setIsShell(value) { this.isShell = value; }
  setIsTexaco(value) { this.isTexaco = value; }
  setUserChoice(ids) {
    Q3_ChooseBrands.options.forEach((name, i) => this['setIs'+name](ids.includes(i+1)));
    this.isUserResponded = ids.length > 0;
  }
  applyChoices() {
    const oldShopList = this.dp.getShopListCopy(), answers = [];
    this.dp.resetShopList();
    Q3_ChooseBrands.options.forEach((brand, i) => {
      if (!this['is'+brand]) return;
      this.dp.addToShopList(this.gasSAXManager.findBrandShops(brand, oldShopList));
      answers.push(String(i+1));
    });
    return answers;
  }
  /** Based on the user answer, processes the business data, sets the User
   *  DPH (Decision Process History), and sets the next question. */
  doAction() {
    if (this.isUserResponded) this.dp.addAnswersToDPH(this.getID(), this.applyChoices());
    this.setNextQuestion();
  }
  /** Based on the user saved DPH, this method performs automatic actions. */
  doAutoAction() {
    const ids = DPHreader.getInstance().readAnswers(this.dp.getUserDPH(), this.getID()).map(Number);
    if (!ids.length || ids.some(id => !Q3_ChooseBrands.options[id-1])) throw Error('Missing brand');
    this.setUserChoice(ids);
    this.applyChoices();
    this.setNextQuestion();
  }
  /** Set the next question. */
  setNextQuestion() {
    const status = this.dp.constructor.QueStatus;
    this.dp.setNextQuestion(this.isUserResponded ? status.Q4_PRICE_OR_DISTANCE : status.Q3_CHOOSE_BRANDS);
  }
  toString() { return 'Q3_ChooseBrands (DF: Brand): finds the user preferred brands.'; }
}
