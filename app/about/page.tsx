import Header from "@/components/Header";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <h1 className="text-3xl font-extrabold mb-4">Về HọcAI</h1>
        <div className="space-y-4 text-slate-700 leading-relaxed">
          <p>
            HọcAI là khóa học miễn phí 30 ngày, đưa bạn từ con số 0 đến hiểu và
            áp dụng được AI/Machine Learning cơ bản.
          </p>
          <h2 className="text-xl font-bold mt-6">Cấu trúc khóa học</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <b>Tuần 1</b> - Nhập môn AI: định nghĩa, toán nền, quy trình ML
            </li>
            <li>
              <b>Tuần 2</b> - Python & Dữ liệu: NumPy, Pandas, trực quan hóa
            </li>
            <li>
              <b>Tuần 3</b> - Học có giám sát: hồi quy, phân loại, cây
            </li>
            <li>
              <b>Tuần 4</b> - Unsupervised & Neural Network
            </li>
            <li>
              <b>Tuần 5</b> - Deep Learning: CNN, RNN, Transformer
            </li>
            <li>
              <b>Tuần 6</b> - Ứng dụng: LLM, RAG, Agent, deploy
            </li>
          </ul>
          <h2 className="text-xl font-bold mt-6">Mỗi bài học gồm</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>🎥 Video minh họa từ YouTube</li>
            <li>📖 Nội dung lý thuyết ngắn gọn, dễ hiểu</li>
            <li>📝 3 câu trắc nghiệm kiểm tra</li>
            <li>💻 1 bài tập thực hành với gợi ý và đáp án</li>
          </ul>
          <h2 className="text-xl font-bold mt-6">Tiến độ lưu ở đâu?</h2>
          <p>
            Tiến độ học được lưu trong trình duyệt (localStorage). Học liền mạch
            trên cùng 1 thiết bị/trình duyệt.
          </p>
          <div className="mt-8">
            <Link
              href="/"
              className="inline-block bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-lg font-medium"
            >
              Bắt đầu học →
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
