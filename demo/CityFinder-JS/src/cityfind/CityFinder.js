// JavaScript port of cityfind/CityFinder.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.
import { DecisionProcess } from "../spa/DecisionProcess.js";
import { TimeTool } from "../spa/util/TimeTool.js";
import { Q1_GasType } from "./gasfind/que/Q1_GasType.js";
import { Q3_ChooseBrands } from "./gasfind/que/Q3_ChooseBrands.js";
import { GasDecisionProcess } from "./gasfind/GasDecisionProcess.js";
import { StartPanel } from "./gui/StartPanel.js";
import { MapCanvas } from "./gui/MapCanvas.js";
import { ToNextCityPanel } from "./gui/ToNextCityPanel.js";
import { OneClickStatusPanel } from "./gui/OneClickStatusPanel.js";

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
export class CityFinder {
  /** The start button click event.*/
  static START_APP_EVENT = "Start";
  /** The Next Question button click event.*/
  static QUE_NEXT_EVENT = "Next Question";
  /** The completion of collecting user decisions event.*/
  static QUE_DONE_EVENT = "Collection Done";
  /** the one-click automation search button Event.*/
  static ONE_CLICK_EVENT = "ONE CLICK";
  /**Constructor.  Initializes this properties, and displays
   * a starting window panel for the Houston city search.
   *
   * @param urlStr      URL address of the resource files location
   * @param houstonMap  Houston Map file name
   * @param houstonXML  Houston gas-stations information XML resource file
   * @param austinMap   Austin Map file name
   * @param austinXML   Austin gas-stations information XML resource file
   */
  constructor(resources) {
    this.resources = resources;
    this.el = id => document.getElementById(id);
    this.startPanel = new StartPanel(this);
    this.mapCanvas = new MapCanvas(resources.houston.map, this.el('map'));
    this.el('showDph').onclick = () => this.el('history').showModal();
    this.el('saveDph').onclick = () => this.downloadDPH();
    this.el('close').onclick = () => this.el('history').close();
    this.startPanel.enableStartButton();
    this.initializeHoustonSearch();
  }
  /** Start this CityFinder Demo application.  This application can be run as a regular java application
   *  on a desktop computer.  */
  static main(resources) { return new CityFinder(resources); }
  button(text, fn, style='primary') {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = style;
    button.textContent = text;
    button.onclick = fn;
    return button;
  }
  /** Initializes the starting panel and its properties for the
   *  Houston search.
   */
  initializeHoustonSearch() {
    this.epoch = (this.epoch || 0) + 1;
    this.selections = {1:1,2:1,3:[],4:1};
    this.houston = null;
    this.setSPA_Houston(this.resources.houston.xml);
    this.displayHoustonSearch();
  }
  /**
   * Gets the shop XML data file and initializes the SPA process for the
   * Houston city search.
   *
   * @param cityShopXML   the city gas-stations information XML file source
   */
  setSPA_Houston(xml) { this.decisionProcess = new GasDecisionProcess(xml); }
  /**
   * Gets the Austin city shop XML file, and resets the SPA process
   * for One-click automation search.
   *
   * @param cityShopXML   the city gas-stations information XML source
   */
  setSPA_Austin(xml) { this.decisionProcess.reset(xml); }
  /**Based on the receives actionEvents, performs the next step. */
  actionPerformed(command) {
    if (command === CityFinder.START_APP_EVENT) this.initializeHoustonSearch();
    else if (command === CityFinder.ONE_CLICK_EVENT) {
      this.setAustinMap();
      this.setSPA_Austin(this.resources.austin.xml);
      this.el('heading').textContent = '오스틴에서 재생 중';
      this.el('step').textContent = 'PLAY';
      this.austinSearchPanel = new OneClickStatusPanel(this);
      this.oneClickAutomation().catch(error=>this.startPanel.printError(error.message));
    } else {
      this.questionPanel.doAction();
      if (command === CityFinder.QUE_DONE_EVENT) {
        this.houston = this.decisionProcess.getShopListInfo();
        this.displayHoustonResults();
      } else this.displayQuestion();
    }
  }
  /**
   * By using user's recorded decisions, performs one-click automation search in
   * Austin city area, and displays the results.
   */
  async oneClickAutomation() {
    const dp = this.decisionProcess, epoch = this.epoch;
    const timer = new TimeTool();
    const messages = [];
    timer.setStartTime();
    while (dp.getTaskStatus() !== DecisionProcess.TASK_DONE) {
      const question = dp.getNextQuestion();
      question.doAutoAction();
      messages.push(this.describe(question.getID())+' · '+dp.getSizeOfShopList()+'곳');
      if (messages.length > 4) throw Error('Unexpected decision path');
    }
    timer.setFinishTime();
    this.duration = timer.getElapsedTime();
    // Separate presentation time from actual decision processing time.
    for (const message of messages) {
      if (epoch !== this.epoch) return;
      this.austinSearchPanel.appendText(message);
      this.austinSearchPanel.increaseProgressBar(100/messages.length);
      await new Promise(done => setTimeout(done, 275));
    }
    if (epoch !== this.epoch) return;
    this.austinSearchPanel.displayFinalText();
    this.displayAustinResults();
  }
  /** Displays the Houston city search results.  It displays the matched
   *  gas stations on the Houston map as red dots, the rank number next to the each dot,
   *  and displays the store's contact information on the TextArea of the right panel.
   **/
  displayHoustonResults() {
    this.setHoustonMap();
    this.displayResults('houston', this.houston);
  }
  /** Displays the Austin city search results.  **/
  displayAustinResults() { this.displayResults('austin', this.decisionProcess.getShopListInfo()); }
  displayResults(city, shops) {
    this.el('step').textContent = city === 'houston' ? 'RECORD · 기록 완료' : 'PLAY · 재생 완료';
    this.toNextCityPanel = new ToNextCityPanel(this);
    this.toNextCityPanel.render(shops, city);
    this.plot(shops, true);
    this.refreshDPH(true);
    this.el('message').textContent = city === 'houston'
      ? '같은 기준을 오스틴의 주유소 38곳에 적용해 보세요.'
      : '휴스턴에서 기록한 선택을 그대로 적용했습니다.';
  }
  /** Gets the Houston city map, and puts it on a Canvas to display. */
  setHoustonMap() { this.changeCity('houston'); }
  /** Gets the Austin city map, and displays it on the Canvas. */
  setAustinMap() { this.changeCity('austin'); }
  changeCity(city) {
    this.city = city;
    this.el('city').textContent = city === 'houston' ? 'Houston' : 'Austin';
    this.el('map').querySelector('img').alt = (city==='houston'?'휴스턴':'오스틴')+' 주유소 원본 지도';
    this.el('mapInfo').textContent = city === 'houston' ? '휴스턴 · 텍사스' : '오스틴 · 텍사스';
    this.el('stage').dataset.city = city;
    this.el('detail').textContent = '';
    this.el('total').textContent = '';
    this.el('message').textContent = '';
    this.mapCanvas.reset(this.resources[city].map);
  }
  /** Adds a store location on the Map as a red dot.
   *  @param x x-position
   *  @param y y-position
   *  @param rank rank of the store based on the user's preference
   *  @param id store id */
  addStoreToMap(x,y,rank,id) { this.mapCanvas.addStore(x,y,rank,id); }
  /** Displays the Houston map and questions for the Houston search. */
  displayHoustonSearch() {
    this.setHoustonMap();
    this.displayQuestion();
  }
  /** Displays the question panel on the right side of the window frame.
   *  To collect a user's answers. */
  displayQuestion() {
    const dp = this.decisionProcess;
    const panel = dp.getNextPanelQuestion(), id = panel.getID();
    this.questionPanel = panel;
    panel.setNextButActionCommand(id === 4 ? CityFinder.QUE_DONE_EVENT : CityFinder.QUE_NEXT_EVENT);
    this.el('step').textContent = 'RECORD · 질문 '+id+' / 4';
    this.el('heading').textContent = '휴스턴에서 기준 기록';
    this.el('message').textContent = id === 4 && this.selections[2] === 2 ?
      '브랜드 선호가 없어 세 번째 질문을 건너뛰었습니다.' : '';
    const mgr = dp.gasSAXManager;
    const ids = id === 1 ? mgr.findShopHasGas('name') : dp.getShopListCopy();
    this.plot(mgr.getShopListInfo(ids),false);
    panel.render(this,this.selections[id]);
    this.refreshDPH(false);
  }
  plot(shops, ranked) {
    this.rows = shops;
    this.ranked = ranked;
    const map = this.mapCanvas;
    map.shopLists = [];
    map.labels = new Map(shops.map(s=>[s.id, s.name+' · '+this.address(s)]));
    shops.forEach((s,i)=>this.addStoreToMap(s.x,s.y,i+1,s.id));
    this.el('total').textContent = '주유소 '+shops.length+'곳';
    map.paint(id=>this.pick(id,true), null, ranked);
    this.pick(ranked ? shops[0]?.id : null);
  }
  pick(id, reveal=false) {
    this.selected = id;
    this.mapCanvas.select(id);
    for (const button of this.el('body').querySelectorAll('.result')) {
      const match = button.dataset.id === id;
      button.setAttribute('aria-pressed', String(match));
      if (match && reveal) button.parentNode.scrollTop = button.offsetTop;
    }
    this.updateSummary();
  }
  updateSummary() {
    const row = this.rows?.find(s=>s.id === this.selected);
    const out = this.el('detail');
    if (!row) {
      out.textContent = '지도에서 주유소를 선택하면 상세 정보가 표시됩니다.';
      return;
    }
    const price = row.priceFor(this.fuel());
    const name = document.createElement('b'), info = document.createElement('span');
    name.textContent = row.name+' · '+row.distance+' mi · '+(price?'$'+Number(price).toFixed(2):'해당 연료 없음');
    info.textContent = this.address(row)+' · '+row.phone;
    out.replaceChildren(name,info);
  }
  address(shop) { return shop.address.replace(/\s+/g,' ').replace(/\s+(Houston|Austin),?\s*TX.*$/i,''); }
  fuel() { return Q1_GasType.options[this.selections[1]-1]; }
  describe(id) {
    const s = this.selections;
    if (id === 1) return ['일반 휘발유','중급 휘발유','고급 휘발유','경유'][s[1]-1];
    if (id === 2) return s[2] === 1 ? '브랜드 지정' : '모든 브랜드';
    if (id === 3) return s[3].map(i=>Q3_ChooseBrands.options[i-1]).join(', ');
    return s[4] === 1 ? '가격순' : '거리순';
  }
  summary() { return [1,this.selections[2]===1?3:2,4].map(id=>this.describe(id)).join(' · '); }
  back() {
    const id = this.decisionProcess.nextQuestion;
    this.rebuild(id === 4 && this.selections[2] === 2 ? 2 : id-1);
  }
  edit() { this.rebuild(1); }
  rebuild(target) {
    this.epoch++;
    this.setSPA_Houston(this.resources.houston.xml);
    const dp = this.decisionProcess;
    while (dp.nextQuestion < target) {
      const question = dp.getNextQuestion();
      question.setUserChoice(this.selections[question.getID()]);
      question.doAction();
    }
    this.displayHoustonSearch();
  }
  refreshDPH(done) {
    const xml = this.decisionProcess.getUserDPH();
    this.el('xml').textContent = xml;
    this.el('saveDph').disabled = !done;
    this.el('dphStatus').textContent = done ? '기록 완료' : '기록 중';
    this.el('xmlInfo').textContent = done ? this.summary() : '다음을 누를 때마다 현재 답변이 추가됩니다.';
  }
  downloadDPH() {
    const file = new Blob([this.decisionProcess.getUserDPH()],{type:'application/xml'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = 'CityFinder-DPH.xml';
    document.body.append(link); link.click(); link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),2000);
  }
  /** Returns a string description */
  toString() { return 'CityFinder (SPA automation search engine) demo application.'; }
}
