const ExamHeader = () => {
  return (
    <div className="space-y-4">
      <div className="text-center">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground leading-relaxed">
          الجمهورية الجزائرية الديمقراطية الشعبية
        </h1>
      </div>

      <div className="flex flex-col sm:flex-row sm:justify-between gap-2 text-sm sm:text-base">
        <div className="space-y-1">
          <p>المستوى: السنة الثانية ثانوي علوم تجريبية</p>
          <p>المدة: ساعة و نصف</p>
        </div>
        <div className="space-y-1 sm:text-left">
          <p>ثانوية: الشهيد طيبي الطيب البيض</p>
          <p dir="ltr" className="sm:text-left">2026/03/09</p>
        </div>
      </div>

      <div className="exam-rule" />

      <div className="text-center py-2">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-primary leading-relaxed">
          امتحان الثلاثي الثاني في مادة الرياضيات — الحل النموذجي
        </h2>
      </div>

      <div className="exam-rule" />
    </div>
  );
};

export default ExamHeader;
