// JavaScript port of cityfind/gasfind/que/Q2_AskBrand.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { DPHreader } from "../../../spa/dph/DPHreader.js";
import { Question } from "../../../spa/question/Question.js";

/**
 * Title:        CityFinder (SPA Demo Application)
 *
 * Description:  Q2_AskBrand is a question class that implements Question interface.
 *               It has the following question:<br><br>
 *
 *               Do you prefer particular brand?          <br>
 *               1) Yes                                   <br>
 *               2) No                                    <br>
 *
 * Copyright:    Copyright (c) 2001-2002 Chon D. Chung.
 * @author       Chon D. Chung
 * @version      Demo 0.1
 * 
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */
export class Q2_AskBrand extends Question {
  /** Decision Factor for the question */
  static DF = "Brand";
  static QUESTION = "2/4 Do you prefer particular brand (such as Texaco) ?";
  static ID = 2;
  static YES = 1;
  static NO = 2;
  static YES_STR = "Yes";
  static NO_STR = "No";
  userChoice = 1;
  /** returns ID */
  getID() { return this.constructor.ID; }
  getUserChoice() { return this.userChoice; }
  setUserChoice(choice) {
    if (!this.constructor.options[choice-1]) throw Error('Invalid choice');
    this.userChoice = Number(choice);
  }
  /** Based on the user answer, processes the business data, set the User
   *  DIH (Decision Interactive History), and set the next question. */
  doAction() {
    this.applyChoice();
    this.dp.addAnswerToDPH(this.getID(), this.userChoice);
    this.setNextQuestion();
  }
  /** Based on the user saved DIH, this method performs automatic actions. */
  doAutoAction() {
    const reader = DPHreader.getInstance();
    this.setUserChoice(reader.readAnswer(this.dp.getUserDPH(), this.getID()));
    this.applyChoice();
    this.setNextQuestion();
  }
  toString() { return this.constructor.name + ' (DF: ' + this.constructor.DF + ')'; }

  static options = [this.YES_STR, this.NO_STR];
  applyChoice() { /* User preference determines the branch; no XML search yet. */ }
  /** Set the next question. */
  setNextQuestion() {
    const status = this.dp.constructor.QueStatus;
    this.dp.setNextQuestion(this.userChoice === Q2_AskBrand.YES ? status.Q3_CHOOSE_BRANDS : status.Q4_PRICE_OR_DISTANCE);
  }
}
