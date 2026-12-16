// JavaScript port of spa/dph/DPHwriter.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { DPH_tag } from "./DPH_tag.js";

/**
 * <p>Title: DPHwriter </p>
 * <p>Description: DPHwriter provides methods to write/record the DPH
 *                 (Decision Process History) as an XML format. </p>
 * 
 *
 * <p>Copyright: Copyright (c) 2001-2004 Chon Chung.</p>
 * @author Chon Chung
 * @version Demo 0.7
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */
export class DPHwriter {
  static CLOSING_TAG = "\n</dph>";
  /** Returns the new DPH (Decision Process History) file as an XML format. */
  static newDPH(id) {
    return '<dph id="' + id + '">' + this.CLOSING_TAG;
  }
  /** Adds the current user's answer to the DPH (Decision Process History) file
   *  as an XML format.  This saved DPH can be used for the one-click
   *  auto-processing.*/
  static addAnswer(userDPH, questionId, answer) {
    const q = DPH_tag.QUESTION_TAG;
    return userDPH.slice(0, -this.CLOSING_TAG.length) +
      '\n<' + q + ' id="' + questionId + '">' + answer + '</' + q + '>' + this.CLOSING_TAG;
  }
  /** Adds multiple answers to the DPH (Decision Process History) file.
   *  When the question has more than one answer, this method is used.*/
  static addAnswers(userDPH, questionId, answers) {
    const a = DPH_tag.ANSWER_TAG;
    return this.addAnswer(userDPH, questionId, '\n' +
      answers.map(value => '\t<' + a + '>' + value + '</' + a + '>\n').join(''));
  }
}
