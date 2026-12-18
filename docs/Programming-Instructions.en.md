## Programming Instructions

[한국어 안내](./programming-instructions.ko.md)

The movie theater finder is a design example. Figure I proposes a model for it. Figures II–VI show the corresponding classes in the Java gas station finder. Only selected members are shown.

Step I:
-------
Identify the Decision Factors of the task.  For example, if we want to develop a Movie Theater Finder module, our Decision Factors could be movie title, time, theater location distance, ticket price, and so on.

 
![Movie theater decision factors](../images/uml/movie_df.svg)

Step II:
--------
Use each Decision Factor to develop a Decision Question that asks a user his/her preferences of the Decision Factor.  Record the user Decision Answers and search the XML data to find all appropriate theaters that meet the user's decision. 

The <strong>Question</strong> interface in the SPA.question package provides the basic structure, and we can easily develop the Decision Question, by simply extending it. 



![The decision question interface](../images/uml/question.svg)


Step III:
---------
After we developed the Decision Questions, we logically place them in the DecisionProcess class. The <strong>DecisionProcess</strong> class should be able to interact with a user to collect his/her decision processes by presenting the questions and collecting answers in a logical manner. By extending the super classes, we can develop the DecisionProcess classes.


![Selecting the next question](../images/uml/DecisionProcess.svg)
 

Step IV:
--------
To support the Movie-Theater-SAXparser's XML reading process, we need an XMLTag and Movie-Theater-Element classes. The XMLTag class provides the XML tag to read information from the movie XML data file. MovieTheaterElement class is a Data Object class that has the same properties as the movie theater properties of the XML data file, which is used to stored the Theaters' information in a local memory. We can develop the two classes by extending the super ShopElement and ShopXMLTag classes.

 
![XML tags and data objects](../images/uml/element.svg)

Step V:
-------
To support the Decision Process search, we need to develop SAX-XML package and its classes with the search methods that find all appropriate movie theaters from the XML data file. By extending the super SPA-SAX package, we can easily develop the Movie SAX package.


![SAX search and sorting](../images/uml/spa.sax.svg)


Step VI:
--------
Finally, after we collect all the user's decision choices, we can record and store them by using the DPHwriter class in the super SPA package. Also, by utilizing the DPHreader, we can read the recorded decision choices for automation.

 
![Writing and replaying decisions](../images/uml/dph.svg)
