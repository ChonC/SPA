// JavaScript port of cityfind/gui/gasfind/que/panel/QP3_ChooseBrands.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { QuestionPanel } from "../../../QuestionPanel.js";

/**
 * Title:        CityFinder (SPA Demo Applet)
 *
 * Description:  QP3_ChooseBrands is a Panel class to display the third question class
 *               that asks a user the following: "Choose Brands".
 *
 * @todo:        Bug, Seems the question 1 result disappears: review doAction() ***********************************************************************
 *
 * Copyright:    Copyright (c) 2001-2002 Chon D. Chung.
 * @author       Chon D. Chung
 * @version      Demo 0.1
 * 
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 *
 */
export class QP3_ChooseBrands extends QuestionPanel {
  title = "어느 브랜드를 찾을까요?";
  description = "원하는 브랜드를 하나 이상 선택하세요.";
  options = [["Chevron", ""], ["Exxon", ""], ["Shell", ""], ["Texaco", ""]];
  /** returns ID */
  getID() { return this.que.getID(); }
  /** Based on the user answer, process the business lits data, set the User
   *  DIH (Decision Interactive History), and set the next question. */
  doAction() { this.que.doAction(); }
  /** Based on the user saved DIH, this method performs appropriate actions. */
  doAutoAction() { this.que.doAutoAction(); }
  setNextQuestion(que) {
    if (que) super.setNextQuestion(que);
    else this.que.setNextQuestion();
  }
  /** For the user selected answer event. */
  itemStateChanged(value) { this.que.setUserChoice(value); }
  toString() { return this.que.toString(); }
}
