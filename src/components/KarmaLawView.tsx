import React, { useState } from 'react';
import { playBellSound, playWoodenFishSound } from '../utils/audio';

export default function KarmaLawView() {
  const [testScore, setTestScore] = useState<number | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});

  const rules = [
    { id: 1, title: "Review Code Bao Dung", desc: "Không dùng từ ngữ đay nghiến, châm chọc lỗi cú pháp. Hãy sửa lỗi bằng sự thấu hiểu và nụ cười thanh tịnh." },
    { id: 2, title: "Gieo Duyên Trà Sữa", desc: "Chủ động bao trà sữa hoặc bánh ngọt lúc 15h chiều để giải tỏa nghiệp khí stress cho cả chúng sinh trong team." },
    { id: 3, title: "Từ Bi Nhận Task Gấp", desc: "Mỉm cười bao dung khi sếp bàn giao task khẩn cấp lúc 17h59. Vạn vật đều là phép thử của sự nhẫn nại." },
    { id: 4, title: "Tịnh Khẩu Giờ Ăn Trưa", desc: "Không gửi tin nhắn hối thúc deadline, không nhắc nhở công việc khi đồng nghiệp đang thọ nhận cơm trưa." },
    { id: 5, title: "Chánh Niệm Gõ Mõ", desc: "Mỗi ngày gõ mõ tối thiểu 10 lượt để giữ tâm thế cân bằng, không bị cuốn vào vòng xoáy hối hả." },
    { id: 6, title: "Không Dòm Ngó Lương Bổng", desc: "Lương ai nấy hưởng, phước ai nấy hưởng. Tò mò thu nhập của người khác chỉ mang lại sự tỵ hiềm, bất an." },
    { id: 7, title: "Tôn Trọng Tủ Lạnh Chung", desc: "Tuyệt đối không thọ nhận nhầm sữa tươi, sữa chua hay hộp cơm có dán nhãn tên của đồng nghiệp khác." },
    { id: 8, title: "Thấu Hiểu Ý Đồ Designer", desc: "Không yêu cầu feedback vô tri như 'cho thêm lung linh' hay 'làm cho nó nổi bật hơn nhưng vẫn tối giản'." },
    { id: 9, title: "Tắt Mic Giữ Yên Lặng", desc: "Luôn kiểm tra trạng thái tắt mic trong các buổi họp chung để giữ bầu không khí thanh tịnh, vô nhiễm." },
    { id: 10, title: "Hỷ Xả Đón Nhận Feedback", desc: "Mọi lời chê trách hay góp ý từ khách hàng, sếp đều là chất xúc tác giúp rèn luyện kim cương tâm." }
  ];

  const quizQuestions = [
    {
      id: 1,
      q: "Khi sếp giao thêm task vào thứ Sáu lúc 17h50, bạn sẽ làm gì?",
      options: [
        { text: "Mỉm cười nhận task, coi đó là cơ duyên rèn luyện đức tính nhẫn nại.", points: 10 },
        { text: "Lập tức bật Mõ lên gõ liên tục 50 lần để xoa dịu cơn giận dữ.", points: 5 },
        { text: "Báo 'seen' rồi thứ Hai mới trả lời để bảo vệ ranh giới chánh niệm.", points: 1 }
      ]
    },
    {
      id: 2,
      q: "Đồng nghiệp lỡ tay gửi thiếu file đính kèm làm bạn trễ họp, bạn phản ứng sao?",
      options: [
        { text: "Nhắn tin ôn hòa: 'Mọi sự vô thường, xin gửi lại file cho tớ nhé.'", points: 10 },
        { text: "Tố giác nghiệp lực âm thầm lên Sangha Feed.", points: 3 },
        { text: "Nhắn tin dằn mặt thẳng mặt trong group chat chung của dự án.", points: 0 }
      ]
    },
    {
      id: 3,
      q: "Bạn nhìn thấy hũ sữa chua mát lạnh của ai đó trong tủ lạnh công ty mà không dán nhãn:",
      options: [
        { text: "Bỏ đi, thầm chúc thí chủ của sữa chua thọ nhận ngon miệng.", points: 10 },
        { text: "Hỏi han cả group xem của ai để dọn giúp tủ lạnh.", points: 7 },
        { text: "Ăn luôn coi như đó là món quà vũ trụ ban tặng giải nghiệp chiều.", points: -10 }
      ]
    }
  ];

  const handleSelectAnswer = (qIdx: number, oIdx: number, points: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [qIdx]: points
    }));
    playWoodenFishSound();
  };

  const handleCalculateScore = () => {
    if (Object.keys(selectedAnswers).length < quizQuestions.length) {
      alert("Xin vui lòng hoàn tất tất cả câu hỏi trước khi tính điểm giải nghiệp!");
      return;
    }
    const total = Object.values(selectedAnswers).reduce((a, b) => (a as number) + (b as number), 0) as number;
    setTestScore(total);
    playBellSound();
  };

  const getResultBadge = (score: number) => {
    if (score >= 25) return { title: "Kim Cương Bất Hoại (Đắc Đạo)", desc: "Bạn là hiện thân của bồ tát văn phòng. Sếp thương, đồng nghiệp quý, nghiệp lực không thể chạm tới." };
    if (score >= 15) return { title: "Hành Giả Tinh Tấn", desc: "Bạn đang trên con đường tu tập vững vàng. Vẫn có đôi chút xao lãng nhưng nhìn chung tâm thế rất tịnh." };
    if (score >= 5) return { title: "Sa Di Tập Sự (Nhiều Nghiệp Chướng)", desc: "Tâm bạn còn động. Cần tăng cường gõ Mõ chánh niệm và hạn chế tối đa sân si giờ họp retro." };
    return { title: "A Tu La Hắc Ám (Nghiệp Tụ Vành Môi)", desc: "Nghiệp lực của bạn đang bao trùm! Hãy tụng kinh giải nghiệp ngay lập tức hoặc mua Thẻ Miễn Nghiệp trong cửa hàng!" };
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <header>
        <h1 className="font-display text-4xl text-on-surface font-bold text-primary mb-2">
          Luật Nhân Quả Văn Phòng (Karma Law)
        </h1>
        <p className="text-on-surface-variant text-sm md:text-base font-medium">
          Mười điều răn bất hủ giúp nhân viên văn phòng đạt được sự giác ngộ, xa lánh stress và bảo toàn điểm công đức đại thừa.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Commandments Scroll */}
        <div className="lg:col-span-7 glass-card p-6 md:p-8 rounded-[2rem] shadow-sm relative overflow-hidden">
          {/* Decorative scroll header */}
          <div className="flex items-center justify-between border-b border-primary/20 pb-4 mb-6">
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined fill-icon">book_4</span>
              <span className="font-display text-lg font-bold tracking-wider">Kinh Văn Tịnh Tâm</span>
            </div>
            <span className="text-xs font-mono text-on-surface-variant font-bold">Bản dịch Q3 - 2026</span>
          </div>

          <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
            {rules.map((rule) => (
              <div 
                key={rule.id} 
                className="flex gap-4 p-4 rounded-xl hover:bg-primary-container/10 transition-colors duration-200 border border-transparent hover:border-primary-container/15"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-display font-bold text-sm">
                  {rule.id}
                </div>
                <div>
                  <h4 className="font-sans text-sm font-bold text-primary">{rule.title}</h4>
                  <p className="font-sans text-xs md:text-sm text-on-surface-variant mt-1 leading-relaxed">
                    {rule.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Zen Score Test */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card p-6 rounded-[2rem] shadow-sm border-primary-container/20">
            <div className="flex items-center gap-2 mb-4 text-primary">
              <span className="material-symbols-outlined text-xl">psychology_alt</span>
              <h3 className="font-display text-xl font-bold">Trắc Nghiệm Nghiệp Lực</h3>
            </div>
            <p className="text-xs text-on-surface-variant mb-6 font-medium">
              Kiểm tra nhanh xem tâm hồn của bạn đang ở cảnh giới nào trên con đường tu tập công sở.
            </p>

            <div className="space-y-6">
              {quizQuestions.map((q, qIdx) => (
                <div key={q.id} className="space-y-2">
                  <div className="text-xs font-bold text-on-surface">
                    Câu {q.id}: {q.q}
                  </div>
                  
                  <div className="space-y-1.5">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = selectedAnswers[qIdx] === opt.points;
                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleSelectAnswer(qIdx, oIdx, opt.points)}
                          className={`w-full text-left p-3 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-primary-fixed border-primary text-primary font-bold'
                              : 'border-outline-variant text-on-surface-variant hover:bg-surface-container'
                          }`}
                        >
                          {opt.text}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {testScore === null ? (
              <button
                onClick={handleCalculateScore}
                className="w-full mt-6 bg-primary text-white py-3 rounded-xl font-sans font-bold text-sm hover:bg-primary/90 transition-colors shadow-md cursor-pointer"
              >
                Tính Điểm Giải Nghiệp
              </button>
            ) : (
              <div className="mt-6 p-4 rounded-xl bg-primary-fixed/30 border border-primary/20 text-center animate-fade-in">
                <div className="text-xs font-bold uppercase tracking-wider text-primary">Cảnh Giới Đạt Được</div>
                <div className="font-display text-xl font-extrabold text-primary mt-1">
                  {getResultBadge(testScore).title}
                </div>
                <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                  {getResultBadge(testScore).desc}
                </p>
                <button
                  onClick={() => {
                    setTestScore(null);
                    setSelectedAnswers({});
                  }}
                  className="mt-4 text-xs font-bold text-primary hover:underline cursor-pointer"
                >
                  Thi lại để gột rửa tâm hồn
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
