// JavaScript port of cityfind/gui/QuestionPanel.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.


/**
 * <p>Description: Panel to display a question to collect a user decision choice. </p>
 * <p>Copyright: Copyright (c) 2001 - 2013 Chon Chung</p>
 * <p>Company: </p>
 * @author Chon Chung
 * @version Demo 0.7
 */
export class QuestionPanel {

  /**
   * Constructor.
   *
   * @param parent                The main frame reference to pass the button event.
   * @param questionForDisplay    Question panel reference for display.
   * @param actionCommand         ActionCommand for the 'Next' button.
   */
  constructor(que) { this.setNextQuestion(que); }
  /** Removes the last question, and displays a new question on the panel. */
  setNextQuestion(que) { this.que = que; }
  /**
   * Returns the currently display question reference.
   * @return    the currently display question reference
   */
  getQuestion() { return this.que; }
  /**
   * Sets the Next button ActionCommand.
   * @param actionCommand         ActionCommand for the 'Next' button.
   */
  setNextButActionCommand(command) { this.command = command; }
  getID() { return this.que.getID(); }
  doAction() { this.que.doAction(); }
  doAutoAction() { this.que.doAutoAction(); }
  setNextQuestionStatus() { this.que.setNextQuestion(); }
  itemStateChanged(value) { this.que.setUserChoice(value); }
  render(parent, selected) {
    const id = this.getID(), multi = id === 3;
    const form = document.createElement('form');
    const field = document.createElement('fieldset');
    field.innerHTML = '<legend>'+this.title+'</legend><p class="helper">'+this.description+'</p>';
    const options = document.createElement('div');
    options.className = 'options';
    for (const [i, [title, hint]] of this.options.entries()) {
      const label = document.createElement('label');
      label.innerHTML = '<input name="answer" value="'+(i+1)+'" type="'+(multi?'checkbox':'radio')+'">'+
        '<span><strong>'+title+'</strong><small>'+hint+'</small></span>';
      label.firstChild.checked = multi ? selected.includes(i+1) : selected === i+1;
      options.append(label);
    }
    field.append(options);
    const bar = document.createElement('div');
    bar.className = 'actions';
    if (id > 1) bar.append(parent.button('이전', () => parent.back(), 'secondary'));
    const submit = parent.button(id===4?'휴스턴 결과 보기':'다음', null);
    submit.type = 'submit';
    bar.append(submit);
    form.append(field,bar);
    const update = () => {
      const ids = [...options.querySelectorAll('input:checked')].map(e=>Number(e.value));
      submit.disabled = ids.length === 0;
      const value = multi ? ids : ids[0];
      this.itemStateChanged(value);
      parent.selections[id] = value;
      if (id === 1) parent.updateSummary();
    };
    form.onchange = update;
    form.onsubmit = event => {
      event.preventDefault();
      if (!submit.disabled) parent.actionPerformed(this.command);
    };
    parent.el('body').replaceChildren(form);
    update();
  }
}
