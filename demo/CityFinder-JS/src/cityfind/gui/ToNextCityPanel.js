// JavaScript port of cityfind/gui/ToNextCityPanel.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.


/**
 * <p>Title: CityFinder</p>
 * <p>Description: ToNextCity is a panel class to display the Houston city
 *                 search result as text, and the "Search Austin" button.</p>
 *
 * <p>Copyright: Copyright (c) 2001 ~ 2003 Chon Chung</p>
 * @author Chon Chung
 * @version Demo 0.6
 */
export class ToNextCityPanel {

  constructor(parent) { this.parent = parent; }
  /** Sets the TextArea's text for displaying the stores' contact information. */
  setText(text) { this.parent.el('heading').textContent = text; }
  render(shops, city) {
    const app = this.parent, el = app.el('body');
    el.replaceChildren();
    this.setText(city === 'houston' ? '휴스턴 검색 결과' : '오스틴 자동 검색 결과');
    const summary = document.createElement('div');
    summary.className = 'summary';
    summary.textContent = app.summary()+' · '+shops.length+'곳';
    const actions = document.createElement('div');
    actions.className = 'actions';
    actions.append(app.button('조건 수정',()=>app.edit(), 'secondary'));
    actions.append(city === 'houston'
      ? app.button('오스틴에서 재생',()=>app.actionPerformed('ONE CLICK'),'primary play')
      : app.button('휴스턴 결과 보기',()=>app.displayHoustonResults()));
    const list = document.createElement('div');
    list.className = 'list';
    if (!shops.length) list.textContent = '조건에 맞는 주유소가 없습니다.';
    shops.forEach((shop, i) => {
      const row = app.button('', () => app.pick(shop.id), 'result');
      row.dataset.id = shop.id;
      row.innerHTML = '<span class="rank"></span><span class="identity"><b></b><small></small></span><span class="amount"><b></b><small></small></span>';
      row.querySelector('.rank').textContent = i+1;
      row.querySelector('.identity b').textContent = shop.name;
      row.querySelector('.identity small').textContent = app.address(shop);
      const cost = '$'+Number(shop.priceFor(app.fuel())).toFixed(2);
      const distance = shop.distance + ' mi';
      const firstPrice = app.selections[4] === 1;
      row.querySelector('.amount b').textContent = firstPrice ? cost : distance;
      row.querySelector('.amount small').textContent = firstPrice ? distance : cost;
      list.append(row);
    });
    el.append(summary, actions, list);
  }
}
