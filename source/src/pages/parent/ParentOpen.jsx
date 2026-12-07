import React from 'react';
import { DCLogic, css, s, truthy, A } from '../../lib/ui.jsx';

// Open the secure link
const CSS = "body{margin:0;background:#F2F5F9}\na{color:#0B5FA5}\n.card{background:#FFFFFF;border:1px solid #E1E7EF;border-radius:14px}\n.btnp{height:48px;padding:0 18px;border-radius:10px;border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF;font:inherit;font-size:16px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\n.btnp:hover{background:#08467A;color:#FFFFFF}\n.btnp[disabled]{background:#94A3B8;border-color:#94A3B8;cursor:not-allowed}\n.lang{height:34px;padding:0 12px;border-radius:999px;font:inherit;font-size:13px;font-weight:600;cursor:pointer}\n.fld{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:600;color:#334155}\n.fld input{height:48px;border:1px solid #CBD5E1;border-radius:10px;padding:0 14px;font:inherit;font-size:18px;font-weight:500;color:#0F172A;background:#FFFFFF;letter-spacing:0.04em}";

export default class ParentOpen extends DCLogic {
  constructor(props) { super(props); this.state = { lang: 'en', dob: '', tries: 0, ok: false }; }
  renderVals() {
    const st = this.state;
    const left = 5 - st.tries;
    const T = {
      en: { title: 'Liam’s secure checklist', lede: 'Bright Steps ABA needs 1 more item for Liam. To open the checklist, enter Liam’s date of birth.', dob: 'Liam’s date of birth', ph: 'MM/DD/YYYY', help: 'For example 03/15/2019.', open: 'Open the checklist',
        wrong: 'That date doesn’t match. ' + left + (left === 1 ? ' try left.' : ' tries left.'), locked: 'This link is locked after 5 tries, to keep Liam’s information safe. Call Priya at (713) 555-0110 and she will send you a new link.', hello: 'Hi Gabriela, you’re in.', go: 'Go to Liam’s checklist',
        f1: 'This link works until 9 Jan 2027. It stops after 5 wrong dates.', f2: 'Our texts and emails never include health details. Everything about Liam stays behind this link.', f3: 'Questions? Call Priya at (713) 555-0110, Monday to Friday, 9 am to 5 pm.', proto: 'Prototype: Liam’s date of birth is 07/22/2020.' },
      es: { title: 'La lista segura de Liam', lede: 'Bright Steps ABA necesita 1 documento más para Liam. Para abrir la lista, escriba la fecha de nacimiento de Liam.', dob: 'Fecha de nacimiento de Liam', ph: 'MM/DD/AAAA', help: 'Por ejemplo 03/15/2019 (mes, día, año).', open: 'Abrir la lista',
        wrong: 'Esa fecha no coincide. Le ' + (left === 1 ? 'queda 1 intento.' : 'quedan ' + left + ' intentos.'), locked: 'Este enlace se bloqueó después de 5 intentos, para proteger la información de Liam. Llame a Priya al (713) 555-0110 y le enviará un enlace nuevo.', hello: 'Hola Gabriela, ya puede entrar.', go: 'Ir a la lista de Liam',
        f1: 'Este enlace funciona hasta el 9 de enero de 2027. Se bloquea después de 5 fechas incorrectas.', f2: 'Nuestros mensajes de texto y correos nunca incluyen datos de salud. Todo lo de Liam está dentro de este enlace.', f3: '¿Preguntas? Llame a Priya al (713) 555-0110, de lunes a viernes, de 9 am a 5 pm.', proto: 'Prototipo: la fecha de nacimiento de Liam es 07/22/2020.' }
    };
    const t = T[st.lang];
    const norm = (v) => { const d = v.replace(/[^0-9]/g, ''); if (d.length === 8) return d; const p = v.split(/[^0-9]+/).filter(Boolean); if (p.length === 3) return p[0].padStart(2, '0') + p[1].padStart(2, '0') + p[2]; return d; };
    const submit = () => {
      if (st.ok || st.tries >= 5) return;
      if (norm(st.dob) === '07222020') this.setState({ ok: true });
      else this.setState({ tries: st.tries + 1 });
    };
    const on = 'border:1px solid #0B5FA5;background:#0B5FA5;color:#FFFFFF', off = 'border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A';
    const locked = st.tries >= 5 && !st.ok;
    return { t, submit, setDob: (e) => this.setState({ dob: e.target.value }), showForm: !st.ok && !locked, locked, ok: st.ok, err: st.tries > 0 && !locked && !st.ok ? t.wrong : '',
      en: () => this.setState({ lang: 'en' }), es: () => this.setState({ lang: 'es' }), enOn: st.lang === 'en' ? 'true' : 'false', esOn: st.lang === 'es' ? 'true' : 'false', enStyle: st.lang === 'en' ? on : off, esStyle: st.lang === 'es' ? on : off };
  }

  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style>{CSS}</style>
        <div style={css("min-height: 100vh; font-family: Inter, system-ui, sans-serif; color: #0F172A; background: #F2F5F9; padding: 32px 16px 48px; box-sizing: border-box")}>
          <main style={css("max-width: 460px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px")}>
            <div style={css("display: flex; justify-content: space-between; align-items: center; gap: 10px")}>
              <div style={css("display: flex; align-items: center; gap: 10px")}>
                <div aria-hidden={"true"} style={css("width: 40px; height: 40px; border-radius: 10px; background: #0B5FA5; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 700")}>
                  {"BS"}
                </div>
                <span style={css("font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 700; font-size: 17px")}>
                  {"Bright Steps ABA"}
                </span>
              </div>
              <div role={"group"} aria-label={"Language"} style={css("display: flex; gap: 6px")}>
                <button type={"button"} className={"lang"} onClick={v.en} aria-pressed={v.enOn} style={css(v.enStyle)}>
                  {"English"}
                </button>
                <button type={"button"} className={"lang"} onClick={v.es} aria-pressed={v.esOn} style={css(v.esStyle)}>
                  {"Español"}
                </button>
              </div>
            </div>
            <section className={"card"} style={css("padding: 22px 20px; display: flex; flex-direction: column; gap: 14px")}>
              <h1 style={css("margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-size: 26px; font-weight: 700")}>
                {s(v.t?.title)}
              </h1>
              <p style={css("margin: 0; font-size: 15px; color: #334155; line-height: 1.55")}>
                {s(v.t?.lede)}
              </p>
              {truthy(v.showForm) && (
                <>
                  <form onSubmit={(e) => { e.preventDefault(); if (typeof v.submit === 'function') v.submit(e); }} style={css("display: flex; flex-direction: column; gap: 12px")}>
                    <label className={"fld"}>
                      {s(v.t?.dob)}
                      <input defaultValue={""} inputMode={"numeric"} autoComplete={"off"} placeholder={v.t?.ph} aria-describedby={"dobhelp"} onChange={v.setDob} />
                    </label>
                    <span id={"dobhelp"} style={css("font-size: 13px; color: #475569")}>
                      {s(v.t?.help)}
                    </span>
                    {truthy(v.err) && (
                      <>
                        <div role={"alert"} style={css("padding: 10px 12px; border-radius: 10px; background: #FEF3F2; color: #7A271A; font-size: 14px")}>
                          {s(v.err)}
                        </div>
                      </>
                    )}
                    <button type={"submit"} className={"btnp"}>
                      {s(v.t?.open)}
                    </button>
                  </form>
                </>
              )}
              {truthy(v.locked) && (
                <>
                  <div role={"alert"} style={css("padding: 12px 14px; border-radius: 10px; background: #FEF3F2; color: #7A271A; font-size: 14px; line-height: 1.55")}>
                    {s(v.t?.locked)}
                  </div>
                </>
              )}
              {truthy(v.ok) && (
                <>
                  <div role={"status"} style={css("padding: 12px 14px; border-radius: 10px; background: #ECFDF3; color: #166534; font-size: 15px; font-weight: 600")}>
                    {s(v.t?.hello)}
                  </div>
                  <A href={"ParentHome.dc.html"} className={"btnp"}>
                    {s(v.t?.go)}
                  </A>
                </>
              )}
            </section>
            <section style={css("display: flex; flex-direction: column; gap: 8px; font-size: 13px; color: #475569; line-height: 1.55; padding: 0 4px")}>
              <span>
                {s(v.t?.f1)}
              </span>
              <span>
                {s(v.t?.f2)}
              </span>
              <span>
                {s(v.t?.f3)}
              </span>
              <span style={css("font-size: 12px; color: #556274")}>
                {s(v.t?.proto)}
              </span>
            </section>
          </main>
        </div>
      </>
    );
  }
}
