import { useTranslation } from 'react-i18next';

function Terms(props) {
   const activeTab = props.activeTab
    const setActiveTab = props.setActiveTab

    const { t, i18n } = useTranslation('auth');

    return (
        <div className="flex flex-col w-full justify-start items-center h-full fontRegular p-[20px] overflow-y-auto text-justify leading-relaxed text-[#4d4d4d]">
{ i18n.language !== 'fa' ? (
  <div dir="ltr" className="w-full max-w-4xl text-left fontRegular">
    <h1 className="text-[17px] font-bold mb-4">Privacy Policy and Confidentiality of User Information at MetrixZ</h1>
    <p className="mb-4">
      Welcome to MetrixZ. This document outlines the terms and conditions for using the services and software of MetrixZ.
      MetrixZ is an intelligent business analysis platform designed to enhance business performance through modern metrics.
      This document acts as a legal agreement between you and MetrixZ, and by using our services, you fully accept these terms.
      Please read this document carefully.
    </p>

    <h2 className="text-[17px] font-semibold mb-2">Definitions:</h2>
    <p className="mb-4">To enhance clarity, key terms used in this document are defined as follows:</p>
    <ul className="list-disc list-inside mb-4 space-y-2">
      <li><strong>Service or Dashboard:</strong> Refers to the MetrixZ analytical platform, including all features, tools, user interfaces, APIs, and related services.</li>
      <li><strong>User:</strong> Any individual or entity that creates an account on the MetrixZ website or dashboard and utilizes its services.</li>
      <li><strong>Data:</strong> Includes all information entered by the user, such as but not limited to:
        <ul className="list-disc list-inside ml-6">
          <li>Personal or corporate information (username, age, education, organization name, etc.)</li>
          <li>Financial and market information (competitors, revenue, expenses, profit/loss, etc.)</li>
          <li>Brand information</li>
          <li>Advertising information</li>
          <li>Marketing data</li>
          <li>Customer information</li>
          <li>Operational data</li>
          <li>Key Performance Indicators (KPIs)</li>
        </ul>
      </li>
      <li><strong>Content:</strong> Any text, image, report, analysis, or output produced by the MetrixZ service.</li>
    </ul>

    <h2 className="text-[17px] font-semibold mb-2">Collected Information and Its Usage:</h2>
    <p className="mb-4">
      This section explains the private information collected by MetrixZ from users of its website and dashboard,
      and how MetrixZ uses this information. This includes identifiable data such as name, email, and other personal details.
    </p>
    <p className="mb-4">
      We collect the following data to deliver superior services and improve our offerings:
    </p>
    <ol className="list-decimal list-inside mb-4 space-y-2 ml-4">
      <li>Personal and Organizational Account Information: Including name, email address, contact number, organization name, and industry information.</li>
      <li>Financial Data: Such as financial reports, income and expense statements, cash flows, budgets, and forecasts.</li>
      <li>Performance Data: Including KPIs, sales, marketing, branding, advertising, customer information, and operational data.</li>
      <li>Interactive Data: Such as usage patterns of MetrixZ, user settings, generated reports, feedback, and interactions.</li>
    </ol>

    <p className="mb-4">
      We use this data to:
    </p>
    <ul className="list-disc list-inside mb-4 ml-4 space-y-1">
      <li>Provide our core services (business performance analysis, identifying opportunities, offering solutions, generating reports).</li>
      <li>Improve MetrixZ services (enhancing analytics, optimizing UI, developing features, fixing bugs).</li>
      <li>Offer support and communicate with you effectively.</li>
    </ul>

    <p className="mb-4">
      By registering on MetrixZ, you agree to provide private information which is retained upon login.
      This includes orders, transactions, and personal information.
    </p>
    <p className="mb-4">
      We automatically collect data such as IP address, cookies, and viewed pages. This data helps us assess business status
      and provide improvement solutions.
    </p>
    <p className="mb-4">
      We are committed to confidentiality. Your information won’t be shared with third parties without your consent unless legally required.
    </p>
    <p className="mb-4">
      We use security measures to protect your data. However, no method of transmission over the Internet or storage is completely secure.
    </p>
    <p className="mb-4">
      We may use cookies to enhance your experience. You may disable cookies in your browser settings, which might limit some features.
    </p>

    <h2 className="text-[17px] font-semibold mb-2">Terms and Conditions of Use for MetrixZ:</h2>
    <p className="mb-4">
      By accessing and using MetrixZ, you agree to these terms. If you disagree, please stop using the platform.
    </p>
    <p className="mb-4">
      You commit to lawful use only. Misuse, unauthorized access, or harmful activity is strictly prohibited.
    </p>
    <p className="mb-4">
      All intellectual property belongs to MetrixZ or its licensors. Copying, distributing, or modifying is not allowed without written permission.
    </p>
    <p className="mb-4">
      MetrixZ is provided “as is.” We do not guarantee performance, accuracy, or reliability. We are not liable for direct or indirect damages.
    </p>
    <p className="mb-4">
      Recommendations from MetrixZ are advisory and do not guarantee business results.
    </p>
    <p className="mb-4">
      We may change these terms at any time. Continued use after changes means you accept them.
    </p>
    <p className="mb-4">
      You have full access to modify or delete your data anytime.
    </p>
    <p className="mb-4">
      MetrixZ may link to third-party websites. We are not responsible for their policies. Please review their privacy rules separately.
    </p>

    <h2 className="text-[17px] font-semibold mb-2">Contact Us:</h2>
    <p className="mb-4">
      If you have questions or concerns about these terms, please contact us.
    </p>
    <p className="mb-4">
      These terms comply with the General Data Protection Regulations (GDPR) and are effective from the date of publication.
    </p>
  </div>
)
  :(
      <div dir="rtl" className="text-right leading-loose">
      <h1 className="text-[17px] font-bold mb-4">سیاست حفظ اطلاعات و محرمانگی اطلاعات کاربران در MetrixZ</h1>
      <p className="mb-4">
        به MetrixZ خوش آمدید. این سند شامل شرایط و ضوابط استفاده از خدمات و نرم‌افزار MetrixZ است. MetrixZ یک پلتفرم تحلیل هوشمند کسب و کار است...
      </p>

      <h2 className="text-[17px] font-semibold mb-2">تعاریف:</h2>
      <ul className="list-disc list-inside space-y-2 mb-4">
        <li><strong>سرویس یا داشبورد:</strong> پلتفرم تحلیلی MetrixZ شامل تمام ابزارها و خدمات.</li>
        <li><strong>کاربر:</strong> شخصی که حساب کاربری ایجاد کرده و از خدمات استفاده می‌کند.</li>
        <li><strong>داده‌ها:</strong> اطلاعات واردشده توسط کاربر مانند:
          <ul className="list-disc ml-6 space-y-1 mt-1">
            <li>اطلاعات شخصی یا سازمانی</li>
            <li>اطلاعات مالی</li>
            <li>اطلاعات برند، تبلیغات، بازاریابی، مشتریان، عملیاتی، KPIs</li>
          </ul>
        </li>
        <li><strong>محتوا:</strong> گزارش‌ها، تصاویر و خروجی‌های تولیدشده توسط MetrixZ</li>
      </ul>

      <h2 className="text-[17px] font-semibold mb-2">اطلاعات جمع‌آوری شده و شیوه استفاده:</h2>
      <p className="mb-4">MetrixZ اطلاعاتی را از کاربران جمع‌آوری می‌کند از جمله:</p>
      <ul className="list-disc list-inside space-y-2 mb-4">
        <li>اطلاعات حساب کاربری شخصی و سازمانی</li>
        <li>داده‌های مالی</li>
        <li>داده‌های عملکردی</li>
        <li>داده‌های تعاملی</li>
      </ul>
      <p className="mb-4">استفاده از داده‌ها شامل:</p>
      <ul className="list-disc list-inside mb-4 space-y-2">
        <li>ارائه خدمات اصلی و تحلیل‌ها</li>
        <li>بهبود نرم‌افزار و رفع اشکالات</li>
        <li>ارتباط با کاربران و پشتیبانی</li>
      </ul>

      <ul className="list-disc list-inside mb-4 space-y-2">
        <li>ثبت اطلاعات خصوصی کاربران در زمان ثبت‌نام</li>
        <li>نگهداری اطلاعات تراکنش‌ها و فعالیت‌ها در داشبورد</li>
        <li>جمع‌آوری خودکار IP، کوکی‌ها، صفحات مشاهده شده</li>
        <li>تعهد به حفظ محرمانگی و عدم اشتراک‌گذاری اطلاعات بدون رضایت</li>
        <li>استفاده از تدابیر امنیتی جهت محافظت از اطلاعات</li>
        <li>استفاده از کوکی‌ها برای بهبود تجربه کاربری</li>
      </ul>

      <h2 className="text-[17px] font-semibold mb-2">شرایط و ضوابط استفاده از MetrixZ:</h2>
      <ul className="list-disc list-inside mb-4 space-y-2">
        <li>پذیرش شرایط استفاده با ورود به نرم‌افزار</li>
        <li>استفاده فقط برای مقاصد قانونی</li>
        <li>مالکیت معنوی محتوای MetrixZ محفوظ است</li>
        <li>MetrixZ بدون هیچ ضمانتی ارائه می‌شود</li>
        <li>توصیه‌ها جنبه راهنمایی دارند و تضمینی در نتایج وجود ندارد</li>
        <li>حق تغییر شرایط در هر زمان محفوظ است</li>
        <li>دسترسی و ویرایش یا حذف داده‌ها برای کاربر فراهم است</li>
        <li>مسئولیت سایت‌های لینک‌شده با MetrixZ به عهده خودشان است</li>
      </ul>

      <h2 className="text-[17px] font-semibold mb-2">تماس با ما:</h2>
      <p className="mb-4">در صورت وجود هرگونه سوال یا نگرانی، لطفاً با ما تماس بگیرید.</p>
      <p className="mb-4">این سند مطابق با مقررات عمومی حفاظت از داده‌ها (GDPR) تنظیم شده است.</p>
    </div>
)}

        </div>
    );
}

export default Terms;
