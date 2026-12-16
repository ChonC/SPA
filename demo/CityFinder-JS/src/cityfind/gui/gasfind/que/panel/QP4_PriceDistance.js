// JavaScript port of cityfind/gui/gasfind/que/panel/QP4_PriceDistance.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { QuestionPanel } from "../../../QuestionPanel.js";

/**
 * Title:        QP4_PriceDistance
 *
 * Description:  QP4_PriceDistance is a Panel class to display the Fourth question
 *               that asks a user the following question: 
 *               
 *               "The last, which one is more important?   Price or distance".
 *
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.1
 * 
 * 
 * <p>          License: Lesser General Public License (LGPL)</p> */
export class QP4_PriceDistance extends QuestionPanel {
  title = "무엇을 우선할까요?";
  description = "선택한 기준으로 두 도시의 검색 결과를 정렬합니다.";
  options = [["낮은 가격", "연료 가격이 낮은 순서"], ["가까운 거리", "기준 위치에서 가까운 순서"]];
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
