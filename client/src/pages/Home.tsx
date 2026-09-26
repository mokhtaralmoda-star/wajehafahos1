import { CarFront, ChevronLeft, ShieldCheck } from "lucide-react";

const insuranceOptions = [
  {
    title: "التأمين ضد الغير",
    description: "تغطية مسؤوليتك تجاه الطرف الآخر",
    Icon: ShieldCheck,
    className: "option-icon--light",
  },
  {
    title: "التأمين الشامل",
    description: "حماية أوسع لك ولسيارتك",
    Icon: CarFront,
    className: "option-icon--blue",
  },
];

export default function Home() {
  return (
    <main className="insurance-page" dir="rtl">
      <div
        className="background-circle background-circle--top"
        aria-hidden="true"
      />
      <div
        className="background-circle background-circle--bottom"
        aria-hidden="true"
      />

      <section className="insurance-card" aria-labelledby="insurance-title">
        <header className="insurance-heading">
          <div className="heading-icon" aria-hidden="true">
            <ShieldCheck size={36} strokeWidth={1.8} />
          </div>
          <p className="insurance-eyebrow">تأمين سيارتك يبدأ من هنا</p>
          <h1 id="insurance-title">اختر نوع التأمين</h1>
          <p className="insurance-subtitle">حدد التغطية المناسبة لك للمتابعة</p>
        </header>

        <div className="insurance-options" aria-label="أنواع التأمين">
          {insuranceOptions.map(({ title, description, Icon, className }) => (
            // Intentionally presentation-only: no link, click handler, form,
            // navigation, selection state, or network action is connected.
            <button
              key={title}
              type="button"
              className="insurance-option"
              aria-disabled="true"
            >
              <span className={`option-icon ${className}`} aria-hidden="true">
                <Icon size={32} strokeWidth={1.8} />
              </span>
              <span className="option-copy">
                <span className="option-title">{title}</span>
                <span className="option-description">{description}</span>
              </span>
              <ChevronLeft
                className="option-arrow"
                size={22}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
