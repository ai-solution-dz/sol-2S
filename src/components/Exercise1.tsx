import Math from './Math';

const Exercise1 = () => {
  return (
    <section className="space-y-6">
      <h3 className="text-lg sm:text-xl font-bold text-primary bg-exam-section rounded-lg px-4 py-3">
        التمرين الأول (9 ن) — الحل النموذجي
      </h3>

      {/* المعطيات */}
      <div className="space-y-3">
        <p className="leading-loose">
          <strong>المعطيات:</strong> يوجد 3 كريات حمراء مرقمة{' '}
          <Math tex="0, 1, 2" /> (نرمز لها <Math tex="R_0, R_1, R_2" />) و2 كريتين
          خضراوين مرقمتين <Math tex="0, 1" /> (نرمز لهما <Math tex="G_0, G_1" />
          ).
        </p>
        <p className="leading-loose">
          نَسحب كرتين على التوالي <em>مع الإرجاع</em>. لذلك كل نتيجة مرتبة لديها
          احتمال متساوٍ يساوي <Math tex="\dfrac{1}{25}" /> (خمسة احتمالات في كل
          سحب، وبالإرجاع العدد نفسه في السحب الثاني).
        </p>
      </div>

      {/* جدول الإمكانيات */}
      <div className="space-y-3">
        <p className="font-bold">(1) — جدول الإمكانيات (مصفوفة 5×5)</p>
        <p className="leading-loose">
          نرتب الكريات الممكنة في السحب الأول على الصفّ وعبر الأعمدة السحب الثاني:
        </p>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm sm:text-base" dir="ltr">
            <thead>
              <tr className="bg-exam-section">
                <th className="border border-border px-2 py-2 text-center">1st \ 2nd</th>
                {['R_0', 'R_1', 'R_2', 'G_0', 'G_1'].map((h) => (
                  <th key={h} className="border border-border px-2 py-2 text-center">
                    <Math tex={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {['R_0', 'R_1', 'R_2', 'G_0', 'G_1'].map((row) => (
                <tr key={row}>
                  <td className="border border-border px-2 py-2 text-center font-bold bg-exam-section">
                    <Math tex={row} />
                  </td>
                  {['R_0', 'R_1', 'R_2', 'G_0', 'G_1'].map((col) => (
                    <td key={col} className="border border-border px-2 py-2 text-center">
                      <Math tex={`(${row},${col})`} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="leading-loose">
          كل خانة أعلاه لها احتمال <Math tex="\dfrac{1}{25}" />.
        </p>
      </div>

      {/* تعريف الأحداث */}
      <div className="space-y-3">
        <p className="font-bold">تعريف الأحداث:</p>
        <ul className="list-disc list-inside space-y-2 leading-loose">
          <li>
            <Math tex="A" />: سحب كريتين من لونين مختلفين (أي ترتيب <em>أحمر-أخضر</em> أو <em>أخضر-أحمر</em>).
          </li>
          <li>
            <Math tex="B" />: جداء رقميهما معدوم (أي أن أحد الرقميْن أو كلاهما يساوي <Math tex="0" />).
          </li>
          <li>
            <Math tex="C" />: لونان مختلفان أو جداء معدوم (أي <Math tex="C = A \cup B" />).
          </li>
        </ul>
      </div>

      {/* حساب الاحتمالات */}
      <div className="space-y-4">
        <p className="font-bold">(2) — حساب الاحتمالات:</p>

        <p className="leading-loose">عدد النتائج الكلية: <Math tex="25" />.</p>

        <div className="space-y-2">
          <p className="leading-loose"><strong>حساب <Math tex="P(A)" />:</strong></p>
          <ul className="list-disc list-inside space-y-1 mr-4">
            <li>أولاً أحمر ثم أخضر: <Math tex="3 \times 2 = 6" /> حالات.</li>
            <li>أولاً أخضر ثم أحمر: <Math tex="2 \times 3 = 6" /> حالات.</li>
          </ul>
          <p className="leading-loose">
            إذن عدد حالات <Math tex="A" /> = <Math tex="12" />.
          </p>
          <Math tex="P(A) = \frac{12}{25}" display />
        </div>

        <div className="space-y-2">
          <p className="leading-loose">
            <strong>حساب <Math tex="P(B)" />:</strong> لكي يكون جداء الرقميْن صفراً
            يجب أن تحتوي النتيجة على كرة مرقمة بـ <Math tex="0" /> (إما{' '}
            <Math tex="R_0" /> أو <Math tex="G_0" />).
          </p>
          <Math
            tex="\#\{\text{حالات } B\} = 2 \cdot 5 + 5 \cdot 2 - 2 \cdot 2 = 10 + 10 - 4 = 16"
            display
          />
          <Math tex="P(B) = \frac{16}{25}" display />
        </div>

        <div className="space-y-2">
          <p className="leading-loose">
            <strong>حساب <Math tex="P(A \cap B)" />:</strong> الحالات التي لونان مختلفان وواحد منهما يحمل رقم <Math tex="0" />:
          </p>
          <p className="leading-loose">
            بالبحث في المصفوفة نجد أن عددها <Math tex="8" />.
          </p>
          <Math tex="P(A \cap B) = \frac{8}{25}" display />
        </div>

        <div className="space-y-2">
          <p className="leading-loose font-bold">إذن:</p>
          <Math
            tex="P(C) = P(A \cup B) = P(A) + P(B) - P(A \cap B) = \frac{12}{25} + \frac{16}{25} - \frac{8}{25} = \frac{20}{25} = \frac{4}{5}"
            display
          />
        </div>

        {/* المتممات */}
        <div className="space-y-3">
          <p className="font-bold">المتتمّمات المطلوبة:</p>
          <Math
            tex="\overline{A} = \text{حالتان نفس اللون} \Rightarrow \#\overline{A} = 9 + 4 = 13, \quad P(\overline{A}) = \frac{13}{25}"
            display
          />
          <p className="leading-loose text-sm text-muted-foreground">
            (9 حالات كلاهما أحمر، و4 حالات كلاهما أخضر).
          </p>
          <Math
            tex="\overline{B} = \text{جداء غير صفري} \Rightarrow \{R_1, R_2, G_1\}, \quad \#\overline{B} = 3 \cdot 3 = 9, \quad P(\overline{B}) = \frac{9}{25}"
            display
          />
          <Math
            tex="\overline{A} \cap \overline{B} = \text{نفس اللون وبدون أصفار}"
            display
          />
          <div className="mr-4 space-y-1">
            <p>كلاهما أحمر وغير صفري: <Math tex="2 \cdot 2 = 4" /></p>
            <p>كلاهما أخضر وغير صفري: <Math tex="1 \cdot 1 = 1" /></p>
          </div>
          <Math
            tex="\#(\overline{A} \cap \overline{B}) = 5, \quad P(\overline{A} \cap \overline{B}) = \frac{5}{25} = \frac{1}{5}"
            display
          />
        </div>
      </div>

      {/* استقلال الأحداث */}
      <div className="space-y-3">
        <p className="font-bold">(3) — استقلال الأحداث <Math tex="A" /> و <Math tex="B" />:</p>
        <p className="leading-loose">
          إذا كانتا مستقلتين لزم <Math tex="P(A \cap B) = P(A) \cdot P(B)" />. لكن:
        </p>
        <Math
          tex="P(A \cap B) = \frac{8}{25}, \qquad P(A) \cdot P(B) = \frac{12}{25} \cdot \frac{16}{25} = \frac{192}{625}"
          display
        />
        <Math
          tex="\frac{8}{25} = \frac{200}{625} \neq \frac{192}{625}"
          display
        />
        <p className="leading-loose font-bold text-accent">
          إذن <Math tex="P(A \cap B) \neq P(A) \cdot P(B)" /> فالأحداث <Math tex="A" /> و <Math tex="B" /> ليستا مستقلتين.
        </p>
      </div>

      <div className="exam-rule" />

      {/* الجزء الثاني */}
      <div className="space-y-4">
        <p className="font-bold text-lg">الجزء الثاني (نقاط اللاعب):</p>
        <p className="leading-loose">
          يُكافأ اللاعب <Math tex="\alpha" /> نقطة عند سحب كرة حمراء ويخسر{' '}
          <Math tex="30" /> نقطة عند سحب كرة خضراء. بعد سحب كرتين ليكن{' '}
          <Math tex="X" /> عدد النقاط.
        </p>

        <div className="space-y-2">
          <p className="font-bold">(1) القيم الممكنة لـ <Math tex="X" />:</p>
          <Math
            tex="X \in \{2\alpha, \ \alpha - 30, \ -60\}"
            display
          />
          <ul className="list-disc list-inside space-y-1 mr-4">
            <li>سحبتان أحمران: <Math tex="X = 2\alpha" /></li>
            <li>واحد أحمر وواحد أخضر: <Math tex="X = \alpha - 30" /></li>
            <li>سحبتان خضراوان: <Math tex="X = -60" /></li>
          </ul>
        </div>

        <div className="space-y-2">
          <p className="font-bold">(2) قانون الاحتمال لـ <Math tex="X" />:</p>
          <Math
            tex={String.raw`\begin{aligned} P(X = 2\alpha) &= \frac{9}{25} \\ P(X = \alpha - 30) &= \frac{12}{25} \\ P(X = -60) &= \frac{4}{25} \end{aligned}`}
            display
          />
        </div>

        <div className="space-y-2">
          <p className="font-bold">(3) القيمة المتوقعة:</p>
          <Math
            tex={String.raw`E(X) = 2\alpha \cdot \frac{9}{25} + (\alpha - 30) \cdot \frac{12}{25} + (-60) \cdot \frac{4}{25} = \frac{30\alpha - 600}{25}`}
            display
          />
          <p className="leading-loose">
            لجعل اللعبة عادلة نطلب <Math tex="E(X) = 0" />:
          </p>
          <Math tex="30\alpha - 600 = 0 \quad \Rightarrow \quad \alpha = 20" display />
        </div>
      </div>
    </section>
  );
};

export default Exercise1;
