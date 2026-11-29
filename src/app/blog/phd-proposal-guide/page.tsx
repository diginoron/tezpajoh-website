import React from 'react';
import Link from 'next/link';

export async function generateMetadata() {
  return {
    title: "نوشتن پروپوزال دکتری؛ هر آنچه باید بدانید | تز پژوه",
    description: "راهنمای جامع نوشتن پروپوزال دکتری؛ تفاوت با پروپوزال ارشد، ساختار استاندارد بخش‌ها، نقشه راه ۵ گامی، جدول مقایسه، اشتباهات رایج و پاسخ سوالات پرتکرار تصویب.",
    keywords: "نوشتن پروپوزال دکتری, نمونه پروپوزال دکتری, ساختار پروپوزال رساله, بیان مسئله پروپوزال دکتری, تز پژوه",
    alternates: {
      canonical: "https://www.tezpajoh.ir/blog/phd-proposal-guide"
    }
  };
}

const CTABox = ({ heading, message, button }: { heading: string; message: string; button: string }) => (
  <div style={{ textAlign: "center", margin: "40px 0", padding: "30px", background: "linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%)", borderRadius: "12px", border: "1px solid #d0e3f7", boxShadow: "0 4px 15px rgba(0,0,0,0.05)" }}>
    <h3 style={{ marginBottom: "20px", color: "#2c3e50", fontSize: "1.4rem" }}>{heading}</h3>
    <p style={{ marginBottom: "25px", color: "#6c757d", fontSize: "1.1rem" }}>{message}</p>
    <a href="https://www.tezpajoh.ir/contact/" className="btn btn-primary btn-lg" style={{ padding: "0.9rem 2.5rem", fontSize: "1.15rem", borderRadius: "30px", backgroundColor: "var(--primary)", color: "#fff", textDecoration: "none", display: "inline-block", fontWeight: "bold", transition: "all 0.3s ease" }}>
      {button}
    </a>
  </div>
);

export default function PhdProposalGuidePage() {
  const schemaArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "نوشتن پروپوزال دکتری هر آنچه باید بدانید",
    "description": "راهنمای جامع نوشتن پروپوزال دکتری؛ تفاوت با پروپوزال ارشد، ساختار استاندارد بخش‌ها، نقشه راه ۵ گامی، جدول مقایسه، اشتباهات رایج و پاسخ سوالات پرتکرار تصویب.",
    "author": {
      "@type": "Organization",
      "name": "گروه تخصصی تز پژوه",
      "url": "https://www.tezpajoh.ir"
    },
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29"
  };

  const schemaFAQ = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "پروپوزال دکتری چند صفحه باید باشد؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "معمولا بین ۱۵ تا ۳۰ صفحه بسته به شیوه‌نامه دانشگاه؛ اما ملاک کیفیت است نه تعداد صفحات. بیان مسئله، پیشینه و روش‌شناسی باید کامل و مستدل باشند و هیچ بخشی صرفا برای پر کردن حجم نوشته نشود."
        }
      },
      {
        "@type": "Question",
        "name": "آیا می‌توان موضوع پروپوزال دکتری را بعد از تصویب تغییر داد؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "بله، اما تغییر باید پیش از شروع گردآوری داده و با موافقت استاد راهنما و ثبت در سیستم دانشگاه انجام شود؛ تغییرات جزئی در سوالات یا جامعه آماری معمولا با اصلاحیه قابل تصویب است."
        }
      },
      {
        "@type": "Question",
        "name": "تفاوت سوال تحقیق و فرضیه در پروپوزال دکتری چیست؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "سوال تحقیق مسئله را پرسش‌محور مطرح می‌کند و برای پژوهش‌های اکتشافی یا کیفی مناسب است؛ فرضیه ادعای نظری درباره رابطه متغیرهاست که با روش آماری آزمون می‌شود. انتخاب بین آن دو تابع روش پژوهش است."
        }
      },
      {
        "@type": "Question",
        "name": "چرا پروپوزال دکتری در کمیته رد می‌شود؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "رایج‌ترین دلایل رد، شکاف پژوهشی غیرمستند، ناهم‌راستایی سوالات و اهداف با روش، ضعف ادبیات نظری و غیرعملی بودن طرح برای دسترسی به داده در مهلت مجاز است؛ همه این‌ها با بازبینی پیش از ارائه قابل پیشگیری است."
        }
      },
      {
        "@type": "Question",
        "name": "آیا برای تصویب پروپوزال دکتری داشتن مقاله الزامی است؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "خیر، الزام تصویب پروپوزال به مقاله نیست؛ اما اگر پیش‌تر از موضوع پایان‌نامه مقاله داری، کیفیت پروپوزال را بالا می‌برد. الزام چاپ مقاله معمولا در مرحله دفاع و برای مقاله استخراجی از رساله مطرح می‌شود."
        }
      }
    ]
  };

  const schemaBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "خانه",
        "item": "https://www.tezpajoh.ir"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "وبلاگ",
        "item": "https://www.tezpajoh.ir/blog"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "نوشتن پروپوزال دکتری هر آنچه باید بدانید",
        "item": "https://www.tezpajoh.ir/blog/phd-proposal-guide"
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaArticle) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQ) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaBreadcrumb) }} />

      <div className="breadcrumb" style={{ paddingTop: "6rem", paddingBottom: "1rem", backgroundColor: "#fbfbfb", borderBottom: "1px solid #eee" }}>
        <div className="container" style={{ direction: "rtl", display: "flex", gap: "10px", fontSize: "0.9rem", color: "#666" }}>
          <span>خانه</span> / <Link href="/blog" style={{ color: "#666", textDecoration: "none" }}>وبلاگ</Link> / <span>نوشتن پروپوزال دکتری</span>
        </div>
      </div>

      <div className="page-header container" style={{ background: "none", paddingTop: "2rem", paddingBottom: "2rem", direction: "rtl" }}>
        <h1 style={{ fontSize: "2.3rem", fontWeight: "800", color: "var(--navy-800)", marginBottom: "15px", lineHeight: "1.5" }}>
          نوشتن پروپوزال دکتری هر آنچه باید بدانید
        </h1>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", color: "#777", fontSize: "0.95rem", alignItems: "center" }}>
          <span>⏱ زمان مطالعه: ۱۲ دقیقه</span>
          <span>📅 تاریخ انتشار: ۸ آذر ۱۴۰۵</span>
          <span>✍️ نویسنده: گروه تخصصی تز پژوه</span>
        </div>
      </div>

      <div className="page-content container" style={{ direction: "rtl", textAlign: "justify", lineHeight: "1.9", fontSize: "1.1rem", color: "#333", paddingBottom: "4rem", maxWidth: "900px", margin: "0 auto" }}>

        <CTABox
          heading="برای نوشتن پروپوزال دکتری به تایید قطعی کمیته نیاز دارید؟"
          message="کارشناسان تز پژوه با ۱۶ سال تجربه در تدوین طرح‌های تصویب‌شده، از شکل‌گیری ایده تا جلسه دفاع پروپوزال همراه شما هستند."
          button="دریافت مشاوره تخصصی و سفارش"
        />

        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>در یک نگاه:</strong> نوشتن پروپوزال دکتری یعنی تبدیل یک ایده خام به سندی که سه پرسش کمیته را پاسخ دهد: مسئله واقعی چیست، چه شکافی در دانش وجود دارد و با چه روشی آن را می‌بندید. پروپوزال موفق مسئله‌ای مستند به مرز دانش دارد، سوالات و روش را هم‌راستا می‌چیند و اجرای آن در مهلت و داده در دسترس ممکن است. اگر این سه ستون درست بنا شود، تصویب پروپوزال نقطه قوت مسیر رساله خواهد بود نه فرمیت اداری.
        </p>

        <p>
          پروپوزال دکتری صرفا یک فرم دانشگاهی نیست؛ قرارداد علمی چندساله شما با کمیته تخصصی است. هر تصمیمی که در این سند می‌گیرید، در فصول رساله، تحلیل داده و حتی جلسه دفاع باز می‌گردد. به همین دلیل تجربه نشان می‌دهد بخش عمده سرخوردگی‌های مقطع دکتری، ریشه در ضعف‌های همان بیست صفحه اول دارد که با عجله نوشته شده‌اند. در این مقاله از <strong>تز پژوه</strong>، همه آنچه برای نوشتن پروپوزال دکتری لازم دارید را مرحله‌به‌مرحله مرور می‌کنیم: تفاوت با پروپوزال ارشد، ساختار استاندارد بخش‌ها، نقشه راه پنج‌گامی، جدول مقایسه خطاهای رایج و پاسخ پرسش‌های پرتکرار. اگر در فاز اجرا و <a href="https://www.tezpajoh.ir/" style={{ color: "var(--primary)", fontWeight: "bold", textDecoration: "none" }}>انجام پایان نامه</a> به همراهی تخصصی نیاز داشتید، راهنماهای اختصاصی ما در دسترس‌اند.
        </p>

        <h2>نوشتن پروپوزال دکتری یعنی چه و چرا تعیین‌کننده‌ترین سند رساله است؟</h2>
        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>پاسخ کوتاه:</strong> پروپوزال دکتری طرح پیشنهادی پژوهش است که توانایی شما در شناسایی مسئله، مستندسازی شکاف دانش و طراحی روش معتبر را به کمیته نشان می‌دهد؛ تصویب آن مجوز ورود به گردآوری داده و نگارش رساله است.
        </p>
        <p>
          در مقطع دکتری، انتظار کمیته فقط یک جمع‌بندی خوب از منابع نیست؛ انتظار «سهم علمی اصیل» است. یعنی باید نشان دهید مسئله‌ای را می‌بینید که پژوهش‌های پیشین پاسخ نداده‌اند و روشی می‌شناسید که این پاسخ را قابل آزمون می‌کند. به همین دلیل جلسه تصویب پروپوزال دکتری جدی‌تر از ارشد است و داوران معمولا از سه جا سوال می‌پرسند: منشا شکاف پژوهشی، منطق انتخاب روش و امکان اجرای طرح در شرایط واقعی شما.
        </p>
        <p>
          نکته‌ای که در جلسات مشاوره مدام تکرار می‌کنیم: پروپوزال خوب نوشته نمی‌شود، بازنویسی می‌شود. نسخه اول را سریع و کامل بنویسید و حداقل دو دور بازبینی را برای هم‌راستاسازی سوالات، اهداف و روش‌شناسی بگذارید؛ ناهم‌راستایی همین سه بخش، عامل بیشترین رد پروپوزال‌هاست.
        </p>

        <h2>تفاوت پروپوزال دکتری با پروپوزال ارشد در چیست؟</h2>
        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>پاسخ کوتاه:</strong> تفاوت در سطح است، نه در فرم. پروپوزال دکتری باید در مرز دانش حرکت کند؛ شکاف عمیق‌تر است، نوآوری باید سهم نظری یا روشی داشته باشد، مرور پیشینه نظام‌مندتر است و روش‌شناسی باید توجیه شود، نه فقط توصیف.
        </p>
        <p>
          اگر پروپوزال ارشد خود را دیده‌اید، الگوی کلی بخش‌ها آشناست؛ اما معیار داوری کاملا متفاوت است. جدول زیر تفاوت‌ها را در شش محور کلیدی نشان می‌دهد:
        </p>

        <table style={{ width: "100%", borderCollapse: "collapse", margin: "25px 0", fontSize: "1rem", border: "2px solid var(--primary)" }}>
          <thead>
            <tr style={{ backgroundColor: "var(--navy-800)", color: "#fff" }}>
              <th style={{ border: "1px solid #999", padding: "12px", textAlign: "center" }}>محور مقایسه</th>
              <th style={{ border: "1px solid #999", padding: "12px", textAlign: "center" }}>پروپوزال ارشد</th>
              <th style={{ border: "1px solid #999", padding: "12px", textAlign: "center" }}>پروپوزال دکتری</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ backgroundColor: "#f8f9fa" }}>
              <td style={{ border: "1px solid #999", padding: "10px" }}>منشا مسئله</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>کاربست موضوعی از ادبیات موجود</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>شکاف مستند در مقالات دو سه سال اخیر حوزه</td>
            </tr>
            <tr style={{ backgroundColor: "#fff" }}>
              <td style={{ border: "1px solid #999", padding: "10px" }}>سطح نوآوری</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>کاربست صحیح روش موجود</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>سهم نظری، روشی یا مدل اصیل</td>
            </tr>
            <tr style={{ backgroundColor: "#f8f9fa" }}>
              <td style={{ border: "1px solid #999", padding: "10px" }}>مرور پیشینه</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>مرور موضوعی و روایتی</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>مرور نظام‌مند با جدول جمع‌بندی و شناسایی خلأها</td>
            </tr>
            <tr style={{ backgroundColor: "#fff" }}>
              <td style={{ border: "1px solid #999", padding: "10px" }}>سوال و فرضیه</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>سوالات توصیفی و سنجش تک‌متغیره</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>فرضیه‌های رابطه‌ای مبتنی بر چارچوب نظری</td>
            </tr>
            <tr style={{ backgroundColor: "#f8f9fa" }}>
              <td style={{ border: "1px solid #999", padding: "10px" }}>روش‌شناسی</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>توصیف مراحل اجرا</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>توجیه انتخاب روش، اعتبار و پایایی و سناریوی تحلیل</td>
            </tr>
            <tr style={{ backgroundColor: "#fff" }}>
              <td style={{ border: "1px solid #999", padding: "10px" }}>زمان‌بندی</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>برنامه یک‌ساله ساده</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>جدول گانت چندساله با نقاط عطف تصویب و انتشار</td>
            </tr>
          </tbody>
        </table>

        <h2>نقشه راه گام‌به‌گام نوشتن پروپوزال دکتری</h2>
        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>پاسخ کوتاه:</strong> مسیر بهینه پنج گام دارد: مستندسازی شکاف پژوهشی، نگارش بیان مسئله و ضرورت، تدوین هم‌راستای اهداف و سوالات و فرضیه‌ها، ساخت پیشینه و ادبیات نظری، و در نهایت روش‌شناسی و زمان‌بندی اجرایی؛ هر گام خروجی مشخصی دارد.
        </p>

        <h3>گام ۱: شناسایی مسئله و اطمینان از شکاف واقعی پژوهشی</h3>
        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>پاسخ کوتاه:</strong> مسئله دکتری باید از دل مقالات جدید و محدودیت‌های اعلام‌شده پژوهشگران بیرون بیاید، نه از سلیقه شخصی؛ پیشنهادهای موضوعی را با شواهد شکاف مستند کنید تا در جلسه تصویب زیر سوال نرود.
        </p>
        <p>
          سه منبع برای کشف شکاف معتبر است: بخش محدودیت‌ها و پیشنهادهای پژوهشی مقالات دو سه سال اخیر، فاصله میان یافته‌های متعارض در ادبیات، و مسائل واقعی صنعت یا جامعه که هنوز مدل‌سازی علمی نشده‌اند. در <Link href="/services/topic-selection" style={{ color: "var(--primary)" }}>انتخاب موضوع پایان‌نامه</Link>، موضوع نهایی باید در تقاطع علاقه شخصی، تسلط استاد راهنما و دسترسی به داده قرار بگیرد؛ هر سه ضلع را پیش از نوشتن اولین جمله پروپوزال محک بزنید.
        </p>

        <h3>گام ۲: نگارش بیان مسئله و توجیه ضرورت تحقیق</h3>
        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>پاسخ کوتاه:</strong> بیان مسئله قوی یک قیف سه‌لایه است: زمینه کلی، پژوهش‌های انجام‌شده و آنچه حل‌نشده باقی مانده، و در نهایت فرمول‌بندی دقیق مسئله؛ ضرورت هم باید نشان دهد پاسخ به این مسئله چه مدعی نظری یا کاربردی می‌سازد.
        </p>
        <p>
          رایج‌ترین ضعف داوران در این بخش، «بیان مسئله بدون مرز» است: متنی که همه‌چیز را توضیح می‌دهد اما نمی‌گوید دقیقا چه چیزی را نمی‌دانیم. یک تمرین ساده: کل بیان مسئله را در سه پاراگراف بنویسید و پاراگراف سوم باید با یک جمله شروع شود که قابل تبدیل به سوال اصلی تحقیق باشد. اگر این تبدیل ممکن نبود، مسئله هنوز آماده نیست.
        </p>

        <h3>گام ۳: تدوین هم‌راستای اهداف، سوالات و فرضیه‌ها</h3>
        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>پاسخ کوتاه:</strong> هر هدف باید دقیقا یک سوال متناظر داشته باشد و در پژوهش‌های کمی هر سوال به یک فرضیه قابل آزمون تبدیل شود؛ هم‌راستایی این سه لایه، محک اصلی داوران در جلسه تصویب است.
        </p>
        <p>
          فرضیه در دکتری از چارچوب نظری می‌آید، نه از حدس: باید بتوانید برای هر رابطه‌ای که ادعا می‌کنید یک پشتوانه نظری و یک منطق استنادی ارائه دهید. اگر در انتخاب میان سوال و فرضیه مردد هستید، روش پژوهش تعیین‌کننده است؛ توضیح کامل این تفکیک در پاسخ پرسش‌های متداول همین مقاله آمده است. همچنین در <Link href="/services/proposal" style={{ color: "var(--primary)" }}>نگارش پروپوزال ارشد و دکتری</Link>، چک‌لیست هم‌راستاسازی این بخش‌ها را می‌توانید به‌عنوان خدمت تخصصی سفارش دهید.
        </p>

        <h3>گام ۴: ساخت پیشینه و ادبیات نظری</h3>
        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>پاسخ کوتاه:</strong> پیشینه دکتری روایت موضوعی نیست؛ مرور نظام‌مند است که هر پژوهش مهم را از نظر روش، یافته و محدودیت جمع‌بندی می‌کند و در پایان نشان می‌دهد ادبیات موجود برای پاسخ به مسئله شما چه چیزی کم دارد.
        </p>
        <p>
          برای هر منبع کلیدی سه ستون بنویسید: چه کرد، چه ندید، و چه چیزی به‌جا گذاشت. این جدول هم جلسه دفاع پروپوزال را نجات می‌دهد و هم بعدا ستون فقرات فصل دوم رساله می‌شود. برای جست‌وجوی منابع معتبر فارسی، <a href="https://www.ensani.ir" target="_blank" rel="noopener noreferrer" style={{ color: "var(--primary)" }}>پایگاه اطلاعاتی انسان‌شناسی و فرهنگ</a> و برای پیشینه بین‌المللی، پایگاه‌هایی مانند <a href="https://www.sciencedirect.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--primary)" }}>ScienceDirect</a> نقطه شروع مناسب‌اند. ساختار نهایی فصل پیشینه را می‌توانید در راهنمای <Link href="/services/thesis-chapters" style={{ color: "var(--primary)" }}>تنظیم فصول پایان‌نامه</Link> ببینید.
        </p>

        <h3>گام ۵: روش‌شناسی، زمان‌بندی و آزمون امکان‌پذیری اجرا</h3>
        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>پاسخ کوتاه:</strong> در بخش روش، انتخاب هر ابزار را توجیه کنید نه اینکه فقط نام ببرید؛ جامعه، نمونه، ابزار و سناریوی تحلیل را طوری بنویسید که یک پژوهشگر دیگر بتواند بدون توضیح شما آن را اجرا کند و جدول گانت واقع‌بینانه هم پیوست شود.
        </p>
        <p>
          پرسشی که داوران از آن صرف‌نظر نمی‌کنند: «داده از کجا می‌آید؟». اگر طرح شما به داده میدانی وابسته است، دسترسی‌پذیری را از قبل محک بزنید و سناریوی جایگزین داشته باشید. اگر در انتخاب روش آزمون آماری یا نرم‌افزار تردید دارید، <Link href="/services/training-consulting" style={{ color: "var(--primary)" }}>آموزش و مشاوره پژوهشی</Link> تز پژوه دقیقا برای همین مرحله طراحی شده است.
        </p>

        <h2>جدول مقایسه بخش‌های پروپوزال دکتری: کارکرد، خطای رایج و راهکار</h2>
        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>پاسخ کوتاه:</strong> هر بخش پروپوزال یک کارکرد مشخص دارد؛ بیشترین رد‌شدگی‌ها از بیان مسئله، پیشینه و روش‌شناسی می‌آید و راه پیشگیری، کنترل هم‌راستایی بخش‌ها پیش از ارائه به کمیته است.
        </p>
        <table style={{ width: "100%", borderCollapse: "collapse", margin: "25px 0", fontSize: "1rem", border: "2px solid var(--primary)" }}>
          <thead>
            <tr style={{ backgroundColor: "var(--navy-800)", color: "#fff" }}>
              <th style={{ border: "1px solid #999", padding: "12px", textAlign: "center" }}>بخش پروپوزال</th>
              <th style={{ border: "1px solid #999", padding: "12px", textAlign: "center" }}>کارکرد اصلی</th>
              <th style={{ border: "1px solid #999", padding: "12px", textAlign: "center" }}>خطای رایج</th>
              <th style={{ border: "1px solid #999", padding: "12px", textAlign: "center" }}>راهکار پیشگیری</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ backgroundColor: "#f8f9fa" }}>
              <td style={{ border: "1px solid #999", padding: "10px" }}>عنوان</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>معرفی متغیرها و جامعه پژوهش</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>عنوان بلند و چندوعده‌ای</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>حداکثر دو متغیر اصلی و جامعه مشخص</td>
            </tr>
            <tr style={{ backgroundColor: "#fff" }}>
              <td style={{ border: "1px solid #999", padding: "10px" }}>بیان مسئله</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>فرمول‌بندی شکاف و اهمیت آن</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>روایت کلی بدون مرز مسئله</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>قیف سه‌لایه و تبدیل‌پذیری به سوال اصلی</td>
            </tr>
            <tr style={{ backgroundColor: "#f8f9fa" }}>
              <td style={{ border: "1px solid #999", padding: "10px" }}>پیشینه پژوهش</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>مستندسازی شکاف از ادبیات</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>فهرست‌کردن خلاصه مقالات</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>جدول سه‌ستونی چه کرد، چه ندید، چه به‌جا گذاشت</td>
            </tr>
            <tr style={{ backgroundColor: "#fff" }}>
              <td style={{ border: "1px solid #999", padding: "10px" }}>اهداف و سوالات</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>چارچوب پاسخ به مسئله</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>ناهم‌راستایی با عنوان و روش</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>چک‌لیست متناظرسازی یک‌به‌یک</td>
            </tr>
            <tr style={{ backgroundColor: "#f8f9fa" }}>
              <td style={{ border: "1px solid #999", padding: "10px" }}>روش‌شناسی</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>تضمین اعتبار و تکرارپذیری</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>توصیف بدون توجیه انتخاب</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>استناد به منابع روش‌شناسی و سناریوی تحلیل</td>
            </tr>
            <tr style={{ backgroundColor: "#fff" }}>
              <td style={{ border: "1px solid #999", padding: "10px" }}>زمان‌بندی و منابع</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>نشان‌دادن امکان‌پذیری اجرا</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>برنامه آرمانی و غیرواقعی</td>
              <td style={{ border: "1px solid #999", padding: "10px" }}>گانت با نقاط عطف و بافر برای اصلاحات</td>
            </tr>
          </tbody>
        </table>
        <CTABox
          heading="نمی‌دانید کدام بخش پروپوزال شما ضعیف است؟"
          message="مشاوران تز پژوه پیش‌نویس پروپوزال شما را با چک‌لیست تصویب کمیته ارزیابی می‌کنند و نقشه اصلاح دقیق می‌دهند."
          button="درخواست ارزیابی پیش‌نویس پروپوزال"
        />

        <h2>پنج اشتباه رایج در نوشتن پروپوزال دکتری</h2>
        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>پاسخ کوتاه:</strong> پنج اشتباه پرتکرار عبارت‌اند از شکاف غیرمستند، عنوان چندوعده‌ای، ناهم‌راستایی اهداف و روش، ادبیات نظری تزئینی و زمان‌بندی آرمانی؛ همگی با یک دور بازبینی اصولی پیش از ارائه قابل پیشگیری‌اند.
        </p>
        <ul style={{ paddingRight: "25px", marginBottom: "30px", lineHeight: "2" }}>
          <li><strong>ادعای شکاف بدون مستندسازی:</strong> جمله «تاکنون پژوهشی در این زمینه انجام نشده» بدون ارجاع، سریع‌ترین راه رد شدن است؛ شکاف را با مقالات دو سه سال اخیر ثابت کنید.</li>
          <li><strong>عنوان چندوعده‌ای:</strong> ترکیب سه موضوع در یک رساله، نشانه نداشتن مسئله مشخص است؛ حیطه را محدود و عمیق کنید.</li>
          <li><strong>ناهم‌راستایی اهداف و روش:</strong> هدفی که هیچ سوال و آزمونی متناظر ندارد، در جلسه تصویب نقطه سوال داوران خواهد بود؛ چک‌لیست یک‌به‌یک ببندید.</li>
          <li><strong>ادبیات نظری تزئینی:</strong> ذکر نام نظریه‌پردازان بدون پیوند با فرضیه‌ها، وزن علمی اضافه نمی‌کند؛ هر چارچوب باید در فرضیه‌سازی نقش داشته باشد.</li>
          <li><strong>غفلت از امکان‌پذیری اجرا:</strong> طرحی که داده‌اش در دسترس نیست، حتی اگر درست باشد، تصویب نخواهد شد؛ مسیر دسترسی به داده را در خود پروپوزال مستند کنید.</li>
        </ul>

        <h2>چطور موضوع پروپوزال دکتری را انتخاب کنیم؟</h2>
        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>پاسخ کوتاه:</strong> موضوع دکتری را از تقاطع سه دایره انتخاب کنید: مسئله‌ای که به آن اهمیت می‌دهید، زمینه‌ای که استاد راهنما در آن اختیار تخصصی دارد و داده‌ای که واقعا می‌توانید به آن دسترسی پیدا کنید؛ دایره چهارم، تقاضای آینده بازار یا جامعه است.
        </p>
        <p>
          اشتباه رایج، انتخاب موضوع بر اساس «جدی‌بودن ترند» است؛ اما موضوع دکتری چند سال زندگی شما را در بر می‌گیرد. فهرست پنج‌تایی از مسائل واقعی حوزه‌تان تهیه کنید، برای هر مورد سریع بپرسید داده کجاست و چه کسی می‌تواند راهنما باشد، و گزینه‌های بدون داده را حذف کنید؛ این فیلتر ساده، ماه‌ها انحراف را جلوگیری می‌کند.
        </p>

        <h2>چند صفحه پروپوزال دکتری باید باشد و چه بخش‌هایی دارد؟</h2>
        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>پاسخ کوتاه:</strong> معمولا بین ۱۵ تا ۳۰ صفحه بسته به شیوه‌نامه دانشگاه؛ بخش‌های ثابت آن عنوان، بیان مسئله و ضرورت، اهداف و سوالات یا فرضیه‌ها، پیشینه و ادبیات نظری، روش‌شناسی و زمان‌بندی است که هر دانشگاه فرم مخصوص خودش را دارد.
        </p>
        <p>
          پیش از نوشتن، حتما فرم پروپوزال گروه خودتان را دریافت کنید؛ ترتیب و جزئیات بخش‌ها بین دانشگاه‌های سراسری، آزاد و پیام‌نور متفاوت است. هیچ بخشی را با آب و تاب پر نکنید؛ داوران کیفیت استدلال را می‌سنجند، نه تعداد صفحات.
        </p>

        <h2>چرا پروپوزال دکتری رد می‌شود و چه کار کنیم که تصویب شود؟</h2>
        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>پاسخ کوتاه:</strong> عمدتا به سه دلیل: شکاف مستند نبودن، ناهم‌راستایی سوالات و روش، و غیرعملی بودن اجرا؛ پروپوزالی تصویب می‌شود که مسئله‌اش مستند، لایه‌هایش هم‌راستا و اجرای آن در شرایط واقعی دانشجو ممکن باشد.
        </p>
        <p>
          پیش از جلسه تصویب، نقش داور را بازی کنید: سه سوال سخت درباره منشا شکاف، انتخاب روش و زمان‌بندی بنویسید و پاسخ هر سه را در خود متن پروپوزال پیدا کنید. هر سوالی که پاسخش در متن نبود، همان سوال اول جلسه خواهد بود.
        </p>

        <h2>نتیجه‌گیری: از ایده خام تا تصویب پروپوزال دکتری</h2>
        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>پاسخ کوتاه:</strong> نوشتن پروپوزال دکتری از سه عادت می‌گذرد: مستندسازی شکاف با مقالات جدید، هم‌راستا کردن اهداف و سوالات و فرضیه‌ها و روش، و آزمون واقع‌بینانه امکان اجرا؛ این سه ستون را بسازید تا تصویب، آغاز مسیر رساله باشد نه مانع آن.
        </p>
        <p>
          پروپوزال، قرارداد شما با کمیته است و کیفیت آن بر همه مراحل بعدی رساله سایه می‌اندازد. نقشه راه پنج‌گامی این مقاله، دو جدول مقایسه و چک‌لیست اشتباهات رایج، همان سیستمی است که تصویب را از شانس به مهارت تبدیل می‌کند. برای آشنایی با مراحل بعدی مسیر دکتری، راهنمای <Link href="/phd-thesis" style={{ color: "var(--primary)" }}>انجام پایان نامه دکتری</Link> و مقاله <Link href="/blog/ai-phd-thesis-methods" style={{ color: "var(--primary)" }}>روش‌های هوش مصنوعی در رساله دکتری</Link> را از دست ندهید. اگر خواستید پیش‌نویس پروپوزال‌تان پیش از جلسه تصویب، محک تخصصی بخورد، تیم تز پژوه کنار شماست.
        </p>

        <CTABox
          heading="پروپوزال دکتری خود را با تضمین کیفیت به تصویب برسانید"
          message="از انتخاب موضوع و بیان مسئله تا جلسه تصویب، تیم تز پژوه با ۱۶ سال تجربه در تمام مراحل کنار شماست."
          button="شروع پروژه با مشاوره اختصاصی تز پژوه"
        />

        <h2>پرسش‌های متداول</h2>
        <p style={{ fontWeight: "500", backgroundColor: "var(--primary-soft)", padding: "15px", borderRight: "4px solid var(--primary)", margin: "20px 0" }}>
          <strong>پاسخ کوتاه:</strong> در این بخش پرسش‌های پرتکرار دانشجویان دکتری درباره نوشتن پروپوزال را با پاسخ‌های مستقیم و کاربردی جمع‌بندی کرده‌ایم؛ برای شرایط خاص خودتان هم می‌توانید مشاوره تخصصی بگیرید.
        </p>

        <h3>پروپوزال دکتری چند صفحه باید باشد؟</h3>
        <p>
          معمولا بین ۱۵ تا ۳۰ صفحه بسته به شیوه‌نامه دانشگاه؛ اما ملاک کیفیت است نه تعداد صفحات. بیان مسئله، پیشینه و روش‌شناسی باید کامل و مستدل باشند و هیچ بخشی صرفا برای پر کردن حجم نوشته نشود.
        </p>

        <h3>آیا می‌توان موضوع پروپوزال دکتری را بعد از تصویب تغییر داد؟</h3>
        <p>
          بله، اما تغییر باید پیش از شروع گردآوری داده و با موافقت استاد راهنما و ثبت در سیستم دانشگاه انجام شود؛ تغییرات جزئی در سوالات یا جامعه آماری معمولا با اصلاحیه قابل تصویب است.
        </p>

        <h3>تفاوت سوال تحقیق و فرضیه در پروپوزال دکتری چیست؟</h3>
        <p>
          سوال تحقیق مسئله را پرسش‌محور مطرح می‌کند و برای پژوهش‌های اکتشافی یا کیفی مناسب است؛ فرضیه ادعای نظری درباره رابطه متغیرهاست که با روش آماری آزمون می‌شود. انتخاب بین آن دو تابع روش پژوهش است.
        </p>

        <h3>چرا پروپوزال دکتری در کمیته رد می‌شود؟</h3>
        <p>
          رایج‌ترین دلایل رد، شکاف پژوهشی غیرمستند، ناهم‌راستایی سوالات و اهداف با روش، ضعف ادبیات نظری و غیرعملی بودن طرح برای دسترسی به داده در مهلت مجاز است؛ همه این‌ها با بازبینی پیش از ارائه قابل پیشگیری است.
        </p>

        <h3>آیا برای تصویب پروپوزال دکتری داشتن مقاله الزامی است؟</h3>
        <p>
          خیر، الزام تصویب پروپوزال به مقاله نیست؛ اما اگر پیش‌تر از موضوع پایان‌نامه مقاله داری، کیفیت پروپوزال را بالا می‌برد. الزام چاپ مقاله معمولا در مرحله دفاع و برای مقاله استخراجی از رساله مطرح می‌شود.
        </p>

        <div style={{ marginTop: "50px", padding: "25px", backgroundColor: "#fdfdfd", borderTop: "3px solid var(--primary)", borderRadius: "8px", display: "flex", flexDirection: "column", gap: "15px" }}>
          <h4 style={{ margin: "0", fontSize: "1.3rem", color: "var(--navy-800)" }}>درباره نویسنده: گروه تخصصی تز پژوه</h4>
          <p style={{ margin: "0", color: "#555", fontSize: "1rem", lineHeight: "1.7" }}>
            گروه تخصصی تز پژوه با بیش از ۱۶ سال تجربه در ارائه موضوع، تدوین پروپوزال، تنظیم فصول پایان‌نامه، تحلیل آماری و شبیه‌سازی جلسه دفاع، همراه دانشجویان کارشناسی ارشد و دکتری است. این مقاله بر اساس تجربه اجرایی صدها طرح تصویب‌شده در دانشگاه‌های سراسری، آزاد و پیام‌نور و بررسی شیوه‌نامه‌های به‌روز گروه‌های تحصیلی تدوین شده است.
          </p>
        </div>

      </div>
    </>
  );
}