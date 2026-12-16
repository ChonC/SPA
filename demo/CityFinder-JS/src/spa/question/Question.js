// JavaScript port of spa/question/Question.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.


/**
 * Title:        CityFinder (SPA Demo Applet)
 * Description:  Question is used for the questioning-processes for collecting decisions.
 *               To collect decisions, we create a series of questions to ask a user 
 *               by implementing this Question Interface. 
 *
 *
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author Chon Chung
 * @version Demo 0.1
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */
export class Question {
  /** Identification number. */
  static ID = -1;
  /** Decision Factor for the question */
  static DF = "Decision Factor";
  constructor(manager) {
    this.gasSAXManager = manager;
    this.dp = manager?.process;
  }
  /** returns this Question's Identification number. */
  getID() { return this.constructor.ID; }
  /** Based on the user response to the current question, executes actions. */
  doAction() { throw new Error('Implement doAction()'); }
  /** Based on the last saved user DIH, executes actions. */
  doAutoAction() { throw new Error('Implement doAutoAction()'); }
  /** Set the next question. */
  setNextQuestion() { throw new Error('Implement setNextQuestion()'); }
}
