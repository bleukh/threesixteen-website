'use client'
import {use,useState,useRef} from 'react'

const services=[
 ['Strategy & consulting','الاستراتيجية والاستشارات','Market research, positioning and launch plans','أبحاث السوق والتموضع وخطط الإطلاق'],
 ['Branding & design','الهوية والتصميم','Naming, visual identity and packaging','التسمية والهوية البصرية وتصميم العبوات'],
 ['Digital marketing','التسويق الرقمي','Paid campaigns, media buying and analytics','الحملات المدفوعة وشراء المساحات الإعلانية والتحليلات'],
 ['Social media','التواصل الاجتماعي','Content planning and community management','تخطيط المحتوى وإدارة المجتمعات'],
 ['Web & technology','المواقع والتقنية','Digital experiences, e-commerce and apps','تجارب رقمية ومتاجر إلكترونية وتطبيقات'],
 ['SEO & AI search','تحسين الظهور في محركات البحث','Technical audits and multilingual content strategy','تدقيق تقني واستراتيجية محتوى متعددة اللغات'],
 ['Creative production','الإنتاج الإبداعي','Photography, film and motion design','التصوير والأفلام والرسوم المتحركة'],
 ['AI & automation','الذكاء الاصطناعي والأتمتة','Custom AI assistants, workflow automation and training','مساعدون أذكياء وأتمتة العمليات والتدريب'],
 ['Advertising & PR','الإعلان والعلاقات العامة','Campaigns, events and brand activations','حملات وفعاليات وتجارب للعلامات التجارية']
]
function Mark(){
 return <svg viewBox="0 0 76 76" aria-hidden="true">{[0,22,44].map(y=><path key={y} transform={'translate(0 '+y+')'} d={'M'+(y===22?64:76)+' '+(y===22?2:0)+' L8 14 C-4 17 -2 34 10 31 L'+(y===22?'64 20':'76 17')+'Z'}/>)}</svg>
}
export default function Home({params}){
 const ar=use(params).lang==='ar', t=(en,arabic)=>ar?arabic:en
 const [menu,toggle]=useState(false),[project,select]=useState(1),modal=useRef()
 const talk=t("Let’s talk","لنتحدث")
 function open(n){select(n);modal.current.showModal()}
 return <>
 <title>{t('ThreeSixteen — AI-driven creative & digital agency','ThreeSixteen — وكالة إبداعية ورقمية مدعومة بالذكاء الاصطناعي')}</title>
 <meta name="robots" content="noindex"/>
 <header>
 <a className="logo" dir="ltr" href="#"><Mark/>ThreeSixteen</a>
 <nav className={menu?'open':''} onClick={()=>toggle(false)}>
 <a href="#agency">{t('Agency','الوكالة')}</a>
 <a href="#services">{t('Services','خدماتنا')}</a>
 <a href="#work">{t('Work','أعمالنا')}</a>
 <a href="#ai" onClick={()=>document.querySelector('#ai').open=true}>{t('AI Solutions','حلول الذكاء الاصطناعي')}</a>
 </nav>
 <a className="language" href={ar?'/en':'/ar'}>{t('عربي','EN')}</a>
 <a className="cta" href="#contact">{talk} ↗</a>
 <button className="menu" aria-label={t('Menu','القائمة')} aria-expanded={menu} onClick={()=>toggle(!menu)}>{menu?'×':'☰'}</button>
 </header>
 <main>
 <section className="hero">
 <small><i/>{t('AI-driven creative & digital agency','وكالة إبداعية ورقمية مدعومة بالذكاء الاصطناعي')}</small>
 <h1>{t('Human','إبداع')} <svg aria-hidden="true" viewBox="0 0 100 100">{Array.from({length:6},(_,i)=><rect key={i} x="43" width="14" height="100" transform={'rotate('+i*30+' 50 50)'}/>)}</svg> {t('creativity.','بشري.')}</h1>
 <div className="line">{t('AI-driven','ذكاء اصطناعي')} <span>{t('impact.','مؤثّر.')}<svg viewBox="0 0 300 30" aria-hidden="true"><path d="M3 25 Q110 -3 296 10 Q120 8 55 27" fill="none" stroke="#245BFF" strokeWidth="5"/></svg></span></div>
 <div id="work" dir="ltr">
 <div className="tile check"/>
 {[1,2,3].map(n=><button key={n} className={'tile photo p'+n} onClick={()=>open(n)}><b>P{n}</b></button>)}
 <div className="tile green"><Mark/></div>
 </div>
 <div className="base"><span>{t('Cyprus   /   Lebanon   /   Saudi Arabia','قبرص   /   لبنان   /   السعودية')}</span>
 <button className="cta" onClick={()=>open(1)}>{t('Explore our work','اكتشف أعمالنا')} ↗</button>
 <a href="#agency">{t('Scroll down','مرّر للأسفل')} ↓</a></div>
 </section>
 <section id="agency"><small>01 / {t('Agency','الوكالة')}</small>
 <h2>{t('We build brands, digital experiences and AI tools for businesses across the GCC and Lebanon.','نصمّم الهويات والتجارب الرقمية ونطوّر أدوات الذكاء الاصطناعي للشركات في الخليج ولبنان.')}</h2></section>
 <section id="services"><small>02 / {t('Services','خدماتنا')}</small>
 {services.map(([en,arabic,desc,translation],i)=><details key={en} id={i===7?'ai':undefined}><summary>{t(en,arabic)}</summary><p>{t(desc,translation)}</p></details>)}</section>
 <section id="contact"><small>03 / {talk}</small><h2><a href="mailto:hello@threesixteen.me">hello@threesixteen.me ↗</a></h2></section>
 </main>
 <dialog ref={modal} dir="ltr">
 <div className={'photo p'+project}><b>P{project}</b></div>
 <button className="close" aria-label={t('Close','إغلاق')} onClick={()=>modal.current.close()}>×</button>
 <footer><button aria-label={t('Previous','السابق')} onClick={()=>select(project===1?3:project-1)}>←</button>{t('Portfolio placeholder','صورة مؤقتة')}<button aria-label={t('Next','التالي')} onClick={()=>select(project%3+1)}>→</button></footer>
 </dialog></>
}
