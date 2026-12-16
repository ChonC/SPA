// JavaScript port of cityfind/gasfind/que/Q4_PriceDistance.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { DPHreader } from "../../../spa/dph/DPHreader.js";
import { Question } from "../../../spa/question/Question.js";
import { DecisionProcess } from "../../../spa/DecisionProcess.js";
import { Q1_GasType } from "./Q1_GasType.js";

/**
 * Title:        CityFinder (SPA Demo Applet)
 *
 * Description:  Q4_PriceDistance is a question class, which implements Question
 *               interface.  It holds the following question:<br><br>
 *
 *               4/4 The last, which one is more important?           <br>
 *               1) Price                                             <br>
 *               2) Distance                                          <br>
 *
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.1
 * 
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */
export class Q4_PriceDistance extends Question {
  /** Decision Factors for the question */
  static DF = "Distance and Price";
  static QUESTION = "4/4 The last question, which one is more important?";
  static ID = 4;
  static PRICE = 1;
  static DISTANCE = 2;
  static PRICE_STR = "Price";
  static DISTANCE_STR = "Distance";
  userChoice = 1;
  /** returns ID */
  getID() { return this.constructor.ID; }
  getUserChoice() { return this.userChoice; }
  setUserChoice(choice) {
    if (!this.constructor.options[choice-1]) throw Error('Invalid choice');
    this.userChoice = Number(choice);
  }
  /** Based on the user choice, process the business data, sets the User
   *  DPH, and sets the next question. */
  doAction() {
    this.applyChoice();
    this.dp.addAnswerToDPH(this.getID(), this.userChoice);
    this.setNextQuestion();
  }
  /** Based on the user saved DPH, this method performs appropriate actions. */
  doAutoAction() {
    const reader = DPHreader.getInstance();
    this.setUserChoice(reader.readAnswer(this.dp.getUserDPH(), this.getID()));
    this.applyChoice();
    this.setNextQuestion();
  }
  toString() { return this.constructor.name + ' (DF: ' + this.constructor.DF + ')'; }

  static options = [this.PRICE_STR, this.DISTANCE_STR];
  applyChoice() {
    const ids = this.dp.getShopListCopy();
    const fuel = DPHreader.getInstance().readAnswer(this.dp.getUserDPH(), Q1_GasType.ID);
    const tag = new Q1_GasType(this.gasSAXManager).getGasType(fuel);
    this.dp.setShopList(this.userChoice === Q4_PriceDistance.PRICE
      ? this.gasSAXManager.sortLowestGas(tag, ids)
      : this.gasSAXManager.sortShortestDistance(ids));
    this.dp.setSorted(true);
  }
  /** Sets the next question. */
  setNextQuestion() { this.dp.setTaskStatus(DecisionProcess.TASK_DONE); }
}
