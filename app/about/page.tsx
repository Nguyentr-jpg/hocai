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
            HọcAI là lộ trình học AI miễn phí, đưa bạn từ con số 0 đến hiểu và
            áp dụng được AI/Machine Learning cơ bản.
          </p>
          <div className="bg-brand-50 border border-brand-200 rounded-xl p-4">
            <b className="text-brand-900">🐢 Học theo nhịp của bạn</b>
            <p className="text-sm mt-1">
              30 bài học không có nghĩa là phải xong trong 30 ngày. Học 1 bài
              mỗi tuần, mỗi 2 tuần, hay bất cứ khi nào rảnh đều được. Nhồi nhét
              không hiệu quả - cứ thong thả, hiểu chắc rồi đi tiếp.
            </p>
            <p className="text-sm mt-2">
              Sau khi xong 30 bài đầu, sẽ có thêm các bài nâng cao được bổ sung
              dần.
            </p>
          </div>
          <h2 className="text-xl font-bold mt-6">Cấu trúc lộ trình</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <b>Phần 1</b> - Nhập môn AI: định nghĩa, toán nền, quy trình ML
            </li>
            <li>
              <b>Phần 2</b> - Python & Dữ liệu: NumPy, Pandas, trực quan hóa
            </li>
            <li>
              <b>Phần 3</b> - Học có giám sát: hồi quy, phân loại, cây
            </li>
            <li>
              <b>Phần 4</b> - Unsupervised & Neural Network
            </li>
            <li>
              <b>Phần 5</b> - Deep Learning: CNN, RNN, Transformer
            </li>
            <li>
              <b>Phần 6</b> - Ứng dụng: LLM, RAG, Agent, deploy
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
