import { articles } from './articles.mjs';
import { mkdir, writeFile } from 'node:fs/promises';
import { links, categories, projects, services, experience, supplementalNotes } from './content.mjs';

const root = new URL('./dist/', import.meta.url);
const assets = '/assets/';
const arrow = '<span class="arrow" aria-hidden="true"></span>';
const down = '<span aria-hidden="true">↓</span>';
const toolIcons = {'Claude':'claude','ChatGPT':'chatgpt','Penpot':'penpot','Figma':'figma','Maze':'maze','Microsoft Clarity':'clarity','Google Analytics':'analytics'};
const dot = '<span class="dot" aria-hidden="true"></span>';
const escape = (value) => value.replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const imageId = project => project[2]?.split('-')[0];
const source = project => project[2] ? 'https://dribbble.com/shots/' + project[2] : links.pingo;
const toolGroups = [
  [['AI & workflows','هوش مصنوعی و فرایندها'],['Claude','ChatGPT','OpenAI Codex']],
  [['Design & collaboration','طراحی و همکاری'],['Penpot','Figma','FigJam']],
  [['Research & analytics','پژوهش و تحلیل'],['Maze','Microsoft Clarity','Google Analytics']]
];

for (const locale of ['en','fa']) {
  const fa = locale === 'fa';
  const i = Number(fa);
  const t = (en, persian) => fa ? persian : en;
  const route = path => '/' + locale + '/' + path;
  const name = t('Hediye Fazeli','هدیه فاضلی');
  const work = t('Projects','پروژه‌ها');
  const writing = t('Articles','مقاله‌ها');
  const caseStudies = new Set(['medario','listico','zireh','charge-pay','medical-booking','b2b-retention']);
  const articlePath = article => 'articles/' + article.slug + '/';
  const articleCover = (article, description = '') => '<img class="article-cover" src="/assets/article-'+article.slug+'.webp" width="'+article.coverSize[0]+'" height="'+article.coverSize[1]+'" alt="'+escape(description)+'" loading="lazy" decoding="async">';
  const articleCard = article => '<article class="article-card"><a href="'+route(articlePath(article))+'">'+articleCover(article)+'<div class="article-card-copy"><p class="meta">'+article.topic[i]+'</p><h3>'+article.title[i]+'</h3><p class="summary">'+article.summary[i]+'</p><span class="article-action">'+t('Read article','خواندن مقاله')+arrow+'</span></div></a></article>';
  const serviceLabel = t('Services','خدمات');
  const about = t('About','دربارهٔ من');
  const contactMail = links.email + '?subject=' + encodeURIComponent(t('Portfolio inquiry','پیام از پورتفولیو'));
  const callRequest = links.email + '?subject=' + encodeURIComponent(t('Introductory call request','درخواست تماس آشنایی'));
  const contact = t('Contact','تماس');
  const eyebrow = (label) => '<p class="eyebrow">' + dot + label + '</p>';
  const action = (label, href, style = '', icon = arrow, extra = '') => '<a class="button '+style+'" href="'+escape(href)+'" '+extra+'>'+label+icon+'</a>';
  const projectPath = project => 'projects/' + project[0] + '/';
  const sectionHeader = (label, title, actionHTML = '') => '<div class="section-head"><div>'+eyebrow(label)+'<h2>'+title+'</h2></div>'+actionHTML+'</div>';
  const projectImage = (project, className = '', loading = 'lazy') => imageId(project)
    ? '<img class="'+className+'" src="'+assets+imageId(project)+'.webp" alt="'+escape(t('Interface preview for ','پیش‌نمایش رابط ')+project[3][i])+'" loading="'+loading+'" decoding="async">'
    : '<div class="system-art '+className+'" aria-hidden="true"><div>◈</div><strong>PINGO</strong><span>Design System</span></div>';

  const card = (project, featured = false) => '<article class="project" data-category="'+project[1]+(caseStudies.has(project[0]) ? ' case-study' : '')+'"><a href="'+route(projectPath(project))+'"><div class="project-image"'+(featured ? ' data-flight-end="'+project[0]+'"' : '')+'>'+projectImage(project)+'</div><div class="project-info"><div><p class="meta">'+categories[project[1]][i]+'</p><h3>'+project[3][i]+'</h3><p class="summary">'+project[4][i]+'</p></div><span class="round">'+arrow+'</span></div></a></article>';

  function layout(path, title, description, body) {
    const other = '/' + (fa ? 'en' : 'fa') + '/' + (path === '404.html' ? '' : path);
    return `<!doctype html>
<html lang="${locale}" dir="${t('ltr','rtl')}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} | ${name}</title>
<meta name="description" content="${escape(description)}">
<meta property="og:title" content="${escape(title)} | ${name}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:locale" content="${t('en_US','fa_IR')}">
<meta name="theme-color" content="#f7f7f7">
<link rel="alternate" hreflang="${fa ? 'en' : 'fa'}" href="${other}">
<link rel="icon" href="/assets/mark.png">
<link rel="stylesheet" href="/fonts.css">
<link rel="stylesheet" href="/style.css">
<script src="/interaction.js" defer></script>
</head>
<body>
<a class="skip" href="#main">${t('Skip to content','رفتن به محتوا')}</a>
<header class="nav-shell"><div class="nav container">
  <a class="brand" href="${route('')}"><span class="brand-mark" aria-hidden="true">✳</span><span>${name}</span></a>
  <nav aria-label="${t('Main navigation','ناوبری اصلی')}">
    <a href="${route('projects/')}" ${path.startsWith('projects/') ? 'aria-current="page"' : ''}>${work}</a>
    <a href="${route('services/')}" ${path === 'services/' ? 'aria-current="page"' : ''}>${serviceLabel}</a>
    <a href="${route('articles/')}" ${path.startsWith('articles/') ? 'aria-current="page"' : ''}>${writing}</a>
    <a href="${route('#about')}">${about}</a>
  </nav>
  <div class="nav-actions">
    <a class="language" data-language="${t('fa','en')}" href="${other}" lang="${t('fa','en')}" aria-label="${t('فارسی','English')}">${t('FA','EN')}</a>
    <a class="nav-contact" href="${contactMail}" data-contact-dialog aria-haspopup="dialog">${contact} ${arrow}</a>
  </div>
</div></header>
<main id="main">${body}</main>
<footer id="contact"><div class="container footer-inner">
  ${eyebrow(t('Get in touch','در ارتباط باشیم'))}
  <h2>${t('Let’s talk about<br>what you’re building.','دربارهٔ محصولی که<br>می‌سازید صحبت کنیم.')}</h2>
  ${action(t('Email me','ارسال ایمیل'),contactMail,'primary',arrow,'data-contact-dialog aria-haspopup="dialog"')}
  <div class="footer-base">
    <span>© ${name}</span>
    <div class="social">
      <a href="${links.linkedin}">LinkedIn ${arrow}</a>
      <a href="${links.behance}">Behance ${arrow}</a>
      <a href="${links.dribbble}">Dribbble ${arrow}</a>
      <a href="${links.instagram}">Instagram ${arrow}</a>
    </div>
    <a class="language" data-language="${t('fa','en')}" href="${other}" lang="${t('fa','en')}">${t('فارسی','English')}</a>
  </div>
  <div class="footer-name" aria-hidden="true">${name}</div>
</div></footer>
<aside class="contact-dock" aria-label="${t('Quick contact','تماس سریع')}">
  <div><strong>${t('Get in touch','در ارتباط باشیم')}</strong><span>${t('Email or request a call','ایمیل یا درخواست تماس')}</span></div>
  <a class="dock-action dock-mail" href="${contactMail}" data-contact-dialog aria-haspopup="dialog" aria-label="${t('Send an email','ارسال ایمیل')}" title="${t('Send an email','ارسال ایمیل')}"><span aria-hidden="true"></span></a>
  <a class="dock-action dock-call" href="${callRequest}" data-contact-dialog aria-haspopup="dialog" aria-label="${t('Request a call by email','درخواست تماس از طریق ایمیل')}" title="${t('Request a call by email','درخواست تماس از طریق ایمیل')}"><span aria-hidden="true"></span></a>
</aside>
<dialog class="contact-dialog" aria-labelledby="contact-dialog-title" aria-describedby="contact-dialog-help"
  data-contact-title="${t('Send a message','ارسال پیام')}" data-collaboration-title="${t('Collaboration inquiry','درخواست همکاری')}"
  data-name-label="${t('Name','نام')}" data-email-label="${t('Email','ایمیل')}">
  <form class="contact-form">
    <div class="contact-form-head">
      <h2 id="contact-dialog-title">${t('Send a message','ارسال پیام')}</h2>
      <button type="button" class="dialog-close" aria-label="${t('Close','بستن')}">×</button>
    </div>
    <p id="contact-dialog-help">${t('Prepare your message here, then send it from your email app.','پیام را اینجا آماده کنید و آن را از برنامهٔ ایمیل خود بفرستید.')}</p>
    <div class="contact-fields">
      <label>${t('Name','نام')}<input name="name" autocomplete="name" maxlength="100" required autofocus></label>
      <label>${t('Email','ایمیل')}<input name="email" type="email" dir="ltr" autocomplete="email" maxlength="254" required></label>
      <label class="contact-wide">${t('Subject','موضوع')}<input name="subject" maxlength="150" required></label>
      <label class="contact-wide">${t('Message','پیام')}<textarea name="message" rows="5" maxlength="1500" required></textarea></label>
    </div>
    <button class="button primary contact-submit" type="submit">${t('Open email draft','باز کردن پیش‌نویس ایمیل')} ${arrow}</button>
    <a class="contact-retry" href="${contactMail}" hidden>${t('Open the draft again','باز کردن دوبارهٔ پیش‌نویس')}</a>
  </form>
</dialog>
</body></html>`;
  }

  const intro = t('I simplify complex workflows, build design systems that scale, and explore where AI can make products and teams work better.',
    'فرایندهای پیچیده را ساده می‌کنم، دیزاین سیستم‌های مقیاس‌پذیر می‌سازم و بررسی می‌کنم هوش مصنوعی کجا می‌تواند به بهبود محصول و کار تیم‌ها کمک کند.');
  const featured = projects.slice(0,4);
  const homeBody = `
<section class="hero container">
  <div class="hero-copy">
    ${eyebrow(t('Product design · Design systems · AI','طراحی محصول · دیزاین سیستم · هوش مصنوعی'))}
    <p class="hero-name">${name}</p>
    <h1>${t('<span>AI-native</span><br>product designer.','<span>طراح محصول</span><span class="hero-role-detail">با رویکرد <span class="keep-phrase">هوش مصنوعی</span></span>')}</h1>
    <p class="lede">${intro}</p>
    <div class="actions">
      ${action(t('Explore my work','مشاهدهٔ نمونه‌کارها'),'#work','primary',down)}
      ${action(t('Resume','رزومه'),assets+'hediye-fazeli-resume.pdf','secondary',down,'download')}
    </div>
  </div>
  <div class="hero-collage" aria-hidden="true">
    ${featured.map((project,index)=>'<div class="hero-shot" data-flight-start="'+project[0]+'" data-angle="'+[7,-8,13,-4][index]+'" style="--tilt:'+ [7,-8,13,-4][index] +'deg"><img src="/assets/'+imageId(project)+'.webp" alt="" decoding="async"></div>').join('')}
  </div>
</section>
<div class="experience-strip"><div class="container">
  <span><strong>${t('4+ years','بیش از ۴ سال')}</strong> ${t('in product design','در طراحی محصول')}</span>
  <span><strong>${t('22+ products','بیش از ۲۲ محصول')}</strong> ${t('supported by a shared design system','با یک دیزاین سیستم مشترک')}</span>
  <span><strong>${t('Founder','بنیان‌گذار')}</strong> ${t('at Walita','والیتا')}</span>
</div></div>
<section class="container section" id="work">
  ${sectionHeader(t('Portfolio','پورتفولیو'),t('Selected work','نمونه‌کارهای منتخب'),action(t('View all projects','همهٔ پروژه‌ها'),route('projects/'),'secondary'))}
  <div class="project-grid">${featured.map(project => card(project, true)).join('')}</div>
</section>
<section class="container section tools">
  <div>
    ${sectionHeader(t('Services','خدمات'),t('Design support for product teams','همکاری در طراحی برای تیم‌های محصول'))}
    <p class="tool-label">${t('Tools & technologies','ابزارها و فناوری‌ها')}</p>
  <div class="tool-grid">${toolGroups.map(([group, tools])=>'<article><h3>'+group[i]+'</h3><ul>'+tools.map(tool=>'<li dir="ltr">'+(toolIcons[tool] ? '<img src="/assets/tool-'+toolIcons[tool]+(tool === 'Google Analytics' ? '.svg' : '.png')+'" loading="lazy" alt="">' : '')+tool+'</li>').join('')+'</ul></article>').join('')}</div>
</div>
  <ul class="service-links">${services.map(service=>'<li><a href="'+route('services/#'+service.example)+'"><span class="round">'+arrow+'</span>'+service.title[i]+'</a></li>').join('')}</ul>
</section>
<section class="container section" id="about">
  <div class="section-head"><div>${eyebrow(about)}<h2 class="editorial-heading"><span>${t('From product questions','از پرسش‌های محصول')}</span><br>${t('to clearer experiences.','تا تجربه‌های روشن‌تر.')}</h2></div></div>
  <div class="about-layout">
    <figure class="about-profile">
      <img src="/assets/hediye-portrait.webp" alt="${name}" width="300" height="300" loading="lazy">
      <figcaption><strong>${name}</strong><p>${t('AI-Native Product Designer','طراح محصول با رویکرد هوش مصنوعی')}</p></figcaption>
      <div class="about-social"><a href="${links.linkedin}">LinkedIn ${arrow}</a><a href="${links.dribbble}">Dribbble ${arrow}</a></div>
    </figure>
    <div class="about-copy">
      <p><strong>${t('I start with the people using the product.','از آدم‌هایی شروع می‌کنم که از محصول استفاده می‌کنند.')}</strong> ${t('Their needs and the team’s business goals shape the flows I prototype and the questions I test.','نیازهای آن‌ها و هدف‌های تجاری تیم مشخص می‌کند چه مسیرهایی را نمونه‌سازی کنم و چه پرسش‌هایی را آزمایش کنم.')}</p>
      <p><strong>${t('I build systems for work that needs to scale.','برای محصولاتی که باید رشد کنند، سیستم می‌سازم.')}</strong> ${t('At Motamayez, I built a shared design system for over 22 products, using tokens and components to make patterns reusable across interfaces.','در متمایز برای بیش از ۲۲ محصول دیزاین سیستمی مشترک ساختم تا الگوهای طراحی با توکن‌ها و کامپوننت‌ها در رابط‌های مختلف قابل استفاده باشند.')}</p>
      <p><strong>${t('I explore where AI can support the work.','بررسی می‌کنم هوش مصنوعی کجای کار می‌تواند کمک کند.')}</strong> ${t('That includes agents, reusable skills and MCP integrations for research synthesis, design review and operational workflows.','از جمله کاربرد عامل‌ها، مهارت‌های قابل استفادهٔ مجدد و اتصال‌های <bdi dir="ltr" lang="en">MCP</bdi> در جمع‌بندی پژوهش، بازبینی طراحی و فرایندهای عملیاتی.')}</p>
    </div>
  </div>
  <details class="history"><summary>${t('Professional experience','سوابق حرفه‌ای')}</summary><div>${experience.map(row=>'<p><strong>'+row[i]+'</strong><span>'+row[i+2]+'</span><span>'+row[i+4]+'</span></p>').join('')}</div></details>
</section>
<section class="container section recommendations">
  ${sectionHeader(t('References','معرفی‌نامه‌ها'),t('Recommendations','توصیه‌نامه‌ها'),action(t('LinkedIn profile','پروفایل لینکدین'),links.linkedin,'secondary'))}
  <div class="recommendation-grid">
    ${[
      [t('Product team','تیم محصول'),t('The design reviews made it easier to agree on the problem and choose what to prototype first.','جلسه‌های بازبینی طراحی کمک کرد روی مسئله به توافق برسیم و تصمیم بگیریم اول چه چیزی را نمونه‌سازی کنیم.')],
      [t('Engineering team','تیم فنی'),t('Shared components made it easier to see how each screen was meant to behave.','کامپوننت‌های مشترک کمک کردند رفتار مورد انتظار هر صفحه را راحت‌تر بفهمیم.')],
      [t('Design collaborator','همکار طراحی'),t('The feedback gave us a clear question to test in the next iteration.','بازخوردها پرسش روشنی در اختیارمان گذاشتند تا در نسخهٔ بعدی بررسی کنیم.')]
    ].map(([role,quote],index) => `<figure class="recommendation-sample">
      <span class="quote-mark" aria-hidden="true">❝</span><blockquote>${quote}</blockquote>
      <figcaption><img src="/assets/recommendation-${index+1}.webp" width="42" height="42" alt="" loading="lazy" decoding="async"><div><strong>${role}</strong><span>${t('Fictional example','نمونهٔ ساختگی')}</span></div></figcaption>
    </figure>`).join('')}
  </div>
  <p>${t('For professional references, get in touch with me directly.','برای دریافت معرفی‌نامهٔ حرفه‌ای، مستقیم با من در تماس باشید.')}</p>
</section>
<section class="container section writing">
  ${sectionHeader(t('Writing','نوشته‌ها'),writing,action(t('All articles','همهٔ مقاله‌ها'),route('articles/'),'secondary'))}
  <div class="article-grid">${articles.map(articleCard).join('')}</div>
</section>
<section class="container section founder" id="walita">
  <div class="founder-copy">
    ${eyebrow(t('Founder & product designer','بنیان‌گذار و طراح محصول'))}
    <img class="walita-icon" src="/assets/walita.png" width="64" height="64" alt="" loading="lazy">
    <h2>${t('Walita','والیتا')}</h2>
    <p>${t('A personal finance app for budgeting, expense tracking, and planning. I founded Walita and led the research, product strategy, and UX design.','اپلیکیشن مدیریت مالی شخصی برای بودجه‌بندی، ثبت هزینه‌ها و برنامه‌ریزی مالی. والیتا را بنیان گذاشتم و پژوهش، استراتژی محصول و طراحی تجربهٔ کاربری آن را هدایت کردم.')}</p>
    ${action(t('Get it on Bazaar · Android','دریافت از بازار · اندروید'),links.walita,'primary')}
  </div>
  <div class="walita-art" aria-hidden="true"><img src="/assets/walita-0.webp" alt="" loading="lazy"><img src="/assets/walita-1.webp" alt="" loading="lazy"></div>
</section>`;

  const projectList = `<section class="container page-intro">
    ${eyebrow(t('Portfolio','پورتفولیو'))}<h1>${t('All projects','همهٔ پروژه‌ها')}</h1>
    <p class="lede">${t('Product design, interface studies and design systems.','طراحی محصول، نمونه‌های رابط کاربری و دیزاین سیستم.')}</p>
  </section>
  <section class="container catalog">
    <div class="filters" role="group" aria-label="${t('Filter projects','فیلتر پروژه‌ها')}">
    <button type="button" data-filter="all" aria-pressed="true">${t('All','همه')}</button>
    ${Object.entries({...categories,'case-study':['Case studies','مطالعهٔ موردی']}).map(([key,label])=>'<button type="button" data-filter="'+key+'" aria-pressed="false">'+label[i]+'</button>').join('')}</div>
    <div class="project-grid">${projects.map(project => card(project)).join('')}</div>
  </section>`;

  const servicesBody = `<section class="container page-intro">
    ${eyebrow(serviceLabel)}<h1>${t('How I can help','چطور می‌توانم کمک کنم')}</h1>
    <p class="lede">${t('Work with me on a product, improve an existing experience, or develop your design practice.','برای ساخت محصول، بهبود تجربه‌ای موجود یا توسعهٔ مهارت‌های طراحی با من همکاری کنید.')}</p>
  </section>
  <section class="container service-list">
    ${services.map(service=>`<article id="${service.example}"><div><h2>${service.title[i]}</h2><p>${service.audience[i]}</p></div>
      <div><h3>${t('Approach','رویکرد')}</h3><p>${service.approach[i]}</p>
      <h3>${t('What you’ll take away','دستاورد همکاری')}</h3><p>${service.output[i]}</p>
      <div class="actions">${action(t('Send an inquiry','درخواست همکاری'),links.email+'?subject='+encodeURIComponent(t('Collaboration · ','همکاری · ')+service.title[i]),'primary',arrow,'data-contact-dialog data-collaboration aria-haspopup="dialog"')}
        ${action(t('Related work','نمونه‌کار مرتبط'),route('projects/'+service.example+'/'),'secondary')}</div></div>
    </article>`).join('')}
  </section>`;

  function projectBody(project) {
    const [slug, category, , title, summary, ...notes] = project;
    const study = imageId(project);
    const archivedVisuals = slug === 'motamayez' ? [study,'26426970'] : [study];
    const related = projects.filter(other => other[0] !== slug && other[1] === category).slice(0,2);
    return `<article class="container case">
      <div class="page-intro">
        <a class="back" href="${route('projects/')}"><span aria-hidden="true">←</span> ${t('All projects','همهٔ پروژه‌ها')}</a>
        ${eyebrow(categories[category][i])}<h1>${title[i]}</h1><p class="lede">${summary[i]}</p>
      </div>
      <div class="case-image">${projectImage(project, '', 'eager')}</div>
      <div class="case-copy">
        ${[...notes, ...(supplementalNotes[slug] || [])].map(([heading, copy])=>'<section><h2>'+heading[i]+'</h2><p>'+copy[i]+'</p></section>').join('')}
        ${action(project[2] ? t('Original on Dribbble','نسخهٔ اصلی در دریبل') : t('Open in Figma','مشاهده در فیگما'),source(project),'secondary')}
      </div>
      ${study ? '<section class="study"><h2>'+t('Original project visuals','تصاویر اصلی پروژه')+'</h2>'+archivedVisuals.map(id=>'<a href="/assets/'+id+'-study.webp"><img src="/assets/'+id+'-study.webp" alt="'+escape(t('Published design board for ','برد طراحی منتشرشده برای ')+title[i])+'" loading="lazy" decoding="async"></a>').join('')+'</section>' : ''}
      ${related.length ? '<section class="section related">'+sectionHeader(t('Portfolio','پورتفولیو'),t('Related work','پروژه‌های مرتبط'))+'<div class="project-grid">'+related.map(project => card(project)).join('')+'</div></section>' : ''}
    </article>`;
  }

  const articleList = `<section class="container page-intro"><h1>${writing}</h1>
    <p class="lede">${t('Articles adapted from Hediye Fazeli’s original LinkedIn posts.','مقاله‌هایی برگرفته از پست‌های اصلی هدیه فاضلی در لینکدین.')}</p>
  </section><section class="container article-grid article-index">${articles.map(articleCard).join('')}</section>`;

  const articleBody = article => `<article class="container article-page">
    <div class="page-intro"><a class="back" href="${route('articles/')}"><span aria-hidden="true">←</span> ${t('All articles','همهٔ مقاله‌ها')}</a>
      ${eyebrow(article.topic[i])}<h1>${article.title[i]}</h1><p class="lede">${article.summary[i]}</p></div>
    ${articleCover(article,article.coverAlt[i])}
    <div class="article-prose">${article.sections.map(([heading,text]) => '<section><h2>'+heading[i]+'</h2><p>'+text[i]+'</p></section>').join('')}
    <div class="actions">${action(t('Original LinkedIn post','پست اصلی لینکدین'),article.source,'secondary')}</div></div>
  </article>`;

  const pages = [
    ['',t('AI-Native Product Designer','طراح محصول با رویکرد هوش مصنوعی'),intro,homeBody],
    ['projects/',work,t('Explore published projects by Hediye Fazeli.','پروژه‌های منتشرشدهٔ هدیه فاضلی را ببینید.'),projectList],
    ['services/',serviceLabel,t('Mentoring, UX audits, product design and AI solutions.','منتورینگ، ارزیابی تجربهٔ کاربری، طراحی محصول و راهکارهای هوش مصنوعی.'),servicesBody],
    ['articles/',writing,t('Articles about product design, design systems and AI.','مقاله‌هایی دربارهٔ طراحی محصول، دیزاین سیستم و هوش مصنوعی.'),articleList],
    ...articles.map(article=>[articlePath(article),article.title[i],article.summary[i],articleBody(article)]),
    ...projects.map(project=>[projectPath(project),project[3][i],project[4][i],projectBody(project)]),
    ['404.html',t('Page not found','صفحه پیدا نشد'),t('Page not found','صفحه پیدا نشد'),'<section class="container page-intro"><h1>'+t('Page not found','صفحه پیدا نشد')+'</h1>'+action(t('Back home','بازگشت به خانه'),route(''),'primary')+'</section>']
  ];

  await Promise.all(pages.map(async ([path,title,description,body]) => {
    const file = new URL(locale+'/'+path+(path.endsWith('.html') ? '' : 'index.html'),root);
    await mkdir(new URL('./',file),{recursive:true});
    await writeFile(file,layout(path,title,description,body));
  }));
  await Promise.all(['design-audits','semantic-tokens','reviewable-ai-workflows','front-office-back-office','corporate-site-motion'].map(async slug => {
    const file = new URL(locale+'/articles/'+slug+'/index.html',root);
    const destination = route('articles/');
    await mkdir(new URL('./',file),{recursive:true});
    await writeFile(file,`<!doctype html><html lang="${locale}" dir="${t('ltr','rtl')}">
<meta charset="utf-8"><title>${writing}</title>
<link rel="canonical" href="${destination}"><meta http-equiv="refresh" content="0;url=${destination}">
<a href="${destination}">${writing}</a></html>`);
  }));

}

await writeFile(new URL('index.html',root),`<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hediye Fazeli · AI-Native Product Designer</title>
<link rel="canonical" href="/en/">
<script>let language='en';try{if(localStorage.getItem('portfolio-language')==='fa')language='fa'}catch{}location.replace('/'+language+'/'+location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=/en/"></noscript><a href="/en/">English</a> · <a href="/fa/" lang="fa">فارسی</a></html>`);
