import ExamHeader from '@/components/ExamHeader';
import Exercise1 from '@/components/Exercise1';
import Exercise2 from '@/components/Exercise2';

const Index = () => {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        <div className="bg-card rounded-2xl shadow-lg border border-border p-4 sm:p-8 space-y-8">
          <ExamHeader />
          <Exercise1 />
          <div className="exam-rule" />
          <Exercise2 />
          <div className="exam-rule" />
          <div className="text-center py-6">
            <p className="text-xl sm:text-2xl font-bold text-primary">بالتوفيق للجميع</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
