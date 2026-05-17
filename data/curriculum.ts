export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
  explain: string;
};

export type Lesson = {
  day: number;
  title: string;
  module: string;
  duration: number;
  videoId: string;
  objectives: string[];
  content: string;
  quiz: QuizQuestion[];
  exercise: {
    title: string;
    description: string;
    hint: string;
    solution: string;
  };
};

export const curriculum: Lesson[] = [
  {
    day: 1,
    title: "AI là gì? Tổng quan & lịch sử",
    module: "Phần 1 - Nhập môn AI",
    duration: 30,
    videoId: "ad79nYk2keg",
    objectives: [
      "Hiểu định nghĩa AI, ML, DL",
      "Nắm các giai đoạn lịch sử của AI",
      "Phân biệt AI hẹp và AI tổng quát",
    ],
    content: `## AI là gì?
Trí tuệ nhân tạo (Artificial Intelligence) là lĩnh vực khoa học máy tính tập trung vào việc xây dựng hệ thống có khả năng thực hiện các tác vụ thường đòi hỏi trí thông minh của con người.

### Phân cấp
- **AI**: lĩnh vực rộng nhất, bao gồm mọi kỹ thuật mô phỏng trí thông minh
- **Machine Learning (ML)**: nhánh AI, máy học từ dữ liệu
- **Deep Learning (DL)**: nhánh ML, dùng mạng nơ-ron nhiều lớp

### Lịch sử ngắn gọn
- 1950: Test Turing
- 1956: Hội nghị Dartmouth - khai sinh thuật ngữ "AI"
- 1980s: Hệ chuyên gia
- 2012: AlexNet - bùng nổ Deep Learning
- 2017: Kiến trúc Transformer
- 2022+: Kỷ nguyên LLM (ChatGPT, Claude...)

### AI hẹp vs AI tổng quát
- **Narrow AI**: giải quyết 1 nhiệm vụ cụ thể (nhận dạng ảnh, dịch...)
- **AGI**: trí thông minh tổng quát như con người (chưa tồn tại)`,
    quiz: [
      {
        question: "Mối quan hệ đúng giữa AI, ML, DL là gì?",
        options: [
          "AI ⊂ ML ⊂ DL",
          "DL ⊂ ML ⊂ AI",
          "ML ⊂ DL ⊂ AI",
          "Chúng độc lập",
        ],
        answer: 1,
        explain: "DL là tập con của ML, và ML là tập con của AI.",
      },
      {
        question: "Năm nào được xem là khởi đầu chính thức của AI?",
        options: ["1950", "1956", "1980", "2012"],
        answer: 1,
        explain: "1956 - Hội nghị Dartmouth đặt ra thuật ngữ Artificial Intelligence.",
      },
      {
        question: "ChatGPT thuộc loại AI nào?",
        options: ["AGI", "Narrow AI", "Super AI", "Symbolic AI"],
        answer: 1,
        explain: "ChatGPT chuyên về xử lý ngôn ngữ, là Narrow AI.",
      },
    ],
    exercise: {
      title: "Phân loại ứng dụng AI",
      description:
        "Liệt kê 5 ứng dụng AI bạn đã sử dụng hôm nay (VD: Google Maps, Face ID, gợi ý YouTube...) và phân loại chúng thuộc Narrow AI hay AGI. Giải thích tại sao.",
      hint: "Hầu hết ứng dụng hiện tại đều là Narrow AI vì chỉ làm 1 nhiệm vụ.",
      solution:
        "Ví dụ: Google Maps (Narrow - định tuyến), Face ID (Narrow - nhận diện khuôn mặt), gợi ý YouTube (Narrow - hệ khuyến nghị), Google Translate (Narrow - dịch), Siri/Google Assistant (Narrow - hội thoại theo lệnh). Chưa có ứng dụng AGI nào tồn tại.",
    },
  },
  {
    day: 2,
    title: "Các loại Machine Learning",
    module: "Phần 1 - Nhập môn AI",
    duration: 30,
    videoId: "ukzFI9rgwfU",
    objectives: [
      "Phân biệt Supervised, Unsupervised, Reinforcement Learning",
      "Hiểu khi nào dùng loại nào",
      "Nhận diện ví dụ thực tế của mỗi loại",
    ],
    content: `## 3 nhóm Machine Learning chính

### 1. Supervised Learning (Học có giám sát)
- Dữ liệu có **nhãn** (label)
- Mô hình học cách ánh xạ input → output
- Ví dụ: dự đoán giá nhà, phân loại email spam

### 2. Unsupervised Learning (Học không giám sát)
- Dữ liệu **không có nhãn**
- Mô hình tự tìm cấu trúc ẩn
- Ví dụ: phân cụm khách hàng, giảm chiều dữ liệu

### 3. Reinforcement Learning (Học tăng cường)
- Tác tử (agent) học qua thử-sai
- Nhận **phần thưởng/phạt** từ môi trường
- Ví dụ: AlphaGo, robot, xe tự lái`,
    quiz: [
      {
        question: "Dự đoán giá nhà thuộc loại nào?",
        options: ["Unsupervised", "Supervised", "Reinforcement", "Semi-supervised"],
        answer: 1,
        explain: "Có dữ liệu giá nhà thực tế (nhãn) → Supervised.",
      },
      {
        question: "Phân cụm khách hàng theo hành vi mua hàng là?",
        options: ["Supervised", "Unsupervised", "Reinforcement", "Online learning"],
        answer: 1,
        explain: "Không có nhãn cụm cho sẵn → Unsupervised.",
      },
      {
        question: "AlphaGo học chơi cờ vây bằng phương pháp nào?",
        options: ["Supervised", "Unsupervised", "Reinforcement", "K-means"],
        answer: 2,
        explain: "AlphaGo dùng Reinforcement Learning qua tự đối kháng.",
      },
    ],
    exercise: {
      title: "Phân loại bài toán",
      description:
        "Cho 4 bài toán: (1) lọc spam email, (2) gợi ý phim Netflix, (3) game AI chơi Mario, (4) phát hiện gian lận thẻ tín dụng. Hãy phân loại mỗi bài thuộc Supervised/Unsupervised/Reinforcement.",
      hint: "Hãy xác định có nhãn hay không, có môi trường tương tác không.",
      solution:
        "(1) Supervised - có nhãn spam/ham. (2) Có thể là Unsupervised (gom cụm) hoặc Supervised (rating). (3) Reinforcement - agent học qua điểm số. (4) Supervised nếu có nhãn gian lận; Unsupervised nếu phát hiện bất thường.",
    },
  },
  {
    day: 3,
    title: "Toán cho ML: Đại số tuyến tính cơ bản",
    module: "Phần 1 - Nhập môn AI",
    duration: 30,
    videoId: "fNk_zzaMoSs",
    objectives: [
      "Nắm vector, ma trận, phép nhân ma trận",
      "Hiểu tích vô hướng và ý nghĩa hình học",
      "Áp dụng vào biểu diễn dữ liệu",
    ],
    content: `## Đại số tuyến tính - nền tảng ML

### Vector
Vector là danh sách số có thứ tự: \`v = [1, 2, 3]\`
Trong ML, mỗi điểm dữ liệu thường là 1 vector các đặc trưng.

### Ma trận
Ma trận là bảng số 2 chiều. Tập dataset thường là ma trận m×n:
- m: số mẫu (rows)
- n: số đặc trưng (columns)

### Phép toán quan trọng
- **Tích vô hướng**: \`a·b = a₁b₁ + a₂b₂ + ...\`
- **Nhân ma trận**: (m×n) × (n×p) = (m×p)
- **Transpose**: đổi hàng-cột

### Ý nghĩa hình học
Tích vô hướng đo độ tương đồng giữa 2 vector. Đây chính là cách hoạt động của attention trong Transformer.`,
    quiz: [
      {
        question: "Ma trận A có shape (3, 4), B có (4, 2). A×B có shape?",
        options: ["(3, 2)", "(4, 4)", "(3, 4)", "Không nhân được"],
        answer: 0,
        explain: "(m×n) × (n×p) = (m×p) → (3, 2).",
      },
      {
        question: "Tích vô hướng của [1,2,3] và [4,5,6] là?",
        options: ["32", "21", "14", "45"],
        answer: 0,
        explain: "1·4 + 2·5 + 3·6 = 4 + 10 + 18 = 32.",
      },
      {
        question: "Trong dataset 1000 mẫu, 20 đặc trưng, shape là?",
        options: ["(20, 1000)", "(1000, 20)", "(1000, 1000)", "(20, 20)"],
        answer: 1,
        explain: "Quy ước: rows = samples, columns = features.",
      },
    ],
    exercise: {
      title: "Tính toán vector",
      description:
        "Cho a = [2, -1, 3], b = [1, 0, 4]. Tính: (1) a + b, (2) a·b (tích vô hướng), (3) ||a|| (độ dài vector a).",
      hint: "||a|| = √(a₁² + a₂² + a₃²)",
      solution:
        "(1) a+b = [3, -1, 7]. (2) a·b = 2·1 + (-1)·0 + 3·4 = 14. (3) ||a|| = √(4+1+9) = √14 ≈ 3.74.",
    },
  },
  {
    day: 4,
    title: "Xác suất & Thống kê cho ML",
    module: "Phần 1 - Nhập môn AI",
    duration: 30,
    videoId: "sEte4hXEgJ8",
    objectives: [
      "Hiểu xác suất, kỳ vọng, phương sai",
      "Nắm phân phối chuẩn (Gaussian)",
      "Hiểu định lý Bayes",
    ],
    content: `## Xác suất - ngôn ngữ của bất định

### Khái niệm cơ bản
- **Xác suất P(A)**: khả năng xảy ra của A, ∈ [0, 1]
- **Kỳ vọng E[X]**: giá trị trung bình
- **Phương sai Var(X)**: độ phân tán

### Phân phối chuẩn (Gaussian)
\`N(μ, σ²)\` với μ = trung bình, σ = độ lệch chuẩn.
Rất nhiều hiện tượng tự nhiên tuân theo phân phối này.

### Định lý Bayes
\`P(A|B) = P(B|A) × P(A) / P(B)\`
- Nền tảng của Naive Bayes
- Cập nhật niềm tin khi có bằng chứng mới`,
    quiz: [
      {
        question: "Xác suất có giá trị trong khoảng nào?",
        options: ["[-1, 1]", "[0, 1]", "[0, 100]", "[0, ∞)"],
        answer: 1,
        explain: "Xác suất luôn nằm trong [0, 1].",
      },
      {
        question: "Tung 1 con xúc xắc, kỳ vọng kết quả là?",
        options: ["3", "3.5", "4", "6"],
        answer: 1,
        explain: "E[X] = (1+2+3+4+5+6)/6 = 3.5.",
      },
      {
        question: "P(A|B) đọc là?",
        options: [
          "Xác suất A và B",
          "Xác suất A hoặc B",
          "Xác suất A khi đã biết B",
          "Xác suất B khi đã biết A",
        ],
        answer: 2,
        explain: "Đây là xác suất có điều kiện.",
      },
    ],
    exercise: {
      title: "Bài toán Bayes cổ điển",
      description:
        "Một bệnh hiếm có tỷ lệ 1/1000 dân số. Xét nghiệm đúng 99% với người bệnh và sai 5% với người khỏe. Nếu kết quả dương tính, xác suất thực sự mắc bệnh là bao nhiêu?",
      hint: "Dùng Bayes: P(bệnh|+) = P(+|bệnh)·P(bệnh) / P(+)",
      solution:
        "P(+) = 0.99·0.001 + 0.05·0.999 = 0.05094. P(bệnh|+) = 0.99·0.001 / 0.05094 ≈ 1.94%. Dù dương tính, xác suất thật chỉ ~2% vì bệnh quá hiếm!",
    },
  },
  {
    day: 5,
    title: "Quy trình một dự án ML thực tế",
    module: "Phần 1 - Nhập môn AI",
    duration: 30,
    videoId: "nKW8Ndu7Mjw",
    objectives: [
      "Nắm 7 bước của ML pipeline",
      "Hiểu vai trò của EDA và Feature Engineering",
      "Biết cách chia dữ liệu train/val/test",
    ],
    content: `## 7 bước trong dự án ML

1. **Xác định bài toán** - Đầu vào? Đầu ra? Đánh giá?
2. **Thu thập dữ liệu** - Crawl, API, database, dataset có sẵn
3. **EDA (phân tích khám phá)** - Hiểu dữ liệu trước khi mô hình hóa
4. **Tiền xử lý** - Xử lý missing, outlier, chuẩn hóa
5. **Feature Engineering** - Tạo đặc trưng mới
6. **Huấn luyện & đánh giá** - Chọn model, tune, evaluate
7. **Triển khai** - Đưa model vào production

### Chia dữ liệu
- Train: 70-80% - học
- Validation: 10-15% - tune hyperparameter
- Test: 10-15% - đánh giá cuối cùng (KHÔNG dùng trong training)`,
    quiz: [
      {
        question: "Bước EDA nghĩa là gì?",
        options: [
          "Exploratory Data Analysis",
          "Estimated Data Algorithm",
          "Engineering Data Approach",
          "Evaluation Data Analysis",
        ],
        answer: 0,
        explain: "EDA = Phân tích khám phá dữ liệu.",
      },
      {
        question: "Tập test dùng để làm gì?",
        options: [
          "Huấn luyện model",
          "Tune hyperparameter",
          "Đánh giá cuối cùng",
          "Tăng cường dữ liệu",
        ],
        answer: 2,
        explain: "Test set chỉ dùng 1 lần để đo hiệu năng cuối.",
      },
      {
        question: "Tỉ lệ train/val/test phổ biến?",
        options: ["50/25/25", "70/15/15", "90/5/5", "100/0/0"],
        answer: 1,
        explain: "70/15/15 hoặc 80/10/10 là phổ biến.",
      },
    ],
    exercise: {
      title: "Thiết kế pipeline",
      description:
        "Mô tả pipeline ML cho bài toán: 'Dự đoán giá vé máy bay'. Liệt kê 7 bước với ví dụ cụ thể cho từng bước.",
      hint: "Suy nghĩ về dữ liệu cần thu thập và các đặc trưng quan trọng.",
      solution:
        "1) Input: hãng, ngày bay, điểm đi/đến → Output: giá. 2) Crawl từ skyscanner/expedia. 3) EDA: phân bố giá, mùa cao điểm. 4) Xử lý missing, parse datetime. 5) Tạo feature: số ngày trước bay, ngày trong tuần, holiday. 6) Train XGBoost/LightGBM, đánh giá bằng MAE. 7) Deploy thành API.",
    },
  },
  {
    day: 6,
    title: "Python cho AI - Cú pháp cơ bản",
    module: "Phần 2 - Python & Dữ liệu",
    duration: 30,
    videoId: "kqtD5dpn9C8",
    objectives: [
      "Cài đặt Python và môi trường",
      "Nắm kiểu dữ liệu cơ bản",
      "Viết hàm, vòng lặp, điều kiện",
    ],
    content: `## Python - ngôn ngữ #1 của AI

### Cài đặt
- Cài Python 3.10+
- Cài VS Code hoặc dùng Google Colab (online, miễn phí)

### Kiểu dữ liệu
\`\`\`python
x = 10           # int
y = 3.14         # float
name = "AI"      # str
flag = True      # bool
nums = [1, 2, 3] # list
info = {"age": 25, "city": "HN"}  # dict
\`\`\`

### Vòng lặp & hàm
\`\`\`python
def square(x):
    return x * x

for i in range(5):
    print(square(i))
\`\`\``,
    quiz: [
      {
        question: "Kiểu dữ liệu của 3.14 là?",
        options: ["int", "float", "str", "bool"],
        answer: 1,
        explain: "Số thập phân là float.",
      },
      {
        question: "len([1, 2, 3, 4]) trả về?",
        options: ["3", "4", "5", "Lỗi"],
        answer: 1,
        explain: "List có 4 phần tử.",
      },
      {
        question: "range(5) sinh ra?",
        options: ["[1,2,3,4,5]", "[0,1,2,3,4]", "[0,1,2,3,4,5]", "[5]"],
        answer: 1,
        explain: "range(n) tạo từ 0 đến n-1.",
      },
    ],
    exercise: {
      title: "FizzBuzz",
      description:
        "Viết hàm Python in từ 1-30. In 'Fizz' nếu chia hết 3, 'Buzz' nếu chia hết 5, 'FizzBuzz' nếu chia hết cả 2.",
      hint: "Dùng toán tử % (modulo) để kiểm tra chia hết.",
      solution: `for i in range(1, 31):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,
    },
  },
  {
    day: 7,
    title: "NumPy - Tính toán số học hiệu năng cao",
    module: "Phần 2 - Python & Dữ liệu",
    duration: 30,
    videoId: "GB9ByFAIAH4",
    objectives: [
      "Tạo và thao tác numpy array",
      "Hiểu broadcasting",
      "Áp dụng các phép toán vector hóa",
    ],
    content: `## NumPy - thư viện toán học cốt lõi

\`\`\`python
import numpy as np

a = np.array([1, 2, 3])
b = np.array([[1, 2], [3, 4]])

# Phép toán vector hóa - nhanh hơn for loop 100x
c = a * 2          # [2, 4, 6]
d = a + a          # [2, 4, 6]

# Shape, reshape
print(b.shape)     # (2, 2)
b.reshape(4, 1)    # 4x1

# Broadcasting
matrix = np.ones((3, 3))
vector = np.array([1, 2, 3])
result = matrix + vector  # tự broadcast
\`\`\``,
    quiz: [
      {
        question: "Ưu điểm chính của NumPy so với list?",
        options: [
          "Dễ đọc hơn",
          "Tính toán nhanh hơn (vector hóa)",
          "Ít bộ nhớ hơn duy nhất",
          "Hỗ trợ string tốt hơn",
        ],
        answer: 1,
        explain: "NumPy dùng C bên dưới, vector hóa cực nhanh.",
      },
      {
        question: "np.zeros((2,3)) tạo ra?",
        options: [
          "Mảng 1D 6 phần tử 0",
          "Ma trận 2x3 toàn 0",
          "Ma trận 3x2 toàn 0",
          "Lỗi",
        ],
        answer: 1,
        explain: "Tham số là tuple shape.",
      },
      {
        question: "Broadcasting làm gì?",
        options: [
          "Phát sóng dữ liệu qua mạng",
          "Tự động mở rộng mảng nhỏ khi tính toán",
          "Lưu trữ song song",
          "Đa luồng",
        ],
        answer: 1,
        explain: "Broadcasting cho phép tính toán giữa array khác shape.",
      },
    ],
    exercise: {
      title: "Chuẩn hóa dữ liệu",
      description:
        "Cho mảng a = np.array([1, 5, 9, 13, 17]). Chuẩn hóa về Z-score: (x - mean) / std. In kết quả.",
      hint: "Dùng a.mean() và a.std().",
      solution: `import numpy as np
a = np.array([1, 5, 9, 13, 17])
z = (a - a.mean()) / a.std()
print(z)  # [-1.41, -0.71, 0, 0.71, 1.41]`,
    },
  },
  {
    day: 8,
    title: "Pandas - Xử lý dữ liệu bảng",
    module: "Phần 2 - Python & Dữ liệu",
    duration: 30,
    videoId: "vmEHCJofslg",
    objectives: [
      "Đọc/ghi CSV với Pandas",
      "Lọc, sắp xếp, nhóm dữ liệu",
      "Xử lý missing values",
    ],
    content: `## Pandas - Excel cho lập trình viên

\`\`\`python
import pandas as pd

# Đọc dữ liệu
df = pd.read_csv("data.csv")
df.head()           # 5 dòng đầu
df.info()           # thông tin chung
df.describe()       # thống kê mô tả

# Truy cập
df["name"]          # 1 cột
df[df["age"] > 18]  # lọc

# Nhóm
df.groupby("city")["income"].mean()

# Xử lý missing
df.fillna(0)
df.dropna()
\`\`\``,
    quiz: [
      {
        question: "df.head() in ra?",
        options: ["1 dòng", "5 dòng đầu", "5 dòng cuối", "Tất cả"],
        answer: 1,
        explain: "Mặc định 5 dòng đầu.",
      },
      {
        question: "df.dropna() làm gì?",
        options: [
          "Xóa dòng có NaN",
          "Điền NaN bằng 0",
          "Đổi NaN thành None",
          "Xóa cột NaN",
        ],
        answer: 0,
        explain: "Loại bỏ các dòng chứa giá trị thiếu.",
      },
      {
        question: "groupby dùng để?",
        options: [
          "Sắp xếp",
          "Nhóm theo cột và tổng hợp",
          "Lọc",
          "Đổi tên cột",
        ],
        answer: 1,
        explain: "groupby + aggregation = pivot phổ biến.",
      },
    ],
    exercise: {
      title: "Phân tích CSV",
      description:
        "Cho df có cột [name, age, salary, department]. Viết code: (1) Lọc người >25 tuổi, (2) Tính lương trung bình mỗi phòng ban, (3) Sắp xếp giảm dần theo salary.",
      hint: "Kết hợp filter, groupby, sort_values.",
      solution: `# (1)
adults = df[df["age"] > 25]
# (2)
avg = df.groupby("department")["salary"].mean()
# (3)
sorted_df = df.sort_values("salary", ascending=False)`,
    },
  },
  {
    day: 9,
    title: "Trực quan hóa với Matplotlib & Seaborn",
    module: "Phần 2 - Python & Dữ liệu",
    duration: 30,
    videoId: "0P7QnIQDBJY",
    objectives: [
      "Vẽ biểu đồ cơ bản: line, bar, scatter, histogram",
      "Trực quan hóa phân phối và tương quan",
      "Tùy chỉnh tiêu đề, nhãn, màu",
    ],
    content: `## Trực quan hóa - hiểu dữ liệu bằng mắt

\`\`\`python
import matplotlib.pyplot as plt
import seaborn as sns

# Line plot
plt.plot([1,2,3], [4,2,8])
plt.title("Demo")
plt.xlabel("x"); plt.ylabel("y")
plt.show()

# Histogram
plt.hist(data, bins=30)

# Heatmap tương quan
sns.heatmap(df.corr(), annot=True)

# Scatter với màu theo nhóm
sns.scatterplot(data=df, x="age", y="income", hue="gender")
\`\`\``,
    quiz: [
      {
        question: "Biểu đồ nào tốt nhất để xem phân phối 1 biến liên tục?",
        options: ["Bar", "Pie", "Histogram", "Line"],
        answer: 2,
        explain: "Histogram chia thành các bins, thấy rõ phân phối.",
      },
      {
        question: "Heatmap với df.corr() cho thấy?",
        options: [
          "Phân phối giá trị",
          "Tương quan giữa các cột",
          "Missing values",
          "Outlier",
        ],
        answer: 1,
        explain: "Ma trận tương quan trực quan hóa bằng màu.",
      },
      {
        question: "Để so sánh nhiều nhóm rời rạc, nên dùng?",
        options: ["Histogram", "Bar chart", "Scatter", "Line"],
        answer: 1,
        explain: "Bar chart phù hợp với biến phân loại.",
      },
    ],
    exercise: {
      title: "Vẽ phân phối",
      description:
        "Tạo 1000 số ngẫu nhiên theo phân phối chuẩn N(0,1) bằng numpy, vẽ histogram với 50 bins. Thêm tiêu đề.",
      hint: "np.random.randn(1000) tạo dữ liệu chuẩn.",
      solution: `import numpy as np, matplotlib.pyplot as plt
data = np.random.randn(1000)
plt.hist(data, bins=50)
plt.title("Phân phối chuẩn N(0,1)")
plt.show()`,
    },
  },
  {
    day: 10,
    title: "Tiền xử lý dữ liệu",
    module: "Phần 2 - Python & Dữ liệu",
    duration: 30,
    videoId: "GdsLRKjjKLw",
    objectives: [
      "Xử lý missing values, outlier",
      "Encode biến phân loại",
      "Chuẩn hóa số (scaling)",
    ],
    content: `## Data preprocessing - 80% công việc ML

### Missing values
- Xóa: \`df.dropna()\`
- Điền: mean, median, mode
- Mô hình hóa: KNN imputer

### Outlier
- IQR method: lọc ngoài [Q1 - 1.5·IQR, Q3 + 1.5·IQR]
- Z-score > 3

### Encoding categorical
- **Label Encoding**: A→0, B→1, C→2 (cho biến có thứ tự)
- **One-hot Encoding**: tạo cột nhị phân cho từng giá trị

### Scaling
- **StandardScaler**: (x - mean) / std
- **MinMaxScaler**: (x - min) / (max - min) → [0,1]`,
    quiz: [
      {
        question: "One-hot encoding dùng khi?",
        options: [
          "Biến số liên tục",
          "Biến phân loại không thứ tự",
          "Biến thời gian",
          "Biến nhị phân duy nhất",
        ],
        answer: 1,
        explain: "Tránh đưa thứ tự giả vào biến nominal.",
      },
      {
        question: "MinMaxScaler đưa dữ liệu về khoảng?",
        options: ["[-1, 1]", "[0, 1]", "[0, 100]", "Không xác định"],
        answer: 1,
        explain: "Mặc định [0, 1].",
      },
      {
        question: "IQR là?",
        options: [
          "Inter-Quartile Range",
          "Internal Quality Rate",
          "Intermediate Quartile Ratio",
          "Inverse Quantile Rule",
        ],
        answer: 0,
        explain: "Q3 - Q1, dùng để phát hiện outlier.",
      },
    ],
    exercise: {
      title: "Pipeline tiền xử lý",
      description:
        "Cho df có cột 'age' (có NaN) và cột 'city' (HN/HCM/DN). Viết code: (1) Điền NaN age bằng median, (2) One-hot encode 'city', (3) Standard scale 'age'.",
      hint: "Dùng pd.get_dummies cho one-hot, sklearn.preprocessing cho scaler.",
      solution: `from sklearn.preprocessing import StandardScaler
df["age"] = df["age"].fillna(df["age"].median())
df = pd.get_dummies(df, columns=["city"])
df["age"] = StandardScaler().fit_transform(df[["age"]])`,
    },
  },
  {
    day: 11,
    title: "Linear Regression - Hồi quy tuyến tính",
    module: "Phần 3 - Học có giám sát",
    duration: 30,
    videoId: "nk2CQITm_eo",
    objectives: [
      "Hiểu phương trình hồi quy y = wx + b",
      "Hiểu hàm loss MSE",
      "Cài đặt với scikit-learn",
    ],
    content: `## Linear Regression

### Phương trình
\`y = w₁x₁ + w₂x₂ + ... + b\`

### Loss: MSE
\`MSE = (1/n) Σ(y_pred - y_true)²\`

### Code scikit-learn
\`\`\`python
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

model = LinearRegression()
model.fit(X_train, y_train)
preds = model.predict(X_test)

print(model.coef_, model.intercept_)
\`\`\`

### Đánh giá
- MSE, RMSE, MAE
- R² (hệ số xác định, càng gần 1 càng tốt)`,
    quiz: [
      {
        question: "Loss MSE đo gì?",
        options: [
          "Trung bình lỗi tuyệt đối",
          "Trung bình bình phương lỗi",
          "Phần trăm lỗi",
          "Lỗi tối đa",
        ],
        answer: 1,
        explain: "Mean Squared Error - bình phương sai số.",
      },
      {
        question: "R² = 1 nghĩa là?",
        options: [
          "Model hoàn hảo",
          "Model tệ",
          "Không xác định",
          "Overfitting chắc chắn",
        ],
        answer: 0,
        explain: "R² = 1 nghĩa là khớp dữ liệu hoàn hảo.",
      },
      {
        question: "Linear Regression có thể giải bài nào?",
        options: [
          "Phân loại email spam",
          "Dự đoán giá nhà",
          "Phân cụm khách hàng",
          "Sinh ảnh",
        ],
        answer: 1,
        explain: "Hồi quy → giá trị liên tục.",
      },
    ],
    exercise: {
      title: "Hồi quy giá nhà đơn giản",
      description:
        "Cho dữ liệu: diện tích = [50, 70, 90, 120], giá = [2, 3, 4, 5] (tỷ). Dùng sklearn fit Linear Regression và dự đoán giá nhà 100m².",
      hint: "X cần shape (n, 1), không phải (n,).",
      solution: `import numpy as np
from sklearn.linear_model import LinearRegression
X = np.array([50, 70, 90, 120]).reshape(-1, 1)
y = np.array([2, 3, 4, 5])
model = LinearRegression().fit(X, y)
print(model.predict([[100]]))  # ~4.3 tỷ`,
    },
  },
  {
    day: 12,
    title: "Logistic Regression - Phân loại nhị phân",
    module: "Phần 3 - Học có giám sát",
    duration: 30,
    videoId: "yIYKR4sgzI8",
    objectives: [
      "Hiểu hàm sigmoid",
      "Phân biệt regression vs classification",
      "Đánh giá bằng accuracy, precision, recall",
    ],
    content: `## Logistic Regression - bất chấp tên, đây là phân loại

### Sigmoid
\`σ(z) = 1 / (1 + e^(-z))\`
Đưa giá trị về khoảng (0, 1) → coi như xác suất.

### Loss: Cross-Entropy
\`L = -[y·log(p) + (1-y)·log(1-p)]\`

### Code
\`\`\`python
from sklearn.linear_model import LogisticRegression
model = LogisticRegression()
model.fit(X_train, y_train)
preds = model.predict(X_test)
probas = model.predict_proba(X_test)
\`\`\`

### Metrics phân loại
- **Accuracy**: % đúng
- **Precision**: trong dự đoán positive, bao nhiêu đúng?
- **Recall**: trong positive thực tế, bắt được bao nhiêu?
- **F1**: trung bình hài hòa P và R`,
    quiz: [
      {
        question: "Sigmoid trả giá trị trong?",
        options: ["(-∞, ∞)", "[-1, 1]", "(0, 1)", "[0, ∞)"],
        answer: 2,
        explain: "Sigmoid squashes về (0, 1).",
      },
      {
        question: "Khi dataset mất cân bằng (95% negative), accuracy có còn tốt?",
        options: [
          "Có, luôn tốt",
          "Không, nên dùng F1/recall",
          "Có, nếu data đủ lớn",
          "Không quan trọng",
        ],
        answer: 1,
        explain: "Dự đoán toàn negative đã đạt 95% accuracy → vô dụng.",
      },
      {
        question: "Recall đo?",
        options: [
          "Tỷ lệ dự đoán positive đúng",
          "Tỷ lệ positive thực được bắt",
          "Tổng độ chính xác",
          "Lỗi trung bình",
        ],
        answer: 1,
        explain: "Recall = TP / (TP + FN).",
      },
    ],
    exercise: {
      title: "Phân loại Iris",
      description:
        "Dùng sklearn tải dataset Iris, chia 80/20, fit LogisticRegression. In accuracy trên test set.",
      hint: "from sklearn.datasets import load_iris.",
      solution: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
X, y = load_iris(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=42)
model = LogisticRegression(max_iter=200).fit(Xtr, ytr)
print(model.score(Xte, yte))  # ~0.97`,
    },
  },
  {
    day: 13,
    title: "Decision Tree & Random Forest",
    module: "Phần 3 - Học có giám sát",
    duration: 30,
    videoId: "_L39rN6gz7Y",
    objectives: [
      "Hiểu cách Decision Tree chia dữ liệu",
      "Hiểu Random Forest và ý tưởng ensemble",
      "Tránh overfitting với hyperparameter",
    ],
    content: `## Decision Tree
Chia dữ liệu thành các nhánh dựa trên câu hỏi if-else.
- Dễ giải thích
- Dễ overfit nếu cây quá sâu

\`\`\`python
from sklearn.tree import DecisionTreeClassifier
model = DecisionTreeClassifier(max_depth=5)
\`\`\`

## Random Forest
Tổ hợp nhiều cây quyết định (bagging).
- Giảm phương sai, ít overfit hơn
- Mạnh trên dữ liệu bảng

\`\`\`python
from sklearn.ensemble import RandomForestClassifier
model = RandomForestClassifier(n_estimators=100, max_depth=10)
\`\`\``,
    quiz: [
      {
        question: "Decision tree càng sâu thì?",
        options: [
          "Càng đơn giản",
          "Càng dễ overfit",
          "Càng nhanh",
          "Càng chính xác trên test",
        ],
        answer: 1,
        explain: "Cây sâu nhớ chi tiết training → overfit.",
      },
      {
        question: "Random Forest là?",
        options: [
          "1 cây lớn",
          "Tổ hợp nhiều cây",
          "Mạng nơ-ron",
          "Thuật toán SVM",
        ],
        answer: 1,
        explain: "Ensemble của nhiều decision tree.",
      },
      {
        question: "n_estimators là?",
        options: [
          "Số đặc trưng",
          "Số mẫu",
          "Số cây trong rừng",
          "Số class",
        ],
        answer: 2,
        explain: "Số cây con tạo nên random forest.",
      },
    ],
    exercise: {
      title: "So sánh DT vs RF",
      description:
        "Trên dataset Iris, fit cả DecisionTree (max_depth=3) và RandomForest (n_estimators=50). So sánh accuracy.",
      hint: "Cùng dùng train_test_split và score().",
      solution: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
X, y = load_iris(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=42)
dt = DecisionTreeClassifier(max_depth=3).fit(Xtr, ytr)
rf = RandomForestClassifier(n_estimators=50).fit(Xtr, ytr)
print("DT:", dt.score(Xte, yte), "RF:", rf.score(Xte, yte))`,
    },
  },
  {
    day: 14,
    title: "K-Nearest Neighbors (KNN) & SVM",
    module: "Phần 3 - Học có giám sát",
    duration: 30,
    videoId: "HVXime0nQeI",
    objectives: [
      "Hiểu KNN dựa trên khoảng cách",
      "Hiểu SVM tìm siêu phẳng tối ưu",
      "Biết khi nào dùng từng thuật toán",
    ],
    content: `## KNN
Dự đoán dựa trên k điểm gần nhất.
- Đơn giản, không cần training
- Chậm khi data lớn

\`\`\`python
from sklearn.neighbors import KNeighborsClassifier
model = KNeighborsClassifier(n_neighbors=5)
\`\`\`

## SVM
Tìm siêu phẳng có lề tối đa giữa các class.
- Mạnh với data nhỏ, ít chiều
- Kernel trick: xử lý phi tuyến

\`\`\`python
from sklearn.svm import SVC
model = SVC(kernel="rbf", C=1.0)
\`\`\``,
    quiz: [
      {
        question: "KNN cần làm gì trước khi predict?",
        options: [
          "Không cần training",
          "Training rất lâu",
          "Fit phương trình hồi quy",
          "Tạo decision tree",
        ],
        answer: 0,
        explain: "KNN là lazy learner - chỉ lưu data, tính lúc predict.",
      },
      {
        question: "SVM tối ưu cái gì?",
        options: [
          "MSE",
          "Lề (margin) giữa các class",
          "Entropy",
          "Likelihood",
        ],
        answer: 1,
        explain: "Maximum margin classifier.",
      },
      {
        question: "Trước khi dùng KNN nên?",
        options: [
          "One-hot encode",
          "Scale dữ liệu",
          "Xóa target",
          "Train trước Linear Regression",
        ],
        answer: 1,
        explain: "KNN dựa trên khoảng cách → cần scale.",
      },
    ],
    exercise: {
      title: "Tune K cho KNN",
      description:
        "Trên Iris, thử k = 1, 3, 5, 7, 9. In accuracy mỗi giá trị. Nhận xét.",
      hint: "Vòng for qua các k.",
      solution: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
X, y = load_iris(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=42)
for k in [1, 3, 5, 7, 9]:
    m = KNeighborsClassifier(n_neighbors=k).fit(Xtr, ytr)
    print(f"k={k}: {m.score(Xte, yte)}")`,
    },
  },
  {
    day: 15,
    title: "Overfitting, Regularization & Cross-validation",
    module: "Phần 3 - Học có giám sát",
    duration: 30,
    videoId: "Q81RR3yKn30",
    objectives: [
      "Nhận diện overfitting/underfitting",
      "Hiểu L1, L2 regularization",
      "Áp dụng K-fold cross-validation",
    ],
    content: `## Overfitting vs Underfitting
- **Underfit**: model quá đơn giản → sai cả train lẫn test
- **Overfit**: model quá phức tạp → tốt train, tệ test

### Cách chống overfit
1. Thêm dữ liệu
2. Regularization (L1, L2)
3. Dropout (NN)
4. Early stopping
5. Giảm độ phức tạp model

### L1 vs L2
- **L1 (Lasso)**: Σ|w| → làm w sparse, chọn feature
- **L2 (Ridge)**: Σw² → làm w nhỏ đều

### K-fold CV
Chia data thành K phần, train K lần, mỗi lần test 1 phần khác.`,
    quiz: [
      {
        question: "Train acc 99%, test acc 60% là dấu hiệu của?",
        options: ["Underfit", "Overfit", "Bias cao", "Data leak"],
        answer: 1,
        explain: "Khoảng cách lớn = overfit.",
      },
      {
        question: "L1 regularization có đặc tính gì đặc biệt?",
        options: [
          "Làm trọng số sparse",
          "Tăng tốc training",
          "Giảm lỗi train",
          "Tăng độ phức tạp",
        ],
        answer: 0,
        explain: "L1 đưa nhiều trọng số về 0 → feature selection.",
      },
      {
        question: "K=5 fold CV nghĩa là?",
        options: [
          "Chạy 1 lần với 5% data",
          "Chia 5 phần, chạy 5 lần",
          "Dùng 5 model khác nhau",
          "Train 5 epoch",
        ],
        answer: 1,
        explain: "K-fold lặp K lần luân phiên tập test.",
      },
    ],
    exercise: {
      title: "Cross-validation trong sklearn",
      description:
        "Dùng cross_val_score với LogisticRegression trên Iris, cv=5. In điểm trung bình và độ lệch chuẩn.",
      hint: "from sklearn.model_selection import cross_val_score.",
      solution: `from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
X, y = load_iris(return_X_y=True)
scores = cross_val_score(LogisticRegression(max_iter=200), X, y, cv=5)
print(scores.mean(), scores.std())`,
    },
  },
  {
    day: 16,
    title: "Học không giám sát: K-Means Clustering",
    module: "Phần 4 - Unsupervised & NN",
    duration: 30,
    videoId: "4b5d3muPQmA",
    objectives: [
      "Hiểu thuật toán K-Means",
      "Chọn K tối ưu bằng elbow method",
      "Ứng dụng phân cụm khách hàng",
    ],
    content: `## K-Means - thuật toán phân cụm phổ biến nhất

### Cách hoạt động
1. Khởi tạo K điểm tâm ngẫu nhiên
2. Gán mỗi điểm vào tâm gần nhất
3. Cập nhật tâm = trung bình cụm
4. Lặp đến khi hội tụ

\`\`\`python
from sklearn.cluster import KMeans
km = KMeans(n_clusters=3, random_state=42)
km.fit(X)
labels = km.labels_
\`\`\`

### Chọn K
**Elbow method**: vẽ inertia theo K, chọn điểm "khuỷu tay".`,
    quiz: [
      {
        question: "K-Means cần gì?",
        options: [
          "Nhãn class",
          "Số cụm K",
          "Cây quyết định",
          "Test set",
        ],
        answer: 1,
        explain: "K-Means cần biết trước số cụm.",
      },
      {
        question: "Elbow method tìm gì?",
        options: [
          "Số features",
          "K tối ưu",
          "Learning rate",
          "Test accuracy",
        ],
        answer: 1,
        explain: "Điểm gãy của đường inertia.",
      },
      {
        question: "Trước K-Means nên?",
        options: [
          "One-hot encode",
          "Scale data",
          "Split train/test",
          "Tạo target",
        ],
        answer: 1,
        explain: "K-Means dựa trên khoảng cách Euclid.",
      },
    ],
    exercise: {
      title: "Phân cụm khách hàng",
      description:
        "Tạo 200 điểm 2D ngẫu nhiên với make_blobs (4 cụm). Áp K-Means k=4, vẽ scatter với màu theo cluster.",
      hint: "from sklearn.datasets import make_blobs.",
      solution: `from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans
import matplotlib.pyplot as plt
X, _ = make_blobs(n_samples=200, centers=4, random_state=42)
km = KMeans(n_clusters=4).fit(X)
plt.scatter(X[:,0], X[:,1], c=km.labels_)
plt.show()`,
    },
  },
  {
    day: 17,
    title: "PCA - Giảm chiều dữ liệu",
    module: "Phần 4 - Unsupervised & NN",
    duration: 30,
    videoId: "FgakZw6K1QQ",
    objectives: [
      "Hiểu ý tưởng PCA tìm phương sai lớn nhất",
      "Áp dụng PCA để trực quan hóa",
      "Hiểu explained variance ratio",
    ],
    content: `## PCA - Principal Component Analysis

### Ý tưởng
Tìm các hướng (principal components) mà dữ liệu có phương sai lớn nhất, giữ thông tin tối đa khi giảm chiều.

### Ứng dụng
- Trực quan hóa data nhiều chiều
- Giảm chiều trước khi train model
- Loại bỏ nhiễu

\`\`\`python
from sklearn.decomposition import PCA
pca = PCA(n_components=2)
X_2d = pca.fit_transform(X)
print(pca.explained_variance_ratio_)
\`\`\``,
    quiz: [
      {
        question: "PCA tìm gì?",
        options: [
          "Cụm có mật độ cao",
          "Hướng có phương sai lớn nhất",
          "Class label",
          "Outlier",
        ],
        answer: 1,
        explain: "PC1 là hướng phương sai max.",
      },
      {
        question: "explained_variance_ratio đo?",
        options: [
          "Lỗi mô hình",
          "Tỷ lệ thông tin mỗi PC giữ lại",
          "Số chiều ban đầu",
          "Accuracy",
        ],
        answer: 1,
        explain: "Tổng các tỷ lệ ≤ 1.",
      },
      {
        question: "Trước PCA cần?",
        options: [
          "One-hot encode",
          "Standardize",
          "Tạo target",
          "Chia train/test",
        ],
        answer: 1,
        explain: "PCA nhạy với scale.",
      },
    ],
    exercise: {
      title: "Trực quan hóa Iris bằng PCA",
      description:
        "Tải Iris (4 chiều), dùng PCA giảm về 2 chiều, vẽ scatter với màu theo class.",
      hint: "Scale trước rồi PCA.",
      solution: `from sklearn.datasets import load_iris
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
import matplotlib.pyplot as plt
X, y = load_iris(return_X_y=True)
Xs = StandardScaler().fit_transform(X)
X2 = PCA(n_components=2).fit_transform(Xs)
plt.scatter(X2[:,0], X2[:,1], c=y)
plt.show()`,
    },
  },
  {
    day: 18,
    title: "Mạng Nơ-ron Nhân tạo (ANN)",
    module: "Phần 4 - Unsupervised & NN",
    duration: 30,
    videoId: "aircAruvnKk",
    objectives: [
      "Hiểu cấu trúc nơ-ron, layer",
      "Hiểu hàm kích hoạt",
      "Hiểu forward & backpropagation",
    ],
    content: `## Mạng Nơ-ron

### Cấu trúc
- **Input layer**: nhận đặc trưng
- **Hidden layers**: tính toán trung gian
- **Output layer**: trả kết quả

Mỗi nơ-ron: \`y = activation(Σwᵢxᵢ + b)\`

### Activation Functions
- **ReLU**: max(0, x) - phổ biến nhất
- **Sigmoid**: (0, 1) - output nhị phân
- **Softmax**: phân phối xác suất nhiều class
- **Tanh**: (-1, 1)

### Học bằng Backpropagation
1. Forward: tính output
2. Tính loss
3. Backward: lan truyền đạo hàm ngược
4. Cập nhật trọng số bằng Gradient Descent`,
    quiz: [
      {
        question: "Hàm activation phổ biến nhất trong hidden layer hiện nay?",
        options: ["Sigmoid", "Tanh", "ReLU", "Linear"],
        answer: 2,
        explain: "ReLU đơn giản, nhanh, ít vanishing gradient.",
      },
      {
        question: "Backpropagation dùng để?",
        options: [
          "Tính output",
          "Cập nhật trọng số dựa trên gradient",
          "Khởi tạo trọng số",
          "Chia data",
        ],
        answer: 1,
        explain: "Lan truyền ngược tính đạo hàm loss theo weights.",
      },
      {
        question: "Output layer phân loại 10 lớp dùng?",
        options: ["Sigmoid", "ReLU", "Softmax", "Tanh"],
        answer: 2,
        explain: "Softmax cho phân phối xác suất nhiều class.",
      },
    ],
    exercise: {
      title: "Mạng NN đơn giản với sklearn",
      description:
        "Dùng MLPClassifier với hidden_layer_sizes=(10, 10) trên Iris. In accuracy.",
      hint: "from sklearn.neural_network import MLPClassifier.",
      solution: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.preprocessing import StandardScaler
X, y = load_iris(return_X_y=True)
X = StandardScaler().fit_transform(X)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2)
mlp = MLPClassifier(hidden_layer_sizes=(10,10), max_iter=1000).fit(Xtr, ytr)
print(mlp.score(Xte, yte))`,
    },
  },
  {
    day: 19,
    title: "Gradient Descent & Optimizers",
    module: "Phần 4 - Unsupervised & NN",
    duration: 30,
    videoId: "sDv4f4s2SB8",
    objectives: [
      "Hiểu Gradient Descent",
      "Phân biệt SGD, Momentum, Adam",
      "Hiểu learning rate",
    ],
    content: `## Gradient Descent
Lặp lại: \`w = w - α·∇L(w)\` để giảm loss.

### Biến thể
- **Batch GD**: dùng toàn bộ data mỗi bước → chậm
- **SGD**: 1 mẫu mỗi bước → nhiễu nhưng nhanh
- **Mini-batch**: lấy batch nhỏ (32, 64...) → cân bằng

### Optimizers nâng cao
- **Momentum**: thêm "đà" từ bước trước
- **RMSProp**: scale learning rate theo gradient
- **Adam**: kết hợp Momentum + RMSProp → mặc định hiện đại

### Learning rate
- Quá lớn: dao động, không hội tụ
- Quá nhỏ: chậm, kẹt local minimum
- Thường 1e-3 đến 1e-4`,
    quiz: [
      {
        question: "Learning rate quá lớn dẫn đến?",
        options: [
          "Hội tụ nhanh",
          "Dao động, không hội tụ",
          "Overfit",
          "Underfit",
        ],
        answer: 1,
        explain: "Bước nhảy quá lớn có thể vượt qua minimum.",
      },
      {
        question: "Adam là?",
        options: [
          "Tên tác giả",
          "Optimizer kết hợp Momentum + RMSProp",
          "Loss function",
          "Activation",
        ],
        answer: 1,
        explain: "Adaptive Moment Estimation - rất phổ biến.",
      },
      {
        question: "Mini-batch size phổ biến?",
        options: ["1", "16-128", "10000", "Bằng toàn bộ dataset"],
        answer: 1,
        explain: "Thường 32, 64, 128.",
      },
    ],
    exercise: {
      title: "GD bằng tay",
      description:
        "Cho L(w) = (w - 3)². Bắt đầu w=0, α=0.1. Chạy 5 bước GD và in w mỗi bước.",
      hint: "∇L = 2(w - 3). w_new = w - α·∇L.",
      solution: `w = 0
for i in range(5):
    grad = 2 * (w - 3)
    w = w - 0.1 * grad
    print(f"Step {i+1}: w = {w:.4f}")
# Tiến dần về 3`,
    },
  },
  {
    day: 20,
    title: "Giới thiệu Deep Learning với PyTorch",
    module: "Phần 4 - Unsupervised & NN",
    duration: 30,
    videoId: "Z_ikDlimN6A",
    objectives: [
      "Cài đặt PyTorch",
      "Tạo Tensor và mạng đơn giản",
      "Training loop cơ bản",
    ],
    content: `## PyTorch - framework DL phổ biến

\`\`\`python
import torch
import torch.nn as nn

# Tensor
x = torch.tensor([1.0, 2.0, 3.0])
y = x ** 2  # backprop được

# Mạng đơn giản
class Net(nn.Module):
    def __init__(self):
        super().__init__()
        self.fc = nn.Linear(4, 3)
    def forward(self, x):
        return self.fc(x)

model = Net()
loss_fn = nn.CrossEntropyLoss()
optim = torch.optim.Adam(model.parameters(), lr=1e-3)

# Train loop
for epoch in range(100):
    pred = model(X)
    loss = loss_fn(pred, y)
    optim.zero_grad()
    loss.backward()
    optim.step()
\`\`\``,
    quiz: [
      {
        question: "Tensor PyTorch khác numpy array ở điểm chính?",
        options: [
          "Không có gì",
          "Tự tính gradient",
          "Lưu vào file",
          "Hỗ trợ string",
        ],
        answer: 1,
        explain: "Autograd cho phép tính backprop tự động.",
      },
      {
        question: "Thứ tự trong training loop?",
        options: [
          "loss.backward → optim.step → zero_grad",
          "zero_grad → loss.backward → optim.step",
          "optim.step → zero_grad → loss.backward",
          "Tùy ý",
        ],
        answer: 1,
        explain: "Reset grad → tính grad → update.",
      },
      {
        question: "nn.CrossEntropyLoss dùng cho?",
        options: [
          "Hồi quy",
          "Phân loại nhiều lớp",
          "Phân cụm",
          "Sinh ảnh",
        ],
        answer: 1,
        explain: "Cross-entropy chuẩn cho multi-class classification.",
      },
    ],
    exercise: {
      title: "Mạng 1 layer PyTorch",
      description:
        "Viết mạng nn.Linear(4, 3), dữ liệu Iris. Train 200 epoch với Adam, in loss mỗi 50 epoch.",
      hint: "Cần torch.tensor cho X, y. y phải là long.",
      solution: `import torch, torch.nn as nn
from sklearn.datasets import load_iris
X, y = load_iris(return_X_y=True)
X = torch.tensor(X, dtype=torch.float32)
y = torch.tensor(y, dtype=torch.long)
model = nn.Linear(4, 3)
loss_fn = nn.CrossEntropyLoss()
optim = torch.optim.Adam(model.parameters(), lr=0.05)
for epoch in range(200):
    pred = model(X)
    loss = loss_fn(pred, y)
    optim.zero_grad(); loss.backward(); optim.step()
    if epoch % 50 == 0:
        print(f"Epoch {epoch}: {loss.item():.4f}")`,
    },
  },
  {
    day: 21,
    title: "CNN - Mạng nơ-ron tích chập",
    module: "Phần 5 - Deep Learning",
    duration: 30,
    videoId: "YRhxdVk_sIs",
    objectives: [
      "Hiểu phép tích chập (convolution)",
      "Hiểu pooling và CNN architecture",
      "Ứng dụng phân loại ảnh",
    ],
    content: `## CNN - chuyên trị ảnh

### Lớp Convolution
Kernel (3×3, 5×5) trượt qua ảnh, phát hiện đặc trưng cục bộ.
- Đầu cạnh, góc
- Sau: hình dạng, mặt, vật thể

### Pooling
Giảm kích thước, giữ thông tin quan trọng.
- Max Pooling phổ biến nhất

### Kiến trúc điển hình
\`Conv → ReLU → Pool → Conv → ReLU → Pool → Flatten → Dense → Output\`

### Lý do CNN > MLP cho ảnh
1. Chia sẻ trọng số (kernel)
2. Bất biến vị trí
3. Bắt được mẫu cục bộ`,
    quiz: [
      {
        question: "Kernel kích thước 3×3 trượt qua ảnh để?",
        options: [
          "Trộn pixel",
          "Phát hiện đặc trưng cục bộ",
          "Resize ảnh",
          "Chuyển grayscale",
        ],
        answer: 1,
        explain: "Convolution = phát hiện feature pattern.",
      },
      {
        question: "Max Pooling 2×2 làm gì?",
        options: [
          "Giảm 1/4 kích thước, giữ pixel lớn nhất",
          "Cộng 4 pixel",
          "Trộn ngẫu nhiên",
          "Thêm padding",
        ],
        answer: 0,
        explain: "Mỗi 2×2 → 1 pixel max.",
      },
      {
        question: "CNN tốt hơn MLP cho ảnh vì?",
        options: [
          "Ít tham số hơn nhờ chia sẻ kernel",
          "Có nhiều layer hơn",
          "Dùng softmax",
          "Train nhanh hơn vô điều kiện",
        ],
        answer: 0,
        explain: "Weight sharing & locality.",
      },
    ],
    exercise: {
      title: "CNN đơn giản",
      description:
        "Phác kiến trúc CNN cho MNIST (28×28 grayscale, 10 class) trong PyTorch: 2 lớp Conv + Pool + 2 Dense.",
      hint: "nn.Conv2d(1, 16, 3), nn.MaxPool2d(2).",
      solution: `import torch.nn as nn
class CNN(nn.Module):
    def __init__(self):
        super().__init__()
        self.conv1 = nn.Conv2d(1, 16, 3, padding=1)
        self.conv2 = nn.Conv2d(16, 32, 3, padding=1)
        self.pool = nn.MaxPool2d(2)
        self.fc1 = nn.Linear(32*7*7, 128)
        self.fc2 = nn.Linear(128, 10)
    def forward(self, x):
        x = self.pool(torch.relu(self.conv1(x)))
        x = self.pool(torch.relu(self.conv2(x)))
        x = x.view(x.size(0), -1)
        x = torch.relu(self.fc1(x))
        return self.fc2(x)`,
    },
  },
  {
    day: 22,
    title: "Transfer Learning & Pretrained Models",
    module: "Phần 5 - Deep Learning",
    duration: 30,
    videoId: "BqqfQnyjmgg",
    objectives: [
      "Hiểu Transfer Learning",
      "Tải pretrained model (ResNet, VGG)",
      "Fine-tune cho task mới",
    ],
    content: `## Transfer Learning

### Ý tưởng
Lấy model đã train trên dataset lớn (ImageNet), tận dụng feature đã học cho task mới với ít data.

### Cách dùng
1. **Feature extractor**: freeze backbone, chỉ train classifier mới
2. **Fine-tune**: unfreeze 1 số layer cuối, train với LR nhỏ

\`\`\`python
import torchvision.models as models
resnet = models.resnet50(weights="DEFAULT")
# Freeze
for p in resnet.parameters():
    p.requires_grad = False
# Thay classifier
resnet.fc = nn.Linear(2048, num_classes)
\`\`\``,
    quiz: [
      {
        question: "Transfer Learning hữu ích nhất khi?",
        options: [
          "Có ít data",
          "Có cả tỷ ảnh",
          "Không có GPU",
          "Task hoàn toàn khác miền",
        ],
        answer: 0,
        explain: "Tận dụng kiến thức từ pretrained khi data hạn chế.",
      },
      {
        question: "Khi fine-tune nên dùng learning rate?",
        options: [
          "Rất lớn",
          "Bằng training from scratch",
          "Rất nhỏ",
          "Không quan trọng",
        ],
        answer: 2,
        explain: "LR nhỏ để không phá kiến thức cũ.",
      },
      {
        question: "ResNet50 pretrained trên dataset?",
        options: ["MNIST", "ImageNet", "CIFAR-100", "COCO"],
        answer: 1,
        explain: "ImageNet (1.4M ảnh, 1000 class).",
      },
    ],
    exercise: {
      title: "Fine-tune ResNet",
      description:
        "Lấy ResNet18 pretrained, thay fc thành Linear(512, 5). In số tham số trainable trước và sau khi freeze backbone.",
      hint: "Đếm p.numel() với requires_grad=True.",
      solution: `import torchvision.models as models, torch.nn as nn
r = models.resnet18(weights="DEFAULT")
total = sum(p.numel() for p in r.parameters() if p.requires_grad)
print("Before:", total)
for p in r.parameters(): p.requires_grad = False
r.fc = nn.Linear(512, 5)
new = sum(p.numel() for p in r.parameters() if p.requires_grad)
print("After:", new)`,
    },
  },
  {
    day: 23,
    title: "RNN & LSTM - Dữ liệu chuỗi",
    module: "Phần 5 - Deep Learning",
    duration: 30,
    videoId: "YCzL96nL7j0",
    objectives: [
      "Hiểu RNN và vanishing gradient",
      "Hiểu cổng của LSTM",
      "Ứng dụng cho time series, text",
    ],
    content: `## RNN
Mạng có vòng lặp, xử lý chuỗi tuần tự.
Vấn đề: vanishing/exploding gradient khi chuỗi dài.

## LSTM
Long Short-Term Memory - giải quyết vấn đề trên với 3 cổng:
- **Forget gate**: quyết định bỏ gì
- **Input gate**: quyết định lưu gì mới
- **Output gate**: quyết định xuất gì

\`\`\`python
nn.LSTM(input_size=10, hidden_size=64, num_layers=2)
\`\`\`

### Ứng dụng
- Dịch máy (trước Transformer)
- Phân tích cảm xúc
- Dự báo chuỗi thời gian`,
    quiz: [
      {
        question: "Vấn đề chính của RNN gốc?",
        options: [
          "Quá nhiều tham số",
          "Vanishing gradient với chuỗi dài",
          "Chỉ xử lý ảnh",
          "Không học được",
        ],
        answer: 1,
        explain: "Gradient teo về 0 → không học dependency xa.",
      },
      {
        question: "LSTM có mấy cổng?",
        options: ["1", "2", "3", "4"],
        answer: 2,
        explain: "Forget, Input, Output.",
      },
      {
        question: "RNN/LSTM phù hợp dữ liệu?",
        options: [
          "Ảnh tĩnh",
          "Dữ liệu chuỗi/thời gian",
          "Đồ thị",
          "Bảng độc lập",
        ],
        answer: 1,
        explain: "Có thứ tự thời gian/tuần tự.",
      },
    ],
    exercise: {
      title: "Dự báo sin",
      description:
        "Tạo chuỗi sin(0..100, step 0.1). Mô tả cách bạn sẽ chuẩn bị data (X, y) để train LSTM dự báo 1 bước tiếp theo. Window size = 10.",
      hint: "X là cửa sổ 10 điểm, y là điểm thứ 11.",
      solution: `import numpy as np
t = np.arange(0, 100, 0.1)
data = np.sin(t)
window = 10
X, y = [], []
for i in range(len(data) - window):
    X.append(data[i:i+window])
    y.append(data[i+window])
X, y = np.array(X), np.array(y)
# Shape X: (n, 10, 1) cho LSTM
X = X.reshape(-1, window, 1)`,
    },
  },
  {
    day: 24,
    title: "Word Embeddings (Word2Vec, GloVe)",
    module: "Phần 5 - Deep Learning",
    duration: 30,
    videoId: "viZrOnJclY0",
    objectives: [
      "Hiểu biểu diễn từ thành vector",
      "Hiểu Word2Vec (Skip-gram, CBOW)",
      "Tính độ tương đồng cosine",
    ],
    content: `## Word Embeddings
Biểu diễn từ thành vector số ý nghĩa.

### Tại sao?
- One-hot quá thưa, không có ngữ nghĩa
- Embedding dense, từ tương tự gần nhau trong không gian

### Word2Vec
- **CBOW**: dự đoán từ giữa từ context
- **Skip-gram**: dự đoán context từ từ giữa

### Tính chất nổi tiếng
\`vec("vua") - vec("đàn ông") + vec("phụ nữ") ≈ vec("hoàng hậu")\`

### Cosine similarity
\`cos(a, b) = a·b / (||a||·||b||)\``,
    quiz: [
      {
        question: "Mục tiêu của word embedding?",
        options: [
          "Mã hóa từ thành ID duy nhất",
          "Biểu diễn từ thành vector có ngữ nghĩa",
          "Loại bỏ stopwords",
          "Stem từ",
        ],
        answer: 1,
        explain: "Từ tương tự → vector gần nhau.",
      },
      {
        question: "Skip-gram dự đoán?",
        options: [
          "Từ giữa từ context",
          "Context từ từ giữa",
          "Câu tiếp theo",
          "Nhãn cảm xúc",
        ],
        answer: 1,
        explain: "Ngược với CBOW.",
      },
      {
        question: "Cosine similarity = 1 nghĩa là?",
        options: [
          "Hai vector ngược nhau",
          "Hai vector vuông góc",
          "Hai vector cùng hướng",
          "Hai vector bằng 0",
        ],
        answer: 2,
        explain: "Cùng hướng = tương đồng tuyệt đối.",
      },
    ],
    exercise: {
      title: "Cosine similarity bằng tay",
      description:
        "Cho a = [1, 2, 3], b = [2, 4, 6], c = [1, 0, -1]. Tính cos(a,b) và cos(a,c). Vector nào tương tự a hơn?",
      hint: "cos = dot / (norm_a · norm_b).",
      solution: `import numpy as np
def cos(a, b): return np.dot(a,b)/(np.linalg.norm(a)*np.linalg.norm(b))
a = np.array([1,2,3]); b = np.array([2,4,6]); c = np.array([1,0,-1])
print(cos(a,b))  # 1.0 - cùng hướng
print(cos(a,c))  # -0.27 - khác hướng
# b tương tự a hơn nhiều.`,
    },
  },
  {
    day: 25,
    title: "Transformer & cơ chế Attention",
    module: "Phần 5 - Deep Learning",
    duration: 30,
    videoId: "TQQlZhbC5ps",
    objectives: [
      "Hiểu Self-Attention",
      "Hiểu kiến trúc Transformer",
      "Lý do Transformer thay thế RNN",
    ],
    content: `## Transformer (2017) - cuộc cách mạng

### Self-Attention
Mỗi token "chú ý" đến mọi token khác trong chuỗi.
\`Attention(Q, K, V) = softmax(QKᵀ/√d) · V\`
- **Q (Query)**: token đang hỏi
- **K (Key)**: tokens được match
- **V (Value)**: thông tin truyền

### Ưu điểm vs RNN
1. Song song hóa được (RNN tuần tự)
2. Bắt được dependency xa
3. Scale tốt với data lớn

### Kiến trúc
- Encoder-Decoder (gốc)
- Encoder-only: BERT
- Decoder-only: GPT, Claude, LLaMA`,
    quiz: [
      {
        question: "Self-attention cho phép?",
        options: [
          "Token chỉ nhìn token trước",
          "Token chú ý đến mọi token khác",
          "Bỏ qua thứ tự",
          "Tăng số tham số mãi",
        ],
        answer: 1,
        explain: "Mỗi token thấy cả chuỗi.",
      },
      {
        question: "Ký hiệu Q, K, V là?",
        options: [
          "Query, Key, Value",
          "Question, Knowledge, Vector",
          "Queue, Kernel, View",
          "Quick, Keep, Verify",
        ],
        answer: 0,
        explain: "Cơ chế attention dot-product.",
      },
      {
        question: "GPT thuộc kiến trúc?",
        options: [
          "Encoder-only",
          "Decoder-only",
          "Encoder-Decoder",
          "CNN",
        ],
        answer: 1,
        explain: "GPT: Generative Pre-trained Transformer (decoder-only).",
      },
    ],
    exercise: {
      title: "Attention bằng tay",
      description:
        "Cho Q=[1,0], K=[[1,0],[0,1]], V=[[10],[20]]. Tính attention output (không scale, không softmax tạm).",
      hint: "scores = Q @ K.T, weights = softmax(scores), out = weights @ V.",
      solution: `import numpy as np
Q = np.array([1,0])
K = np.array([[1,0],[0,1]])
V = np.array([[10],[20]])
scores = Q @ K.T  # [1, 0]
w = np.exp(scores) / np.exp(scores).sum()  # softmax
out = w @ V  # ~ [12.31]
print(out)`,
    },
  },
  {
    day: 26,
    title: "Giới thiệu LLM & Prompt Engineering",
    module: "Phần 6 - Ứng dụng & LLM",
    duration: 30,
    videoId: "zjkBMFhNj_g",
    objectives: [
      "Hiểu LLM hoạt động ra sao",
      "Nắm kỹ thuật prompt cơ bản",
      "Áp dụng few-shot, chain-of-thought",
    ],
    content: `## Large Language Models

### Cách hoạt động
- Pretrain trên hàng nghìn tỷ token internet
- Dự đoán token tiếp theo
- RLHF: align với con người (ChatGPT, Claude)

### Prompt Engineering
- **Zero-shot**: chỉ yêu cầu
- **Few-shot**: cho vài ví dụ
- **Chain-of-thought**: yêu cầu lý giải từng bước
- **Role prompting**: "You are an expert..."

### Mẫu prompt tốt
1. Vai trò rõ ràng
2. Bối cảnh đầy đủ
3. Yêu cầu cụ thể
4. Định dạng output
5. Ví dụ (nếu cần)`,
    quiz: [
      {
        question: "LLM về cơ bản học gì?",
        options: [
          "Dự đoán token tiếp theo",
          "Phân loại ảnh",
          "Phân cụm văn bản",
          "Phân tích biểu đồ",
        ],
        answer: 0,
        explain: "Next-token prediction trên data khổng lồ.",
      },
      {
        question: "Chain-of-thought prompting làm gì?",
        options: [
          "Cho LLM trả lời ngay",
          "Yêu cầu LLM giải thích từng bước",
          "Nén prompt",
          "Tự động dịch",
        ],
        answer: 1,
        explain: "CoT cải thiện tác vụ lý luận.",
      },
      {
        question: "RLHF nghĩa là?",
        options: [
          "Reinforcement Learning from Human Feedback",
          "Random Language Hidden Function",
          "Recurrent Layered Hidden Feedforward",
          "Re-trained Language Hyper Format",
        ],
        answer: 0,
        explain: "Phương pháp align LLM với người dùng.",
      },
    ],
    exercise: {
      title: "Viết prompt 5-sao",
      description:
        "Viết prompt yêu cầu LLM viết email từ chối ứng viên một cách lịch sự. Áp dụng đủ 5 mẫu prompt tốt.",
      hint: "Vai trò, bối cảnh, yêu cầu, format, ví dụ.",
      solution: `Bạn là HR Manager (vai trò). Công ty tôi là startup công nghệ, cần thông báo từ chối ứng viên A đã phỏng vấn tuần trước (bối cảnh).
Viết email 100-150 từ, lịch sự, có khuyến khích ứng tuyển tương lai (yêu cầu).
Định dạng:
Tiêu đề: ...
Nội dung: ...
Chữ ký: ...
Ví dụ tone: "Chúng tôi đánh giá cao thời gian bạn dành cho..."`,
    },
  },
  {
    day: 27,
    title: "RAG - Retrieval Augmented Generation",
    module: "Phần 6 - Ứng dụng & LLM",
    duration: 30,
    videoId: "T-D1OfcDW1M",
    objectives: [
      "Hiểu vì sao cần RAG",
      "Hiểu pipeline embed → search → generate",
      "Biết vector database",
    ],
    content: `## RAG - cho LLM truy cập kiến thức ngoài

### Vì sao cần?
- LLM có kiến thức cũ (cut-off date)
- Hallucinate (bịa)
- Không biết dữ liệu private

### Pipeline
1. **Indexing**: chunk tài liệu → embed → lưu vector DB
2. **Retrieval**: query → embed → tìm top-k tương tự
3. **Generation**: ghép context vào prompt → LLM trả lời

### Vector DB phổ biến
- Pinecone, Weaviate, Chroma, Qdrant
- pgvector (Postgres)

### Ứng dụng
- Chatbot với knowledge base
- Hỏi đáp tài liệu công ty
- Customer support`,
    quiz: [
      {
        question: "RAG giải quyết vấn đề gì?",
        options: [
          "LLM chạy chậm",
          "LLM thiếu kiến thức cập nhật/private",
          "LLM quá lớn",
          "Token quá đắt",
        ],
        answer: 1,
        explain: "Bổ sung knowledge ngoài cho LLM.",
      },
      {
        question: "Bước đầu tiên của RAG?",
        options: [
          "Generate câu trả lời",
          "Embed và lưu tài liệu",
          "Train LLM mới",
          "Tokenize prompt",
        ],
        answer: 1,
        explain: "Indexing là tiền đề.",
      },
      {
        question: "Vector DB lưu gì?",
        options: [
          "Văn bản gốc duy nhất",
          "Vector embedding của các chunk",
          "Model weights",
          "User logs",
        ],
        answer: 1,
        explain: "Lưu embedding để tìm tương tự nhanh.",
      },
    ],
    exercise: {
      title: "Phác kiến trúc RAG",
      description:
        "Vẽ (bằng chữ) pipeline RAG cho chatbot trả lời câu hỏi sản phẩm cho 1 cửa hàng online. Liệt kê thành phần: nguồn data, embedding model, vector DB, LLM, prompt template.",
      hint: "Nguồn: catalog, FAQ, policy.",
      solution: `1) Data: catalog sản phẩm, FAQ, policy (PDF/HTML).
2) Chunking: chia ~500 token mỗi đoạn.
3) Embedding: text-embedding-3-small.
4) Vector DB: Chroma hoặc Pinecone.
5) Retrieval: top-5 chunks.
6) Prompt: "Trả lời dựa trên context sau: {context}\\nCâu hỏi: {q}"
7) LLM: GPT-4o-mini / Claude Haiku.
8) Fallback: nếu không có context → trả "Không có thông tin".`,
    },
  },
  {
    day: 28,
    title: "AI Agents & Tool Use",
    module: "Phần 6 - Ứng dụng & LLM",
    duration: 30,
    videoId: "F8NKVhkZZWI",
    objectives: [
      "Hiểu khái niệm Agent",
      "Phân biệt ReAct, Function calling",
      "Thiết kế agent đơn giản",
    ],
    content: `## AI Agents
LLM + công cụ + memory + vòng lặp lý luận = Agent.

### Function Calling
LLM tự quyết định gọi hàm nào với tham số nào.
\`\`\`json
{
  "name": "search_web",
  "parameters": {"query": "thời tiết Hà Nội"}
}
\`\`\`

### Vòng lặp ReAct
1. **Reason**: suy nghĩ tiếp theo cần làm gì
2. **Act**: gọi tool
3. **Observe**: xem kết quả
4. Lặp đến khi xong

### Framework
- LangChain, LangGraph
- AutoGen, CrewAI
- Claude Agent SDK`,
    quiz: [
      {
        question: "AI Agent về cơ bản là?",
        options: [
          "1 LLM trả lời ngay",
          "LLM + tools + vòng lặp",
          "1 mô hình CNN",
          "1 database",
        ],
        answer: 1,
        explain: "Agent có khả năng tự hành động lặp.",
      },
      {
        question: "Function calling cho phép LLM?",
        options: [
          "Tự sửa code của chính nó",
          "Quyết định gọi hàm + tham số có cấu trúc",
          "Train lại trên data mới",
          "Truy cập GPU",
        ],
        answer: 1,
        explain: "Structured output kích hoạt hành động.",
      },
      {
        question: "ReAct kết hợp gì?",
        options: [
          "Reasoning + Acting",
          "Recurrent + Action",
          "Reinforce + Activate",
          "Render + Act",
        ],
        answer: 0,
        explain: "Vòng lặp suy nghĩ - hành động.",
      },
    ],
    exercise: {
      title: "Thiết kế Agent đặt lịch",
      description:
        "Liệt kê các tool cần thiết cho 1 agent đặt lịch họp tự động (đọc email + lên lịch). Mô tả đầu vào/ra mỗi tool.",
      hint: "Tối thiểu 3 tool: đọc email, check calendar, gửi mời.",
      solution: `1) read_emails(filter) → list emails
2) get_calendar(date_range) → busy slots
3) propose_slots(participants, duration) → khả dụng
4) send_invite(participants, time, title) → ok/fail
5) draft_reply(email_id, content) → ok/fail
Vòng lặp: đọc → check → propose → confirm → send.`,
    },
  },
  {
    day: 29,
    title: "Triển khai mô hình AI lên Production",
    module: "Phần 6 - Ứng dụng & LLM",
    duration: 30,
    videoId: "h5wLuVDr0oc",
    objectives: [
      "Hiểu các cách deploy: REST API, batch, edge",
      "Dùng FastAPI tạo endpoint",
      "Biết về monitoring và MLOps",
    ],
    content: `## Deploy AI Models

### Các pattern
- **Online (REST)**: real-time, latency thấp
- **Batch**: xử lý hàng loạt theo lịch
- **Streaming**: Kafka, real-time data
- **Edge**: trên device (mobile, IoT)

### FastAPI ví dụ
\`\`\`python
from fastapi import FastAPI
import joblib
app = FastAPI()
model = joblib.load("model.pkl")

@app.post("/predict")
def predict(data: dict):
    return {"pred": model.predict([data["features"]])[0]}
\`\`\`

### Cần lưu ý
- Containerize (Docker)
- Versioning model
- Monitoring drift
- A/B testing
- Cost optimization`,
    quiz: [
      {
        question: "Online serving phù hợp khi?",
        options: [
          "Xử lý ban đêm hàng loạt",
          "Cần latency thấp, từng request",
          "Không cần kết nối mạng",
          "Train lại liên tục",
        ],
        answer: 1,
        explain: "REST API real-time.",
      },
      {
        question: "Concept drift là gì?",
        options: [
          "Bug code",
          "Dữ liệu production thay đổi so với training",
          "GPU quá nóng",
          "Mất kết nối DB",
        ],
        answer: 1,
        explain: "Distribution shift theo thời gian.",
      },
      {
        question: "Docker giúp?",
        options: [
          "Train nhanh hơn",
          "Đảm bảo môi trường nhất quán",
          "Tăng accuracy",
          "Giảm hyperparameter",
        ],
        answer: 1,
        explain: "Đóng gói app + deps.",
      },
    ],
    exercise: {
      title: "API dự đoán đơn giản",
      description:
        "Viết FastAPI endpoint POST /predict nhận {features: list}, dùng model giả (sum) trả {pred}. Đầy đủ pydantic.",
      hint: "from pydantic import BaseModel.",
      solution: `from fastapi import FastAPI
from pydantic import BaseModel
app = FastAPI()

class Req(BaseModel):
    features: list[float]

@app.post("/predict")
def predict(r: Req):
    return {"pred": sum(r.features)}
# uvicorn main:app --reload`,
    },
  },
  {
    day: 30,
    title: "Dự án Capstone & Lộ trình tiếp theo",
    module: "Phần 6 - Ứng dụng & LLM",
    duration: 30,
    videoId: "5NgNicANyqM",
    objectives: [
      "Xây dựng portfolio dự án",
      "Biết các nguồn học tiếp",
      "Định hướng nghề AI",
    ],
    content: `## Chúc mừng - bạn đã hoàn thành 30 bài đầu tiên! 🎉

Không quan trọng bạn học trong 30 ngày, 3 tháng hay 1 năm - quan trọng là bạn đã đi hết chặng nền tảng. Lộ trình sẽ tiếp tục mở rộng với các bài nâng cao trong các bản cập nhật sau.

### Dự án Capstone (chọn 1)
1. **Chatbot RAG** trên tài liệu của bạn
2. **Phân loại ảnh** với CNN + transfer learning
3. **Dự báo doanh số** với LightGBM
4. **AI Agent** tự động cho task cá nhân
5. **Sentiment analysis** Twitter/Tiktok comments

### Lộ trình tiếp theo
- **Đào sâu Math**: Linear Algebra (Strang), Probabilistic ML (Murphy)
- **Đọc paper**: Attention is All You Need, BERT, GPT
- **Kaggle**: thi competition, học từ kernel top
- **Open source**: contribute Hugging Face, LangChain
- **Specialize**: Computer Vision / NLP / RL / MLOps

### Career path
- ML Engineer: build + deploy
- Data Scientist: phân tích + model
- AI Researcher: paper + cutting-edge
- AI Product Manager: chiến lược`,
    quiz: [
      {
        question: "Portfolio quan trọng vì?",
        options: [
          "Để trang trí GitHub",
          "Chứng minh năng lực cụ thể với nhà tuyển dụng",
          "Có thêm chữ ký",
          "Yêu cầu bắt buộc của Linkedin",
        ],
        answer: 1,
        explain: "Dự án thực tế hơn lý thuyết.",
      },
      {
        question: "Kaggle là?",
        options: [
          "Mạng xã hội AI",
          "Nền tảng competition + dataset ML",
          "Framework deep learning",
          "Vector DB",
        ],
        answer: 1,
        explain: "Nơi học và đua với cộng đồng.",
      },
      {
        question: "Bước tiếp theo hợp lý sau 30 ngày?",
        options: [
          "Bỏ học",
          "Làm 1 dự án end-to-end và đăng lên GitHub",
          "Học lại từ đầu",
          "Đợi 1 năm",
        ],
        answer: 1,
        explain: "Hành động > xem thêm khóa học.",
      },
    ],
    exercise: {
      title: "Lên kế hoạch Capstone",
      description:
        "Chọn 1 dự án capstone. Viết: (1) Mục tiêu, (2) Dataset, (3) Mô hình dự kiến, (4) Metric đánh giá, (5) Deadline 14 ngày.",
      hint: "Càng cụ thể càng dễ hoàn thành.",
      solution: `Ví dụ: Chatbot RAG cho tài liệu Luật lao động VN.
1) Mục tiêu: trả lời câu hỏi pháp lý cơ bản với citation.
2) Data: Bộ luật Lao động 2019 (PDF) + nghị định.
3) Stack: text-embedding-3-small + Chroma + GPT-4o-mini.
4) Metric: top-3 recall@5, đánh giá thủ công 30 câu hỏi.
5) Tuần 1: ingest + index. Tuần 2: UI + đánh giá + deploy Vercel.`,
    },
  },
];

export const totalDays = curriculum.length;
