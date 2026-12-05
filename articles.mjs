const linkedinPost = slug => 'https://www.linkedin.com/posts/hediye-fazeli-449620248_' + slug;

export const articles = [
  {
    slug: 'conversion-and-dark-patterns',
    source: linkedinPost('productdesign-productstrategy-darkpatterns-share-7534892436993581056-ZxjW/'),
    coverSize: [512, 300],
    coverAlt: ['A coral toggle placed at the split between two paths', 'کلید مرجانی در محل دوشاخه‌شدن مسیر'],
    topic: ['Product strategy', 'استراتژی محصول'],
    title: ['When higher conversion hides a design problem', 'وقتی افزایش نرخ تبدیل یک مشکل طراحی را پنهان می‌کند'],
    summary: ['What refunds, churn, retention and trust can tell us about a decision that improves conversion.', 'بازگشت وجه، ریزش، حفظ مشتری و اعتماد کاربر چه تصویری از تصمیمی می‌دهند که نرخ تبدیل را بالا برده؟'],
    sections: [
      [
        ['A metric can tell only part of the story', 'یک شاخص فقط بخشی از ماجرا را نشان می‌دهد'],
        ['A team discussion about dark patterns made me think about the tension between short-term business targets and users’ long-term interests. For example, preselecting a paid subscription at checkout might increase conversion. The conversion rate alone cannot tell us whether the choice helped customers or whether they understood what they had agreed to.', 'در یکی از جلسه‌های اشتراک دانش تیم دربارهٔ الگوهای فریبنده صحبت کردیم. برایم جالب بود که هدف کوتاه‌مدت کسب‌وکار گاهی با منفعت بلندمدت کاربر تعارض دارد. برای مثال، فعال‌بودن پیش‌فرض یک اشتراک پولی در مرحلهٔ خرید ممکن است نرخ تبدیل را بالا ببرد. عدد تبدیل به‌تنهایی نشان نمی‌دهد مشتری از این انتخاب سود برده یا اصلاً متوجه شده چه چیزی را پذیرفته است.']
      ],
      [
        ['Check what happens after conversion', 'اتفاق‌های بعد از تبدیل را هم بررسی کنید'],
        ['Look at refund requests, churn, retention and user trust alongside conversion. A gain in one metric can come at a cost elsewhere. Before optimizing a KPI, assess the trade-off for the customer, the business and the product as a whole.', 'در کنار نرخ تبدیل، درخواست بازگشت وجه، ریزش، حفظ مشتری و اعتماد کاربر را بسنجید. رشد یک شاخص ممکن است به قیمت افت شاخص‌های دیگر تمام شود. پیش از بهینه‌سازی یک <bdi dir="ltr" lang="en">KPI</bdi>، پیامد تصمیم را برای کاربر، کسب‌وکار و کل محصول بررسی کنید.']
      ]
    ]
  },
  {
    slug: 'product-judgment-with-ai',
    source: linkedinPost('ai-productdesign-afyaezaewaexaepagpaesabraexahyaeaaepahyaeuaez-share-7505572753714991104-sQpK/'),
    coverSize: [512, 300],
    coverAlt: ['A green interface prototype standing in front of alternative wireframes', 'نمونهٔ اولیهٔ سبزرنگِ رابط در مقابل وایرفریم‌های دیگر'],
    topic: ['AI-native design', 'طراحی مبتنی بر هوش مصنوعی'],
    title: ['AI makes prototypes faster. What is worth building?', 'هوش مصنوعی نمونه‌سازی را سریع‌تر می‌کند؛ چه چیزی ارزش ساختن دارد؟'],
    summary: ['As ideas become easier to prototype, choosing the right direction becomes more important.', 'هرچه نمونه‌سازی ایده‌ها آسان‌تر شود، انتخاب مسیر درست اهمیت بیشتری پیدا می‌کند.'],
    sections: [
      [
        ['Use the speed to explore', 'از سرعت برای بررسی گزینه‌ها استفاده کنید'],
        ['AI shortens the distance between an idea and a testable prototype, so a team can explore more alternatives sooner. A feature can be feasible and even requested by users while still falling outside the product direction or delivering too little impact for the effort it takes.', 'هوش مصنوعی فاصلهٔ ایده تا نمونهٔ قابل‌آزمون را کوتاه می‌کند و تیم می‌تواند راه‌حل‌های بیشتری را زودتر بررسی کند. یک قابلیت ممکن است هم قابل ساخت باشد و هم کاربران آن را خواسته باشند، اما با مسیر محصول هم‌راستا نباشد یا به اندازهٔ هزینه‌ای که به تیم تحمیل می‌کند اثر نداشته باشد.']
      ],
      [
        ['Decide before you commit', 'قبل از شروع ساخت تصمیم بگیرید'],
        ['Ask what problem the feature solves, why it matters now, which assumptions it depends on, and what the team would defer by building it. As execution gets easier, the designer’s judgment about direction and timing becomes more valuable. Sometimes the best product decision is to wait.', 'مشخص کنید قابلیت چه مسئله‌ای را حل می‌کند، چرا الان اهمیت دارد، به چه فرض‌هایی وابسته است و ساخت آن باعث می‌شود چه کاری را عقب بیندازید. با آسان‌تر شدن اجرا، قضاوت طراح دربارهٔ مسیر و زمان‌بندی ارزش بیشتری پیدا می‌کند. گاهی بهترین تصمیم محصول این است که فعلاً صبر کنیم.']
      ]
    ]
  },
  {
    slug: 'design-system-buttons',
    source: linkedinPost('designsystem-uxdesign-productdesign-activity-7470763451322347520-UkMf'),
    coverSize: [512, 300],
    coverAlt: ['Rows of filled, outlined and raised buttons in shades of violet', 'ردیف دکمه‌های توپر، خطی و برجسته با طیف بنفش'],
    topic: ['Design systems', 'دیزاین سیستم'],
    title: ['How I designed and documented buttons', 'دکمه‌ها را در دیزاین سیستم چطور طراحی و مستند کردم؟'],
    summary: ['Six sizes, four visual styles and usage rules for actions, links and icon buttons.', 'شش اندازه، چهار استایل بصری و قواعد استفاده برای اکشن‌ها، لینک‌ها و دکمه‌های آیکونی.'],
    sections: [
      [
        ['Define a visual hierarchy', 'سلسله‌مراتب بصری را مشخص کنید'],
        ['I documented six sizes from 24 to 56 pixels and four visual styles. Filled buttons highlight the main action. Outlined and text buttons support actions with less emphasis. A translucent variant is available for images, banners and colored backgrounds.', 'برای کامپوننت دکمه شش اندازه از ۲۴ تا ۵۶ پیکسل و چهار استایل بصری مستند کردم. دکمهٔ پُر برای اقدام اصلی است. دکمه‌های خطی و متنی تأکید کمتری دارند و نوع نیمه‌شفاف برای استفاده روی تصویر، بنر یا پس‌زمینهٔ رنگی در نظر گرفته شده است.']
      ],
      [
        ['Document what each control does', 'رفتار هر کنترل را مستند کنید'],
        ['The system distinguishes controls that perform an action from links that take the user somewhere else. For icon-only buttons, I documented familiar symbols, accessible labels and tooltips. Short, verb-led labels help users predict what a button will do.', 'در مستندات سیستم، دکمه‌ای که عملی را انجام می‌دهد از لینکی که کاربر را به مقصد دیگری می‌برد جدا شده است. برای دکمه‌های بدون متن، استفاده از آیکون آشنا، برچسب دسترس‌پذیر و راهنما را مستند کردم. متن کوتاه و فعل‌محور به کاربر کمک می‌کند نتیجهٔ اقدام را پیش‌بینی کند.']
      ]
    ]
  }
];
