// JavaScript port of cityfind/gasfind/que/Q1_GasType.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { DPHreader } from "../../../spa/dph/DPHreader.js";
import { Question } from "../../../spa/question/Question.js";

/**
 * Title:        Que1
 *
 * Description:  Q1_GasType is a question class that implements Question interface.
 *               It asks a user for his choice of a gas type.
 * 
 *               After a question class collects a user choice, it instructs
 *               other classes how to search and collect information from the 
 *               remote data server.
 *
 *
 *               As you can see, this class is quiet simple because the spa-core packages
 *               already provide foundations.  Because its simplicity, it seems very possible
 *               to dynamically create this class from an XML artifact instruction.
 * 
 *               It has the following question:<br><br>
 *
 *               First, what type of gas?           <br>
 *               1) unlead                          <br>
 *               2) plus-unlead                     <br>
 *               3) premium-unlead                  <br>
 *               4) diesel                          <br><br>
 *
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.5
 * 
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 *
 */
export class Q1_GasType extends Question {
  /** Decision Factor for the question */
  static DF = "Gas Type";
  static QUESTION = "First, what type of gas?";
  static ID = 1;
  static UNLEAD = 1;
  static PLUS_UNLEAD = 2;
  static PREMIUM_UNLEAD = 3;
  static DIESEL = 4;
  static UNLEAD_STR = "unlead";
  static PLUS_UNLEAD_STR = "plus-unlead";
  static PREMIUM_UNLEAD_STR = "premium-unlead";
  static DIESEL_STR = "diesel";
  userChoice = 1;
  /** returns ID */
  getID() { return this.constructor.ID; }
  getUserChoice() { return this.userChoice; }
  setUserChoice(choice) {
    if (!this.constructor.options[choice-1]) throw Error('Invalid choice');
    this.userChoice = Number(choice);
  }
  /** Based on the user choice, process the business list data, set User
   *  DPH (Decision Process History), and set the next question.
   *  @status: under improvement
   *  @toDo: 1. if (GasInteract.isBizListEmpty()), ask a user to make another choice. */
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

  static options = [this.UNLEAD_STR, this.PLUS_UNLEAD_STR, this.PREMIUM_UNLEAD_STR, this.DIESEL_STR];
  /** Returns the product XML tag value as a string. */
  getGasType(userChoice) { return Q1_GasType.options[userChoice-1] ?? null; }
  applyChoice() {
    this.dp.setShopList(this.gasSAXManager.findShopHasGas(this.getGasType(this.userChoice)));
  }
  /** Set the next question. */
  setNextQuestion() { this.dp.setNextQuestion(this.dp.constructor.QueStatus.Q2_ASK_BRAND); }
}
