SPA - Fractal Smart Personal Automation Algorithm 
==============================
Record your Smart Decision Processes, store them in a computing device, and automate them.  A computing device can do the work much faster for you.  

<img style="-webkit-user-select: none" src="http://chon.techliminal.com/cityfind/images/3icons.png" alt=" SPA Personal Automation Algorithm" height="437" width="847">

1. <strong>Record</strong>: XML or JSON are good tools to record processes in an Object oriented manner.  SPA provides tools to record the processes in a XML file. 
2. <strong>Process</strong>: Every Decision Process has two basic elements: Decision Factor and Decision Question.  By using a SPA algorithm, we can develop generic classes for the Decision Factor and Decision Question to collect a user decision answers. 
3. <strong>Automation</strong>:  SPA provides the framework and tool to easily build the SPA automation module.  By using it, we can create tools to collect the process information, record them, and automate the decision tasks in a computing device. 

<a href="http://youtu.be/1bE68aQje3g" target="_blank">
 <img src="http://chon.techliminal.com/cityfind/images/playtube.png" 
  alt="SPA Introduction Video" height="422" width="750"
</a>

INTERNET OF THINGS
-----
SPA - "INTERNET OF THINGS" DEVICES TALK TO EACH OTHER 

SPA is an Open Source Fractal Smart Algorithm that allows “Internet of Things” devices talk  to each other in a uniform standard way.  SPA Fractal Smart Algorithm let you record any big or small decision process into a small household smart devices, so the device automatically make decision and control the system. Like the fractal Antenna in a cell-phone, huge decision processes could fit into a tiny device. I developed 80% of it in 2001, but it was little too early. Useless at the time :-) 
 

It needs to convert it to a HTML5 app for ease of use, so I release it as Opensource project.   Also, I hope to further develop as a personal assistance app.  


What is the SPA project?
------------------------ 
The SPA project’s purpose is to build the fractal algorithm that will allow us to input our personal decisions into wearable health devices/home appliances to make them smarter and personalized.  Today computing devices are getting smaller and cheaper.  For example, a $25 Raspberry Pi computer can make small devices and house appliances smarter.  Using such accessible technology, the SPA project will revolutionize wearable health tech devices.


<ul>Strengths: 
<li> Only 140 Kilobytes: fits into small devices. </li>
<li> SPA is based on the Decision Factor (DF).  Easy of development.</li>
<li> 42 times more memory efficient.</li>
<li> Subconscious intelligent algorithm.  No learning and thinking process are required for automation.  Efficient and fast performance.  </li>
</ul>

What would you do?
------------------
What comes after smartphones? What if we can make a smaller device work smarter? I created this project, with this question in mind.

What would you do if you have these smart devices? Your idea could help kickstart the project. Let me know your thoughts!
click here: <a href="http://bit.ly/15w4suQ">http://bit.ly/15w4suQ</a>

Goals:
------
1.      Develop a small, efficient, and fast performing program that empowers small smart devices/appliances.
2.      Easy to use and intuitive Visual Interfaces to allow a non-programmer to control and program their SPA devices.
3.      Shrink the Algorithm to run in an 80 Kilobytes memory space computing device.  
 


SPA Personal Automation Algorithm
------------------------
SPA (Smart Personal-Process Automation) is the Fractal Object-Oriented Algorithm; it records the process and automates them.  It is based on the Decision Factor (DF), which is the basic building block that influences and defines the decision outcome.  For example, if we would like to locate the nearest gas station with the best price, there are 4 Decision Factors: type of gas, gas brand, distance, and price.
With each Decision Factor, we can create a Decision Question (DQ), which interactively asks a person for his/her decision process, step-by-step. By combining all of the DQs in a logical manner, we can develop an SPA that records the person's decision process for one-click automation.

Moreover, SPA is a Fractal Intelligence Algorithm. By <strong>combining multiple SPA modules</strong>, we can solve <strong>complex decision tasks</strong> such as: finding the best place for gas, lunch and shopping, and then drive a route that includes all of them.  Also, a Fractal Intelligence Algorithm requires a less memory and process power than other Intelligence Algorithms for a small computing device.    



<table width="780" border="0">
  <tr>
    <td width="297" align="center">
    <img src="http://chon.techliminal.com/cityfind/images/spa.png" width="251">
    </td>
    <td width="473" align="left">
    SPA <br/><br/>

    1. Divide a task into multiple decision processes based on the DF (Decision Factor). 
<br/><br/>
    2. In each process, interact with a Decision Maker to solve the process. 
<br/><br/>
    3. Record the solved decision processes for automation. 
    </td>
  </tr>
</table>



Vision: 
-------
<table width="847" border="0">
  <tr>
    <td width="345">
    
       <img src="http://chon.techliminal.com/cityfind/images/fractal_intelligence_algorithm.png" width="338" height="462" />
    </td>
    <td width="492">
SPA vision is to create a true Fractal Intelligent Algorithm to automate all kinds of Processes. 
Like a Fractal Antenna in a cell phone, Fractal Intelligent algorithm will bring many useful applications in small tech devices.  

Fractal Intelligence Algorithm is designed to mimic a human being&#39;s subconscious mind.  For example, a human child learns to walk through practice,  and after he/she has learned to walk, the knowledge-processes are stored in the child's subconscious memory. So, the child can walk without consciously thinking about walking all the time.  Also, a subconscious intelligence is much faster and efficient because it does not require the 80% learning and thinking processes for automation.    
<br/><br/>
However, to solve such complex process automation, we need a single generic SPA module that is able to automatically adapt to different Decision tasks.  So, we can instantiate hundreds of SPA modules at runtime, without manual programming; by simply feeding task artifact (characteristic) files to a generic SPA module. As you can see, the sub-SPA task package classes are pretty simple, which makes it possible to create a true Fractal SPA module.  A single/simple fractal algorithm to handle complex tasks' automation. 

    
    </td>
  </tr>
</table>


Programming Instructions
------------------------

Step I:
-------
Identify the Decision Factors of the task.  For example, if we want to develop a Movie Theater Finder module, our Decision Factors could be movie title, time, theater location distance, ticket price, and so on.

 
![Movie Threater Finder](http://chon.techliminal.com/cityfind/images/movie_df.png)

Step II:
--------
Use each Decision Factor to develop a Decision Question that asks a user his/her preferences of the Decision Factor.  Record the user Decision Answers and search the XML data to find all appropriate theaters that meet the user's decision. 

The <strong>Question</strong> interface in the SPA.question package provides the basic structure, and we can easily develop the Decision Question, by simply extending it. 



![question interface](http://chon.techliminal.com/cityfind/images/question.png)


Step III:
---------
After we developed the Decision Questions, we logically place them in the DecisionProcess class. The <strong>DecisionProcess</strong> class should be able to interact with a user to collect his/her decision processes by presenting the questions and collecting answers in a logical manner. By extending the super classes, we can develop the DecisionProcess classes.


![Decision Process](http://chon.techliminal.com/cityfind/images/DecisionProcess.png)
 

Step IV:
--------
To support the Movie-Theater-SAXparser's XML reading process, we need an XMLTag and Movie-Theater-Element classes. The XMLTag class provides the XML tag to read information from the movie XML data file. MovieTheaterElement class is a Data Object class that has the same properties as the movie theater properties of the XML data file, which is used to stored the Theaters' information in a local memory. We can develop the two classes by extending the super ShopElement and ShopXMLTag classes.

 
![elements](http://chon.techliminal.com/cityfind/images/element.png)

Step V:
-------
To support the Decision Process search, we need to develop SAX-XML package and its classes with the search methods that find all appropriate movie theaters from the XML data file. By extending the super SPA-SAX package, we can easily develop the Movie SAX package.


![spa.sax](http://chon.techliminal.com/cityfind/images/spa.sax.png)


Step VI:
--------
Finally, after we collect all the user's decision choices, we can record and store them by using the DPHwriter class in the super SPA package. Also, by utilizing the DPHreader, we can read the recorded decision choices for automation.

 
![Decision process History](http://chon.techliminal.com/cityfind/images/dph.png)


Gas Station Finder Example:
---------------------------
 
![Gas Station Finder SPA](http://chon.techliminal.com/cityfind/images/gas_dp.png)

## Ethical Use

I created SPA in 2001 to help people build useful tools, have fun experimenting, and create new opportunities for work.

I encourage you to use SPA to protect people. For example, a small rescue robot could use SPA to decide when to stop and listen for signs of life under rubble, even when it has lost contact with its operator.

I support civilian and defensive military applications. **I strongly oppose the use of SPA in offensive weapons systems and ask developers to avoid such uses.**

This request expresses my personal views. It adds no conditions or restrictions to the GNU LGPL.

## Safety and High-Risk Applications

SPA is provided "AS IS" without warranty of any kind.

SPA has not been designed, tested, or certified for use as a safety-critical component in high-risk environments where software failure could directly result in death, personal injury, or severe physical or environmental damage.

Such applications include, but are not limited to:

- Nuclear facility control systems
- Aircraft navigation and air traffic control systems
- Life-support and critical medical systems
- Autonomous vehicles and safety-critical robotic systems
- Weapons systems and military targeting systems

Developers and system integrators are responsible for independently evaluating the suitability of SPA for their intended applications and implementing appropriate safety measures, redundancy, and fail-safe mechanisms.

To the fullest extent permitted by applicable law, the copyright holders disclaim all warranties of fitness for such high-risk applications.

This safety notice does not impose additional restrictions on the rights granted under the GNU LGPL.

## Author and License

**Chon Chung (정용운)** · [SPA repository](https://github.com/ChonC/SPA)

Copyright © 2001–2013, 2026 Chon Chung (정용운)

SPA is free software. You may redistribute it and modify it under the GNU Lesser General Public License as published by the Free Software Foundation, either version 2.1 or, at your option, any later version (`LGPL-2.1-or-later`).

SPA is provided without warranty. See the [full GNU LGPL 2.1 text](LICENSE.md) for the terms and warranty disclaimer. You can also read the [LGPL 2.1 on the Open Source Initiative website](https://opensource.org/license/lgpl-2-1).

Third-party components retain their own copyright notices and applicable license terms.

