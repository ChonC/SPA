// JavaScript port of spa/dph/DPHreader.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { DPH_tag } from "./DPH_tag.js";
import { ShopSAXParser } from "../sax/ShopSAXParser.js";

/**
 * <p>Title: DPHreader </p>
 * <p>Description: DPHreader is the SAX parser class that provides methods to read
 *                 the user's saved decision processes from a XML file.
 *
 *                 After the first interaction with a user, an SPA application saves
 *                 the user's Decision Processes history (DPH) as an XML file.  This
 *                 class provides methods to read the file, so the SPA
 *                 application can perform the task again, this time automatically complete the job.</p>
 *
 * @todo 			I could not encapsulate the whole XML reading process in
 *        			the BizSAXReader class search method, so I had to extends it to a sub-class.  
 *        			But, I am able to do the encapsulation of the reading process in this "DPHreader" class.  
 *                  Why? Find the differences and fix it.
 *        			1. It might be the small local DPH XML file size: which might cause errors if it
 *        			   reads a large file from a distant remote server.
 *                  2. Or the SAX Parser. 
 *
 * <p>Copyright: Copyright (c) 2001-2004 Chon Chung.</p>
 * @author Chon Chung
 * @version Demo 0.7
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */
export class DPHreader {

  static getInstance() { return this.INSTANCE ??= new DPHreader(); }
  /**
   * Private constructor to enforce a Singleton instance.
   */
  constructor() { this.resetParams(); }
  /** Resets the properties with their default values */
  resetParams() {
    this.questionNum = null;
    this.isTargetQuestion = this.bAnswer = this.mutiAnswers = false;
    this.ansNum = -1;
    this.ansNumList = [];
  }
  /** Getter for ansNum.  Returns ansNum */
  getAnsNum() { return this.ansNum; }
  /** Returns the size of AnsNumsList */
  getAnsNumsSize() { return this.ansNumList.length; }
  /** Returns the element of AnsNumsList */
  getAnsNumsElement(index) { return Number(this.ansNumList[index]); }
  /** Reads the saved answer for the question.  This method is used when there
   *  is only one answer for the question*/
  readAnswer(xml_DPH, que) {
    this.resetParams();
    this.questionNum = String(que);
    this.readXMLInputString(xml_DPH);
    return String(this.ansNum);
  }
  /** Reads the saved multiple answers for the question.  This method is used
   *  when there are more than one answer for the question.*/
  readAnswers(xml_DPH, que) {
    this.resetParams();
    this.mutiAnswers = true;
    this.questionNum = String(que);
    this.readXMLInputString(xml_DPH);
    return this.ansNumList.slice();
  }
  /**
   * Activates the SAX parser to read the user DPH XML information from the input string.
   *
   * @param xml_DPH     the DPH XML String
   */
  readXMLInputString(xmlString) { ShopSAXParser.parse(xmlString, this); }
  /**
   * SAX parser built in method. Receives an event at the beginning of the each tag element.
   * If the XML tag is a question ID and it is the question we are looking for,
   * this method changes the value of "isTargetQuestion" to notify the characters()
   * methods to collect the answer.
   */
  startElement(uri, localName, qName, atts) {
    if (qName === DPH_tag.QUESTION_TAG) this.isTargetQuestion = this.questionNum === atts.id;
    if (qName === DPH_tag.ANSWER_TAG) this.bAnswer = true;
    this.buffer = '';
  }
  /**
   * SAX parser built in method. Receives an event at the beginning of each tag value.
   * This method collects the answer values of the current target question.
   */
  characters(ch, start=0, length=ch.length) {
    if (this.isTargetQuestion) this.buffer += ch.slice(start, start + length);
  }
  /**
   * SAX parser built in method. Receive an event at the end of the each tag element.
   * When it reaches the end of the </question> tag, it resets the "isTargetQuestion"
   * values to the default value for a next search.
   */
  endElement(uri, localName, qName) {
    if (this.isTargetQuestion && this.mutiAnswers && this.bAnswer && qName === DPH_tag.ANSWER_TAG)
      this.ansNumList.push(this.buffer.trim());
    if (qName === DPH_tag.QUESTION_TAG) {
      if (this.isTargetQuestion && !this.mutiAnswers) this.ansNum = Number(this.buffer.trim());
      this.isTargetQuestion = false;
    }
    if (qName === DPH_tag.ANSWER_TAG) this.bAnswer = false;
  }
  fatalError(error) { throw error; }
}
