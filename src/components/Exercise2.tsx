import Math from './Math';

const Exercise2 = () => {
  return (
    <section className="space-y-6">
      <h3 className="text-lg sm:text-xl font-bold text-primary bg-exam-section rounded-lg px-4 py-3">
        التمرين الثاني (11 ن) — الحل النموذجي
      </h3>

      <div className="space-y-3">
        <p className="leading-loose">
          نعتبر الدالة <Math tex="f" /> المعرفة على{' '}
          <Math tex="\mathbb{R} \setminus \{2\}" /> بـ:
        </p>
        <Math tex="f(x) = \frac{x-1}{x-2} + 1" display />
        <p className="leading-loose">نبسطها:</p>
        <Math tex="f(x) = \frac{2x-3}{x-2}" display />
        <p className="leading-loose">ويمكن كتابتها بالشكل:</p>
        <Math tex="f(x) = 2 + \frac{1}{x-2}" display />
      </div>

      {/* (1) النهايات والمستقيمات المقاربة */}
      <div className="space-y-3">
        <p className="font-bold">(1) نهايات الدالة والمستقيمات المقاربة:</p>
        <Math
          tex={String.raw`\lim_{x \to 2^-} f(x) = -\infty, \qquad \lim_{x \to 2^+} f(x) = +\infty`}
          display
        />
        <Math
          tex={String.raw`\lim_{x \to +\infty} f(x) = 2, \qquad \lim_{x \to -\infty} f(x) = 2`}
          display
        />
        <div className="bg-exam-section rounded-lg p-4 space-y-2">
          <p className="leading-loose">
            • مستقيم عمودي مقارب: <Math tex="x = 2" />
          </p>
          <p className="leading-loose">
            • مستقيم أفقي مقارب: <Math tex="y = 2" />
          </p>
        </div>
      </div>

      {/* (2) وضعية المنحنى */}
      <div className="space-y-3">
        <p className="font-bold">(2) وضعية المنحنى بالنسبة لمحور الفواصل:</p>
        <p className="leading-loose">
          نحل <Math tex="f(x) = 0" />:
        </p>
        <Math tex="\frac{2x-3}{x-2} = 0 \Longleftrightarrow x = \frac{3}{2}" display />

        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm sm:text-base" dir="ltr">
            <thead>
              
            </thead>
            <tbody>
              <tr>
                <td className="border border-border px-3 py-2 font-semibold">المجال <Math tex="x" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex={String.raw`]-\infty, \tfrac{3}{2}]`} /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex={String.raw`x = \tfrac{3}{2}`} /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex={String.raw`[\tfrac{3}{2}, 2[`} /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="x = 2" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex={String.raw`]2, +\infty[`} /></td>
              </tr>
              <tr>
                <td className="border border-border px-3 py-2 font-semibold"><Math tex="2x-3" /> (إشارة)</td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="-" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="0" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="+" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="+" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="+" /></td>
              </tr>
              <tr>
                <td className="border border-border px-3 py-2 font-semibold"><Math tex="x-2" /> (إشارة)</td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="-" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="-" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="-" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="0" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="+" /></td>
              </tr>
              <tr>
                <td className="border border-border px-3 py-2 font-semibold"><Math tex="f(x)" /> (إشارة)</td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="+" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="0" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="-" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex={String.raw`\text{غير معرف}`} /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="+" /></td>
              </tr>
              <tr>
                <td className="border border-border px-3 py-2 font-semibold">الوضعية بالنسبة لـ محور الفواصل</td>
                <td className="border border-border px-3 py-2 text-center">فوق محور الفواصل</td>
                <td className="border border-border px-3 py-2 text-center">يقطع محور الفواصل</td>
                <td className="border border-border px-3 py-2 text-center">تحت محور الفواصل</td>
                <td className="border border-border px-3 py-2 text-center">غير معرف (مستقيم عمودي مقارب)</td>
                <td className="border border-border px-3 py-2 text-center">فوق محور الفواصل</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>

      {/* (3) المشتقة وجدول التغيرات */}
      <div className="space-y-3">
        <p className="font-bold">(3) اتجاه تغير الدالة وجدول التغيرات:</p>
        <Math
          tex={String.raw`f'(x) = \frac{2(x-2) - (2x-3)}{(x-2)^2} = \frac{-1}{(x-2)^2}`}
          display
        />
        <div className="bg-exam-section rounded-lg p-4 space-y-2">
          <p className="leading-loose">
            • المشتقة سالبة على كامل مجال التعريف <Math tex="\mathbb{R} \setminus \{2\}" />.
          </p>
          <p className="leading-loose">
            • إذن <Math tex="f" /> <strong>تناقصية</strong> على كل من{' '}
            <Math tex="(-\infty, 2)" /> و <Math tex="(2, +\infty)" />.
          </p>
        </div>

        <p className="font-bold">جدول التغير:</p>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm sm:text-base" dir="ltr">
            <thead>
              <tr className="bg-exam-section">
                <th className="border border-border px-3 py-2"><Math tex="x" /></th>
                <th className="border border-border px-3 py-2"><Math tex="-\infty" /></th>
                <th className="border border-border px-3 py-2"></th>
                <th className="border border-border px-3 py-2"><Math tex="2" /></th>
                <th className="border border-border px-3 py-2"></th>
                <th className="border border-border px-3 py-2"><Math tex="+\infty" /></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-border px-3 py-2 text-center font-bold bg-exam-section">
                  <Math tex="f'(x)" />
                </td>
                <td className="border border-border px-3 py-2 text-center"></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="-" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="\|" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="-" /></td>
                <td className="border border-border px-3 py-2 text-center"></td>
              </tr>
              <tr>
                <td className="border border-border px-3 py-2 text-center font-bold bg-exam-section">
                  <Math tex="f(x)" />
                </td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="2^-" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="\searrow" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="-\infty \| +\infty" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="\searrow" /></td>
                <td className="border border-border px-3 py-2 text-center"><Math tex="2^+" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* (4) الرسم */}
      <div className="space-y-3">
        <p className="font-bold">(4) رسم المنحنى:</p>
        <p className="text-muted-foreground leading-loose">
          (يرسم المنحنى مع المستقيمات المقاربة <Math tex="x = 2" /> و <Math tex="y = 2" /> مع تمثيل نقاط خاصة مثل{' '}
          <Math tex={String.raw`(\tfrac{3}{2}, 0)`} /> و <Math tex="(0, \tfrac{3}{2})" />.)
        </p>
        <div className="flex justify-center">
          <img
            src={new URL('../graph.png', import.meta.url).href}
            alt="تمثيل المنحنى f(x)"
            className="max-w-full sm:max-w-md h-auto rounded-lg border"
          />
        </div>
      </div>

      {/* (5) مركز التناظر */}
      <div className="space-y-3">
        <p className="font-bold">(5) مركز التناظر:</p>
        <p className="leading-loose">
          نظرًا لأنّ <Math tex={String.raw`f(x) = 2 + \dfrac{1}{x-2}`} /> وهذه الدالة تساوي تحويلاً
          لمنحنى <Math tex={String.raw`y = \dfrac{1}{x}`} /> بإزاحة <Math tex="+2" /> في{' '}
          <Math tex="x" /> و <Math tex="+2" /> في <Math tex="y" />، فإن مركز التناظر هو:
        </p>
        <Math tex="I(2, 2)" display />
      </div>
    </section>
  );
};

export default Exercise2;
