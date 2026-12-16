// JavaScript port of cityfind/gui/gasfind/que/panel/QP1_GasType.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { QuestionPanel } from "../../../QuestionPanel.js";

/**
 * Title:        QP1_GasType
 *
 * Description:  QP1_GasType is a Panel class for displaying the question number one.<br><br>
 *
 *               First, what type of gas?           <br>
 *               1) unlead                          <br>
 *               2) plus-unlead                     <br>
 *               3) premium-unlead                  <br>
 *               4) diesel                          <br><br>
 *
 *               <b>Note:</b> QP1_GasType extends java.awt.Panel as a temporary quick 
 *               solution for this demo application.  For the real app-version, a generic 
 *               question panel should be able to dynamically display different questions 
 *               with different layouts by aggregating the question as its property. 
 *               <br><br>

 *
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.1
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 *
 */
export class QP1_GasType extends QuestionPanel {
  title = "어떤 연료가 필요한가요?";
  description = "선택한 연료를 판매하는 주유소만 찾습니다.";
  options = [["일반 휘발유", "Unleaded"], ["중급 휘발유", "Plus Unleaded"], ["고급 휘발유", "Premium Unleaded"], ["경유", "Diesel"]];
  /** returns ID */
  getID() { return this.que.getID(); }
  doAction() { this.que.doAction(); }
  /** Based on the user saved DIH, this method performs appropriate actions. */
  doAutoAction() { this.que.doAutoAction(); }
  setNextQuestion(que) {
    if (que) super.setNextQuestion(que);
    else this.que.setNextQuestion();
  }
  /** Base on the user's answer selection, set the userChoice parameter. */
  itemStateChanged(value) { this.que.setUserChoice(value); }
  toString() { return this.que.toString(); }
}
