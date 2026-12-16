// JavaScript port of cityfind/gui/gasfind/que/panel/QP2_AskBrand.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { QuestionPanel } from "../../../QuestionPanel.js";

/**
 * Title:        QP2_AskBrand
 *
 * Description:  QP2_AskBrand is the Panel class to display the Second question class
 *               that asks a user the following question: "Do you prefer particular brand?".
 *
 *
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.1
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */
export class QP2_AskBrand extends QuestionPanel {
  title = "선호하는 브랜드가 있나요?";
  description = "브랜드를 지정하면 해당 주유소만 비교합니다.";
  options = [["네, 직접 고르겠습니다", "다음 단계에서 하나 이상 선택"], ["아니요, 모두 비교할게요", "브랜드 선택을 건너뜁니다"]];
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
