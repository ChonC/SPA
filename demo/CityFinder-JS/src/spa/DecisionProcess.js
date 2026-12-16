// JavaScript port of spa/DecisionProcess.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { DPHwriter } from "./dph/DPHwriter.js";

/**
 * Title:        DecisionProcess
 *
 * <p>Description:  DecisionProcess ask a user decision-questions and get answers,
 *                  and record the processes for automation. This class provides 
 *                  functions for record Decision Processes for automation. </P>
 *                  
 *                  After we developed the Decision Questions, we logically place them 
 *                  in this DecisionProcess class. The DecisionProcess class should be able 
 *                  to interact with a user to collect his/her decision processes 
 *                  by presenting the questions and collecting answers in a logical manner. 
 *                  By extending the super classes, we can develop the DecisionProcess classes.
 *
 * Note:            To support sub-classes' static methods, DecisionProcess should not
 *                  be an Interface.
 *
 *
 * Copyright:    Copyright (c) 2001-2004 Chon Chung.
 * @author Chon Chung
 * @version Demo 0.7
 * 
 * 
 * <p>          License: Lesser General Public License (LGPL)</p> */
export class DecisionProcess {
  /** Task status Constant.  Indicates the SPA decision task is in progressing. */
  static TASK_IN_PROGRESSING = 1;
  /** Task status Constant.  Indicates the SPA decision task has been completed. */
  static TASK_DONE = 2;
  /** Default constructor. */
  constructor() {
    // Note: it is the first presentation day of this application (Dec/09/2001) at Houston Java Users Group (www.hjug.org).
    // I did not have the communication skill to do a presentation at the time, but I could demo a program.  That is how it start...
    this.id_DP = "DecisionProcess::demo-0.7::12-9-2001";
    this.userDPH = DPHwriter.newDPH(this.id_DP);
    this.resetForAuto();
  }
  /** Reset this class properties values for the one-click auto search. */
  resetForAuto() {
    this.taskStatus = DecisionProcess.TASK_IN_PROGRESSING;
    this.sorted = this.isLastQuestion = false;
    this.maxShopListSize = 10;
    this.resetShopList();
  }
  setNextQuestion(question) { this.refNextQuestion = question; }
  /**
   * Abstract method. To dictate the implementation of getNextQuestion() method in a sub classes.
   **/
  getNextQuestion() { throw new Error("Override getNextQuestion()"); }
  setTaskStatus(status) { this.taskStatus = status; }
  getTaskStatus() { return this.taskStatus; }
  setShopList(newList) { this.shopListArr = newList.slice(); }
  resetShopList() { this.shopListArr = []; }
  /** Add a new shop-entities list to the existing list.
   *  @toDo: need to improve the combining two arrays procedures //******************************************************
   **/
  addToShopList(newList) { this.shopListArr.push(...newList); }
  /** Returns a duplicated copy of the ShopList[] */
  getShopListCopy() { return this.shopListArr.slice(); }
  /** Returns an array of ShopElement array objects, which have shops' contact information */
  getShopListInfo() { throw new Error("Override getShopListInfo()"); }
  /** Returns the size of the ShopElement List. */
  getSizeOfShopList() { return this.shopListArr.length; }
  /** Checks whether the ShopList has elements or not. */
  isShopListEmpty() { return !this.getSizeOfShopList(); }
  /**
   * @note: not used method.  Ignore it.//************************************************************************************
   * @toDo: check and delete this method
   *  Execute a decision Interaction process. */
  executeDP() { /* Reserved in the Java demo. */ }
  /** Checks the current shopList that if it has been sorted. 
   *  Since a SAX XML parser reads a file from the beginning to end,
   *  we need to sort the current shopList[] array in ascending order
   *  to read the XML file from the beginning.*/
  isSorted() { return this.sorted; }
  setSorted(condition) { this.sorted = condition; }
  /**
   *  Check the final ShopList condition.
   *
   *  Before presenting the final ShopList to a client, we should check the list
   *  condition.  The store list should be either sorted or be small enough
   *  for a person to be able to summarize it.  If the ShopList is too big or unsorted,
   *  it will not provide any meaningful information to a user.
   *
   *  If the final ShopList fails to meet the conditions, we should do more Decision processes.
   *
   *  @toDo: If more than one shop-entities have the same values, the current sorting method does not
   *         handle this condition properly.  Need to complete the sort-rank property in the ShopElement class. //***
   *  @todo  if (shopList = 0) return false; should check the size of shopList
   */
  isQualified() { return this.sorted || this.getSizeOfShopList() <= this.maxShopListSize; }
  toString() { return 'DecisionProcess (' + this.id_DP + '): records Decision process.'; }
  /** Add the current user answers to the user DPH (Decision Process History) file
   *  as an XML format.  The saved DPH would be used for one-click automation.*/
  addAnswerToDPH(questionId, answer) {
    this.userDPH = DPHwriter.addAnswer(this.userDPH, questionId, answer);
  }
  /** Add multiple answers to the DPH (Decision Process History) file.
   *  When the question has more than one answer, this method would be used.*/
  addAnswersToDPH(questionId, answers) {
    this.userDPH = DPHwriter.addAnswers(this.userDPH, questionId, answers);
  }
  /** Returns the User Decision Process History. */
  getUserDPH() { return this.userDPH; }
  /** Returns the Shop information. */
  getShopInfo(shopId) { throw new Error("Override getShopInfo()"); }
  /** Prints the shopList to the console-Screen. For TESTING ONLY!!! */
  printShopList(id = this.id_DP) { console.log(id, this.shopListArr); }
}
