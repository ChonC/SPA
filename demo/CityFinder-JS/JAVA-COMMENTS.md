# 원본 Java 주석

Chon Chung의 SPA 원본에서 파일별로 추출한 주석입니다. 줄 번호는 Java 파일에 해당합니다. 현재 JavaScript 구현과 달라진 부분은 [이식 기록](PORTING.md)을 참고하세요.

<a id="file-0"></a>

## [spa/DecisionProcess.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/DecisionProcess.java)

```java

// L9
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

// L35
/** Task status Constant.  Indicates the SPA decision task is in progressing. */

// L37
/** Task status Constant.  Indicates the SPA decision task has been completed. */

// L41
/** ID of this class instance. Format = "Name::version::date" */

// L43
/** the shop's ID list, which met the current searching criterion. */

// L45
/** Indicate the SPA Task status. */

// L47
/** Reference for the next question. */

// L49
/** Indicates the current store list has been sorted based on one of the store's property value. */

// L51
/** Indicates the current question is the last question. */

// L53
/** The maximum allowable size of final shop list before report it to a user.
   *  The size should be small enough for a person to able to summarize it.
   *  However, if the shopList has been either sorted or has a numeric rank, 
   *  this 'maxShopListSize' is no longer necessary. */

// L58
/** Stores the current user Decision Process History in a XML format for the one-click auto process. */

// L62
/** Default constructor. */

// L64
//Note: it is the first presentation day of this application (Dec/09/2001) at Houston Java Users Group (www.hjug.org). I did not have the communication skill to do a presentation at the time, but I could demo a program.  That is how it start...

// L69
//DPHwriter writes a user Decision Processes History to a xml file.  

// L73
/** Reset this class properties values for the one-click auto search. */

// L84
/**
   * Abstract method. To dictate the implementation of getNextQuestion() method in a sub classes.
   **/

// L103
/** Add a new shop-entities list to the existing list.
   *  @toDo: need to improve the combining two arrays procedures //******************************************************
   **/

// L124
/** Returns a duplicated copy of the ShopList[] */

// L133
/** Returns an array of ShopElement array objects, which have shops' contact information */

// L136
/** Returns the size of the ShopElement List. */

// L141
/** Checks whether the ShopList has elements or not. */

// L146
/**
   * @note: not used method.  Ignore it.//************************************************************************************
   * @toDo: check and delete this method 
   *  Execute a decision Interaction process. */

// L151
/**  Since the store list in the xml file is in numeric sequential format by their Identification numbers,
       got to change the sorted shoplist back into the numeric sequential format before executing the
       sax-xml parser.  Then after the process is finished, we have to sort them back into the
       original sorted-format. */

// L155
//unSortedData

// L157
//*** After finish sortBack to the data.

// L158
//sortBack(OriginalList, newList);

// L161
/** Checks the current shopList that if it has been sorted. 
   *  Since a SAX XML parser reads a file from the beginning to end,
   *  we need to sort the current shopList[] array in ascending order 
   *  to read the XML file from the beginning.*/

// L174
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

// L189
//if (shopList = 0) return false;   //@todo should check the size of shopList 

// L199
/** Add the current user answers to the user DPH (Decision Process History) file
  *  as an XML format.  The saved DPH would be used for one-click automation.*/

// L205
/** Add multiple answers to the DPH (Decision Process History) file.
  *  When the question has more than one answer, this method would be used.*/

// L212
/** Returns the User Decision Process History. */

// L217
/** Returns the Shop information. */

// L220
/** Prints the shopList to the console-Screen. For TESTING ONLY!!! */

// L225
/**Prints the shopList to the console-Screen. For TESTING ONLY!!!  */

```

<a id="file-1"></a>

## [spa/ShopElement.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/ShopElement.java)

```java

// L3
/**
 * Title:        CityFinder (SPA Demo Applet)
 * 
 * Description:  ShopElement is a Value Object class to store a shop entity information. 
 *               such as the business contact information. 
 *               It is used by the ShopSAXManager.  When the ShopSAXManager 
 *               reads the near-by business stores XML information, and
 *               finds the business entities that meet
 *               the current searching criteria, the ShopSAXManager creates
 *               this class instances to store the shop entities' information.  
 *               So, they can be displayed on the user's computer screen.
 *               That is why this class has the exact same properties 
 *               as the entity in a XML data source in order to store
 *               the entity information.<br/><br/>               
 *     
 *               
 * @see cityfind.gasfind.GasElement
 *
 * Copyright:    Copyright (c) 2001-2004 Chon D. Chung.
 * @author Chon D. Chung
 * @version Demo 0.1
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */

// L30
/** shop name. */

// L32
/** shop Identification number. */

// L34
/** shop address. */

// L36
/** shop phone number. */

// L38
/** The shop GPS distance from the current user location. */

// L40
/** The latitude location value. */

// L42
/** The longitude location value. */

// L44
/** The business entity X-axis (horizontal) position on the displayed map. */

// L46
/** The business entity Y-axis (vertical) position on the displayed map.  */

// L50
/** 
   * Set the shop element's value from the xml element's content. 
   *  
   * @see cityfind.gasfind.GasElement for more information. */

// L56
/** Sets the ID. */

// L61
/** This method returns the stored shop entity information as in a readable String format. */

```

<a id="file-2"></a>

## [spa/dph/DPH_tag.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/dph/DPH_tag.java)

```java

// L3
/**
 * 
 * <p>Title: DPH_tag </p>
 * <p>Description: DPH_tag provides XML tag information for a DPH XML file. 
 *
 * <p>Copyright: Copyright (c) 2001-2004 Chon Chung.</p>
 * @author Chon Chung
 * @version Demo 0.7
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 * @author Chon Chung
 *
 */

```

<a id="file-3"></a>

## [spa/dph/DPHreader.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/dph/DPHreader.java)

```java

// L3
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

// L41
/** The question number that we are looking for.  */

// L43
/** A String of numerical ID of the Current question. */

// L45
/** Indicates that the current question should have multiple answers. */

// L47
/** The answer numbers. */

// L49
/** The answer numbers. */

// L52
/** singleton instance reference. */

// L54
/** SAX XML Parser Factory */

// L56
/** SAX XML Parser */

// L60
/** Indicates the current question is the target question. In startElement() method,
   *  this value is set to "true" if the current reading question is the target question number 
   *  that we are looking for, 
   *  so characters() method knows which answer to collect.*/

// L65
/** is the "answer" XML tag */

// L68
/**
   * Private constructor to enforce a Singleton instance.
   */

// L87
/* Creates and return the singleton instance.
   */

// L90
//if no instance is available, it calls the constructor to initialize this class

// L97
/** Resets the properties with their default values */

// L110
/** Getter for ansNum.  Returns ansNum */

// L115
/** Returns the size of AnsNumsList */

// L120
/** Returns the element of AnsNumsList */

// L125
/** Reads the saved answer for the question.  This method is used when there
   *  is only one answer for the question*/

// L135
/** Reads the saved multiple answers for the question.  This method is used
   *  when there are more than one answer for the question.*/

// L146
/**
   * Activates the SAX parser to read the user DPH XML information from the input string.
   *
   * @param xml_DPH     the DPH XML String
   */

// L165
/**
   * SAX parser built in method. Receives an event at the beginning of the each tag element.
   * If the XML tag is a question ID and it is the question we are looking for,
   * this method changes the value of "isTargetQuestion" to notify the characters()
   * methods to collect the answer.
   */

// L196
/**
   * SAX parser built in method. Receive an event at the end of the each tag element.
   * When it reaches the end of the </question> tag, it resets the "isTargetQuestion"
   * values to the default value for a next search.
   */

// L217
/**
   * SAX parser built in method. Receives an event at the beginning of each tag value.
   * This method collects the answer values of the current target question.
   */

```

<a id="file-4"></a>

## [spa/dph/DPHwriter.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/dph/DPHwriter.java)

```java

// L3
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

// L22
/** Returns the new DPH (Decision Process History) file as an XML format. */

// L27
/** Adds the current user's answer to the DPH (Decision Process History) file
  *  as an XML format.  This saved DPH can be used for the one-click
  *  auto-processing.*/

// L34
//remove the CLOSING_TAG

// L40
/** Adds multiple answers to the DPH (Decision Process History) file.
  *  When the question has more than one answer, this method is used.*/

// L46
//remove the CLOSING_TAG

```

<a id="file-5"></a>

## [spa/question/Question.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/question/Question.java)

```java

// L3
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

// L18
/** Identification number. */

// L20
/** Decision Factor for the question */

// L22
/** returns this Question's Identification number. */

// L24
/** Based on the user response to the current question, executes actions. */

// L26
/** Based on the last saved user DIH, executes actions. */

// L28
/** Set the next question. */

```

<a id="file-6"></a>

## [spa/sax/ShopSAXManager.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/sax/ShopSAXManager.java)

```java

// L18
/**
 * Title:        ShopSAXManager<br/>
 *
 * Description:  ShopSAXManager provides search methods 
 *               to find business shops, which met the user decision-answer-choice, from
 *               a XML data file.  This is the class you can plug in 
 *               the specific handling functions of your search functions. <br/><br/>
 *               
 *               
 * Implementation detail:
 *               When a CityFinder mobile application
 *               requests a search task, the device would sends its current GPS 
 *               location to a remote server.
 *               Based on the GPS location, the remote server system
 *               queries data of all the nearby available shops from a database, 
 *               and caches the data in an XML format in its (remote server's) local memory. 
 *               The remote server
 *               then informs CityFinder the availability of the XML data.  
 *               By using this class, 
 *               the CityFinder searches all appropriate business shops from 
 *               the remote target data file, and only stores their ID numbers 
 *               in a local memory (to save memory space in a mobile computer).
 *               The CityFinder continues to use the previous ID list to refine a search and
 *               narrows down the list.<br/><br/>
 * 
 *               This class call a ShopSAXParser for reading 
 *               an XML data source.  In addition to the original SAX methods, 
 *               this class provides additional, refined SPA-specific methods 
 *               to search, compare, and select business entity information from 
 *               an XML data source.<br/><br/>     
 *
 *				 <p>
 *               Moreover, there are several advantages using a SAX parser.  
 *               It does not have to store the whole XML data in a local memory,
 *               so a small computing device can use it.  Also, it can handle unlimited data, and 
 *               can be used in a real-time data discovery application.  
 *               </p>
 *
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.1
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */

// L64
/** the location of the XML shop data file (either a remote url, or local file).  */

// L70
/** Constructor.   
   * @Param _xmlSource the XML source file location.  
   * @Param _shopNode the main shop entity XML tag name.  "<store>"*/

// L75
//shopMainNode = _shopNode;      

// L84
/** Resets this class instance with a different XML data source.  This method
   *  is used to conduct a new search from a different XML data source. 
   * */

// L94
/** Resets this properties to their default values for the next search from the same XML data source.
   *  
   *  Note: It does not reset selectedShopList because it searches from the last searched list.  
   *  If you want do fresh-search, use resetForFreshSearch() method. 
   **/

// L104
/** Resets this properties to their default values for the fresh new search from the same XML data source.
   *  It also reset selectedShopList (last searched list). 
   **/

// L183
/**
   * <p>
   * Finds the total number of shop-elements from the XML data file.  
   * 
   * Implementation detail: It sets the "ShopTask.findCriteria" property value to indicate the
   * current task, which is finding the total number of shop ('store') elements from a XML data.
   * <p>
   * A Search method (give a search term/direction).</p>
   * <p>
   * 
   * Implementation detail: 
   * First, Sub class (GasSAXManager) method calls a ShopSAXManager search method 
   * to set the search terms.  Then the sub-class-method calls readXML() method 
   * to start XML file reading process to find the Shops.
   * 
   *
   * <p><b>
   * Check the 'gasfind.sax.GasSAXManager' class's methods for the
   * usage examples.</p>
   * 
   * @see gasfind.sax.GasSAXManager
   */

// L209
/**
   * It reads the given entity (element) information from the XML data source.<br><br>
   * 
   * A search method(give a search term/direction).
   */

// L219
/**
   * From the given elements ID list, search/read the each elements properties' information from the XML data source.
   * Stores them as ShopElement[], and put into the ShopSAXManager.shopList. 
   * 
   * A search method(give a search term/direction).
   */

// L232
/** Get Shop-Element of the List, and their properties' information. 
   *  Given the stores' ID list, it should return ShopElement objects, which have
   *  the store contact information such as name, address, phone number, 
   *  and etc.  This method should be used to present the stores' contact 
   *  information to a user.  It should further implement the 
   *  'entityListInfo()' method for ease of use. 
   *  
   * @param _storeIdList        store-id-list to get the each shopElememt information
   * @return ShopElement[]  	Returns ShopElement[] or null
   *  
   * TODO test this method ***************************************************************************************
   *  */

// L255
/**
   * Finds all the elements that have the tagetNode.<br><br>
   * 
   * 
   * A search method(give a search term/direction).
   *
   * For example, by using this method, we should be able to find all the Gas-stations,
   * which has '<diesel>' gas.
   *
   * @Param targetNode the target XML node for searching
   */

// L270
/**
   * Find the shops that have the target node from the given shop-elements list.<br><br>
   * A search method(give a search term/direction).<br><br>
   *
   * For example, by using this method, we should be able to find all the Gas-stations,
   * which have "diesel" gas from the given elements' list.<br><br>
   *
   * @Param _targetNode the target XML node 
   * @Param _selectedShopList previously-selected elements' list for further define search.
   */

// L290
/**
   * Set the class parameters to find the elements 
   * that have the element node with the specified target-Value.<br><br>
   *
   * A search method(give a search term/direction).<br><br>
   * 
   * For example, by using this method, we should be able to find all the Gas-stations,
   * which have <brand> tag value equal to "Texaco".<br><br>
   *
   * @Param targetNode the target XML node for searching
   * @Param targetValue the value to match
   */

// L309
/**
   * Set the class parameters to find the elements that have the element node with the targetValue
   * from the given elements list.<br><br>
   *  
   * A search method(give a search term/direction).<br><br>
   *
   * For example, by using this method, we should be able to find all the Gas-stations,
   * which have <brand> tag value equal to "Texaco" from the given elements' list.<br><br>
   *
   * @Param targetNode the target XML node for searching
   * @Param targetValue the value to match
   * @Param _selectedShopList previously-selected elements' list for further define searching.
   */

// L330
/**
   * Set this class properties to find the all the elements' list
   * that have the element node with the given value.<br><br>
   * 
   * A search method(give a search term/direction).<br><br>
   *
   * @Param targetNode 		the target XML node for searching
   * @Param targetValue 	the target value
   * @Param valueType 		indicate the type of targetValue.  i.e. String, integer, or etc.
   * @Param matchingCriteria
   * @Param _selectedShopList 		previously-selected elements' list for further define searching.
   */

// L344
//*** not for the gas finder

// L345
/* VALUE_EXACT, VALUE_EQUAL_OR_BIGGER, VALUE_EQUAL_OR_SMALLER */

// L346
//Vector should be iterator

// L349
//set the sorting properties so sax-parser can go through the XML list, and find the elements.

// L362
/**
   * Set the Task properties to find the all elements
   * that have the item, and sort the elements based on the item value.  
   * The elements' list will be either ascending or descending order based
   * on the 'findLowest' parameter value.<br><br>
   * 
   * 
   * A search method(give a search term/direction).<br><br>
   *
   * Implementation detail: when the SAX parser reached the end of document, the 'endDocument()' method
   * will be invoked and the method will initiate the sorting process to sort the
   * elements' list based on the item value.<br><br>
   *
   * i.e. By using this method, we should be able to find a list of 
   * all the Gas-stations, and sort them from the lowest to highest gas prices.
   *
    * @param item 			the elements' target item
    * @param b_FindLowest 	indicates to sort the elements' list from the lowest value.
   */

// L385
/**
   * From the given selectedShopList, set the Task class properties to find all elements
   * that have the item, and sort the elements' list based on the item value.  
   * The elements' list will be either ascending or descending order based
   * on the 'findLowest' parameter value.<br><br>
   * 
   * A search method(give a search term/direction).<br><br>
   *
   * Implementation detail: when the SAX parser reached the end of document, the 'endDocument()' method
   * will be invoked and the method will initiate the sorting process to sort the
   * elements' list based on the item value.<br><br>
   *
   * i.e. By using this method, we should be able to find a list of
   * all the Gas-stations, and sort them from the lowest to highest gas prices.
   *
   * @param item 			the elements' target item
   * @param b_FindLowest 		indicates to sort the elements' list from the lowest value.
   * @param _selectedShopList 		previously-selected elements list for further define sorting.
   */

// L425
/**
   *TODO Must override this method in a sub class.  
   *  
   *  Activate a SAXParser class to read a XML data.
   *  */

// L434
//Example: 

// L435
//gasSAXParser.read();   

```

<a id="file-7"></a>

## [spa/sax/ShopSAXParser.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/sax/ShopSAXParser.java)

```java

// L22
/** ShopSAXParser provides tools to read a XML file, 
 *  and update the ShopSAXManager properties based on the XML data search result.  
 *  
 *  By calling 'read()' method, it will start reading XML data file.  
 *  During the reading, if this parser encounter a new tag node 'startElement()' will be invoked.  
 *  If the parser is reading between a tag node (tag value), 'characters()' will be invoked.    
 **/

// L31
/** ShopSAX_Command local reference, which has commands constants for dictating SAX task. */

// L33
/** SAX Parser Factory */

// L35
/** SAX parser */

// L37
/** ShopTask reference.  */

// L38
// 

// L39
/** remote-server-xml data location url */

// L41
/** XML data file name */

// L44
/** Main Element XML tag name ('store') identifier booleans */

// L46
/** current read tag name */

// L48
/** current read tag value */

// L50
/** InputSource for XML data reading */

// L54
/** last tag id: there is a Java SAX Bug, which calls endElement() twice 
	 * at the last Tag, so it will be used to check the condition.  
	 *  TODO find what causes the bug */

// L59
/** Constructor.  
	 *  @param _url        the URL for a remote XML data file location
	 *  @Param xmlSource the XML source file location. */

// L69
//To access and set ShopSAXManager or its sub-class property  

// L75
/** Resets url, saxParser and xmlSource for a new search.
	 *
	 *  @param _url        	the URL for a remote XML data file location
	 *  @Param xmlSource 	the XML source file location. */

// L85
/**
	 * Reads a XML file.  It reads the XML file from a remote URL server, or a local
     * directory if network connection is not available (only for demo purpose)
	 */

// L92
//reads from a remote URL server

// L99
//reads from a local storage/file 

// L105
//is.setEncoding("UTF-8");  	      

// L116
/**
	 * SAX parser built in method. Receives an event at the beginning of the document.
	*/

// L123
/**
	 * SAX parser built in method. <br>
	 * Receives an event at the end of a document.
	 *
	 * <p><b>
	 * Note:  This method can be use to notify the called-searching method to wake up from a thread sleep. </p>
	 * </p>
	 */

// L135
//execute the sorting method

// L145
/**
   * SAX parser built in method. <br>
   * Receive an event at the beginning of the each tag element.
   * If the XML tag is the target entity ID, this method changes the values of this class properties 
   * to notify other methods (such as the characters()) to collect the entity's properties information.
   *
   * @Todo need to improve speed by rearranging the if-else statements and their orders
   */

// L159
//set at the each tag element

// L161
//check if it is inside <store> tag.  endElement() will check it again and reset this value.  

// L162
//inside <store> tag

// L166
//if Finding the total number of 'store', count

// L167
//if it is inside <'store'> tag, only count once  

// L172
//if it is inside <'store'> tag, only execute once (other child(store properties) tags are = false). 

// L175
//get the store id

// L177
//At the beginning of the each new <store> tag, sets the current-shop-ID

// L178
//sorting task

// L192
//indicates the task have been done.

// L193
//*** needs a better way

// L199
//<-- changed by 'endElement()' method

// L204
//End of "if(findCriteria == FIND_SORTED) and else..."

// L206
//End of the for-loop

// L207
//End of 'if (bstore)'

// L228
//to notify the 'characters(') method to collect the entity properties' values.

// L232
//to notify the 'characters()' method to collect the entity properties' values.

// L235
//to notify the 'characters()' method to collect the entity properties' values.

// L238
//End of the 'else if'

// L242
/**
   * SAX parser built in method. <br>
   * Receives an event at the beginning of each tag value.
   * If the current tag matches with the current searching criterion, this method
   * stores the characters-value, which will be used in endElement() method.
   *
   * note: do not use "if(gm.isTargetNode())" condition here, FIND_SHOPLIST_INFO task needs to store every nodes' value.  
   */

// L255
/**
   * SAX parser built in method. <br>
   * Receives an event at the end of each tag element.
   *  
   * If the tag value matches with the current searching criterion, this method
   * stores the entity ID and value for the further analysis.
   * 
   * Also, if it reaches the end of the </store>, it resets the targetEntity property
   * value to the default value for a next search.
   *
   *
   * @status: under development
   * @Todo (matchingCriteria != VALUE_EXACT ) require further development
   * @Note if(findCriteria == FIND_INFO | findCriteria == FIND_SHOPLIST_INFO)  --> should
   *       implemented in the sub-SAXParser class based on the sub package requirement.
   *       
   * @param namespaceURI
   * @param localName
   * @param qName
   * @throws SAXException
   */

// L291
//*** Under construction ***

// L292
/**
	             * TODO Implements for these conditions:
	             * if (matchingCriteria == VALUE_BIGGER )
	             * if (matchingCriteria == VALUE_EQUAL_OR_BIGGER )
	             * if (matchingCriteria == VALUE_SMALLER )
	             * if (matchingCriteria == VALUE_EQUAL_OR_SMALLER )
	             * */

// L310
//reset 

// L312
//reset at the end of each tag element

```

<a id="file-8"></a>

## [spa/sax/ShopSAX_Command.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/sax/ShopSAX_Command.java)

```java

// L3
/**
 * ShopSAX_Command contains Shop-Find-task commands constant fields, which are 
 * used by ShopSAXManager class and its sub-classes. 
 * 
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.1
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */

// L15
//Find-command constant fields:

// L16
/** Indicates the current task is finding the total number of elements (the number of available shops). */

// L18
/** Indicates the current task is finding all the elements that contain the given XML tag. */

// L20
/** Indicates the current task is finding all the elements that contain the XML tag, and its value is equal to the given value. */

// L22
/** Indicates the current task is sorting the elements based on one of their property value. */

// L24
/** Indicates the current task is reading the selected element information. */

// L26
/** Indicates the current task is reading the information of all the given shop-elements in the lists. */

// L28
/** Indicates the current task has been completed. */

// L30
/** initial default value. */

// L33
// Match-command constant fields:

// L34
/**   Finding the all matching elements that have the exact value. */

// L36
/**   Finding all matching elements that have bigger value. */

// L38
/**   Finding all matching nodes that have equal or bigger value. */

// L40
/**   Finding all matching nodes that have smaller value. */

// L42
/**   Finding all matching nodes that have equal or smaller value. */

// L44
/**   initial default value. */

// L48
/** Returns the name of the Find command name.*/

// L73
/** Returns the name of the Matching command name.*/

```

<a id="file-9"></a>

## [spa/sax/ShopTask.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/sax/ShopTask.java)

```java

// L10
/**
 * Shop SAX task class.  ShopSAXManager uses this to set the task and 
 * pass this to ShopSAXParser to perform SAX XML data reading task.  Then, ShopSAXParser stores the result-data into this, and 
 * returns this to ShopSAXManager. 
 * 
 * @author Chon Chung
 *
 */

// L20
/** Shop ArrayList Object to store all the Shops-list those meet the current search criteria. 
	   * It may collect String[id], String[id, value], or ShopElement Object. */

// L24
/** The current shop-element Id (a numerical string format). */

// L26
/** Indicates the current searching criteria. It's value can be one of the 
	   * ShopSAX_Command class's searching status value: such as FIND_ELEMENT, 
	   * FIND_ELEMENT_VALUE (ELEMENT with a specific value), or FIND_INFO...  */

// L30
/** Target value matching criteria. It can be one of 
	   *  the ShopSAX_Command class's matching status value:
	   *  VALUE_EXACT, VALUE_EQUAL_OR_BIGGER, VALUE_EQUAL_OR_SMALLER or etc. */

// L36
/** The current selected shop-elements ID lists for further searching or comparison. */

// L38
/** Indicates the main Shop Element XML node, 
	   * all the shop properties' nodes belong to this node. e.g. '<store/>' */

// L41
/** The target XML node for searching. i.e. If we are comparing all the gas stations with 
	   *  their Unread gas prices, the target node would be '<unread>'. */

// L44
/** The value that we are looking for...  For example, if you are looking
	   *  for all the gas stations with Texaco brand, the targetNode should be '<brand>',
	   *  and the targetValue should be 'Texaco'*/

// L48
/** Indicates the target value type. e.g. String, float, integer, etc. */

// L50
/** A Vector list to store shopListVO objects, which consist of an shop ID, one of
	   *  the shop's property values.  The list is usually used for a sorting task such
	   *  as finding the gas station with the lowest gas price from the Vector list.  */

// L56
/** Indicates the default searching criteria is finding the business elements
	   *  from the lowest value.  If false, the parser will find the elements
	   *  from the highest value. */

// L60
/** Indicates the current entity(Shop), which the SAX parser is currently reading, is the target entity. */

// L62
/** Indicates the current node, which the SAX parser is reading, is the target node. */

// L64
/** Indicates the current search is conducted from the previously selected 'shopList'. */

// L68
/** totalNumber of elements */

// L70
/** the index of current entity */

// L72
/** the index of target entity */

// L78
/** Resets this properties to conduct a new search from a different XML data source. . 
	   * */

// L84
//~~~~~~~~~~~~~~~~~~~

// L101
/** Resets this properties to their default values for the next search from the same XML data source.
	   *  
	   **/

// L108
//selectedShopList = Note: do not reset selectedShopList, if you want to further search from the last select list

// L123
/** Resets this properties to their default values for the fresh new search from the same XML data source.
	   *  It also reset selectedShopList (last searched list). 
	   **/

// L130
//reset for fresh next search

// L145
/**
	   * Sorts the ShopList Vector.
	   *
	   * TODO  1. sort the array from the highest value to the lowest.
	   *       2. Status: under construction: requires further implementation.
	   *
	   */

// L154
//sort the shopListValues from the the lowest value to the highest

// L157
//*** Under construction ***

// L158
/**TODO Implement this procedures to sort the list from the highest value to the lowest one*/

// L159
//throw new java.lang.UnsupportedOperationException("ShopSAXManager.sortTempShopList() not yet fully implemented for this situation."); <-- Not in JDK 1.1

// L161
//shopListValues = Sort.selectSort(shopListValues);

// L163
//*** after the sorting insert it into the shopList, and notify the DataSet that it is sorted.

// L167
/** Inserts the matching entity's ID to the 'shopList'.  When the search methods
	   * find a matching business entity from the target data source of
	   * a remote Web server, the search method stores the ID of
	   * the business entity to the 'shopList' by using this method. */

// L175
/*
	   * For debugging only. 
	   */

```

<a id="file-10"></a>

## [spa/sax/ShopXMLTag.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/sax/ShopXMLTag.java)

```java

// L3
/**
 * Title:        ShopXMLTag
 * Description:  ShopXMLTag provides the Shop-XML-tag information for ShopSAXParser class
 *               to read a XML data file.  By using this class,
 *               the ShopSAXManager can identify the shop XML tags 
 *               during its reading process. <br/><br/>
 *
 *               This is the super class that provides the structural foundation 
 *               for its subclasses.
 *
 * Copyright:    Copyright (c) 2001-2004 Chon Chung.
 *
 * @author       Chon Chung
 * @version      Demo 0.5
 *
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */

// L24
//constants for a XML tag element's id:

// L25
/** Unknown tag-Id. */

// L27
/** Store(Shop) tag-Id. */

// L29
/** Name tag-Id. */

// L31
/** ID tag-Id. */

// L33
/** Phone tag-Id. */

// L35
/** Address tag-Id. */

// L37
/** Distance tag-Id. */

// L39
/** latitude tag-Id. */

// L41
/** longitude tag-Id. */

// L43
/** X location tag-Id. */

// L45
/** Y location tag-Id. */

// L49
//constants for a XML tag element's names:

// L50
/** Name of the tag-unknown. */

// L52
/** Name of the tag-store. */

// L54
/** Name of the tag-name. */

// L56
/** Name of the tag-id. */

// L58
/** Name of the tag-phone. */

// L60
/** Name of the tag-address. */

// L62
/** Name of the tag-distance. */

// L64
/** Name of the tag-latitude. */

// L66
/** Name of the tag-longitude. */

// L68
/** Name of the tag-x. */

// L70
/** Name of the tag-y. */

// L74
/** Returns the name of the selected XML tag element.*/

// L102
/** Returns the Id of the XML tag node state.*/

```

<a id="file-11"></a>

## [spa/util/FastQSortAlgorithm.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/util/FastQSortAlgorithm.java)

```java

// L4
/*
 * I (Chon) downloaded this algorithm from a Russian web site.  It seems originally
 * written by James Gosling himself and modified by other developers.  I tested it several times,
 * and very pleased with its performance.  However, it requires further testing!
 *
 *
 * @(#)QSortAlgorithm.java	1.3   29 Feb 1996 James Gosling
 *
 * Copyright (c) 1994-1996 Sun Microsystems, Inc. All Rights Reserved.
 *
 * Permission to use, copy, modify, and distribute this software
 * and its documentation for NON-COMMERCIAL or COMMERCIAL purposes and
 * without fee is hereby granted.
 * Please refer to the file http://www.javasoft.com/copy_trademarks.html
 * for further important copyright and trademark information and to
 * http://www.javasoft.com/licensing.html for further important
 * licensing information for the Java (tm) Technology.
 *
 * SUN MAKES NO REPRESENTATIONS OR WARRANTIES ABOUT THE SUITABILITY OF
 * THE SOFTWARE, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED
 * TO THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
 * PARTICULAR PURPOSE, OR NON-INFRINGEMENT. SUN SHALL NOT BE LIABLE FOR
 * ANY DAMAGES SUFFERED BY LICENSEE AS A RESULT OF USING, MODIFYING OR
 * DISTRIBUTING THIS SOFTWARE OR ITS DERIVATIVES.
 *
 * THIS SOFTWARE IS NOT DESIGNED OR INTENDED FOR USE OR RESALE AS ON-LINE
 * CONTROL EQUIPMENT IN HAZARDOUS ENVIRONMENTS REQUIRING FAIL-SAFE
 * PERFORMANCE, SUCH AS IN THE OPERATION OF NUCLEAR FACILITIES, AIRCRAFT
 * NAVIGATION OR COMMUNICATION SYSTEMS, AIR TRAFFIC CONTROL, DIRECT LIFE
 * SUPPORT MACHINES, OR WEAPONS SYSTEMS, IN WHICH THE FAILURE OF THE
 * SOFTWARE COULD LEAD DIRECTLY TO DEATH, PERSONAL INJURY, OR SEVERE
 * PHYSICAL OR ENVIRONMENTAL DAMAGE ("HIGH RISK ACTIVITIES").  SUN
 * SPECIFICALLY DISCLAIMS ANY EXPRESS OR IMPLIED WARRANTY OF FITNESS FOR
 * HIGH RISK ACTIVITIES.
 */

// L44
/**
 * A quick sort algorithm.  Modified for the SPA project.
 *
 * @author James Gosling
 * @author Kevin A. Smith
 * @version 	@(#)QSortAlgorithm.java	1.3, 29 Feb 1996
 *
 * Quick sort algorithm extended with TriMedian and InsertionSort by Denis Ahrens
 * with all the tips from Robert Sedgewick (Algorithms in C++).
 * It uses TriMedian and InsertionSort for lists shorts than 4.
 * <fuhrmann@cs.tu-berlin.de>
 */

// L59
/** Sort method for an array, which contains stores' id.
         * @param a[]     a string array of business stores' ids  */

// L64
//InsertionSort for lists shorts than 4.

// L67
/** Sort method for a Vector, which contains multiful ShopVO objects.
         * @param _ShopList_IdValues     a Vector of ShopVO objects*/

// L75
/**
        * I (Chon) modified this method to accept a String Array of business stores' ids.
        *
        * This is a generic version of C.A.R Hoare's Quick Sort
	* algorithm.  This will handle arrays that are already
	* sorted, and arrays with duplicate keys.<BR>
	*
	* If you think of a one dimensional array as going from
	* the lowest index on the left to the highest index on the right
	* then the parameters to this function are lowest index or
	* left and highest index or right.  The first time you call
	* this function it will be with the parameters 0, a.length - 1.
	*
	* @param a	   an integer array
	* @param l	 left boundary of array partition
	* @param r	 right boundary of array partition
	*/

// L92
//***throws Exception

// L103
// Tri-Median Methode!

// L125
/** QuickSort algorithm for a Vector of ShopVO object.
        * @param shopValuesList      a Vector of ShopVO objects
	* @param left	  left boundary of array partition
	* @param right	  right boundary of array partition*/

// L133
//temp reference

// L138
// Tri-Median Methode!

// L161
/** Insertion Sort algorithm for a String Array.
	* @param a	 an String array
	* @param l	 left boundary of array partition
	* @param r	 right boundary of array partition*/

// L165
//***throws Exception

// L184
/** Insertion Sort algorithm for a Vector or ShopVO object.
        * @param shopList_IdValues      a Vector of ShopVO objects
	* @param left	  left boundary of array partition
	* @param right	  right boundary of array partition */

// L190
//loop counter

// L192
//temp reference

// L207
/** Swap method for a String Array.
	* @param a       an String array
	* @param i	 the current array element index
	* @param j	 the target array index for swap*/

// L219
/** Swap method for a Vector.
    * @param shopList_IdValues     a Vector of ShopVO objects
	* @param i	 the current array element index
	* @param j	 the target array index for swap*/

// L231
//******************************************************************************

// L232
//  Original source code

// L233
//~~~~~~~~~~~~~~~~~~~~~~~

// L234
//~~~~~~~~~~~~~~~~~~~~~~~

// L235
//

// L236
//

// L237
///*

// L238
// * @(#)QSortAlgorithm.java	1.3   29 Feb 1996 James Gosling

// L239
// *

// L240
// * Copyright (c) 1994-1996 Sun Microsystems, Inc. All Rights Reserved.

// L241
// *

// L242
// * Permission to use, copy, modify, and distribute this software

// L243
// * and its documentation for NON-COMMERCIAL or COMMERCIAL purposes and

// L244
// * without fee is hereby granted.

// L245
// * Please refer to the file http://www.javasoft.com/copy_trademarks.html

// L246
// * for further important copyright and trademark information and to

// L247
// * http://www.javasoft.com/licensing.html for further important

// L248
// * licensing information for the Java (tm) Technology.

// L249
// *

// L250
// * SUN MAKES NO REPRESENTATIONS OR WARRANTIES ABOUT THE SUITABILITY OF

// L251
// * THE SOFTWARE, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED

// L252
// * TO THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A

// L253
// * PARTICULAR PURPOSE, OR NON-INFRINGEMENT. SUN SHALL NOT BE LIABLE FOR

// L254
// * ANY DAMAGES SUFFERED BY LICENSEE AS A RESULT OF USING, MODIFYING OR

// L255
// * DISTRIBUTING THIS SOFTWARE OR ITS DERIVATIVES.

// L256
// *

// L257
// * THIS SOFTWARE IS NOT DESIGNED OR INTENDED FOR USE OR RESALE AS ON-LINE

// L258
// * CONTROL EQUIPMENT IN HAZARDOUS ENVIRONMENTS REQUIRING FAIL-SAFE

// L259
// * PERFORMANCE, SUCH AS IN THE OPERATION OF NUCLEAR FACILITIES, AIRCRAFT

// L260
// * NAVIGATION OR COMMUNICATION SYSTEMS, AIR TRAFFIC CONTROL, DIRECT LIFE

// L261
// * SUPPORT MACHINES, OR WEAPONS SYSTEMS, IN WHICH THE FAILURE OF THE

// L262
// * SOFTWARE COULD LEAD DIRECTLY TO DEATH, PERSONAL INJURY, OR SEVERE

// L263
// * PHYSICAL OR ENVIRONMENTAL DAMAGE ("HIGH RISK ACTIVITIES").  SUN

// L264
// * SPECIFICALLY DISCLAIMS ANY EXPRESS OR IMPLIED WARRANTY OF FITNESS FOR

// L265
// * HIGH RISK ACTIVITIES.

// L266
// */

// L267
//

// L268
///**

// L269
// * A quick sort demonstration algorithm

// L270
// * SortAlgorithm.java

// L271
// *

// L272
// * @author James Gosling

// L273
// * @author Kevin A. Smith

// L274
// * @version 	@(#)QSortAlgorithm.java	1.3, 29 Feb 1996

// L275
// * extended with TriMedian and InsertionSort by Denis Ahrens

// L276
// * with all the tips from Robert Sedgewick (Algorithms in C++).

// L277
// * It uses TriMedian and InsertionSort for lists shorts than 4.

// L278
// * <fuhrmann@cs.tu-berlin.de>

// L279
// */

// L280
//public class FastQSortAlgorithm extends SortAlgorithm

// L281
//{

// L282
//	/** This is a generic version of C.A.R Hoare's Quick Sort

// L283
//	* algorithm.  This will handle arrays that are already

// L284
//	* sorted, and arrays with duplicate keys.<BR>

// L285
//	*

// L286
//	* If you think of a one dimensional array as going from

// L287
//	* the lowest index on the left to the highest index on the right

// L288
//	* then the parameters to this function are lowest index or

// L289
//	* left and highest index or right.  The first time you call

// L290
//	* this function it will be with the parameters 0, a.length - 1.

// L291
//	*

// L292
//	* @param a	   an integer array

// L293
//	* @param lo0	 left boundary of array partition

// L294
//	* @param hi0	 right boundary of array partition

// L295
//	*/

// L296
//	private void QuickSort(int a[], int l, int r) throws Exception

// L297
//   {

// L298
//	int M = 4;

// L299
//	int i;

// L300
//	int j;

// L301
//	int v;

// L302
//

// L303
//	if ((r-l)>M)

// L304
//	{

// L305
//		i = (r+l)/2;

// L306
//		if (a[l]>a[i]) swap(a,l,i);	// Tri-Median Methode!

// L307
//		if (a[l]>a[r]) swap(a,l,r);

// L308
//		if (a[i]>a[r]) swap(a,i,r);

// L309
//

// L310
//		j = r-1;

// L311
//		swap(a,i,j);

// L312
//		i = l;

// L313
//		v = a[j];

// L314
//		for(;;)

// L315
//		{

// L316
//			while(a[++i]<v);

// L317
//			while(a[--j]>v);

// L318
//			if (j<i) break;

// L319
//			swap (a,i,j);

// L320
//			pause(i,j);

// L321
//                        if (stopRequested) {

// L322
//                            return;

// L323
//                        }

// L324
//		}

// L325
//		swap(a,i,r-1);

// L326
//		pause(i);

// L327
//		QuickSort(a,l,j);

// L328
//		QuickSort(a,i+1,r);

// L329
//	}

// L330
//}

// L331
//

// L332
//	private void swap(int a[], int i, int j)

// L333
//	{

// L334
//		int T;

// L335
//		T = a[i];

// L336
//		a[i] = a[j];

// L337
//		a[j] = T;

// L338
//	}

// L339
//

// L340
//	private void InsertionSort(int a[], int lo0, int hi0) throws Exception

// L341
//	{

// L342
//		int i;

// L343
//		int j;

// L344
//		int v;

// L345
//

// L346
//		for (i=lo0+1;i<=hi0;i++)

// L347
//		{

// L348
//			v = a[i];

// L349
//			j=i;

// L350
//			while ((j>lo0) && (a[j-1]>v))

// L351
//			{

// L352
//				a[j] = a[j-1];

// L353
//				pause(i,j);

// L354
//				j--;

// L355
//			}

// L356
//			a[j] = v;

// L357
//	 	}

// L358
//	}

// L359
//

// L360
//	public void sort(int a[]) throws Exception

// L361
//	{

// L362
//		QuickSort(a, 0, a.length - 1);

// L363
//		InsertionSort(a,0,a.length-1);

// L364
//		pause(-1,-1);

// L365
//	}

// L366
//}

// L367
//******************************************************************************

```

<a id="file-12"></a>

## [spa/util/ShopVO.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/util/ShopVO.java)

```java

// L3
/**
 * <p>Title: CityFinder (SPA Demo Applet) </p>
 * <p>Description: ShopVO is a Value Object class that stores a shop-entity ID and one
 *                 of its property value in order to compare multiple entities by 
 * 				   their properties' value. When the ShopSAXReader instance received
 *                 a user request to sort the different business entities by
 *                 one of their property values, like price, the ShopSAXReader instance reads
 *                 the business entities' information from the XML data source, and
 *                 uses this class to store those entities' ID and one of their property
 *                 value for the further sorting. </p>
 *
 * <p>Copyright: Copyright (c) 2001-2004 Chon Chung.
 * @author Chon Chung
 * @version Demo 0.7
 * 
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 *
 */

// L25
/** business entity ID number */

// L27
/** property value, such as price */

// L29
/** the sorting rank.  If more than one entities have the same property values,
   *  they should have the same rank value to indicate it. */

// L33
/** default constructor.
   *  @param id     			business entity id
   *  @param propertyValue    	one of the business entity property value
   */

// L42
/** Get id.
   * @return id */

// L48
/**
   * Set the business store id.
   * @param id    business store id
   */

// L56
/**
   * Set the property value.
   * @param _propertyValue    property value
   */

// L64
/**
   * Get Property value
   * @return property value
   */

// L72
/**
   * When we sort multiple BizVO objects, if more than one BizVO objects have
   * the same property values, we should give them the same rank value to indicate it.
   *
   * @param sortRank the sorted rank in a group
   */

// L82
/**
   * Get the sorted rank.
   * @return sortRank the sorted rank in a group
   */

```

<a id="file-13"></a>

## [spa/util/Sort.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/util/Sort.java)

```java

// L6
/**
 * Title:        CityFinder (SPA Demo Applet)
 *
 * Description:  Sort is a sorting class for the BizSAXReader and its sub-classes.
 *               When a BizSAXReader class needs to sort the business entities
 *               based on the one of their property value, such as find the Gas-station
 *               with the cheapest gas price, this class will be utilized for the sorting task.
 *
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.1
 * 
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */

// L23
/**
     * Sort a Vector list, which contains multiful BizVO objects.
     * 
     * 	@status: Under improvement!
     *  @todo 1. sorting-rank
     *  */

// L32
//********************************************************************************************

// L33
//***@todo

// L34
//*** ((float[])bizVec.elementAt(minIndex))[2] <-- Should store the sorting-rank,

// L35
//                                                 if more than one entities have the SAME values.

// L36
//********************************************************************************************

// L42
/**
     * Sort the array list, which contains the business stores' ID from the 
     * XML data-source.
     *
     * Since a SAX XML parser reads a XML file from the beginning to end,
     * we have to sort the bizList array (which contains the stores' ID) in
     * an ascending order in order to read the XML file from its beginning.
     */

```

<a id="file-14"></a>

## [spa/util/TimeTool.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/spa/util/TimeTool.java)

```java

// L6
/**
* TimeTool utility. */

// L12
/** Return the current time in "MMM dd,yyyy HH:mm:ss" format. */

// L24
/** Returns the elapsed(finishTime - startTime) time in this format("mm:ss:SSS") */

```

<a id="file-15"></a>

## [cityfind/CityFinder.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/CityFinder.java)

```java

// L25
/**
 *<p>
 *	Title: CityFinder: Mobile city search application demo</p>
 *
 *<p>
 *<b>Description:</b>
 *	This application lets a user find the best gas stations in Houston and Austin city 
 *	based on his/her saved SPA-decisions.
 *<p>
 *	It displays a map of Houston city downtown area, and
 *	provides 4 question panels to the user to collect his/her decisions.
 *	After the initial interactions (training), this application
 *	records and stores the user decisions for the one-click
 *	automation search.   
 *<p>
 *<b>CityFinder is powered by the SPA Algorithm.  https://github.com/chonc/spa</b>
 *<p>
 *	Note:	The 'spa' and 'cityfind.gasfind' are the core packages.
 *	The 'spa' package provides the framework. And,
 *	'cityfind.gasfind' provides a working example of
 *	how to extend and utilize the super ('spa') package.
 *	cityfind.gasfind.GasDecisionProcess and cityfind.gasfind.sax.GasSAXManager classes 
 *	are the good places to start learning about this application.
 *@see spa.*;
 *@see cityfind.gasfind.*; 
 *                 
 *                 
 *<p> 
 *TODO	1. put the network connection related methods into a separate class.
 *		2. Check the final data quality.  If the final data fail to meet the
 *		SPA data quality requirement, the application should do the more Decision processes.
 *
 *<p> 
 *Copyright:	Copyright (c) 2001-2013 Chon Chung.
 *@author		Chon Chung
 *@version		Demo 0.7
 *
 *<p>          		License: Lesser General Public License (LGPL)
 */

// L66
/** The start button click event.*/

// L68
/** The Next Question button click event.*/

// L70
/** The completion of collecting user decisions event.*/

// L72
/** the one-click automation search button Event.*/

// L76
/** A panel displays the decision question to collect a user decision choice answer. */

// L78
/** Reference of the DecisionProcess instance. */

// L80
/** Canvas to display a city map. */

// L82
/** A panel that displays the Houston city search results and 'search Austin' button. */

// L84
/** A panel displays the Austin city search progress status. */

// L86
/** The start panel that displays this application GUI. */

// L88
/** URL, Internet connection validation status. */

// L91
/** URL address of the resource files location*/

// L93
/** Houston Map name */

// L95
/** Houston gas-stations data XML file */

// L97
/** Austin Map name */

// L99
/** Austin gas-stations data XML file */

// L104
/**Constructor.  Initializes this properties, and displays
   * a starting window panel for the Houston city search.
   *
   * @param urlStr      URL address of the resource files location
   * @param houstonMap  Houston Map file name
   * @param houstonXML  Houston gas-stations information XML resource file
   * @param austinMap   Austin Map file name
   * @param austinXML   Austin gas-stations information XML resource file
   */

// L124
//for the window closing button event

// L135
/** Initializes the starting panel and its properties for the
   *  Houston search.
   */

// L145
//check the URL connection availability by validating the destination image.

// L147
//get Houston map

// L149
//if successfully got the map, loads the Houston business XML file source

// L153
/**
   * Gets the shop XML data file and initializes the SPA process for the
   * Houston city search.
   *
   * @param cityShopXML   the city gas-stations information XML file source
   */

// L162
//if network file is available

// L171
// Get the local file instead.

// L185
// Get the local file instead.

// L197
/**
   * Gets the Austin city shop XML file, and resets the SPA process 
   * for One-click automation search.
   *
   * @param cityShopXML   the city gas-stations information XML source
   */

// L214
// If the remote file is not available, Get the local file instead.

// L226
// If the remote file is not available, Get the local file instead.

// L235
/**Based on the receives actionEvents, performs the next step. */

// L237
//receives the start button event from the startPanel

// L241
//receives the next button event from the QuestionPanel

// L246
//if it reached the final question.

// L250
//receives the final button event from the QuestionPanel

// L255
//received the Austin search button event

// L263
//increase the progress bar size

// L265
//if successfully got the map, loads the Austin business XML file

// L275
/**
   * By using user's recorded decisions, performs one-click automation search in
   * Austin city area, and displays the results.
   */

// L289
//increase the bar size to indicate the progress

// L294
//increase the bar size to indicate the task completion.

// L299
/** Displays the Houston city search results.  It displays the matched
   *  gas stations on the Houston map as red dots, the rank number next to the each dot,
   *  and displays the store's contact information on the TextArea of the right panel.
   **/

// L334
/** Displays the Austin city search results.  **/

// L362
/** Gets the Houston city map, and puts it on a Canvas to display. */

// L368
//for displaying message on the panel.

// L372
//If URL Internet connection is available, downloads the image.

// L374
//get the Houston map from a remote Server

// L381
// If the network connection is not available, get the local image file.

// L393
//If URL connection is not available, use the local image file.

// L395
// Get the local image instead.

// L413
/** Gets the Austin city map, and displays it on the Canvas. */

// L423
//If URL connection is available, downloads the image.

// L425
//get the Houston map from the Server

// L432
//If URL connection is unavailable, get the local image instead.

// L444
//If URL connection is unavailable, use the local image file.

// L446
// Get the local image instead.

// L459
//resets the canvas with the new map

// L465
/** Displays the error on the screen. */

// L473
/** Returns the Local image. */

// L484
/** Simple way to validate a URL connection availability by checking the remote image.  */

// L493
/** Adds a store location on the Map as a red dot.
   *  @param x x-position
   *  @param y y-position
   *  @param rank rank of the store based on the user's preference
   *  @param id store id */

// L502
/** Displays the Houston map and questions for the Houston search. */

// L510
/** Displays the question panel on the right side of the window frame.
   *  To collect a user's answers. */

// L522
/** Returns a string description */

// L532
/** Start this CityFinder Demo application.  This application can be run as a regular java application
   *  on a desktop computer.  */

```

<a id="file-16"></a>

## [cityfind/gasfind/GasDecisionProcess.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/GasDecisionProcess.java)

```java

// L16
/**
 *<p>
 *Title: GasDecisionProcess
 *
 *<p>Description:  GasDecisionProcess is a SPA-DecisionProcess class 
 *	to find Gas-stations near the user location.  This class provides 
 *	functions for recording a Gas-stations-search Decision-Processes 
 *  for one-click automation.<br/><br/>
 *                
 *	This class displays 4 decision questions and asks a user his/her decision choices.
 *	It extends the super DecisionProcess class, which provides the framework and 
 *	base functions.
 *<p>
 *	The task to find the best gas stations has
 *	4 decision factors (DFs): gas type, gas-company-brand, price, and distance.  
 *	This provides 4 questions for the each decision factor (DF).
 *	Based on his/her decision choices, it presents 
 *	the matching gas stations list as a result, and records 
 *	the user's decisions for the one-click automation.
 *
 *<p>Copyright: Copyright (c) 2001-2013 Chon Chung.
 *<p>@author	Chon Chung
 *<p>@version	Demo 0.7
 *
 *
 * <p>          License: Lesser General Public License (LGPL)
 * 
 * TODO	This class might need to handle concurrent requests, 
 * 		therefore it should store each user request task (GasTask instance)
 *  	in a session like HashMap or ThreadLocal. 
 */

// L49
/**  question number status enum. */

// L54
/** the main entity node of business XML data. i.e. <store> */

// L57
/** ID of this GasDecisionProcess class. Format = "Name::version::date" */

// L59
/** GasSAXManager reference. */

// L61
/** the next question number status.*/

// L64
/**
   * Constructor 
   *
   * @param xmlSource  the XML data file source.*/

// L69
//12-9-2001 was the presentation date of this App at Houston Java User Group. 

// L70
/** initialized the userDPH (User Decision Process History, which contains the user decision processes and answers) */

// L72
/** Maximum allowable size of the final shopList-set before reporting it to a user. */

// L75
/** initialized the XML-SAX-reader. */

// L81
/**
   * Constructor 
   *
   * @param _xmlSource  the XML data file source.
   * @param xmlSource  the XML data file source.*/

// L88
/** initialized the userDPH (Decision Process History, which contains the user decision process answers) */

// L90
/** Maximum allowable size of the final shopList-set before reporting it to a user. */

// L93
/** initialized the XML-SAX-reader. */

// L100
/** Resets this with a different XML data source to conduct a new search with a different set of data.     *  
   *  It could be used for an automation search.
   *
   * @param xmlSource  the XML data-file source.*/

// L106
/** Maximum allowable size of the final shopList-set to report to a user. */

// L112
/** Resets this with a new XML data-source to conduct a new search from a new XML data-source.
   *
    * @param url          the URL for a remote XML data-source
    * @param xmlSource    local XML data-source. When the url connection is unavailable, it will be used. */

// L118
/** Maximum allowable size of the final shopList-set to report to a user. */

// L125
/** Sets the next question. */

// L130
/** Returns the next question reference.  The Decision Question are logically placed in this method.  */

// L139
/** Returns the next question panel for the Java Web Start Demo
   *  application.  This method is for the Demo application only.
   *
   *  TODO For a real application, we should have a generic question panel
   *  that is able to dynamically display the each question with a different layout.
   */

// L153
/** Returns the gas-station contact information (id, address, phone, distance, etc) as a String */

// L158
/** Returns an array of ShopElement[], which contains name,
   *  id, address, phone, distance, and other stop contact information. The ShopElement[] is
   *  usually used for displaying the stores' contact information on the screen.  
   *  
   * @return ShopElement[]  	Returns ShopElement[] or null */

// L166
//Since a SAX XML parser reads a file from the beginning to end,

// L167
//we need to sort the current shopList array in ascending order to read the XML file

// L168
//from the beginning.

// L173
//Sort the shopList in ascending order

// L177
//After getting the information, it changes back the ascending array

// L178
//to the original shopList order.  The original shopList array may

// L179
//have been sorted based on the shops' property value(price or distance).

// L194
/**
   *  Checks the final data-set condition.
   *
   *  The data-set should be either sorted or be less than a certain
   *  size for a person, so he can comprehend it. 
   *
   *  If the final data-set fails to meet the condition, we should do additional interactive processes.
   *  
   *  TODO: If more than one shop-entities have the same values, find a way to display them.  
   */

// L205
//*** should check the size of shopList, if (shopList.length = 0) return false;

// L213
/** Returns the description of this SPA process as a String. */

// L225
/** For testing, prints the shopList to the outPut-Screen. */

```

<a id="file-17"></a>

## [cityfind/gasfind/GasElement.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/GasElement.java)

```java

// L8
/**
 * Title:        GasElement
 * Description:  GasElement is used to store a Gas Shop (station) information. 
 *               It is used by the GasSAXManager to store a gas station contact information.  
 *               When the GasSAXManager reads the near by gas stations XML information
 *               and finds the station that met the current searching criteria, 
 *               the GasSAXManager creates this GasElement instance to store the station 
 *               information.  Then the stored information can be displayed on the 
 *               user computer screen.
 *
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author Chon Chung
 * @version Demo 0.1
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */

// L27
/** The gas station brand name. */

// L29
/** The unleaded gas price. */

// L31
/** The plusUnleaded gas price. */

// L33
/** The premiumUnleaded gas price. */

// L35
/** The diesel gas price. */

// L38
/** Default constructor. */

// L41
/** Sets the gas station element's value from the XML element's content. */

// L67
//End of switch

// L70
/** Returns the stored Gas-station information as in a readable String format. */

```

<a id="file-18"></a>

## [cityfind/gasfind/que/Q1_GasType.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/que/Q1_GasType.java)

```java

// L10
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

// L44
/** Decision Factor for the question */

// L61
/** the user answer. */

// L62
//default value

// L68
/** returns ID */

// L80
/** Based on the user choice, process the business list data, set User
   *  DPH (Decision Process History), and set the next question.
   *  @status: under improvement
   *  @toDo: 1. if (GasInteract.isBizListEmpty()), ask a user to make another choice. */

// L87
//TODO if (GasDecisionProcess.isShopListEmpty()) <--should check the condition. if true, we should ask a user to make another choice.

// L88
//Stores the user answer

// L94
/** Based on the user saved DPH, this method performs appropriate actions. */

// L102
/** Set the next question. */

// L107
/** Returns the product XML tag value as a string. */

```

<a id="file-19"></a>

## [cityfind/gasfind/que/Q2_AskBrand.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/que/Q2_AskBrand.java)

```java

// L9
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

// L30
/** Decision Factor for the question */

// L43
/** the user answer. */

// L50
/** returns ID */

// L63
/** Based on the user answer, processes the business data, set the User
   *  DIH (Decision Interactive History), and set the next question. */

// L71
/** Based on the user saved DIH, this method performs automatic actions. */

// L74
//userChoice is required for the setNextQuestion() method.      

// L78
/** Set the next question. */

// L81
//set the next question of GasInteract process

// L83
//set the next question of GasInteract process

```

<a id="file-20"></a>

## [cityfind/gasfind/que/Q3_ChooseBrands.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/que/Q3_ChooseBrands.java)

```java

// L13
/**
 * Title:        CityFinder (SPA Demo Applet)
 *
 * Description:  Q3_ChooseBrands is a question class, which implements Question
 *               interface.  It holds the following question:<br><br>
 *
 *               Choose Brands.                               <br>
 *               1) Chevron                                   <br>
 *               2) Exxon                                     <br>
 *               2) Shell                                     <br>
 *               2) Texaco                                    <br>
 *
 *
 *
 *
 * @toDo:  1. Coding should be independent from the brand names such as chevron,
 *            shell, and others because different city has different brands.  <br><br>
 *
 *         2. For the next time, we should have a general question package that has
 *            all different question and answers Interfaces, which provide basic structure
 *            and functionalities.  So, each Question class can simply implements them.
 *
 *
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.1
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */

// L45
/** Decision Factor for the question */

// L61
/** Boolean parameter indicates a user has responded to the question. */

// L64
/** the selection status of Chevron*/

// L66
/** the selection status of Exxon*/

// L68
/** the selection status of Shell*/

// L70
/** the selection status of Texaco*/

// L86
/** returns ID */

// L106
/** Based on the user answer, processes the business data, sets the User
   *  DPH (Decision Process History), and sets the next question. */

// L145
/** Based on the user saved DPH, this method performs automatic actions. */

// L187
/** Set the next question. */

```

<a id="file-21"></a>

## [cityfind/gasfind/que/Q4_PriceDistance.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/que/Q4_PriceDistance.java)

```java

// L10
/**
 * Title:        CityFinder (SPA Demo Applet)
 *
 * Description:  Q4_PriceDistance is a question class, which implements Question
 *               interface.  It holds the following question:<br><br>
 *
 *               4/4 The last, which one is more important?           <br>
 *               1) Price                                             <br>
 *               2) Distance                                          <br>
 *
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.1
 * 
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */

// L30
/** Decision Factors for the question */

// L43
/** the user chosen answer */

// L52
/** returns ID */

// L65
/** Based on the user choice, process the business data, sets the User
   *  DPH, and sets the next question. */

// L68
//*** have to check if it is sorted ************************************************************

// L73
//Set the ShopList to null  

// L77
/* get the selected Gas type from the number 1 question's answer. */

// L80
//sort the ShopList based on the gas-price

// L82
//<-- Notify that the current data has been sorted.

// L85
//<-- Notify that the current data has been sorted.

// L97
/** Based on the user saved DPH, this method performs appropriate actions. */

// L102
//Set the BizList to null ************************* Should change name

// L108
/* get the selected Gas type from the number 1 question's answer. */

// L111
//<-- Notify that the current data has been sorted.

// L114
//<-- Notify that the current data has been sorted.

// L122
/** Sets the next question. */

```

<a id="file-22"></a>

## [cityfind/gasfind/sax/GasSAXManager.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/sax/GasSAXManager.java)

```java

// L16
//<-- for URL reading

// L18
/**
 * <p>Title:        CityFinder (SPA Demo Applet)</p> *
 * <p><b>
 * Description:</b> GasSAXManager provides
 *                  the following search methods to find the gas stations
 *                  from the XML data-source based on the each Decision Factor.<br>
 *
 *                  findBrandStore(DF: brandName): finds all the stations with the Brand.<br>
 *                  findStoreHasGas(DF: Type of Gas): finds all the stations have the Type of gas.<br>
 *                  sortLowestGas(DF: price): sort the gas stations list from the lowest
 *                                            gas price to highest. <br>
 *                  sortShortestDistance(DF: distance): sort the gas stations list from the nearest one
 *                                                      to the farthest one. </p>
 *
 *                  This class extends 'spa.sax.ShopSAXManager' class and
 *                  shows how to extend and utilize the 'spa' package and its classes.
 *
 * <p><b>
 * Idea:</b>        As you see in this class, it is quite simple because the
 *                  super class (ShopSAXManager), which provides all the SPA
 *                  functionalities.  This class just simply provides the
 *                  instructions for the super class methods to do the work.
 *                  Because of its simplicity, we might be able to further develop
 *                  encapsulate all the complexities.  So, a simple XML instruction
 *                  would define each SPA module characteristic to perform
 *                  many different SPA processes.</p> 
 *                  
 *                  <p>
 *                  This XML instruction capability would bring new
 *                  possibilities.  Since XML is easy to develop and manage by
 *                  using a GUI window, a non-programmer might be able to develop
 *                  the SPA XML instruction by using the GUI.  Even a non programmer
 *                  might be able to program SPA application by simply using
 *                  the GUI windows.   </p>
 *					<p>
 *                  Moreover, there are several advantages using a SAX parser.  
 *                  It do not have to store the whole XML data in a local memory,
 *                  so a small computing device can use it.  Also, it can handle unlimited data, and 
 *                  can be in a use real-time data discovery application.  
 *                  </p>
 *
 * <p>
 * TODO             1. For the networking application, it needs to implement the Thread-runnerable,
 *                  wait(), and notify() for validating the network xml-parsing process.<br>
 *                  2. In the 'endOfDocument()' method, it should use java-thread to notify 
 *                   the finish process event to the called class.</p> 
 * 
 * <p>Copyright:    Copyright (c) 2001-2002 Chon Chung.</p>
 * <p>@author       Chon Chung</p>
 * <p>@version      Demo 0.5</p>
 * 
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 *
 */

// L80
/** URL reference for reading the XML data information from a URL.openstream. */

// L82
/** GasReadXML local reference */

// L85
/** Constructor, it calls the super.constructor to initialize its
   *  instance.  
   *  
   *  
   * @param _xmlSource  the XML data file source.
   * @param _shopNode    The main business entity XML node. i.e. '<store/>'
   */

// L102
/** Constructor, it calls the super.constructor to initialize its
   *  instance.  
   *  
   *  
   * @param _url        the URL for a remote XML data file location
   * @param _xmlSource  the XML data file source.
   * @param _shopNode    The main business entity XML node. i.e. '<store/>'
   */

// L119
/** Resets this class instance with the given XML data-source.  This method
   *  is used to conduct a new search from the given new XML data-source.
   *
   * @param xmlSource  the XML data file source.
   * @param shopNode    The main business entity XML node. i.e. '<store/>' */

// L131
/** Resets this class instance with the given XML data-source.  This method
   *  is used to conduct a new search from the given new XML data-source.
   *
    * @param url          the URL for a remote XML data-source
    * @param xmlSource    local XML data-file source for when a url connection is unavailable.  This is only for demo.  When a network connection is not available, this file is used for demo.
    * @param shopNode       The main business entity XML node. i.e. '<store/>' */

// L146
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// L147
/** Finds all the stores that sell the given gas type.
   *
   *  Implementation detail: First, by calling the super.entityHasElement() method, it sets the
   *  the search terms (Finds all the elements that have the tagetNode(gas-type)), 
   *  then activates readXML_data(), which calls GasSAXParser's inherited read() method.  
   *  During the reading,
   *  the SAX-parser finds the shops, those match with the search terms, 
   *  and stores their id to the  shopList.  
   *  
   *  For example, when the parser find the gas-station
   *  IDs, it stores them to the shopList.  
   *
   * @param gasType   The name of gas type. i.e. 'unlead'
   * @return    	  A string array of gas-station IDs.
   */

// L171
/** 
   * Finds all stores that sells the gas type from the given selectedShopList.
   *
   * @param gasType     The name of gas type. i.e. 'unlead'
   * @param _selectedShopList  The array of gas-stations' ID list.  Search will be conducted
   *                    from this list.
   * @return    	    A string array of gas-station Identification numbers.
   */

// L187
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// L188
/** Finds stores with a certain brand. ex) Chevron, Exxon, Shell, or Texaco */

// L197
/** Finds stores with a certain brand. ex) Chevron, Exxon, Shell, or Texaco */

// L206
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// L207
/** Sorts the gas stations lists from the lowest gas price 
   *  to the highest price. */

// L215
/** Sorts the gas stations lists from the lowest gas price
   *  to the highest price. */

// L226
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// L227
/** Finds and sorts gas stations lists from the shortest distance to the longest one. */

// L235
/** Finds and sorts gas stations lists from the shortest distance to the longest one. */

// L252
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// L253
/** Extract the shop information from the XML source. */

// L256
//reset the Store

// L263
/** Extract the shops' information from the XML source. 
   * 
   * @param _shopIdList        shop-id-list to get the each shopElememt information
   * @return ShopElement[]  	Returns ShopElement[] or null */

// L281
/**
   *  Activate a gasSAXParser to read the business XML data from
   *  the specified file location.
   *  */

// L294
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

```

<a id="file-23"></a>

## [cityfind/gasfind/sax/GasSAXParser.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/sax/GasSAXParser.java)

```java

// L16
/** 
 * GasSAXParser provides tools to read a XML file, 
 * and update the GasSAXManager properties based on the XML data. 
 * 
 * 
 * By calling 'read()' method, it will start reading XML data file.  
 * During the reading, if this parser encounter a new tag node 'startElement()' will be invoked.  
 * If the parser is reading between a tag node (tag value), 'characters()' will be invoked. 
 * 
 * GasSAXManager sets the search terms 
 * (e.g. findShopHasGas() search term = Finds all the shops that have the tagetNode(gas-type = plus-unlead)), 
 * and calls GasSAXManager.readXML_data(), which calls this (GasSAXParser) class’s 
 * inherited read() method. 
 * 
 * During the reading XML data, 
 * startElement() finds the shops, those matched with the search terms, 
 * and it inserts the store id to the GasSAXManager.shopList.  And characters() method 
 * stores one of the shop’s property value (like Gas-price).  
 **/

// L37
/** GasTask reference */

// L40
/** current read tag name */

// L42
/** current read tag value */

// L45
/** last tag id: there is a Java SAX Bug, which calls endElement() twice 
	 * at the last Tag, so it will be used to check the condition.  
	 *  TODO find what causes the bug */

// L51
/** Constructor.  
	 *  @param _url        the URL for a remote XML data file location
	 *  @param _xmlSource the XML source file location. 
	 *  @param _task  task reference*/

// L56
//"_gasSAXManager" is passed to the super.ShopSAXParser. So, ShopSAXParser would be able to set GasSAXManager property during the reading XML processing. 

// L61
/** Resets url and xmlSource for a new search.
	 *
	 *  @param _url        the URL for a remote XML data file location
	 *  @Param xmlSource the XML source file location. */

// L69
/**
	   * SAX parser built in method. Receive the beginning of document event.
	   */

// L79
/**
		 * SAX parser built in method. <br>
		 * Receives an event at the end of a document.
		 *
		 * <p><b>
		 * Note:  This method can be use to notify the called-searching method to wake up from a thread sleep. </p>
		 * </p>
		 */

// L93
/**
	   * SAX parser built in method. Receive a beginning of a tag element event.
	   * At the beginning of reading each element(node) tag, this method will be executed.
	   * 
	   * It finds the shops, those matched with the search terms, 
       * and stores their id to the GasSAXManager.shopList.
	   */

// L108
//set at the each tag element

// L111
//theCurrentTagId will be used in the "characters()" method to store the current XML-tag value.

// L119
//theCurrentTagId will be used in the "characters()" method to store the current XML-tag value.

// L123
/**
	   * SAX parser built in method. Receives a beginning of each tag value event.
	   * At each element(node) value, the SAX parser invokes this method.
	   *
	   * It stores one of the shop’s property value (like Gas-price).  
	   * Note: 1. characters() method maybe called several times in a single node element, 
	   *       so we have to sum the values together to get the whole value. 
	   *       2. do not use "if(gm.isTargetNode())" condition here, FIND_SHOPLIST_INFO task needs to store every nodes' value. 
	   *        
	   * 
	   */

// L139
/**
	   * SAX parser built in method. <br>
	   * Receives an event at the end of each tag element.
	   *  
	   * If the tag value matches with the current searching criterion, this method
	   * stores the entity ID and value for the further analysis.
	   * 
	   * Also, t reaches the end of the </store>, it resets the targetEntity property
	   * value to the default value for a next search.
	   *
	   *
	   * @status: under development
	   * @Todo 1. (matchingCriteria != VALUE_EXACT ) needs implementation
	   *       2. There is a Java SAX Bug, which calls endElement() twice at the last "<y>" tag.  
	   *	   	  Find what cause the bug.
	   *
	   * @param namespaceURI
	   * @param localName
	   * @param qName
	   * @throws SAXException
	   */

// L166
//TODO compare with super characterValue and this charValue.  If need, add them together. 	

// L170
//"name" is the first property tag-node of <store> 

// L171
//set Id once. 

// L173
//add the store information by each XML items.

// L179
/**Note: there is a Java SAX Bug, which calls endElement() twice at the last tag.  
			    	           So, the following condition is a quick fix.  TODO find what causes the bug */

// L187
//reset at the end of each tag element

```

<a id="file-24"></a>

## [cityfind/gasfind/sax/GasSAX_Command.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/sax/GasSAX_Command.java)

```java

// L5
/**
 * GasSAX_Command contains Gas-Station-Find-task commands constant fields, which are 
 * used by GasSAXParser class. 
 * 
 * Copyright:    Copyright (c) 2001-2002 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.1
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */

```

<a id="file-25"></a>

## [cityfind/gasfind/sax/GasTask.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/sax/GasTask.java)

```java

// L8
/*
 * Gas SAX task class.  GasSAXManager uses this to set the task and 
 * pass this to GasSAXParser to perform SAX XML data reading task.  
 * Then, GasSAXParser stores the result-data into this, and 
 * returns this to GasSAXManager. 
 * 
 * @author       Chon Chung
 * 
 */

// L20
/** Stores the last Shop-entity lists for the undo process */

// L22
/** stores the current XML tag id. */

// L24
/** the current shop information reference. */

// L37
/**
	   * For debugging only. 
	   */

```

<a id="file-26"></a>

## [cityfind/gasfind/sax/GasXMLTag.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gasfind/sax/GasXMLTag.java)

```java

// L5
/**
 * Title:        GasXMLTag
 * 
 * Description:  GasXMLTag contains the gas-station XML tag information (tag name and key)
 *               for the GasSAXReader to read the XML data.  By utilizing this class,
 *               the GasSAXReader can identify a gas-station XML tags 
 *               during its reading process.
 * 
 * Copyright:    Copyright (c) 2001-2004 Chon Chung.
 * @author       Chon Chung
 * @version      Demo 0.5
 * 
 * <p>          License: Lesser General Public License (LGPL)</p>
 */

// L21
/** constant for a XML tag Id. Gas Brand tag */

// L22
//Start from 10, so it does not conflict with ShopXMLTag Tags. 

// L23
/** constant for a XML tag Id. Unlead tag */

// L25
/** constant for a XML tag Id. Plus unlead tag */

// L27
/** constant for a XML tag Id. Premium unlead tag */

// L29
/** constant for a XML tag Id. Diesel tag. */

// L34
//constants for a XML tag element's names:

// L35
/** Name of the tag-brand. */

// L37
/** Name of the tag-unlead. */

// L39
/** Name of the tag-plus-unlead. */

// L41
/** Name of the tag-premium-unlead. */

// L43
/** Name of the tag-diesel. */

// L48
/** Returns the name of xml tag. */

// L65
//End of switch

// L69
/** Returns the Id of the XML tag node. */

// L99
//End of if

```

<a id="file-27"></a>

## [cityfind/gui/I_MsgDisplay.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/I_MsgDisplay.java)

```java

// L4
/**
 * Title:        CityFinder (SPA Demo Applet)
 * Description:  Displays error massages on the screen.
 *
 * Copyright:    Copyright (c) 2001-2003 Chon D. Chung.
 * @author       Chon D. Chung
 * @version      Demo 0.6
 */

// L13
/** Prints out the error message on the screen. */

// L15
/** Prints the appending message on the screen. */

```

<a id="file-28"></a>

## [cityfind/gui/MapCanvas.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/MapCanvas.java)

```java

// L17
/**
 * Title:        CityFinder (SPA Demo App)
 * Description:  Displays the selected city map and shops' locations as oval-dots on the map.
 *
 * Copyright:    Copyright (c) 2001-2013 Chon Chung.
 * @author Chon Chung
 * @version Demo 0.7
 */

// L29
/** a List to hold store[] lists */

// L38
/** resets the canvas by repainting it with a new map. */

// L46
/** Adds a store on the map as a oval-dot and the rank number next to it.
   *  @param x x-position
   *  @param y y-position
   *  @param rank the store rank of search relevance among stores
   *  @param id store id
   */

// L53
/** an array that holds store x-position, y-position, rank, id */

// L70
/** Draws the stores on the map*/

// L72
//Using Toolkit class and the calculate the correct font size

// L73
//calculate the correct font size

// L77
//reverse, so it draws the first one at the top.

// L80
//font x position. 

// L85
//draws the shadow of the dot 

// L87
//draws a oval-dot

// L88
//if the rank < 5, mark a red dot next to it 

// L90
//draws a oval-dot   

// L92
//draws a oval-border     	  

// L95
//draws a oval-border

// L98
//if the rank is a single digit, draws in the center

// L99
//draw the font (the rank number)

```

<a id="file-29"></a>

## [cityfind/gui/OneClickStatusPanel.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/OneClickStatusPanel.java)

```java

// L7
/**
 * <p>Title: CityFinder</p>
 * <p>Description: A panel to display the current one click automation process 
 *                 status. </p>
 * <p>Copyright: Copyright (c) 2002 Chon Chung</p>
 * <p>Company: </p>
 * @author Chon Chung
 * @version Demo 0.6
 */

// L61
/** Sets the TextArea text for displaying the progress status. */

// L67
/** Prints out error messages on the TextArea. */

// L78
/** Increase the progress bar size-value. */

// L83
/** Displays the final message text. */

```

<a id="file-30"></a>

## [cityfind/gui/QuestionPanel.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/QuestionPanel.java)

```java

// L7
/**
 * <p>Description: Panel to display a question to collect a user decision choice. </p>
 * <p>Copyright: Copyright (c) 2001 - 2013 Chon Chung</p>
 * <p>Company: </p>
 * @author Chon Chung
 * @version Demo 0.7
 */

// L20
/** The parent frame reference for notifying the received UI action event.  */

// L23
/**
   * Constructor.
   *
   * @param parent                The main frame reference to pass the button event.
   * @param questionForDisplay    Question panel reference for display.
   * @param actionCommand         ActionCommand for the 'Next' button.
   */

// L35
/** Set the GUI components. */

// L50
//add the main-frame as the eventListenerObject, so the frame can receive this button event.

// L64
/** Removes the last question, and displays a new question on the panel. */

// L75
/**
   * Returns the currently display question reference.
   * @return    the currently display question reference
   */

// L83
/**
   * Sets the Next button ActionCommand.
   * @param actionCommand         ActionCommand for the 'Next' button.
   */

```

<a id="file-31"></a>

## [cityfind/gui/StartPanel.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/StartPanel.java)

```java

// L8
/**
 * <p>Title: CityFinder</p>
 * <p>Description: This start panel contains a start button of this application. </p>
 * <p>Copyright: Copyright (c) 2002 Chon Chung</p>
 * <p>Company: </p>
 * @author Chon Chung
 * @version Demo 0.6
 */

// L18
/** Status String on the TextArea to display the current application status. */

// L39
//		this.setBackground(Color.blue);

// L79
/** Prints out the message String on the TextArea. */

// L86
/** Prints out error message on the TextArea. */

// L96
/** Returns the status text. */

// L100
/** Enables the start Button by making it to visible. */

```

<a id="file-32"></a>

## [cityfind/gui/ToNextCityPanel.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/ToNextCityPanel.java)

```java

// L7
/**
 * <p>Title: CityFinder</p>
 * <p>Description: ToNextCity is a panel class to display the Houston city
 *                 search result as text, and the "Search Austin" button.</p>
 *
 * <p>Copyright: Copyright (c) 2001 ~ 2003 Chon Chung</p>
 * @author Chon Chung
 * @version Demo 0.6
 */

// L58
/** Sets the TextArea's text for displaying the stores' contact information. */

```

<a id="file-33"></a>

## [cityfind/gui/gasfind/que/panel/QP1_GasType.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/gasfind/que/panel/QP1_GasType.java)

```java

// L11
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

// L39
/** Decision Factor for the question */

// L64
//***Event

// L102
/** returns ID */

// L107
/** Base on the user's answer selection, set the userChoice parameter. */

// L108
//***Event

// L126
/** Based on the user saved DIH, this method performs appropriate actions. */

```

<a id="file-34"></a>

## [cityfind/gui/gasfind/que/panel/QP2_AskBrand.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/gasfind/que/panel/QP2_AskBrand.java)

```java

// L11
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

// L27
/** Decision Factor for the question */

// L71
/** returns ID */

// L76
/** Based on the user answer, process the business lits data, set the User
   *  DIH (Decision Interactive History), and set the next question. */

// L82
/** Based on the user saved DIH, this method performs appropriate actions. */

// L91
/** For the user selected answer event. */

// L92
//***Event

```

<a id="file-35"></a>

## [cityfind/gui/gasfind/que/panel/QP3_ChooseBrands.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/gasfind/que/panel/QP3_ChooseBrands.java)

```java

// L11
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

// L30
/** Decision Factor for the question */

// L50
//***Event

// L76
/** returns ID */

// L81
/** Based on the user answer, process the business lits data, set the User
   *  DIH (Decision Interactive History), and set the next question. */

// L87
/** Based on the user saved DIH, this method performs appropriate actions. */

// L96
/** For the user selected answer event. */

// L97
//***Event

// L113
//*** solution -- from main: when the next button clicked, it ask this class to return all selected checkbox.

```

<a id="file-36"></a>

## [cityfind/gui/gasfind/que/panel/QP4_PriceDistance.java](https://github.com/ChonC/SPA/blob/b605c39f5ea48ae0e624bdd992f3183706ea0ebf/src/cityfind/gui/gasfind/que/panel/QP4_PriceDistance.java)

```java

// L11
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

// L28
/** Decision Factor for the question */

// L69
/** returns ID */

// L74
/** Based on the user answer, process the business lits data, set the User
   *  DIH (Decision Interactive History), and set the next question. */

// L80
/** Based on the user saved DIH, this method performs appropriate actions. */

// L89
/** For the user selected answer event. */

// L90
//***Event

```

