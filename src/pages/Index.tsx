import ExamHeader from '@/components/ExamHeader';
import Exercise1 from '@/components/Exercise1';
import Exercise2 from '@/components/Exercise2';
import PhoneNav from '@/components/PhoneNav';

const Index = () => {
  return (
    <div className="min-h-screen bg-background" dir="rtl" id="top">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-24 pt-6 sm:pt-10 space-y-8">
        <div className="bg-card rounded-2xl shadow-lg border border-border p-4 sm:p-8 space-y-8">
          <ExamHeader />
          <div id="exercise1">
            <Exercise1 />
          </div>
          <div className="exam-rule" />
          <div id="exercise2">
            <Exercise2 />
          </div>
          <div className="exam-rule" />
          <div className="text-center py-6">
            <p className="text-xl sm:text-2xl font-bold text-primary">بارك الله في جهودكم.</p>
          </div>
        </div>
      </div>
      <PhoneNav />
    </div>
  );
};

export default Index;
