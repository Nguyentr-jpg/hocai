# HọcAI - Khóa học AI 30 ngày

Web app học AI miễn phí, chạy trên trình duyệt máy tính và điện thoại.

## Tính năng

- 30 bài học, mỗi bài 30 phút
- Mỗi bài có: video YouTube + lý thuyết + trắc nghiệm + bài tập thực hành
- Tiến độ lưu trong localStorage
- Responsive: dùng tốt trên mobile và desktop
- Deploy 1-click lên Vercel

## Chạy local

```bash
npm install
npm run dev
```

Mở http://localhost:3000

## Deploy lên Vercel

1. Push code lên GitHub
2. Vào https://vercel.com → Import repo
3. Vercel tự nhận Next.js, deploy luôn

Hoặc dùng CLI:

```bash
npm i -g vercel
vercel
```

## Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
