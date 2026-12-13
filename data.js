const EXAM_DATA = {
  "cs231": {
    "mcqs": [
      {
        "id": 1,
        "module": "Module 1: Industrial Revolutions & AI Era",
        "q": "What happens in every new industrial revolution?",
        "opts": [
          {
            "key": "A",
            "text": "Governments control all businesses"
          },
          {
            "key": "B",
            "text": "All companies become smaller"
          },
          {
            "key": "C",
            "text": "People stop using machines"
          },
          {
            "key": "D",
            "text": "New opportunities to create wealth appear"
          },
          {
            "key": "E",
            "text": "Old technology completely disappears"
          }
        ],
        "ans": [
          "D"
        ],
        "exp": "Mỗi cuộc cách mạng công nghiệp đều tái cấu trúc nền kinh tế và mở ra các cơ hội tạo ra sự thịnh vượng/tài sản mới (new opportunities to create wealth) cho những cá nhân và doanh nghiệp nắm bắt được công nghệ cốt lõi."
      },
      {
        "id": 2,
        "module": "Module 1: Industrial Revolutions & AI Era",
        "q": "Which technology is most closely related to the 4th Industrial Revolution?",
        "opts": [
          {
            "key": "A",
            "text": "AI and smart systems"
          },
          {
            "key": "B",
            "text": "Steam engines"
          },
          {
            "key": "C",
            "text": "Electricity"
          },
          {
            "key": "D",
            "text": "Typewriters"
          },
          {
            "key": "E",
            "text": "Cotton"
          }
        ],
        "ans": [
          "A"
        ],
        "exp": "Động cơ hơi nước thuộc CMCN lần 1; Điện năng thuộc CMCN lần 2; Máy tính/Internet thuộc CMCN lần 3; Trí tuệ nhân tạo (AI) và các hệ thống thông minh tự chủ là trọng tâm của CMCN lần 4."
      },
      {
        "id": 3,
        "module": "Module 1: Industrial Revolutions & AI Era",
        "q": "What was an important source of wealth in the 1st and 2nd Industrial Revolutions?",
        "opts": [
          {
            "key": "A",
            "text": "Social media"
          },
          {
            "key": "B",
            "text": "AI models"
          },
          {
            "key": "C",
            "text": "Mobile apps"
          },
          {
            "key": "D",
            "text": "Online platforms"
          },
          {
            "key": "E",
            "text": "Raw materials"
          }
        ],
        "ans": [
          "E"
        ],
        "exp": "Trong CMCN lần 1 và 2 (kinh tế sản xuất công nghiệp nặng), nguyên liệu thô (than đá, sắt thép, bông, dầu mỏ) và nhà máy vật lý là nguồn tạo ra của cải chủ yếu."
      },
      {
        "id": 4,
        "module": "Module 1: Industrial Revolutions & AI Era",
        "q": "Which companies can create great value in the digital age?",
        "opts": [
          {
            "key": "A",
            "text": "Only companies that own factories"
          },
          {
            "key": "B",
            "text": "Companies that supply important hardware, software, and data"
          },
          {
            "key": "C",
            "text": "Only companies that sell physical products"
          },
          {
            "key": "D",
            "text": "Companies that do not use technology"
          },
          {
            "key": "E",
            "text": "Only government companies"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "Trong kỷ nguyên số và AI, giá trị lớn nhất thuộc về các công ty cung cấp hạ tầng phần cứng (như chip GPU NVIDIA), phần mềm nền tảng và dữ liệu (như Google, Microsoft)."
      },
      {
        "id": 5,
        "module": "Module 1: Industrial Revolutions & AI Era",
        "q": "Which statement best describes the difference between the first two and the later Industrial Revolutions?",
        "opts": [
          {
            "key": "A",
            "text": "The first two focused on AI, while the later ones focused on cotton."
          },
          {
            "key": "B",
            "text": "The first two used computers, while the later ones used steam engines."
          },
          {
            "key": "C",
            "text": "The first two changed physical work, while the later ones are changing knowledge work."
          },
          {
            "key": "D",
            "text": "There is no difference."
          },
          {
            "key": "E",
            "text": "The later revolutions stopped automation."
          }
        ],
        "ans": [
          "C"
        ],
        "exp": "CMCN 1 & 2 tự động hóa lao động chân tay/thể chất (physical work), trong khi CMCN 3 & 4 tự động hóa và biến đổi lao động tri thức (knowledge work)."
      },
      {
        "id": 6,
        "module": "Module 1: Industrial Revolutions & AI Era",
        "q": "What is the main difference between Digitalization and Intelligence?",
        "opts": [
          {
            "key": "A",
            "text": "Digitalization helps people make decisions, while AI agents can make decisions and take action."
          },
          {
            "key": "B",
            "text": "Digitalization uses paper, while Intelligence uses computers."
          },
          {
            "key": "C",
            "text": "Digitalization uses AI, while Intelligence uses Excel."
          },
          {
            "key": "D",
            "text": "Digitalization is about factories, while Intelligence is about electricity."
          },
          {
            "key": "E",
            "text": "There is no difference."
          }
        ],
        "ans": [
          "A"
        ],
        "exp": "Số hóa (Digitalization) cung cấp dữ liệu và công cụ hỗ trợ con người tự ra quyết định; Trí tuệ nhân tạo (Intelligence / AI Agents) có khả năng tự phân tích, ra quyết định và trực tiếp thực thi hành động."
      },
      {
        "id": 7,
        "module": "Module 1: Industrial Revolutions & AI Era",
        "q": "A self-driving car sees a red light and stops without a human telling it what to do. What does this example show?",
        "opts": [
          {
            "key": "A",
            "text": "Digitalization"
          },
          {
            "key": "B",
            "text": "Traditional programming"
          },
          {
            "key": "C",
            "text": "Data collection"
          },
          {
            "key": "D",
            "text": "Intelligence"
          },
          {
            "key": "E",
            "text": "Manual analysis"
          }
        ],
        "ans": [
          "D"
        ],
        "exp": "Xe tự lái tự nhận thức môi trường (Perception) và tự động hành động (Action) không cần con người can thiệp là ví dụ điển hình của Intelligence."
      },
      {
        "id": 8,
        "module": "Module 1: Industrial Revolutions & AI Era",
        "q": "A person says, “Plan my business trip.” The AI finds flights, compares hotels, makes a schedule, and completes the bookings. What is this an example of?",
        "opts": [
          {
            "key": "A",
            "text": "Traditional programming"
          },
          {
            "key": "B",
            "text": "AI agent business"
          },
          {
            "key": "C",
            "text": "Platform business"
          },
          {
            "key": "D",
            "text": "Raw material business"
          },
          {
            "key": "E",
            "text": "Mass production"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "AI Agent không chỉ liệt kê thông tin mà tự chủ thực hiện chuỗi tác vụ từ đầu đến cuối (tìm chuyến bay, so sánh, lên lịch và đặt vé thay cho người dùng)."
      },
      {
        "id": 9,
        "module": "Module 1: Industrial Revolutions & AI Era",
        "q": "What is the main business model of a platform?",
        "opts": [
          {
            "key": "A",
            "text": "Make and sell products"
          },
          {
            "key": "B",
            "text": "Collect raw materials"
          },
          {
            "key": "C",
            "text": "Replace all physical products"
          },
          {
            "key": "D",
            "text": "Connect producers and consumers"
          },
          {
            "key": "E",
            "text": "Train only employees"
          }
        ],
        "ans": [
          "D"
        ],
        "exp": "Mô hình kinh doanh nền tảng (như Grab, Shopee, Uber, Airbnb) không trực tiếp sản xuất hàng hóa mà đóng vai trò trung gian kết nối nhà cung cấp (producers) với người tiêu dùng (consumers)."
      },
      {
        "id": 10,
        "module": "Module 1: Industrial Revolutions & AI Era",
        "q": "What is the main change from a platform business to an AI agent business?",
        "opts": [
          {
            "key": "A",
            "text": "From selling products to making factories"
          },
          {
            "key": "B",
            "text": "From connecting people to performing tasks"
          },
          {
            "key": "C",
            "text": "From using software to using electricity"
          },
          {
            "key": "D",
            "text": "From data to raw materials"
          },
          {
            "key": "E",
            "text": "From consumers to factories"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "Nền tảng (Platform) kiếm tiền bằng cách kết nối người mua và người bán; AI Agent chuyển sang trực tiếp thực hiện trọn gói tác vụ (performing tasks) cho người dùng."
      },
      {
        "id": 11,
        "module": "Module 1: Industrial Revolutions & AI Era",
        "q": "Which sequence best describes the change in business models?",
        "opts": [
          {
            "key": "A",
            "text": "AI Agent → Platform → Traditional"
          },
          {
            "key": "B",
            "text": "Traditional → Platform → AI Agent"
          },
          {
            "key": "C",
            "text": "Platform → Traditional → AI Agent"
          },
          {
            "key": "D",
            "text": "Traditional → AI Agent → Platform"
          },
          {
            "key": "E",
            "text": "Platform → AI Agent → Traditional"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "Lịch sử tiến hóa mô hình kinh doanh đi từ Truyền thống (sản xuất & bán trực tiếp) → Nền tảng số (kết nối hai chiều) → AI Agent (tự động hóa thực thi tác vụ)."
      },
      {
        "id": 12,
        "module": "Module 2: Machine Learning, Deep Learning & AI Skills",
        "q": "A programmer writes rules to identify spam emails. When a new email arrives, the computer follows those rules. What is this?",
        "opts": [
          {
            "key": "A",
            "text": "Machine Learning"
          },
          {
            "key": "B",
            "text": "Deep Learning"
          },
          {
            "key": "C",
            "text": "Unsupervised Learning"
          },
          {
            "key": "D",
            "text": "AI Agent"
          },
          {
            "key": "E",
            "text": "Traditional Programming"
          }
        ],
        "ans": [
          "E"
        ],
        "exp": "Lập trình truyền thống (Traditional Programming) là con người tự viết sẵn các luật lệ (rules/if-else) để máy tính làm theo, ngược với Machine Learning là máy tự rút ra quy luật từ dữ liệu."
      },
      {
        "id": 13,
        "module": "Module 2: Machine Learning, Deep Learning & AI Skills",
        "q": "In Machine Learning, what does the computer learn from?",
        "opts": [
          {
            "key": "A",
            "text": "Training data"
          },
          {
            "key": "B",
            "text": "Only human instructions"
          },
          {
            "key": "C",
            "text": "Electricity"
          },
          {
            "key": "D",
            "text": "Factory machines"
          },
          {
            "key": "E",
            "text": "Raw materials"
          }
        ],
        "ans": [
          "A"
        ],
        "exp": "Học máy (Machine Learning) sử dụng dữ liệu huấn luyện (Training data) để tìm ra các mẫu (patterns) và xây dựng mô hình dự đoán."
      },
      {
        "id": 14,
        "module": "Module 2: Machine Learning, Deep Learning & AI Skills",
        "q": "A company gives an AI customer data without telling it the correct customer groups. The AI finds several groups of similar customers by itself. Which type of learning is this?",
        "opts": [
          {
            "key": "A",
            "text": "Supervised Learning"
          },
          {
            "key": "B",
            "text": "Traditional Programming"
          },
          {
            "key": "C",
            "text": "Unsupervised Learning"
          },
          {
            "key": "D",
            "text": "Manual Analysis"
          },
          {
            "key": "E",
            "text": "Deep Learning only"
          }
        ],
        "ans": [
          "C"
        ],
        "exp": "Dữ liệu đầu vào không có nhãn đáp án sẵn (unlabeled data) và AI tự phân cụm khách hàng tương đồng (Clustering) chính là Học không giám sát (Unsupervised Learning)."
      },
      {
        "id": 15,
        "module": "Module 2: Machine Learning, Deep Learning & AI Skills",
        "q": "What is the main difference between supervised and unsupervised learning?",
        "opts": [
          {
            "key": "A",
            "text": "Supervised learning uses computers, but unsupervised learning does not."
          },
          {
            "key": "B",
            "text": "Supervised learning has correct answers in the training data, while unsupervised learning does not."
          },
          {
            "key": "C",
            "text": "Supervised learning uses no data."
          },
          {
            "key": "D",
            "text": "Unsupervised learning always gives correct answers."
          },
          {
            "key": "E",
            "text": "There is no difference."
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "Supervised learning sử dụng dữ liệu có gắn nhãn đáp án đúng (labeled data / ground truth), còn Unsupervised learning chỉ có dữ liệu đầu vào mà không có nhãn."
      },
      {
        "id": 16,
        "module": "Module 2: Machine Learning, Deep Learning & AI Skills",
        "q": "Which example best describes Deep Learning?",
        "opts": [
          {
            "key": "A",
            "text": "Humans choose all the features before the computer learns."
          },
          {
            "key": "B",
            "text": "The computer automatically finds useful features and patterns from data."
          },
          {
            "key": "C",
            "text": "A person writes every rule for the computer."
          },
          {
            "key": "D",
            "text": "A person manually checks every email."
          },
          {
            "key": "E",
            "text": "A company connects producers and consumers."
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "Khác với Machine Learning truyền thống cần con người trích xuất đặc trưng (feature engineering), Deep Learning dùng mạng nơ-ron nhiều lớp để tự động học và trích xuất đặc trưng từ dữ liệu thô."
      },
      {
        "id": 17,
        "module": "Module 2: Machine Learning, Deep Learning & AI Skills",
        "q": "An AI model gets 99% accuracy on its training data but only 60% accuracy on new data. What is the most likely problem?",
        "opts": [
          {
            "key": "A",
            "text": "Overfitting"
          },
          {
            "key": "B",
            "text": "Supervised learning"
          },
          {
            "key": "C",
            "text": "Platform business"
          },
          {
            "key": "D",
            "text": "Digitalization"
          },
          {
            "key": "E",
            "text": "Mass production"
          }
        ],
        "ans": [
          "A"
        ],
        "exp": "Quá khớp (Overfitting) xảy ra khi mô hình \"học vẹt\" quá kỹ dữ liệu huấn luyện (điểm rất cao trên train set) nhưng kém khả năng tổng quát hóa khi gặp dữ liệu mới (test set thấp)."
      },
      {
        "id": 18,
        "module": "Module 2: Machine Learning, Deep Learning & AI Skills",
        "q": "A startup develops an AI agent that can find flights and hotels and book them for customers. The AI agent can do these tasks by itself. What makes this a new business opportunity?",
        "opts": [
          {
            "key": "A",
            "text": "Only large companies can develop AI agents"
          },
          {
            "key": "B",
            "text": "AI agents need physical stores to work"
          },
          {
            "key": "C",
            "text": "AI agents can only be used by local customers"
          },
          {
            "key": "D",
            "text": "Customers cannot use AI agents for services"
          },
          {
            "key": "E",
            "text": "AI agents can do tasks for customers by themselves"
          }
        ],
        "ans": [
          "E"
        ],
        "exp": "Khả năng tự động hóa toàn trình (thực hiện tác vụ thay người dùng mà không cần thao tác thủ công) tạo ra giá trị tiết kiệm thời gian và mở ra mô hình kinh doanh mới."
      },
      {
        "id": 19,
        "module": "Module 2: Machine Learning, Deep Learning & AI Skills",
        "q": "A student uses AI to solve a problem, but the student checks the AI’s answer and decides if it is correct. Which skill is the student using?",
        "opts": [
          {
            "key": "A",
            "text": "Creativity"
          },
          {
            "key": "B",
            "text": "Critical Thinking"
          },
          {
            "key": "C",
            "text": "Communication"
          },
          {
            "key": "D",
            "text": "Collaboration"
          },
          {
            "key": "E",
            "text": "Problem-Solving"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "Việc đánh giá, phản biện, kiểm chứng độ chính xác của kết quả do AI tạo ra thay vì tin tưởng mù quáng là kỹ năng Tư duy phản biện (Critical Thinking)."
      },
      {
        "id": 20,
        "module": "Module 2: Machine Learning, Deep Learning & AI Skills",
        "q": "Which statement best describes the change from the global era to the AI era?",
        "opts": [
          {
            "key": "A",
            "text": "From competing with local workers → to competing with no one"
          },
          {
            "key": "B",
            "text": "From competing with people around the world → to also working and competing with AI"
          },
          {
            "key": "C",
            "text": "From using AI → to using only human workers"
          },
          {
            "key": "D",
            "text": "From global jobs → to local jobs only"
          },
          {
            "key": "E",
            "text": "From technology → to no technology"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "Kỷ nguyên toàn cầu hóa khiến người lao động cạnh tranh với nhân lực toàn cầu; kỷ nguyên AI đòi hỏi con người vừa phải biết cộng tác (working with) vừa cạnh tranh trực tiếp với AI."
      },
      {
        "id": 21,
        "module": "Module 2: Machine Learning, Deep Learning & AI Skills",
        "q": "A doctor uses AI to find information about a patient’s symptoms and test results. The doctor then uses this information to decide on the best treatment for the patient. Finally, the doctor develops a new treatment idea for a difficult case. Which step is an example of Knowledge Creation?",
        "opts": [
          {
            "key": "A",
            "text": "Finding information about the patient’s symptoms"
          },
          {
            "key": "B",
            "text": "Reading the patient’s test results"
          },
          {
            "key": "C",
            "text": "Using existing information to choose a treatment"
          },
          {
            "key": "D",
            "text": "Developing a new treatment idea"
          },
          {
            "key": "E",
            "text": "Saving the patient’s information"
          }
        ],
        "ans": [
          "D"
        ],
        "exp": "Trong tháp tri thức (Data → Information → Knowledge → Knowledge Creation), việc sáng tạo ra một phác đồ/ý tưởng điều trị mới chưa từng có chính là Sáng tạo tri thức (Knowledge Creation)."
      },
      {
        "id": 22,
        "module": "Module 2: Machine Learning, Deep Learning & AI Skills",
        "q": "A person says, “Book me a flight to Tokyo for under $500.” In the 3rd Industrial Revolution, a computer system can find and compare flights, but the person makes the final decision and books the flight. In the 4th Industrial Revolution, an AI agent can choose and book the flight by itself. What is the main difference between the 3rd and 4th Industrial Revolutions in this example?",
        "opts": [
          {
            "key": "A",
            "text": "The 3rd helps people make decisions, while the 4th allows AI to make decisions and act."
          },
          {
            "key": "B",
            "text": "The 3rd uses computers, while the 4th uses no technology."
          },
          {
            "key": "C",
            "text": "The 3rd uses the Internet, while the 4th uses only Excel."
          },
          {
            "key": "D",
            "text": "The 3rd is about physical work, while the 4th is about factories."
          },
          {
            "key": "E",
            "text": "The 3rd uses AI agents, while the 4th uses traditional software."
          }
        ],
        "ans": [
          "A"
        ],
        "exp": "CMCN 3 (Digitalization) dừng ở mức hỗ trợ ra quyết định (decision support), còn CMCN 4 (AI Agent) trao quyền cho AI tự quyết định và hành động (decision & action)."
      },
      {
        "id": 23,
        "module": "Module 2: Machine Learning, Deep Learning & AI Skills",
        "q": "In the 4th Industrial Revolution, NVIDIA and Google provide important technologies for AI. Which statement is correct?",
        "opts": [
          {
            "key": "A",
            "text": "NVIDIA provides CPUs, and Google provides operating systems."
          },
          {
            "key": "B",
            "text": "NVIDIA provides operating systems, and Google provides GPUs."
          },
          {
            "key": "C",
            "text": "NVIDIA provides GPUs, and Google provides data and AI capabilities."
          },
          {
            "key": "D",
            "text": "NVIDIA provides data, and Google provides CPUs."
          },
          {
            "key": "E",
            "text": "Both companies mainly provide raw materials."
          }
        ],
        "ans": [
          "C"
        ],
        "exp": "NVIDIA thống trị phần cứng tính toán AI thông qua chip đồ họa hiệu năng cao (GPUs), trong khi Google sở hữu kho dữ liệu khổng lồ và các mô hình/nền tảng AI."
      },
      {
        "id": 24,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "A student wants to check the mean, median, standard deviation, minimum, maximum, and missing values in the dataset. Which widget should the student use?",
        "opts": [
          {
            "key": "A",
            "text": "Feature Statistics"
          },
          {
            "key": "B",
            "text": "Data Sampler"
          },
          {
            "key": "C",
            "text": "Select Rows"
          },
          {
            "key": "D",
            "text": "Predictions"
          },
          {
            "key": "E",
            "text": "Logistic Regression"
          }
        ],
        "ans": [
          "A"
        ],
        "exp": "Trong phần mềm Orange3, widget Feature Statistics hiển thị bảng thống kê mô tả đầy đủ gồm trung bình (mean), trung vị (median), độ lệch chuẩn (dispersion/SD), min, max và tỷ lệ dữ liệu thiếu (missing)."
      },
      {
        "id": 25,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "A student needs to choose which variables are Features and which variable is the Target for a machine learning model. Which widget should the student use?",
        "opts": [
          {
            "key": "A",
            "text": "Distributions"
          },
          {
            "key": "B",
            "text": "Select Columns"
          },
          {
            "key": "C",
            "text": "Data Table"
          },
          {
            "key": "D",
            "text": "Confusion Matrix"
          },
          {
            "key": "E",
            "text": "Predictions"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "Widget Select Columns cho phép kéo thả phân chia các cột dữ liệu thành biến đầu vào (Features), biến mục tiêu cần dự đoán (Target), hoặc bỏ qua (Ignored)."
      },
      {
        "id": 26,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "A student wants to create a prediction model using Logistic Regression or Naive Bayes. What is the main purpose of these widgets?",
        "opts": [
          {
            "key": "A",
            "text": "To load data"
          },
          {
            "key": "B",
            "text": "To visualize data"
          },
          {
            "key": "C",
            "text": "To check missing values"
          },
          {
            "key": "D",
            "text": "To create machine learning models"
          },
          {
            "key": "E",
            "text": "To save data"
          }
        ],
        "ans": [
          "D"
        ],
        "exp": "Logistic Regression, Naive Bayes, Decision Tree, Random Forest là các thuật toán học máy (Learners) dùng để huấn luyện và tạo ra mô hình dự đoán."
      },
      {
        "id": 27,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "A student has trained a model and wants to use it to predict the results for new data. Which widget should the student use?",
        "opts": [
          {
            "key": "A",
            "text": "Feature Statistics"
          },
          {
            "key": "B",
            "text": "Select Columns"
          },
          {
            "key": "C",
            "text": "Data Sampler"
          },
          {
            "key": "D",
            "text": "File"
          },
          {
            "key": "E",
            "text": "Predictions"
          }
        ],
        "ans": [
          "E"
        ],
        "exp": "Widget Predictions nhận đầu vào là mô hình đã huấn luyện (Trained Model) và tập dữ liệu mới (Unseen Data) để xuất ra nhãn dự đoán."
      },
      {
        "id": 28,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "A student wants to compare the actual results with the predicted results of a classification model. Which widget should the student use?",
        "opts": [
          {
            "key": "A",
            "text": "Data Table"
          },
          {
            "key": "B",
            "text": "Distributions"
          },
          {
            "key": "C",
            "text": "Confusion Matrix"
          },
          {
            "key": "D",
            "text": "Select Rows"
          },
          {
            "key": "E",
            "text": "Feature Statistics"
          }
        ],
        "ans": [
          "C"
        ],
        "exp": "Confusion Matrix (Ma trận nhầm lẫn) đối chiếu số lượng dự đoán đúng và sai giữa giá trị thực tế (Actual) và giá trị mô hình dự đoán (Predicted)."
      },
      {
        "id": 29,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "Which of the following is the correct order in the machine learning process?",
        "opts": [
          {
            "key": "A",
            "text": "Modeling → Data Collection → Preprocessing → Reporting"
          },
          {
            "key": "B",
            "text": "Reporting → Data Collection → Modeling → Preprocessing"
          },
          {
            "key": "C",
            "text": "Data Collection → Preprocessing → Exploratory Data Analysis → Modeling and Evaluation"
          },
          {
            "key": "D",
            "text": "Preprocessing → Data Collection → Reporting → Modeling"
          },
          {
            "key": "E",
            "text": "Exploratory Data Analysis → Data Collection → Reporting → Modeling"
          }
        ],
        "ans": [
          "C"
        ],
        "exp": "Quy trình chuẩn của khoa học dữ liệu/học máy: Thu thập dữ liệu (Data Collection) → Tiền xử lý làm sạch (Preprocessing) → Khám phá dữ liệu (EDA) → Xây dựng mô hình và Đánh giá (Modeling & Evaluation)."
      },
      {
        "id": 30,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "A bank wants to predict whether a company is likely to experience bankruptcy or not based on financial information. Which method is most appropriate?",
        "opts": [
          {
            "key": "A",
            "text": "Regression"
          },
          {
            "key": "B",
            "text": "Reinforcement Learning"
          },
          {
            "key": "C",
            "text": "Clustering"
          },
          {
            "key": "D",
            "text": "Classification"
          },
          {
            "key": "E",
            "text": "Recommendation"
          }
        ],
        "ans": [
          "D"
        ],
        "exp": "Dự đoán kết quả nhị phân rời rạc (\"Phá sản\" hoặc \"Không phá sản\" — Yes/No) thuộc bài toán Phân loại (Classification). Nếu dự đoán con số liên tục mới dùng Regression."
      },
      {
        "id": 31,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "Which statement best describes an algorithm and a model?",
        "opts": [
          {
            "key": "A",
            "text": "An algorithm is the final result, while a model is the input data."
          },
          {
            "key": "B",
            "text": "An algorithm is the data, while a model is the target variable."
          },
          {
            "key": "C",
            "text": "An algorithm and a model are exactly the same thing."
          },
          {
            "key": "D",
            "text": "An algorithm describes how learning is performed, while a model is what is obtained after learning."
          },
          {
            "key": "E",
            "text": "A model is always created without an algorithm."
          }
        ],
        "ans": [
          "D"
        ],
        "exp": "Thuật toán (Algorithm) là quy trình/công thức toán học chỉ cách học từ dữ liệu; Mô hình (Model) là sản phẩm thu được sau khi chạy thuật toán trên dữ liệu huấn luyện (Algorithm + Data = Model)."
      },
      {
        "id": 32,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "A medical model is designed to detect cancer. The developer wants to minimize the number of actual cancer patients who are incorrectly classified as non-cancerous. Which metric is particularly important?",
        "opts": [
          {
            "key": "A",
            "text": "Recall"
          },
          {
            "key": "B",
            "text": "Accuracy only"
          },
          {
            "key": "C",
            "text": "MAE"
          },
          {
            "key": "D",
            "text": "RMSE"
          },
          {
            "key": "E",
            "text": "R2"
          }
        ],
        "ans": [
          "A"
        ],
        "exp": "Bệnh nhân thực sự mắc ung thư nhưng bị chẩn đoán nhầm là không bệnh là False Negative (FN) . Để giảm thiểu tối đa FN (không bỏ sót bệnh nhân), ta cần tối ưu chỉ số Recall = TP / (TP + FN) ."
      },
      {
        "id": 33,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "Which type of machine learning uses rewards and learns from experience?",
        "opts": [
          {
            "key": "A",
            "text": "Supervised Learning"
          },
          {
            "key": "B",
            "text": "Reinforcement Learning"
          },
          {
            "key": "C",
            "text": "Unsupervised Learning"
          },
          {
            "key": "D",
            "text": "Regression"
          },
          {
            "key": "E",
            "text": "Classification"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "Học tăng cường (Reinforcement Learning) huấn luyện tác nhân (agent) thông qua cơ chế thử-sai (trial and error) và nhận điểm thưởng/phạt (rewards/penalties) từ môi trường."
      },
      {
        "id": 34,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "In a confusion matrix, a patient actually has cancer, but the model predicts that the patient does not have cancer. What is this result?",
        "opts": [
          {
            "key": "A",
            "text": "True Positive"
          },
          {
            "key": "B",
            "text": "False Negative"
          },
          {
            "key": "C",
            "text": "True Negative"
          },
          {
            "key": "D",
            "text": "False Positive"
          },
          {
            "key": "E",
            "text": "True Classification"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "Thực tế là Positive (có bệnh), nhưng mô hình dự đoán là Negative (không bệnh) → Dự đoán sai thành âm tính = False Negative (FN) ."
      },
      {
        "id": 35,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "A consulting company uses business data to find problems and suggest improvements for its clients. Which area is most closely related to this work?",
        "opts": [
          {
            "key": "A",
            "text": "Business Analytics"
          },
          {
            "key": "B",
            "text": "Business"
          },
          {
            "key": "C",
            "text": "Data Science"
          },
          {
            "key": "D",
            "text": "Marketing"
          },
          {
            "key": "E",
            "text": "Finance"
          }
        ],
        "ans": [
          "A"
        ],
        "exp": "Phân tích kinh doanh (Business Analytics) tập trung vào việc khai thác dữ liệu doanh nghiệp để chẩn đoán vấn đề vận hành và đề xuất giải pháp cải thiện hiệu suất."
      },
      {
        "id": 36,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "A student wants to find outliers in a dataset. Which graph is most useful for identifying outliers?",
        "opts": [
          {
            "key": "A",
            "text": "Bar Chart"
          },
          {
            "key": "B",
            "text": "Pie Chart"
          },
          {
            "key": "C",
            "text": "Histogram"
          },
          {
            "key": "D",
            "text": "Box Plot"
          },
          {
            "key": "E",
            "text": "Line Graph"
          }
        ],
        "ans": [
          "D"
        ],
        "exp": "Biểu đồ hộp ( Box Plot ) hiển thị tứ phân vị (Q1, Median, Q3) và các râu (whiskers), giúp nhìn thấy ngay các điểm ngoại lai (outliers) nằm tách biệt hẳn bên ngoài khoảng IQR."
      },
      {
        "id": 37,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "A hospital uses an AI model to detect cancer from medical test results. A patient actually has cancer, but the AI predicts that the patient does not have cancer. What does this case represent?",
        "opts": [
          {
            "key": "A",
            "text": "True Positive"
          },
          {
            "key": "B",
            "text": "True Negative"
          },
          {
            "key": "C",
            "text": "False Positive"
          },
          {
            "key": "D",
            "text": "False Negative"
          },
          {
            "key": "E",
            "text": "Correct Prediction"
          }
        ],
        "ans": [
          "D"
        ],
        "exp": "Tương tự câu 34: Thực tế có bệnh (Positive) nhưng AI báo âm tính (Negative) là False Negative (bỏ sót ca bệnh — cực kỳ nguy hiểm trong y tế)."
      },
      {
        "id": 38,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "A hospital uses an AI model to detect a disease. A healthy patient is incorrectly identified by the AI as having the disease. Why is this an example of a False Positive?",
        "opts": [
          {
            "key": "A",
            "text": "The AI correctly finds a patient with the disease."
          },
          {
            "key": "B",
            "text": "The AI says the patient has the disease when the patient is actually healthy."
          },
          {
            "key": "C",
            "text": "The AI correctly identifies a healthy patient."
          },
          {
            "key": "D",
            "text": "The AI fails to detect a disease that the patient has."
          },
          {
            "key": "E",
            "text": "The AI cannot process the patient’s medical data."
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "False Positive (Dương tính giả / Báo động nhầm) xảy ra khi thực tế người bệnh khỏe mạnh (Negative) nhưng mô hình lại dự đoán dương tính có bệnh (Positive)."
      },
      {
        "id": 39,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "The lecture from Dr. Chung at Eurasia Foundation discusses the idea of creating new transnational and transethnic communities, such as an Asian Community. What is the main reason for considering these new communities?",
        "opts": [
          {
            "key": "A",
            "text": "To replace all existing countries immediately."
          },
          {
            "key": "B",
            "text": "To increase economic competition between countries."
          },
          {
            "key": "C",
            "text": "To create new ways for people to live and work together across national borders."
          },
          {
            "key": "D",
            "text": "To focus only on national economic efficiency."
          },
          {
            "key": "E",
            "text": "To reduce communication between different countries."
          }
        ],
        "ans": [
          "C"
        ],
        "exp": "Mục tiêu cốt lõi của Cộng đồng Châu Á (Asian Community — Eurasia Foundation) là vượt qua rào cản biên giới quốc gia và sắc tộc để kiến tạo phương thức chung sống, hợp tác hòa bình và cùng phát triển."
      },
      {
        "id": 40,
        "module": "Module 3: Orange3 Data Mining & Evaluation Metrics",
        "q": "After the models are trained and tested, what is the final step used to evaluate the model’s prediction results?",
        "opts": [
          {
            "key": "A",
            "text": "Preprocess the data"
          },
          {
            "key": "B",
            "text": "Select important columns"
          },
          {
            "key": "C",
            "text": "Test and Score the model"
          },
          {
            "key": "D",
            "text": "Make predictions on new data"
          },
          {
            "key": "E",
            "text": "Create a Confusion Matrix"
          }
        ],
        "ans": [
          "E"
        ],
        "exp": "Sau bước huấn luyện và chấm điểm tổng quát (Test and Score), bước cuối cùng để kiểm tra chi tiết từng loại lỗi dự đoán đúng/sai của mô hình phân loại là tạo Confusion Matrix . – Q50) Lưu ý: Đề thi cuối kỳ có 20 câu từ phần giảng của Dr. Man (kiểm tra ngày 7/11) xoay quanh hợp tác khu vực Đông Á, kinh tế số ASEAN và vai trò của CNTT trong hội nhập. Dưới đây là 10 câu trọng tâm sát cấu trúc đề của Dr. Man:"
      },
      {
        "id": 41,
        "module": "Part II: Dr. Man — Asian Community & IT Integration",
        "q": "What is the primary purpose of building an \"Asian Community\" in the context of globalization and regionalization?",
        "opts": [
          {
            "key": "A",
            "text": "To isolate Asian economies from Western trade"
          },
          {
            "key": "B",
            "text": "To promote regional peace, economic integration, and shared cultural understanding across borders"
          },
          {
            "key": "C",
            "text": "To establish a single military alliance in Asia"
          },
          {
            "key": "D",
            "text": "To eliminate local languages in favor of a single regional language"
          },
          {
            "key": "E",
            "text": "To restrict cross-border labor mobility"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "Cộng đồng Châu Á hướng tới hòa bình khu vực, liên kết kinh tế sâu rộng và thấu hiểu đa văn hóa xuyên biên giới, chứ không nhằm cô lập hay xóa bỏ bản sắc quốc gia."
      },
      {
        "id": 42,
        "module": "Part II: Dr. Man — Asian Community & IT Integration",
        "q": "Which regional framework brings together the 10 ASEAN member states with China, Japan, and South Korea to foster East Asian cooperation?",
        "opts": [
          {
            "key": "A",
            "text": "NATO"
          },
          {
            "key": "B",
            "text": "European Union (EU)"
          },
          {
            "key": "C",
            "text": "ASEAN Plus Three (APT)"
          },
          {
            "key": "D",
            "text": "NAFTA / USMCA"
          },
          {
            "key": "E",
            "text": "Mercosur"
          }
        ],
        "ans": [
          "C"
        ],
        "exp": "ASEAN+3 (APT) gồm 10 nước ASEAN cộng với 3 nước Đông Bắc Á (Trung Quốc, Nhật Bản, Hàn Quốc) là cơ chế hợp tác nòng cốt thúc đẩy tiến trình Cộng đồng Đông Á."
      },
      {
        "id": 43,
        "module": "Part II: Dr. Man — Asian Community & IT Integration",
        "q": "How does Information Technology (IT) accelerate the formation of a transnational Asian Community?",
        "opts": [
          {
            "key": "A",
            "text": "By increasing tariffs on digital goods"
          },
          {
            "key": "B",
            "text": "By enabling instant cross-border communication, digital trade, and real-time language translation"
          },
          {
            "key": "C",
            "text": "By limiting access to international news"
          },
          {
            "key": "D",
            "text": "By replacing all physical infrastructure with paper records"
          },
          {
            "key": "E",
            "text": "By preventing cultural exchange among youth"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "CNTT và AI xóa bỏ rào cản địa lý và ngôn ngữ thông qua kết nối số tức thì, thương mại điện tử xuyên biên giới và dịch thuật tự động thời gian thực."
      },
      {
        "id": 44,
        "module": "Part II: Dr. Man — Asian Community & IT Integration",
        "q": "What is the \"Digital Divide\" challenge within the Asian region?",
        "opts": [
          {
            "key": "A",
            "text": "Everyone in Asia has identical internet speeds"
          },
          {
            "key": "B",
            "text": "Unequal access to high-speed internet, digital infrastructure, and AI literacy between developed and developing nations"
          },
          {
            "key": "C",
            "text": "A software protocol used for cross-border banking"
          },
          {
            "key": "D",
            "text": "The complete absence of mobile phones in Southeast Asia"
          },
          {
            "key": "E",
            "text": "An agreement to ban social media platforms"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "Khoảng cách số (Digital Divide) là sự chênh lệch về hạ tầng internet, thiết bị và kỹ năng số giữa các quốc gia phát triển (như Hàn Quốc, Nhật Bản, Singapore) với các khu vực đang phát triển."
      },
      {
        "id": 45,
        "module": "Part II: Dr. Man — Asian Community & IT Integration",
        "q": "Which initiative aims to create a seamless digital economy and cross-border data flow across Southeast Asian nations?",
        "opts": [
          {
            "key": "A",
            "text": "ASEAN Digital Economy Framework Agreement (DEFA)"
          },
          {
            "key": "B",
            "text": "Kyoto Environmental Protocol"
          },
          {
            "key": "C",
            "text": "Geneva Trade Tariff"
          },
          {
            "key": "D",
            "text": "Warsaw Pact"
          },
          {
            "key": "E",
            "text": "Bretton Woods Agreement"
          }
        ],
        "ans": [
          "A"
        ],
        "exp": "Hiệp định Khung Kinh tế Số ASEAN ( DEFA ) thúc đẩy thanh toán số xuyên biên giới, thương mại điện tử và luân chuyển dữ liệu an toàn trong khối ASEAN."
      },
      {
        "id": 46,
        "module": "Part II: Dr. Man — Asian Community & IT Integration",
        "q": "In Dr. Man’s lectures on Asian regional identity, what does \"Unity in Diversity\" mean?",
        "opts": [
          {
            "key": "A",
            "text": "Forcing all Asian countries to adopt the same political system"
          },
          {
            "key": "B",
            "text": "Cooperating toward common regional prosperity while respecting distinct cultures, religions, and histories"
          },
          {
            "key": "C",
            "text": "Merging all Asian currencies into one immediately"
          },
          {
            "key": "D",
            "text": "Ignoring historical differences between neighboring states"
          },
          {
            "key": "E",
            "text": "Focusing solely on heavy manufacturing"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "\"Thống nhất trong đa dạng\" (Unity in Diversity) là nguyên tắc nền tảng của ASEAN và Châu Á: hợp tác vì mục tiêu chung nhưng vẫn tôn trọng sự khác biệt về văn hóa, tôn giáo và lịch sử mỗi nước."
      },
      {
        "id": 47,
        "module": "Part II: Dr. Man — Asian Community & IT Integration",
        "q": "What role do cross-border e-commerce and digital payment QR systems play in Asian integration?",
        "opts": [
          {
            "key": "A",
            "text": "They make currency exchange impossible"
          },
          {
            "key": "B",
            "text": "They lower transaction costs for SMEs and allow tourists and businesses to pay seamlessly across Asian countries"
          },
          {
            "key": "C",
            "text": "They only work for government agencies"
          },
          {
            "key": "D",
            "text": "They increase reliance on physical cash"
          },
          {
            "key": "E",
            "text": "They restrict small businesses from exporting"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "Kết nối thanh toán QR xuyên biên giới (như Việt Nam – Thái Lan – Campuchia – Hàn Quốc) và thương mại điện tử giúp doanh nghiệp vừa và nhỏ (SMEs) tiếp cận thị trường khu vực với chi phí thấp."
      },
      {
        "id": 48,
        "module": "Part II: Dr. Man — Asian Community & IT Integration",
        "q": "Which factor is considered a major historical and geopolitical barrier to East Asian community integration?",
        "opts": [
          {
            "key": "A",
            "text": "Excessive geographic distance between Japan and Korea"
          },
          {
            "key": "B",
            "text": "Unresolved historical memories, territorial disputes, and nationalism"
          },
          {
            "key": "C",
            "text": "Lack of technological manufacturing capacity"
          },
          {
            "key": "D",
            "text": "Absence of maritime trade routes"
          },
          {
            "key": "E",
            "text": "Over-reliance on agricultural barter"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "Ký ức lịch sử chưa được giải quyết triệt để, tranh chấp lãnh thổ và chủ nghĩa dân tộc cực đoan là những rào cản chính làm chậm tiến trình hội nhập thể chế ở Đông Á."
      },
      {
        "id": 49,
        "module": "Part II: Dr. Man — Asian Community & IT Integration",
        "q": "How can university exchange programs and joint IT capstone projects contribute to the Asian Community?",
        "opts": [
          {
            "key": "A",
            "text": "By discouraging students from learning foreign languages"
          },
          {
            "key": "B",
            "text": "By cultivating mutual trust, intercultural competence, and collaborative problem-solving among future Asian leaders"
          },
          {
            "key": "C",
            "text": "By replacing academic research with manual labor"
          },
          {
            "key": "D",
            "text": "By isolating students within their own campuses"
          },
          {
            "key": "E",
            "text": "By reducing technological innovation"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "Giao lưu sinh viên và các khóa học liên kết (như chương trình tài trợ bởi Eurasia Foundation / One Asia Foundation) xây dựng lòng tin, năng lực đa văn hóa và tư duy hợp tác cho thế hệ trẻ Châu Á."
      },
      {
        "id": 50,
        "module": "Part II: Dr. Man — Asian Community & IT Integration",
        "q": "What is the Regional Comprehensive Economic Partnership (RCEP)?",
        "opts": [
          {
            "key": "A",
            "text": "A European space exploration agency"
          },
          {
            "key": "B",
            "text": "The world’s largest free trade agreement linking ASEAN and its five Asia-Pacific partners (China, Japan, South Korea, Australia, New Zealand)"
          },
          {
            "key": "C",
            "text": "A domestic tax law in Vietnam"
          },
          {
            "key": "D",
            "text": "A hardware standard for smartphone batteries"
          },
          {
            "key": "E",
            "text": "A bilateral treaty between the US and UK"
          }
        ],
        "ans": [
          "B"
        ],
        "exp": "RCEP là hiệp định thương mại tự do lớn nhất thế giới bao gồm 10 nước ASEAN và 5 đối tác Châu Á – Thái Bình Dương, giúp cắt giảm thuế quan và thống nhất quy tắc xuất xứ."
      }
    ],
    "comp": [
      {
        "id": 1,
        "q": "What is the Precision of the model? Show your work!",
        "ans": "Formula: Precision = TP / (TP + FP)\nCalculation: From the table, TP = 30 and FP = 10 .\nResult: Precision = 30 / (30 + 10) = 30 / 40 = 0.75 (or 75% )."
      },
      {
        "id": 2,
        "q": "What is the Recall of the model? Show your work!",
        "ans": "Formula: Recall = TP / (TP + FN)\nCalculation: From the table, TP = 30 and FN = 40 .\nResult: Recall = 30 / (30 + 40) = 30 / 70 ≈ 0.4286 (or 42.86% )."
      },
      {
        "id": 3,
        "q": "The hospital wants to find as many patients with the disease as possible. Which metric is more important, Precision or Recall? Also, explain why.",
        "ans": "Answer: Recall is more important.\nExplanation: In medical diagnosis, missing an actual sick patient ( False Negative ) can delay life-saving\ntreatment and lead to severe complications or death. Maximizing Recall ( TP / (TP + FN) ) minimizes False\nNegatives, ensuring that as many actual diseased patients as possible are detected by the screening\nmodel."
      },
      {
        "id": 4,
        "q": "A hospital uses an AI model to detect a disease. A healthy patient does not have the disease, but the AI predicts \"Positive.\" According to the confusion matrix above, how many patients are in this category? Also, explain why.",
        "ans": "Answer: There are 10 patients in this category ( False Positive — FP ).\nExplanation: A healthy patient who does not have the disease belongs to the Actual: Negative row, and\nan AI prediction of \"Positive\" belongs to the Predicted: Positive column. The intersection of Actual\nNegative and Predicted Positive in the matrix is 10 , which represents a False Positive (false alarm)."
      },
      {
        "id": 5,
        "q": "Calculate the overall Accuracy and F1-Score of the model based on the confusion matrix above. Show your work!",
        "ans": "1. Accuracy: Accuracy = (TP + TN) / N = (30 + 20) / 100 = 50 / 100 = 0.50 (or 50% ).\n2. F1-Score: F1 = 2 × (Precision × Recall) / (Precision + Recall)\nF1 = 2 × (0.75 × 0.4286) / (0.75 + 0.4286) = 0.6429 / 1.1786 ≈ 0.5455 (or 54.55% )."
      }
    ]
  },
  "cr250": {
    "mcqs": [
      {
        "id": 1,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Hệ thống máy tính được hiểu đúng nhất là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Một thiết bị chỉ dùng để lưu trữ dữ liệu trong thời gian dài"
          },
          {
            "key": "B",
            "text": "Sự kết hợp giữa phần cứng và phần mềm để xử lý thông tin"
          },
          {
            "key": "C",
            "text": "Một chương trình giúp người dùng soạn thảo và trình chiếu"
          },
          {
            "key": "D",
            "text": "Một bộ phận vật lý chuyên thực hiện các phép tính số học"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 2,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "CPU thường được ví như “bộ não” của máy tính vì lý do nào?",
        "opts": [
          {
            "key": "A",
            "text": "Nó lưu trữ toàn bộ dữ liệu lâu dài của người dùng"
          },
          {
            "key": "B",
            "text": "Nó hiển thị hình ảnh và âm thanh ra thiết bị ngoài"
          },
          {
            "key": "C",
            "text": "Nó thay thế hoàn toàn vai trò của hệ điều hành"
          },
          {
            "key": "D",
            "text": "Nó xử lý lệnh và điều phối hoạt động của hệ thống"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 3,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Thiết bị nào sau đây là thiết bị nhập dữ liệu?",
        "opts": [
          {
            "key": "A",
            "text": "Màn hình"
          },
          {
            "key": "B",
            "text": "Máy in"
          },
          {
            "key": "C",
            "text": "Loa"
          },
          {
            "key": "D",
            "text": "Bàn phím"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 4,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Thiết bị nào sau đây là thiết bị xuất dữ liệu?",
        "opts": [
          {
            "key": "A",
            "text": "Màn hình"
          },
          {
            "key": "B",
            "text": "Chuột"
          },
          {
            "key": "C",
            "text": "Bàn phím"
          },
          {
            "key": "D",
            "text": "Máy quét"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 5,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Ví dụ nào sau đây là hệ điều hành?",
        "opts": [
          {
            "key": "A",
            "text": "Android"
          },
          {
            "key": "B",
            "text": "Microsoft Word"
          },
          {
            "key": "C",
            "text": "Google Chrome"
          },
          {
            "key": "D",
            "text": "Adobe Photoshop"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 6,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Firmware được hiểu đúng nhất là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Thiết bị vật lý dùng để nhập dữ liệu vào hệ thống máy tính"
          },
          {
            "key": "B",
            "text": "Phần mềm cố định trong thiết bị, hỗ trợ điều khiển phần cứng"
          },
          {
            "key": "C",
            "text": "Ứng dụng văn phòng dùng để tạo tài liệu và bảng biểu"
          },
          {
            "key": "D",
            "text": "Bộ nhớ tạm thời bị mất dữ liệu khi máy tính tắt nguồn"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 7,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "BIOS/UEFI trong máy tính là ví dụ của thành phần nào?",
        "opts": [
          {
            "key": "A",
            "text": "Phần mềm ứng dụng"
          },
          {
            "key": "B",
            "text": "Thiết bị nhập"
          },
          {
            "key": "C",
            "text": "Firmware"
          },
          {
            "key": "D",
            "text": "Bộ nhớ RAM"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 8,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Mối quan hệ nào sau đây phù hợp nhất trong hệ thống máy tính?",
        "opts": [
          {
            "key": "A",
            "text": "Ứng dụng thay thế hệ điều hành để điều khiển toàn bộ phần cứng"
          },
          {
            "key": "B",
            "text": "Phần cứng luôn hoạt động độc lập mà không cần chương trình nào"
          },
          {
            "key": "C",
            "text": "Firmware là thiết bị nhập dữ liệu trực tiếp từ người dùng"
          },
          {
            "key": "D",
            "text": "Người dùng sử dụng ứng dụng, ứng dụng chạy trên hệ điều hành"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 9,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Điểm cốt lõi của nguyên lý stored-program là gì?",
        "opts": [
          {
            "key": "A",
            "text": "CPU chỉ xử lý dữ liệu được nhập từ thiết bị ngoại vi"
          },
          {
            "key": "B",
            "text": "Lệnh và dữ liệu được lưu trong cùng bộ nhớ"
          },
          {
            "key": "C",
            "text": "Mỗi chương trình cần một cấu hình phần cứng riêng"
          },
          {
            "key": "D",
            "text": "Bộ nhớ chỉ dùng để lưu kết quả sau xử lý"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 10,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Trước khi có nguyên lý stored -program, việc “lập trình” máy tính thư ờng được thực hiện bằng cách nào?",
        "opts": [
          {
            "key": "A",
            "text": "Thay đổi mã nguồn rồi biên dịch lại chương trình"
          },
          {
            "key": "B",
            "text": "Cài đặt hệ điều hành mới cho từng bài toán"
          },
          {
            "key": "C",
            "text": "Cắm lại dây nối hoặc thiết lập công tắc"
          },
          {
            "key": "D",
            "text": "Sao chép chương trình vào bộ nhớ chính"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 11,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Vì sao stored-program được xem là bước ngoặt quan trọng?",
        "opts": [
          {
            "key": "A",
            "text": "Vì chương trình có thể thay đổi mà không cần đổi phần cứng"
          },
          {
            "key": "B",
            "text": "Vì CPU không cần đọc lệnh từ bộ nhớ khi chạy chương trình"
          },
          {
            "key": "C",
            "text": "Vì mọi thiết bị ngoại vi đều được thay bằng phần mềm"
          },
          {
            "key": "D",
            "text": "Vì bộ nhớ không còn cần lưu dữ liệu trong quá trình xử lý"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 12,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Kiến trúc Von Neumann gồm các thành phần chính nào?",
        "opts": [
          {
            "key": "A",
            "text": "CPU, cache, driver và thiết bị lưu trữ ngoài"
          },
          {
            "key": "B",
            "text": "Kernel, hệ điều hành, ứng dụng và firmware"
          },
          {
            "key": "C",
            "text": "ALU, CU, thanh ghi và bộ điều phối bus"
          },
          {
            "key": "D",
            "text": "CPU, bộ nhớ, thiết bị vào và thiết bị ra"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 13,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Trong kiến trúc Von Neumann, bộ nhớ có vai trò nào?",
        "opts": [
          {
            "key": "A",
            "text": "Chỉ lưu dữ liệu, còn lệnh được lưu ở thiết bị I/O"
          },
          {
            "key": "B",
            "text": "Lưu cả lệnh chương trình và dữ liệu cần xử lý"
          },
          {
            "key": "C",
            "text": "Chỉ lưu kết quả sau khi CPU hoàn tất xử lý"
          },
          {
            "key": "D",
            "text": "Thay thế CPU trong việc điều khiển hệ thống"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 14,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Chu trình lệnh cơ bản của CPU thường diễn ra theo thứ tự nào?",
        "opts": [
          {
            "key": "A",
            "text": "Decode – Fetch – Execute"
          },
          {
            "key": "B",
            "text": "Execute – Fetch – Decode"
          },
          {
            "key": "C",
            "text": "Fetch – Decode – Execute"
          },
          {
            "key": "D",
            "text": "Fetch – Execute – Decode"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 15,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Trong chu trình lệnh, giai đoạn Fetch có ý nghĩa gì?",
        "opts": [
          {
            "key": "A",
            "text": "CPU đọc lệnh cần thực hiện từ bộ nhớ"
          },
          {
            "key": "B",
            "text": "CPU phân tích ý nghĩa của lệnh vừa nhận"
          },
          {
            "key": "C",
            "text": "CPU ghi kết quả cuối cùng ra thiết bị xuất"
          },
          {
            "key": "D",
            "text": "CPU cấp quyền sử dụng bus cho thiết bị khác"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 16,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Nút cổ chai Von Neumann xuất hiện chủ yếu do nguyên nhân nào?",
        "opts": [
          {
            "key": "A",
            "text": "CPU và thiết bị nhập luôn dùng hai bộ nhớ riêng"
          },
          {
            "key": "B",
            "text": "Hệ điều hành không cho phép CPU truy cập bộ nhớ"
          },
          {
            "key": "C",
            "text": "Thiết bị I/O có tốc độ cao hơn bộ nhớ chính"
          },
          {
            "key": "D",
            "text": "CPU phải chia sẻ đường truyền đến bộ nhớ"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 17,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Hệ quả nào thường gặp khi xảy ra nút cổ chai Von Neumann?",
        "opts": [
          {
            "key": "A",
            "text": "CPU có thể phải chờ dữ liệu từ bộ nhớ"
          },
          {
            "key": "B",
            "text": "Bộ nhớ không còn lưu được chương trình"
          },
          {
            "key": "C",
            "text": "Thiết bị xuất không thể hiển thị dữ liệu"
          },
          {
            "key": "D",
            "text": "Phần mềm bị chuyển thành cấu hình phần cứng"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 18,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Giải pháp nào giúp giảm việc CPU phải truy cập bộ nhớ chính quá thường xuyên?",
        "opts": [
          {
            "key": "A",
            "text": "Thiết bị nhập"
          },
          {
            "key": "B",
            "text": "Bộ nhớ cache"
          },
          {
            "key": "C",
            "text": "Bus địa chỉ"
          },
          {
            "key": "D",
            "text": "Màn hình xuất"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 19,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Điểm khác biệt chính giữa kiến trúc Harvard và Von Neumann là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Harvard không dùng CPU, còn Von Neumann có CPU"
          },
          {
            "key": "B",
            "text": "Harvard chỉ dùng cho máy tính cá nhân đa dụng"
          },
          {
            "key": "C",
            "text": "Harvard tách bộ nhớ lệnh và bộ nhớ dữ liệu"
          },
          {
            "key": "D",
            "text": "Harvard không cần thiết bị vào và thiết bị ra"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 20,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Nhược điểm nào phù hợp với kiến trúc Harvard?",
        "opts": [
          {
            "key": "A",
            "text": "Không thể dùng cho bất kỳ hệ thống nhúng nào"
          },
          {
            "key": "B",
            "text": "Thiết kế phức tạp hơn và chi phí cao hơn"
          },
          {
            "key": "C",
            "text": "Không cho phép CPU truy cập bộ nhớ dữ liệu"
          },
          {
            "key": "D",
            "text": "Luôn có hiệu năng thấp hơn Von Neumann"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 21,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Trong CPU hiện đại, “Harvard cải tiến” thường được hiểu như thế nào?",
        "opts": [
          {
            "key": "A",
            "text": "Lệnh và dữ liệu dùng chung cache nhưng tách bộ nhớ chính"
          },
          {
            "key": "B",
            "text": "Lệnh và dữ liệu tách cache nhưng vẫn dùng chung bộ nhớ chính"
          },
          {
            "key": "C",
            "text": "CPU bỏ hoàn toàn cache để truy cập trực tiếp vào RAM"
          },
          {
            "key": "D",
            "text": "Thiết bị I/O lưu lệnh còn RAM chỉ lưu dữ liệu người dùng"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 22,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Hệ thống bus trong máy tính có vai trò tổng quát nào?",
        "opts": [
          {
            "key": "A",
            "text": "Kết nối các thành phần để trao đổi thông tin"
          },
          {
            "key": "B",
            "text": "Lưu trữ chương trình thay cho bộ nhớ chính"
          },
          {
            "key": "C",
            "text": "Giải mã toàn bộ lệnh trước khi CPU xử lý"
          },
          {
            "key": "D",
            "text": "Biến phần mềm thành tín hiệu xuất màn hình"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 23,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Bus dữ liệu chủ yếu dùng để làm gì?",
        "opts": [
          {
            "key": "A",
            "text": "Xác định ô nhớ hoặc cổng I/O cần truy cập"
          },
          {
            "key": "B",
            "text": "Truyền tín hiệu điều khiển đọc, ghi hoặc ngắt"
          },
          {
            "key": "C",
            "text": "Truyền dữ liệu giữa CPU, bộ nhớ và thiết bị I/O"
          },
          {
            "key": "D",
            "text": "Cấp quyền sử dụng bus cho các thiết bị ngoại vi"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 24,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Bus địa chỉ có đặc điểm nào sau đây?",
        "opts": [
          {
            "key": "A",
            "text": "Thường truyền địa chỉ từ CPU đến bộ nhớ hoặc I/O"
          },
          {
            "key": "B",
            "text": "Chủ yếu truyền dữ liệu theo cả hai chiều giữa thiết bị"
          },
          {
            "key": "C",
            "text": "Chỉ dùng để phát tín hiệu clock cho toàn hệ thống"
          },
          {
            "key": "D",
            "text": "Luôn thay thế bus dữ liệu trong chu kỳ ghi dữ liệu"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 25,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Bus điều khiển dùng để truyền loại thông tin nào?",
        "opts": [
          {
            "key": "A",
            "text": "Nội dung dữ liệu mà CPU cần đọc hoặc ghi"
          },
          {
            "key": "B",
            "text": "Tín hiệu như đọc, ghi, ngắt, clock hoặc reset"
          },
          {
            "key": "C",
            "text": "Địa chỉ chính xác của ô nhớ cần truy cập"
          },
          {
            "key": "D",
            "text": "Tệp chương trình từ ổ cứng vào bộ nhớ RAM"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 26,
        "module": "Chuyên đề 1: Kiến trúc Máy tính, Von Neumann & Hệ thống Bus (Câu 1–26)",
        "q": "Nếu nhiều thiết bị cùng muốn sử dụng bus tại một thời điểm, hệ thống cần thành phần nào để phân quyền?",
        "opts": [
          {
            "key": "A",
            "text": "Program Counter"
          },
          {
            "key": "B",
            "text": "Bộ nhớ cache"
          },
          {
            "key": "C",
            "text": "Bus Arbiter"
          },
          {
            "key": "D",
            "text": "Address Bus"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 27,
        "module": "Chuyên đề 2: Phân cấp Bộ nhớ, RAM/ROM, Cache & Ổ đĩa (Câu 27–40)",
        "q": "Vì sao máy tính cần hệ thống phân cấp bộ nhớ?",
        "opts": [
          {
            "key": "A",
            "text": "Vì mọi loại bộ nhớ đều có cùng tốc độ và chi phí"
          },
          {
            "key": "B",
            "text": "Vì CPU chỉ có thể làm việc với bộ nhớ ngoài"
          },
          {
            "key": "C",
            "text": "Vì cần cân bằng giữa tốc độ, dung lượng và chi phí"
          },
          {
            "key": "D",
            "text": "Vì RAM và SSD luôn có cùng vai trò trong hệ thống"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 28,
        "module": "Chuyên đề 2: Phân cấp Bộ nhớ, RAM/ROM, Cache & Ổ đĩa (Câu 27–40)",
        "q": "Trong phân cấp bộ nhớ, thành phần nào thường nằm gần CPU nhất?",
        "opts": [
          {
            "key": "A",
            "text": "Thanh ghi"
          },
          {
            "key": "B",
            "text": "Ổ cứng HDD"
          },
          {
            "key": "C",
            "text": "Đĩa quang"
          },
          {
            "key": "D",
            "text": "Bộ nhớ USB"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 29,
        "module": "Chuyên đề 2: Phân cấp Bộ nhớ, RAM/ROM, Cache & Ổ đĩa (Câu 27–40)",
        "q": "Khi đi từ đỉnh xuống đáy tháp phân cấp bộ nhớ, xu hướng nào thường đúng?",
        "opts": [
          {
            "key": "A",
            "text": "Tốc độ tăng, dung lượng giảm, chi phí mỗi bit tăng"
          },
          {
            "key": "B",
            "text": "Tốc độ giảm, dung lượng tăng, chi phí mỗi bit giảm"
          },
          {
            "key": "C",
            "text": "Tốc độ giữ nguyên, dung lượng tăng, chi phí không đổi"
          },
          {
            "key": "D",
            "text": "Tốc độ giảm, dung lượng giảm, chi phí mỗi bit tăng"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 30,
        "module": "Chuyên đề 2: Phân cấp Bộ nhớ, RAM/ROM, Cache & Ổ đĩa (Câu 27–40)",
        "q": "Đặc điểm nào sau đây đúng với RAM?",
        "opts": [
          {
            "key": "A",
            "text": "Không mất dữ liệu khi máy tính bị tắt nguồn"
          },
          {
            "key": "B",
            "text": "Chỉ đọc dữ liệu và không cho phép ghi dữ liệu"
          },
          {
            "key": "C",
            "text": "Lưu tạm chương trình và dữ liệu đang sử dụng"
          },
          {
            "key": "D",
            "text": "Chủ yếu dùng để lưu firmware của máy tính"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 31,
        "module": "Chuyên đề 2: Phân cấp Bộ nhớ, RAM/ROM, Cache & Ổ đĩa (Câu 27–40)",
        "q": "Điểm khác biệt cơ bản giữa DRAM và SRAM là gì?",
        "opts": [
          {
            "key": "A",
            "text": "DRAM nhanh hơn SRAM nhưng chỉ dùng làm cache"
          },
          {
            "key": "B",
            "text": "SRAM cần refresh, còn DRAM không cần refresh"
          },
          {
            "key": "C",
            "text": "DRAM thường dùng làm ROM, SRAM dùng làm SSD"
          },
          {
            "key": "D",
            "text": "SRAM nhanh hơn, đắt hơn và thường dùng làm cache"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 32,
        "module": "Chuyên đề 2: Phân cấp Bộ nhớ, RAM/ROM, Cache & Ổ đĩa (Câu 27–40)",
        "q": "Vì sao DRAM thường được dùng làm RAM chính?",
        "opts": [
          {
            "key": "A",
            "text": "Vì DRAM có dung lượng lớn và chi phí thấp hơn SRAM"
          },
          {
            "key": "B",
            "text": "Vì DRAM không cần nguồn điện để duy trì dữ liệu"
          },
          {
            "key": "C",
            "text": "Vì DRAM có tốc độ cao nhất trong mọi loại bộ nhớ"
          },
          {
            "key": "D",
            "text": "Vì DRAM chỉ cho phép đọc và không cho phép ghi"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 33,
        "module": "Chuyên đề 2: Phân cấp Bộ nhớ, RAM/ROM, Cache & Ổ đĩa (Câu 27–40)",
        "q": "Đặc điểm nào đúng với ROM?",
        "opts": [
          {
            "key": "A",
            "text": "Lưu dữ liệu tạm thời cho ứng dụng đang chạy"
          },
          {
            "key": "B",
            "text": "Chủ yếu dùng để lưu chương trình khởi động"
          },
          {
            "key": "C",
            "text": "Có tốc độ cao hơn cache trong mọi trường hợp"
          },
          {
            "key": "D",
            "text": "Mất dữ liệu ngay khi hệ thống bị tắt nguồn"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 34,
        "module": "Chuyên đề 2: Phân cấp Bộ nhớ, RAM/ROM, Cache & Ổ đĩa (Câu 27–40)",
        "q": "BIOS hoặc UEFI thường được lưu trong loại bộ nhớ nào?",
        "opts": [
          {
            "key": "A",
            "text": "RAM"
          },
          {
            "key": "B",
            "text": "Cache"
          },
          {
            "key": "C",
            "text": "ROM hoặc Flash"
          },
          {
            "key": "D",
            "text": "Thanh ghi CPU"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 35,
        "module": "Chuyên đề 2: Phân cấp Bộ nhớ, RAM/ROM, Cache & Ổ đĩa (Câu 27–40)",
        "q": "Cache giúp tăng hiệu năng CPU chủ yếu bằng cách nào?",
        "opts": [
          {
            "key": "A",
            "text": "Tăng dung lượng lưu trữ lâu dài cho hệ thống"
          },
          {
            "key": "B",
            "text": "Thay thế hoàn toàn RAM trong máy tính cá nhân"
          },
          {
            "key": "C",
            "text": "Lưu dữ liệu thường dùng để giảm truy cập RAM"
          },
          {
            "key": "D",
            "text": "Ghi trực tiếp dữ liệu người dùng xuống ổ cứng"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 36,
        "module": "Chuyên đề 2: Phân cấp Bộ nhớ, RAM/ROM, Cache & Ổ đĩa (Câu 27–40)",
        "q": "Nếu CPU cần dữ liệu và dữ liệu đó đã có trong cache, trường hợp này gọi là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Cache Hit"
          },
          {
            "key": "B",
            "text": "Cache Miss"
          },
          {
            "key": "C",
            "text": "Miss Penalty"
          },
          {
            "key": "D",
            "text": "Virtual Memory"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 37,
        "module": "Chuyên đề 2: Phân cấp Bộ nhớ, RAM/ROM, Cache & Ổ đĩa (Câu 27–40)",
        "q": "Nếu dữ liệu CPU cần không có trong cache, hệ thống thường phải làm gì?",
        "opts": [
          {
            "key": "A",
            "text": "Xóa toàn bộ dữ liệu trong ROM để tạo chỗ trống"
          },
          {
            "key": "B",
            "text": "Nạp dữ liệu từ RAM hoặc cấp bộ nhớ thấp hơn"
          },
          {
            "key": "C",
            "text": "Chuyển CPU sang chế độ chỉ đọc trong thời gian ngắn"
          },
          {
            "key": "D",
            "text": "Dừng chương trình vì cache không thể được cập nhật"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 38,
        "module": "Chuyên đề 2: Phân cấp Bộ nhớ, RAM/ROM, Cache & Ổ đĩa (Câu 27–40)",
        "q": "Bộ nhớ ngoài khác RAM chủ yếu ở điểm nào?",
        "opts": [
          {
            "key": "A",
            "text": "Bộ nhớ ngoài chỉ hoạt động khi CPU đang tính toán"
          },
          {
            "key": "B",
            "text": "Bộ nhớ ngoài lưu lâu dài nhưng truy cập chậm hơn RAM"
          },
          {
            "key": "C",
            "text": "Bộ nhớ ngoài có tốc độ cao hơn cache và thanh ghi"
          },
          {
            "key": "D",
            "text": "Bộ nhớ ngoài mất dữ liệu ngay khi máy tính tắt nguồn"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 39,
        "module": "Chuyên đề 2: Phân cấp Bộ nhớ, RAM/ROM, Cache & Ổ đĩa (Câu 27–40)",
        "q": "HDD có độ trễ cao hơn SSD chủ yếu vì lý do nào?",
        "opts": [
          {
            "key": "A",
            "text": "HDD phải dùng ROM để lưu mọi dữ liệu người dùng"
          },
          {
            "key": "B",
            "text": "HDD không thể lưu dữ liệu sau khi mất nguồn điện"
          },
          {
            "key": "C",
            "text": "HDD phụ thuộc vào đĩa quay và đầu đọc cơ học"
          },
          {
            "key": "D",
            "text": "HDD sử dụng cache thay cho bộ nhớ lưu trữ chính"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 40,
        "module": "Chuyên đề 2: Phân cấp Bộ nhớ, RAM/ROM, Cache & Ổ đĩa (Câu 27–40)",
        "q": "Khi nào HDD vẫn là lựa chọn hợp lý hơn SSD?",
        "opts": [
          {
            "key": "A",
            "text": "Khi cần tốc độ truy cập thấp và dữ liệu dễ mất"
          },
          {
            "key": "B",
            "text": "Khi cần dung lượng lớn với chi phí thấp hơn"
          },
          {
            "key": "C",
            "text": "Khi cần cài hệ điều hành để khởi động nhanh nhất"
          },
          {
            "key": "D",
            "text": "Khi cần thay thế RAM trong lúc chạy ứng dụng"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 41,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Trong CPU, kh ối nào chịu trách nhiệm điều phối hoạt động của các thành phần khác?",
        "opts": [
          {
            "key": "A",
            "text": "ALU"
          },
          {
            "key": "B",
            "text": "CU"
          },
          {
            "key": "C",
            "text": "Register File"
          },
          {
            "key": "D",
            "text": "Data Bus"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 42,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "ALU trong CPU có vai trò chính nào?",
        "opts": [
          {
            "key": "A",
            "text": "Lưu địa chỉ lệnh tiếp theo"
          },
          {
            "key": "B",
            "text": "Phát tín hiệu điều khiển bus"
          },
          {
            "key": "C",
            "text": "Thực hiện phép toán và logic"
          },
          {
            "key": "D",
            "text": "Giữ lệnh đang được giải mã"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 43,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Vì sao ALU không thể hoạt động độc lập nếu thiếu CU?",
        "opts": [
          {
            "key": "A",
            "text": "Vì ALU cần CU cấp dữ liệu từ ổ cứng"
          },
          {
            "key": "B",
            "text": "Vì ALU cần tín hiệu chọn phép toán"
          },
          {
            "key": "C",
            "text": "Vì ALU chỉ lưu lệnh chứ không xử lý"
          },
          {
            "key": "D",
            "text": "Vì ALU thay thế hoàn toàn thanh ghi"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 44,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Phát biểu nào đúng về thanh ghi trong CPU?",
        "opts": [
          {
            "key": "A",
            "text": "Có dung lượng lớn và tốc độ thấp"
          },
          {
            "key": "B",
            "text": "Nằm ngoài CPU và gần bộ nhớ chính"
          },
          {
            "key": "C",
            "text": "Lưu dữ liệu lâu dài khi tắt nguồn"
          },
          {
            "key": "D",
            "text": "Rất nhanh nhưng dung lượng rất nhỏ"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 45,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Program Counter thường dùng để lưu thông tin nào?",
        "opts": [
          {
            "key": "A",
            "text": "Địa chỉ của lệnh sẽ thực thi tiếp theo"
          },
          {
            "key": "B",
            "text": "Kết quả phép toán vừa tạo bởi ALU"
          },
          {
            "key": "C",
            "text": "Dữ liệu vừa đọc từ thiết bị ngoại vi"
          },
          {
            "key": "D",
            "text": "Mã opcode của lệnh đang giải mã"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 46,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Instruction Register có chức năng nào trong chu trình lệnh?",
        "opts": [
          {
            "key": "A",
            "text": "Lưu địa chỉ bộ nhớ cần truy cập"
          },
          {
            "key": "B",
            "text": "Giữ lệnh hiện tại để CU giải mã"
          },
          {
            "key": "C",
            "text": "Tăng tự động sau mỗi lần ghi RAM"
          },
          {
            "key": "D",
            "text": "Chọn thiết bị I/O được quyền chạy"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 47,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "MAR khác MBR/MDR ở điểm nào?",
        "opts": [
          {
            "key": "A",
            "text": "MAR chứa dữ liệu, còn MBR chứa địa chỉ"
          },
          {
            "key": "B",
            "text": "MAR nối với bus dữ liệu, MBR nối với bus địa chỉ"
          },
          {
            "key": "C",
            "text": "MAR giữ địa chỉ, còn MBR/MDR giữ dữ liệu"
          },
          {
            "key": "D",
            "text": "MAR chỉ dùng trong ALU, MBR chỉ dùng trong CU"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 48,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Trong giai đoạn Fetch, thao tác nào thường xảy ra đầu tiên?",
        "opts": [
          {
            "key": "A",
            "text": "Nội dung PC được đưa vào MAR"
          },
          {
            "key": "B",
            "text": "ALU thực hiện phép cộng dữ liệu"
          },
          {
            "key": "C",
            "text": "Flags được cập nhật theo kết quả"
          },
          {
            "key": "D",
            "text": "Operand được ghi về thanh ghi đích"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 49,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Vì sao cần giai đoạn Decode trước Execute?",
        "opts": [
          {
            "key": "A",
            "text": "Để CPU biết lệnh yêu cầu thao tác gì"
          },
          {
            "key": "B",
            "text": "Để RAM xóa lệnh đã chạy khỏi bộ nhớ"
          },
          {
            "key": "C",
            "text": "Để ALU tự chọn địa chỉ lệnh tiếp theo"
          },
          {
            "key": "D",
            "text": "Để bộ nhớ ngoài thay thế thanh ghi CPU"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 50,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Trong quá trình giải mã lệnh, opcode cho biết điều gì?",
        "opts": [
          {
            "key": "A",
            "text": "Dữ liệu đầu vào nằm ở thiết bị nào"
          },
          {
            "key": "B",
            "text": "Loại thao tác mà CPU cần thực hiện"
          },
          {
            "key": "C",
            "text": "Kết quả sẽ hiển thị ở màn hình nào"
          },
          {
            "key": "D",
            "text": "Địa chỉ vật lý của toàn bộ chương trình"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 51,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Operand trong một lệnh máy thường cho biết điều gì?",
        "opts": [
          {
            "key": "A",
            "text": "Loại phép toán của lệnh"
          },
          {
            "key": "B",
            "text": "Tốc độ xung nhịp CPU"
          },
          {
            "key": "C",
            "text": "Dữ liệu hoặc vị trí dữ liệu"
          },
          {
            "key": "D",
            "text": "Trạng thái của hệ điều hành"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 52,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Hardwired CU thường có ưu điểm nào?",
        "opts": [
          {
            "key": "A",
            "text": "Dễ sửa bằng cách đổi vi chương trình"
          },
          {
            "key": "B",
            "text": "Tốc độ cao do dùng mạch logic cố định"
          },
          {
            "key": "C",
            "text": "Phù hợp nhất với tập lệnh rất phức tạp"
          },
          {
            "key": "D",
            "text": "Có thể thay đổi hành vi sau sản xuất"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 53,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "CU vi lập trình linh hoạt hơn Hardwired CU vì sao?",
        "opts": [
          {
            "key": "A",
            "text": "Vì có thể thay đổi thông qua vi chương trình"
          },
          {
            "key": "B",
            "text": "Vì không cần dùng tín hiệu điều khiển ALU"
          },
          {
            "key": "C",
            "text": "Vì mọi lệnh đều thực hiện trong một clock"
          },
          {
            "key": "D",
            "text": "Vì không cần bộ nhớ điều khiển bên trong"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 54,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Trong phép trừ nhị phân, ALU thường dùng kỹ thuật nào?",
        "opts": [
          {
            "key": "A",
            "text": "Dùng số bù 2 và mạch cộng"
          },
          {
            "key": "B",
            "text": "Dùng ROM để lưu mọi kết quả"
          },
          {
            "key": "C",
            "text": "Dùng MBR để đảo thanh ghi PC"
          },
          {
            "key": "D",
            "text": "Dùng bus địa chỉ để trừ trực tiếp"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 55,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Cờ Zero thường được bật trong trường hợp nào?",
        "opts": [
          {
            "key": "A",
            "text": "Kết quả phép toán có bit nhớ"
          },
          {
            "key": "B",
            "text": "Kết quả phép toán bằng 0"
          },
          {
            "key": "C",
            "text": "Kết quả vượt giới hạn số có dấu"
          },
          {
            "key": "D",
            "text": "Kết quả có số bit 1 là chẵn"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 56,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Carry và Overflow khác nhau chủ yếu ở điểm nào?",
        "opts": [
          {
            "key": "A",
            "text": "Carry liên quan số không dấu, Overflow liên quan số có dấu"
          },
          {
            "key": "B",
            "text": "Carry do CU tạo ra, Overflow do bộ nhớ chính tạo ra"
          },
          {
            "key": "C",
            "text": "Carry dùng cho lệnh nhảy, Overflow dùng cho Fetch"
          },
          {
            "key": "D",
            "text": "Carry lưu trong PC, Overflow lưu trong thanh ghi MAR"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 57,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Register File thường được thiết kế với nhiều cổng đọc/ghi để làm gì?",
        "opts": [
          {
            "key": "A",
            "text": "Cho phép truy cập nhiều thanh ghi trong một chu kỳ"
          },
          {
            "key": "B",
            "text": "Thay thế hoàn toàn cache trong mọi CPU hiện đại"
          },
          {
            "key": "C",
            "text": "Lưu chương trình lâu dài sau khi máy tính tắt"
          },
          {
            "key": "D",
            "text": "Giúp ROM đọc dữ liệu nhanh hơn thanh ghi"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 58,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "ISA được hiểu đúng nhất là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Bộ nhớ đệm giúp CPU giảm truy cập RAM"
          },
          {
            "key": "B",
            "text": "Giao diện quy định cách phần mềm dùng CPU"
          },
          {
            "key": "C",
            "text": "Mạch điều khiển xung nhịp bên trong CPU"
          },
          {
            "key": "D",
            "text": "Thiết bị kết nối CPU với bộ nhớ ngoài"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 59,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Ba nhóm chức năng chính thường có trong ISA là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Cache, bus, pipeline"
          },
          {
            "key": "B",
            "text": "ROM, RAM, SSD"
          },
          {
            "key": "C",
            "text": "Điều khiển luồng, thao tác dữ liệu, truy xuất bộ nhớ"
          },
          {
            "key": "D",
            "text": "Hệ điều hành, trình biên dịch, chương trình ứng dụng"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 60,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Trong ISA kiểu Stack, toán hạng thường được lấy từ đâu?",
        "opts": [
          {
            "key": "A",
            "text": "Các phần tử ở đỉnh ngăn xếp"
          },
          {
            "key": "B",
            "text": "Một thanh ghi tích lũy cố định"
          },
          {
            "key": "C",
            "text": "Một vùng nhớ tuyệt đối trong lệnh"
          },
          {
            "key": "D",
            "text": "Bộ nhớ cache dùng chung của CPU"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 61,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Vì sao Load–Store phù hợp với CPU hiện đại?",
        "opts": [
          {
            "key": "A",
            "text": "Vì lệnh đơn giản, dễ pipeline và dễ tối ưu"
          },
          {
            "key": "B",
            "text": "Vì không cần dùng thanh ghi trong khi xử lý"
          },
          {
            "key": "C",
            "text": "Vì mọi lệnh đều có thể truy cập bộ nhớ trực tiếp"
          },
          {
            "key": "D",
            "text": "Vì nó loại bỏ ảnh hưởng của trình biên dịch"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 62,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Triết lý thiết kế chính của CISC là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Dùng ít thanh ghi để tăng số lần truy cập bộ nhớ"
          },
          {
            "key": "B",
            "text": "Đưa nhiều công việc hơn về phía phần cứng"
          },
          {
            "key": "C",
            "text": "Loại bỏ mọi chế độ địa chỉ phức tạp khỏi CPU"
          },
          {
            "key": "D",
            "text": "Chỉ cho phép lệnh LOAD và STORE truy cập bộ nhớ"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 63,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Đặc điểm nào thường gắn với kiến trúc CISC?",
        "opts": [
          {
            "key": "A",
            "text": "Lệnh đơn giản, định dạng cố định, ít chế độ địa chỉ"
          },
          {
            "key": "B",
            "text": "Lệnh phức tạp, định dạng biến đổi, nhiều chế độ địa chỉ"
          },
          {
            "key": "C",
            "text": "Chỉ thao tác trên thanh ghi, không truy cập bộ nhớ trực tiếp"
          },
          {
            "key": "D",
            "text": "Mỗi lệnh luôn hoàn thành trong đúng một chu kỳ clock"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 64,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Mục tiêu chính của kỹ thuật pipeline trong CPU là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Giảm số lượng thanh ghi cần dùng trong CPU"
          },
          {
            "key": "B",
            "text": "Tăng thông lượng xử lý lệnh của bộ xử lý"
          },
          {
            "key": "C",
            "text": "Làm mỗi lệnh luôn chạy trong một chu kỳ"
          },
          {
            "key": "D",
            "text": "Loại bỏ hoàn toàn truy cập bộ nhớ chính"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 65,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Trong mô hình pipeline, phát biểu nào đúng về latency và throughput?",
        "opts": [
          {
            "key": "A",
            "text": "Pipeline làm latency tăng mạnh và throughput không đổi"
          },
          {
            "key": "B",
            "text": "Pipeline giảm latency từng lệnh xuống còn một chu kỳ"
          },
          {
            "key": "C",
            "text": "Pipeline chủ yếu tăng throughput, không nhất thiết giảm latency"
          },
          {
            "key": "D",
            "text": "Pipeline loại bỏ latency bằng cách bỏ qua stage MEM"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 66,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Mô hình pipeline 5 tầng kinh điển gồm các stage nào?",
        "opts": [
          {
            "key": "A",
            "text": "IF – ID – EX – MEM – WB"
          },
          {
            "key": "B",
            "text": "PC – IR – ALU – RAM – ROM"
          },
          {
            "key": "C",
            "text": "LOAD – ADD – STORE – JUMP – HALT"
          },
          {
            "key": "D",
            "text": "Fetch – Cache – Decode – Branch – Bus"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 67,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Vai trò chính của stage IF trong pipeline là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Ghi kết quả cuối cùng về Register File"
          },
          {
            "key": "B",
            "text": "Lấy lệnh từ bộ nhớ và tính PC kế tiếp"
          },
          {
            "key": "C",
            "text": "Thực hiện phép toán số học hoặc logic"
          },
          {
            "key": "D",
            "text": "Đọc dữ liệu từ Data Memory cho lệnh load"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 68,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Trong stage ID, CPU thường thực hiện công việc nào?",
        "opts": [
          {
            "key": "A",
            "text": "Giải mã opcode và đọc các thanh ghi nguồn"
          },
          {
            "key": "B",
            "text": "Ghi dữ liệu từ bộ nhớ vào thanh ghi đích"
          },
          {
            "key": "C",
            "text": "Truy cập Data Memory để đọc hoặc ghi dữ liệu"
          },
          {
            "key": "D",
            "text": "Xóa các lệnh đã hoàn thành khỏi pipeline"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 69,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Stage EX có vai trò nào đối với lệnh lw hoặc sw?",
        "opts": [
          {
            "key": "A",
            "text": "Ghi dữ liệu trực tiếp vào Register File"
          },
          {
            "key": "B",
            "text": "Tính địa chỉ hiệu dụng bằng ALU"
          },
          {
            "key": "C",
            "text": "Đọc lệnh tiếp theo từ Instruction Memory"
          },
          {
            "key": "D",
            "text": "Cập nhật toàn bộ pipeline register"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 70,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Stage MEM được sử dụng rõ nhất bởi loại lệnh nào?",
        "opts": [
          {
            "key": "A",
            "text": "Lệnh cộng và trừ giữa các thanh ghi"
          },
          {
            "key": "B",
            "text": "Lệnh nhảy không điều kiện trong chương trình"
          },
          {
            "key": "C",
            "text": "Lệnh đọc hoặc ghi dữ liệu bộ nhớ"
          },
          {
            "key": "D",
            "text": "Lệnh giải mã opcode trong Control Unit"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 71,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Stage WB có ý nghĩa gì trong vòng đời của một lệnh?",
        "opts": [
          {
            "key": "A",
            "text": "Tính địa chỉ nhánh dựa trên PC và offset"
          },
          {
            "key": "B",
            "text": "Đọc dữ liệu từ Instruction Memory vào IF/ID"
          },
          {
            "key": "C",
            "text": "So sánh hai thanh ghi để quyết định rẽ nhánh"
          },
          {
            "key": "D",
            "text": "Ghi kết quả về thanh ghi nếu lệnh yêu cầu"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 72,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Pipeline register như IF/ID, ID/EX có vai trò gì?",
        "opts": [
          {
            "key": "A",
            "text": "Lưu dữ liệu trung gian giữa các stage pipeline"
          },
          {
            "key": "B",
            "text": "Thay thế hoàn toàn Register File trong CPU"
          },
          {
            "key": "C",
            "text": "Tính toán kết quả phép cộng và phép trừ"
          },
          {
            "key": "D",
            "text": "Dự đoán hướng đi của mọi lệnh rẽ nhánh"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 73,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Trong điều kiện lý tưởng, pipeline 5 tầng có thể đạt speedup xấp xỉ bao nhiêu khi số lệnh rất lớn?",
        "opts": [
          {
            "key": "A",
            "text": "Xấp xỉ 2 lần"
          },
          {
            "key": "B",
            "text": "Xấp xỉ 3 lần"
          },
          {
            "key": "C",
            "text": "Xấp xỉ 5 lần"
          },
          {
            "key": "D",
            "text": "Xấp xỉ 10 lần"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 74,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Vì sao speedup thực tế của pipeline thường thấp hơn lý thuyết?",
        "opts": [
          {
            "key": "A",
            "text": "Vì mọi lệnh đều phải bỏ qua stage EX"
          },
          {
            "key": "B",
            "text": "Vì hazard và stall làm giảm thông lượng"
          },
          {
            "key": "C",
            "text": "Vì pipeline không dùng được với CPU hiện đại"
          },
          {
            "key": "D",
            "text": "Vì Register File không thể ghi dữ liệu"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 75,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Hazard trong pipeline được hiểu đúng nhất là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Tình huống làm pipeline không thể tiến hành đúng nhịp dự kiến"
          },
          {
            "key": "B",
            "text": "Một kỹ thuật giúp pipeline bỏ qua các lệnh không cần thiết"
          },
          {
            "key": "C",
            "text": "Một loại thanh ghi dùng để lưu kết quả của lệnh branch"
          },
          {
            "key": "D",
            "text": "Cơ chế tự động tăng số stage để tăng tốc độ clock"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 76,
        "module": "Chuyên đề 3: Cấu trúc CPU, ISA, CISC/RISC & Pipeline (Câu 41–76)",
        "q": "Ba loại hazard chính trong pipeline là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Cache, Register và Memory hazard"
          },
          {
            "key": "B",
            "text": "IF hazard, ID hazard và EX hazard"
          },
          {
            "key": "C",
            "text": "Data, Control và Structural hazard"
          },
          {
            "key": "D",
            "text": "ALU, Bus và Clock hazard"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 77,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Hệ điều hành được hiểu đúng nhất là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Phần mềm hệ thống quản lý tài nguyên và hỗ trợ ứng dụng"
          },
          {
            "key": "B",
            "text": "Thiết bị phần cứng chuyên xử lý các phép toán số học"
          },
          {
            "key": "C",
            "text": "Ứng dụng văn phòng dùng để tạo tài liệu và bảng tính"
          },
          {
            "key": "D",
            "text": "Bộ nhớ lưu dữ liệu tạm thời khi chương trình đang chạy"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 78,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Trong mô hình lớp của hệ thống máy tính, hệ điều hành thường nằm ở đâu?",
        "opts": [
          {
            "key": "A",
            "text": "Nằm trên ứng dụng và dưới người dùng"
          },
          {
            "key": "B",
            "text": "Nằm giữa phần cứng và ứng dụng"
          },
          {
            "key": "C",
            "text": "Nằm trong CPU và thay thế thanh ghi"
          },
          {
            "key": "D",
            "text": "Nằm ngoài hệ thống và chỉ dùng khi lỗi"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 79,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Thành phần nào được xem là lõi trung tâm của hệ điều hành?",
        "opts": [
          {
            "key": "A",
            "text": "Shell"
          },
          {
            "key": "B",
            "text": "Kernel"
          },
          {
            "key": "C",
            "text": "File Explorer"
          },
          {
            "key": "D",
            "text": "Web browser"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 80,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Kernel có vai trò nào sau đây?",
        "opts": [
          {
            "key": "A",
            "text": "Quản lý tiến trình, bộ nhớ, thiết bị và xử lý ngắt"
          },
          {
            "key": "B",
            "text": "Soạn thảo văn bản và trình chiếu nội dung cho người dùng"
          },
          {
            "key": "C",
            "text": "Lưu dữ liệu cá nhân dưới dạng thư mục trên màn hình"
          },
          {
            "key": "D",
            "text": "Thiết kế giao diện đồ họa cho mọi phần mềm ứng dụng"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 81,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Shell trong hệ điều hành có chức năng chính nào?",
        "opts": [
          {
            "key": "A",
            "text": "Lưu trữ dữ liệu lâu dài trên ổ cứng"
          },
          {
            "key": "B",
            "text": "Thực hiện trực tiếp mọi phép toán của CPU"
          },
          {
            "key": "C",
            "text": "Là giao diện trung gian giữa người dùng và kernel"
          },
          {
            "key": "D",
            "text": "Cấp nguồn điện cho các thiết bị ngoại vi"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 82,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "CLI và GUI khác nhau chủ yếu ở điểm nào?",
        "opts": [
          {
            "key": "A",
            "text": "CLI dùng lệnh văn bản, GUI dùng giao diện đồ họa"
          },
          {
            "key": "B",
            "text": "CLI là phần cứng, GUI là phần mềm hệ thống"
          },
          {
            "key": "C",
            "text": "CLI chỉ có trên điện thoại, GUI chỉ có trên máy chủ"
          },
          {
            "key": "D",
            "text": "CLI quản lý RAM, GUI quản lý tiến trình"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 83,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "API và system call có ý nghĩa chung nào?",
        "opts": [
          {
            "key": "A",
            "text": "Giúp ứng dụng yêu cầu dịch vụ từ hệ điều hành"
          },
          {
            "key": "B",
            "text": "Giúp phần cứng bỏ qua vai trò của hệ điều hành"
          },
          {
            "key": "C",
            "text": "Giúp người dùng cắm thêm RAM vào máy tính"
          },
          {
            "key": "D",
            "text": "Giúp màn hình hiển thị nhiều màu hơn"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 84,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Trong lịch sử hệ điều hành, xử lý theo lô có đặc điểm nào?",
        "opts": [
          {
            "key": "A",
            "text": "Gom nhiều job lại và xử lý tuần tự"
          },
          {
            "key": "B",
            "text": "Cho phép mọi người dùng tương tác tức thời"
          },
          {
            "key": "C",
            "text": "Chạy ứng dụng di động trên điện thoại thông minh"
          },
          {
            "key": "D",
            "text": "Tạo giao diện đồ họa bằng chuột và biểu tượng"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 85,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Time-sharing giúp nhiều người dùng cùng sử dụng hệ thống bằng cách nào?",
        "opts": [
          {
            "key": "A",
            "text": "Chia CPU thành các lát thời gian nhỏ"
          },
          {
            "key": "B",
            "text": "Chia ổ cứng thành nhiều sector vật lý"
          },
          {
            "key": "C",
            "text": "Chia màn hình thành nhiều vùng màu khác nhau"
          },
          {
            "key": "D",
            "text": "Chia file thành nhiều phần để sao lưu nhanh hơn"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 86,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Sự ra đời của GUI có tác động lớn nhất nào?",
        "opts": [
          {
            "key": "A",
            "text": "Giúp máy tính dễ dùng hơn với người phổ thông"
          },
          {
            "key": "B",
            "text": "Làm CPU không còn cần thực hiện lệnh máy"
          },
          {
            "key": "C",
            "text": "Khiến hệ điều hành không cần quản lý bộ nhớ"
          },
          {
            "key": "D",
            "text": "Thay thế hoàn toàn dòng lệnh trong mọi hệ thống"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 87,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Linux có điểm nổi bật nào trong lịch sử hệ điều hành?",
        "opts": [
          {
            "key": "A",
            "text": "Là hệ điều hành mã nguồn mở, ảnh hưởng mạnh đến server"
          },
          {
            "key": "B",
            "text": "Là hệ điều hành chỉ dùng được trên máy tính không có mạng"
          },
          {
            "key": "C",
            "text": "Là giao diện đồ họa đầu tiên chạy trên nền MS-DOS"
          },
          {
            "key": "D",
            "text": "Là bộ nhớ chỉ đọc dùng để khởi động máy tính cá nhân"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 88,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Hệ điều hành hiện nay không ch ỉ xuất hiện trên máy tính cá nhân mà còn có ở đâu?",
        "opts": [
          {
            "key": "A",
            "text": "Điện thoại, thiết bị IoT, máy chủ cloud và hệ thống nhúng"
          },
          {
            "key": "B",
            "text": "Chỉ trong màn hình máy tính và bàn phím cơ học"
          },
          {
            "key": "C",
            "text": "Chỉ trong CPU, RAM và các thanh ghi xử lý"
          },
          {
            "key": "D",
            "text": "Chỉ trong các file văn bản do người dùng tạo ra"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 89,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Bản chất của ngắt trong CPU là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Cơ chế làm CPU tạm dừng luồng hiện tại để xử lý sự kiện"
          },
          {
            "key": "B",
            "text": "Bộ nhớ đặc biệt dùng để lưu dữ liệu của thiết bị ngoại vi"
          },
          {
            "key": "C",
            "text": "Một chương trình ứng dụng chạy thay cho hệ điều hành"
          },
          {
            "key": "D",
            "text": "Tín hiệu giúp tăng tốc độ xung nhịp khi CPU bị chậm"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 90,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Ba bước ý nghĩa nhất của cơ chế ngắt có thể tóm tắt bằng cụm nào?",
        "opts": [
          {
            "key": "A",
            "text": "Fetch – Decode – Execute"
          },
          {
            "key": "B",
            "text": "Pause – Redirect – Resume"
          },
          {
            "key": "C",
            "text": "Read – Write – Store"
          },
          {
            "key": "D",
            "text": "Open – Process – Close"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 91,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Vì sao CPU cần lưu ngữ cảnh trước khi xử lý ngắt?",
        "opts": [
          {
            "key": "A",
            "text": "Để quay lại đúng trạng thái chương trình sau khi ISR kết thúc"
          },
          {
            "key": "B",
            "text": "Để xóa toàn bộ dữ liệu cũ trước khi chạy chương trình khác"
          },
          {
            "key": "C",
            "text": "Để chuyển dữ liệu thiết bị trực tiếp vào thanh ghi người dùng"
          },
          {
            "key": "D",
            "text": "Để tránh phải tra bảng vector ngắt trong lần xử lý tiếp theo"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 92,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Thành phần nào chứa địa chỉ các chương trình xử lý ngắt?",
        "opts": [
          {
            "key": "A",
            "text": "Register File"
          },
          {
            "key": "B",
            "text": "ALU Control"
          },
          {
            "key": "C",
            "text": "IVT hoặc IDT"
          },
          {
            "key": "D",
            "text": "Data Cache"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 93,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "ISR trong cơ chế ngắt là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Chương trình con đặc biệt dùng để xử lý một loại ngắt"
          },
          {
            "key": "B",
            "text": "Thanh ghi lưu địa chỉ lệnh tiếp theo sau khi ngắt xảy ra"
          },
          {
            "key": "C",
            "text": "Bộ điều khiển phần cứng dùng để phân phối tín hiệu IRQ"
          },
          {
            "key": "D",
            "text": "Vùng nhớ chứa danh sách tiến trình đang chờ CPU xử lý"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 94,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Trong quy trình xử lý ngắt, vector ngắt được dùng để làm gì?",
        "opts": [
          {
            "key": "A",
            "text": "Chọn tiến trình có mức ưu tiên cao nhất trong ready queue"
          },
          {
            "key": "B",
            "text": "Tìm entry tương ứng trong bảng IVT hoặc IDT"
          },
          {
            "key": "C",
            "text": "Lưu toàn bộ dữ liệu đọc được từ cổng I/O thiết bị"
          },
          {
            "key": "D",
            "text": "Xác định dung lượng bộ nhớ cần cấp cho ISR"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 95,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Ngắt cứng được gọi là không đồng bộ vì sao?",
        "opts": [
          {
            "key": "A",
            "text": "Vì xảy ra độc lập với vị trí lệnh hiện tại của chương trình"
          },
          {
            "key": "B",
            "text": "Vì luôn xảy ra đúng tại lệnh INT do chương trình tạo ra"
          },
          {
            "key": "C",
            "text": "Vì CPU chỉ xử lý sau khi chương trình tự gọi system call"
          },
          {
            "key": "D",
            "text": "Vì nó chỉ xuất hiện khi hệ điều hành đã tắt toàn bộ IRQ"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 96,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Timer interrupt có vai trò quan trọng nào trong hệ điều hành?",
        "opts": [
          {
            "key": "A",
            "text": "Hỗ trợ lập lịch và chuyển đổi giữa các tiến trình"
          },
          {
            "key": "B",
            "text": "Lưu trữ vĩnh viễn trạng thái của toàn bộ chương trình"
          },
          {
            "key": "C",
            "text": "Biến mọi lệnh người dùng thành lệnh kernel mode"
          },
          {
            "key": "D",
            "text": "Thay thế driver trong giao tiếp với thiết bị ngoại vi"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 97,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Maskable interrupt khác Non-Maskable Interrupt ở điểm nào?",
        "opts": [
          {
            "key": "A",
            "text": "Maskable có thể tạm che, NMI thì không thể bị vô hiệu hóa"
          },
          {
            "key": "B",
            "text": "Maskable do CPU tạo ra, NMI chỉ do chương trình gọi bằng INT"
          },
          {
            "key": "C",
            "text": "Maskable chỉ dùng cho lỗi nghiêm trọng, NMI dùng cho bàn phím"
          },
          {
            "key": "D",
            "text": "Maskable không cần vector, NMI luôn phải dùng polling để xử lý"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 98,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Ngắt mềm khác ngắt cứng ở điểm nào?",
        "opts": [
          {
            "key": "A",
            "text": "Ngắt mềm do chương trình tạo ra bằng lệnh đặc biệt"
          },
          {
            "key": "B",
            "text": "Ngắt mềm luôn đến từ thiết bị ngoại vi bên ngoài CPU"
          },
          {
            "key": "C",
            "text": "Ngắt mềm không dùng bảng vector ngắt khi xử lý"
          },
          {
            "key": "D",
            "text": "Ngắt mềm không thể dùng để gọi dịch vụ hệ điều hành"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 99,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Exception khác software interrupt ở điểm nào?",
        "opts": [
          {
            "key": "A",
            "text": "Exception do CPU tự phát hiện trong quá trình thực thi lệnh"
          },
          {
            "key": "B",
            "text": "Exception luôn do người dùng nhấn phím hoặc di chuyển chuột"
          },
          {
            "key": "C",
            "text": "Exception chỉ dùng để chương trình yêu cầu dịch vụ hệ điều hành"
          },
          {
            "key": "D",
            "text": "Exception xảy ra khi PIC gửi IRQ từ thiết bị ngoại vi đến CPU"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 100,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "Page Fault thường được xếp vào loại exception nào?",
        "opts": [
          {
            "key": "A",
            "text": "Trap"
          },
          {
            "key": "B",
            "text": "Fault"
          },
          {
            "key": "C",
            "text": "Abort"
          },
          {
            "key": "D",
            "text": "IRQ"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 101,
        "module": "Chuyên đề 4: Tổng quan Hệ điều hành, Ngắt & System Call (Câu 77–101)",
        "q": "System call có vai trò nào trong hệ điều hành?",
        "opts": [
          {
            "key": "A",
            "text": "Cơ chế để chương trình user mode yêu cầu dịch vụ kernel"
          },
          {
            "key": "B",
            "text": "Thiết bị phần cứng dùng để phát tín hiệu IRQ cho CPU"
          },
          {
            "key": "C",
            "text": "Bộ nhớ chứa địa chỉ ISR của tất cả thiết bị ngoại vi"
          },
          {
            "key": "D",
            "text": "Lệnh giúp CPU bỏ qua việc kiểm tra quyền truy cập hệ thống"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 102,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Điểm khác biệt cốt lõi giữa Program và Process là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Program là file thụ động, Process là chương trình đang thực thi"
          },
          {
            "key": "B",
            "text": "Program luôn nằm trong RAM, Process chỉ nằm trên ổ đĩa"
          },
          {
            "key": "C",
            "text": "Program có PID riêng, Process không có định danh hệ thống"
          },
          {
            "key": "D",
            "text": "Program được CPU lập lịch, Process chỉ chứa mã nguồn"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 103,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Khi mở cùng một chương trình hai lần, hệ điều hành thường tạo ra điều gì?",
        "opts": [
          {
            "key": "A",
            "text": "Một process dùng chung toàn bộ stack"
          },
          {
            "key": "B",
            "text": "Hai process riêng từ cùng một program"
          },
          {
            "key": "C",
            "text": "Hai program mới trong cùng một file"
          },
          {
            "key": "D",
            "text": "Một thread thay thế toàn bộ process"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 104,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Trong không gian bộ nhớ của process, vùng Text thường chứa gì?",
        "opts": [
          {
            "key": "A",
            "text": "Mã lệnh của chương trình, thường ở chế độ chỉ đọc"
          },
          {
            "key": "B",
            "text": "Biến cục bộ và địa chỉ trả về của lời gọi hàm"
          },
          {
            "key": "C",
            "text": "Bộ nhớ cấp phát động trong quá trình thực thi"
          },
          {
            "key": "D",
            "text": "Danh sách file descriptor đang mở của process"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 105,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Vùng Heap trong process dùng chủ yếu cho mục đích nào?",
        "opts": [
          {
            "key": "A",
            "text": "Lưu mã máy của chương trình sau khi biên dịch"
          },
          {
            "key": "B",
            "text": "Lưu tham số hàm và biến cục bộ tạm thời"
          },
          {
            "key": "C",
            "text": "Cấp phát bộ nhớ động trong lúc chương trình chạy"
          },
          {
            "key": "D",
            "text": "Chứa PID và trạng thái lập lịch của tiến trình"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 106,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Nếu chương trình gọi hàm đệ quy quá sâu, vùng nào dễ gặp lỗi nhất?",
        "opts": [
          {
            "key": "A",
            "text": "Text"
          },
          {
            "key": "B",
            "text": "Data"
          },
          {
            "key": "C",
            "text": "Heap"
          },
          {
            "key": "D",
            "text": "Stack"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 107,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "PID có vai trò chính nào trong hệ điều hành?",
        "opts": [
          {
            "key": "A",
            "text": "Định danh duy nhất một process tại một thời điểm"
          },
          {
            "key": "B",
            "text": "Lưu địa chỉ vùng heap đang mở rộng của process"
          },
          {
            "key": "C",
            "text": "Xác định số lượng thread tối đa trong process"
          },
          {
            "key": "D",
            "text": "Thay thế PCB khi hệ thống cần context switch"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 108,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Vì sao không thể dùng tên chương trình để thay thế hoàn toàn PID?",
        "opts": [
          {
            "key": "A",
            "text": "Vì nhiều process có thể được tạo từ cùng một program"
          },
          {
            "key": "B",
            "text": "Vì tên chương trình chỉ tồn tại trong kernel mode"
          },
          {
            "key": "C",
            "text": "Vì PID chỉ dùng cho thread, không dùng cho process"
          },
          {
            "key": "D",
            "text": "Vì tên chương trình luôn thay đổi sau mỗi system call"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 109,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Trong Unix/Linux, fork() có ý nghĩa nào?",
        "opts": [
          {
            "key": "A",
            "text": "Thay thế chương trình hiện tại bằng chương trình mới"
          },
          {
            "key": "B",
            "text": "Tạo một process con gần giống process cha"
          },
          {
            "key": "C",
            "text": "Chờ process con kết thúc trước khi cha chạy tiếp"
          },
          {
            "key": "D",
            "text": "Xóa process hiện tại và thu hồi toàn bộ tài nguyên"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 110,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Sau khi fork() thành công, giá trị trả về trong process con là gì?",
        "opts": [
          {
            "key": "A",
            "text": "PID của process cha"
          },
          {
            "key": "B",
            "text": "PID của process con"
          },
          {
            "key": "C",
            "text": "Giá trị 0"
          },
          {
            "key": "D",
            "text": "Giá trị -1"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 111,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Trong Windows, CreateProcess() tương đương g ần nhất với cơ ch ế nào trong Unix/Linux?",
        "opts": [
          {
            "key": "A",
            "text": "Chỉ tương đương fork()"
          },
          {
            "key": "B",
            "text": "Chỉ tương đương wait()"
          },
          {
            "key": "C",
            "text": "Kết hợp tạo process và nạp chương trình"
          },
          {
            "key": "D",
            "text": "Kết hợp kill() và thu hồi tài nguyên"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 112,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Thread được hiểu đúng nhất là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Một file chương trình được lưu trên ổ đĩa"
          },
          {
            "key": "B",
            "text": "Một luồng thực thi nằm bên trong process"
          },
          {
            "key": "C",
            "text": "Một bảng chứa toàn bộ thông tin process"
          },
          {
            "key": "D",
            "text": "Một vùng nhớ tách biệt hoàn toàn khỏi process"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 113,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Các thread trong cùng một process thường chia sẻ thành phần nào?",
        "opts": [
          {
            "key": "A",
            "text": "Stack riêng và Program Counter riêng"
          },
          {
            "key": "B",
            "text": "Code, Data, Heap và tài nguyên process"
          },
          {
            "key": "C",
            "text": "PID riêng và không gian địa chỉ riêng"
          },
          {
            "key": "D",
            "text": "TCB riêng và toàn bộ thanh ghi riêng"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 114,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Thành phần nào thường là riêng biệt đối với từng thread?",
        "opts": [
          {
            "key": "A",
            "text": "Heap"
          },
          {
            "key": "B",
            "text": "Data"
          },
          {
            "key": "C",
            "text": "Stack"
          },
          {
            "key": "D",
            "text": "Code"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 115,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Ready Queue chứa những tiến trình nào?",
        "opts": [
          {
            "key": "A",
            "text": "Các tiến trình đã kết thúc nhưng chưa được thu hồi tài nguyên"
          },
          {
            "key": "B",
            "text": "Các tiến trình đang chờ I/O từ thiết bị ngoại vi"
          },
          {
            "key": "C",
            "text": "Các tiến trình sẵn sàng chạy và đang chờ CPU"
          },
          {
            "key": "D",
            "text": "Các tiến trình đang chiếm CPU trên từng lõi xử lý"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 116,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Điểm khác nhau chính giữa non-preemptive và preemptive scheduling là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Non-preemptive dùng Ready Queue, preemptive không dùng hàng đợi"
          },
          {
            "key": "B",
            "text": "Preemptive có thể thu hồi CPU từ tiến trình đang chạy"
          },
          {
            "key": "C",
            "text": "Non-preemptive chỉ dùng cho hệ thống đa lõi hiện đại"
          },
          {
            "key": "D",
            "text": "Preemptive không cần context switch khi đổi tiến trình"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 117,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Turnaround time của một tiến trình được tính như thế nào?",
        "opts": [
          {
            "key": "A",
            "text": "Finish time trừ Arrival time"
          },
          {
            "key": "B",
            "text": "Start time trừ Arrival time"
          },
          {
            "key": "C",
            "text": "CPU burst trừ Waiting time"
          },
          {
            "key": "D",
            "text": "Response time cộng Priority"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 118,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Waiting time được hiểu đúng nhất là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Tổng thời gian tiến trình chờ trong Ready Queue"
          },
          {
            "key": "B",
            "text": "Tổng thời gian tiến trình thực thi trên CPU"
          },
          {
            "key": "C",
            "text": "Thời gian từ yêu cầu đến phản hồi đầu tiên"
          },
          {
            "key": "D",
            "text": "Thời gian tiến trình chờ thiết bị I/O hoàn thành"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 119,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Response time khác turnaround time ở điểm nào?",
        "opts": [
          {
            "key": "A",
            "text": "Response time chỉ tính đến phản hồi đầu tiên, không cần chờ hoàn thành"
          },
          {
            "key": "B",
            "text": "Response time luôn lớn hơn turnaround time trong hệ thống tương tác"
          },
          {
            "key": "C",
            "text": "Response time chỉ áp dụng cho batch system, không áp dụng desktop"
          },
          {
            "key": "D",
            "text": "Response time đo số tiến trình hoàn thành trong một đơn vị thời gian"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 120,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Throughput dùng để đánh giá điều gì?",
        "opts": [
          {
            "key": "A",
            "text": "Tỷ lệ phần trăm thời gian CPU đang hoạt động"
          },
          {
            "key": "B",
            "text": "Số tiến trình hoàn thành trong một đơn vị thời gian"
          },
          {
            "key": "C",
            "text": "Tổng thời gian một tiến trình chờ trong Ready Queue"
          },
          {
            "key": "D",
            "text": "Mức độ ưu tiên hiện tại của tiến trình đang chạy"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 121,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Nếu time quantum c ủa Round Robin quá l ớn, thuật toán sẽ có xu hướng giống thuật toán nào?",
        "opts": [
          {
            "key": "A",
            "text": "SRTF"
          },
          {
            "key": "B",
            "text": "SJF"
          },
          {
            "key": "C",
            "text": "FCFS"
          },
          {
            "key": "D",
            "text": "Priority"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 122,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Vì sao time quantum quá nhỏ có thể làm giảm hiệu suất hệ thống?",
        "opts": [
          {
            "key": "A",
            "text": "Vì số lần context switch tăng, gây overhead lớn"
          },
          {
            "key": "B",
            "text": "Vì tiến trình dài luôn được chạy đến khi kết thúc"
          },
          {
            "key": "C",
            "text": "Vì Ready Queue không còn chứa tiến trình nào chờ CPU"
          },
          {
            "key": "D",
            "text": "Vì CPU không thể thu hồi tiến trình đang Running"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 123,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Race condition xảy ra trong tình huống nào?",
        "opts": [
          {
            "key": "A",
            "text": "Nhiều tiến trình cùng truy cập dữ liệu chung mà thiếu đồng bộ"
          },
          {
            "key": "B",
            "text": "Một tiến trình chỉ đọc dữ liệu riêng trong không gian địa chỉ của nó"
          },
          {
            "key": "C",
            "text": "CPU chuyển từ Running sang Waiting khi tiến trình yêu cầu I/O"
          },
          {
            "key": "D",
            "text": "Một chương trình được nạp vào bộ nhớ nhưng chưa bắt đầu chạy"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 124,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Điểm nguy hiểm nhất của race condition là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Lỗi luôn xuất hiện ngay trong mọi lần chạy chương trình"
          },
          {
            "key": "B",
            "text": "Lỗi chỉ xảy ra khi chương trình không dùng biến toàn cục"
          },
          {
            "key": "C",
            "text": "Kết quả phụ thuộc vào thứ tự thực thi không dự đoán trước"
          },
          {
            "key": "D",
            "text": "Hệ điều hành sẽ tự động dừng mọi tiến trình đang chạy"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 125,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Pipe trong Unix/Linux có đặc điểm nào sau đây?",
        "opts": [
          {
            "key": "A",
            "text": "Là kênh dữ liệu một chiều theo dạng FIFO"
          },
          {
            "key": "B",
            "text": "Là vùng nhớ chung có thể ghi đồng thời tự do"
          },
          {
            "key": "C",
            "text": "Là socket mạng dùng riêng cho giao tiếp TCP"
          },
          {
            "key": "D",
            "text": "Là tín hiệu bất đồng bộ không mang dữ liệu"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 126,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Trong ví dụ ls | grep \".txt\", pipe đóng vai trò gì?",
        "opts": [
          {
            "key": "A",
            "text": "Chuyển output của ls thành input cho grep"
          },
          {
            "key": "B",
            "text": "Tạo một vùng nhớ dùng chung giữa hai chương trình"
          },
          {
            "key": "C",
            "text": "Gửi tín hiệu SIGTERM từ ls sang grep"
          },
          {
            "key": "D",
            "text": "Cấp phát thêm CPU quantum cho tiến trình grep"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 127,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Socket khác Pipe ở điểm nào?",
        "opts": [
          {
            "key": "A",
            "text": "Socket chỉ truyền một chiều, Pipe hỗ trợ hai chiều mặc định"
          },
          {
            "key": "B",
            "text": "Socket là endpoint hai chiều, có thể dùng cùng máy hoặc qua mạng"
          },
          {
            "key": "C",
            "text": "Socket chỉ truyền signal, Pipe truyền dữ liệu có cấu trúc type"
          },
          {
            "key": "D",
            "text": "Socket không hỗ trợ client–server, Pipe hỗ trợ port mạng"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 128,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Tín hiệu nào thường dùng để buộc tiến trình kết thúc ngay và không thể bị bắt?",
        "opts": [
          {
            "key": "A",
            "text": "SIGINT"
          },
          {
            "key": "B",
            "text": "SIGTERM"
          },
          {
            "key": "C",
            "text": "SIGKILL"
          },
          {
            "key": "D",
            "text": "SIGSEGV"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 129,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Trong Resource Allocation Graph, cạnh P → R biểu diễn điều gì?",
        "opts": [
          {
            "key": "A",
            "text": "Tài nguyên R đã được cấp cho tiến trình P"
          },
          {
            "key": "B",
            "text": "Tiến trình P đang yêu cầu tài nguyên R"
          },
          {
            "key": "C",
            "text": "Tài nguyên R đã bị kernel thu hồi từ P"
          },
          {
            "key": "D",
            "text": "Tiến trình P đã hoàn thành và trả R"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 130,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Với mỗi tài nguyên chỉ có một instance, chu trình trong RAG cho biết điều gì?",
        "opts": [
          {
            "key": "A",
            "text": "Chắc chắn có deadlock"
          },
          {
            "key": "B",
            "text": "Chắc chắn không có deadlock"
          },
          {
            "key": "C",
            "text": "Chỉ là dấu hiệu nghi ngờ"
          },
          {
            "key": "D",
            "text": "Chỉ xảy ra với socket TCP"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 131,
        "module": "Chuyên đề 5: Tiến trình, Luồng, Lập lịch CPU & Deadlock (Câu 102–131)",
        "q": "Trong thuật toán Banker, Need được tính như thế nào?",
        "opts": [
          {
            "key": "A",
            "text": "Need = Available − Allocation"
          },
          {
            "key": "B",
            "text": "Need = Max − Allocation"
          },
          {
            "key": "C",
            "text": "Need = Total − Available"
          },
          {
            "key": "D",
            "text": "Need = Request − Max"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 132,
        "module": "Chuyên đề 6: Quản lý Bộ nhớ, Phân trang & Bộ nhớ ảo (Câu 132–141)",
        "q": "MMU có nhiệm vụ chính nào trong hệ thống bộ nhớ?",
        "opts": [
          {
            "key": "A",
            "text": "Dịch địa chỉ logic thành địa chỉ vật lý khi CPU truy cập RAM"
          },
          {
            "key": "B",
            "text": "Chọn tiến trình có priority cao nhất để đưa vào Running"
          },
          {
            "key": "C",
            "text": "Lưu toàn bộ nội dung RAM xuống disk khi hệ thống tắt"
          },
          {
            "key": "D",
            "text": "Biên dịch lệnh hợp ngữ thành mã máy trước khi chạy"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 133,
        "module": "Chuyên đề 6: Quản lý Bộ nhớ, Phân trang & Bộ nhớ ảo (Câu 132–141)",
        "q": "TLB được dùng để giải quyết vấn đề nào?",
        "opts": [
          {
            "key": "A",
            "text": "Giảm thời gian tra cứu ánh xạ địa chỉ thường dùng"
          },
          {
            "key": "B",
            "text": "Tăng kích thước vật lý của RAM trong hệ thống"
          },
          {
            "key": "C",
            "text": "Loại bỏ hoàn toàn nhu cầu dùng bảng trang"
          },
          {
            "key": "D",
            "text": "Thay thế ổ đĩa khi xảy ra thiếu bộ nhớ vật lý"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 134,
        "module": "Chuyên đề 6: Quản lý Bộ nhớ, Phân trang & Bộ nhớ ảo (Câu 132–141)",
        "q": "Trong phân vùng cố định, nguyên nhân chính gây nội phân mảnh là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Tiến trình nhỏ hơn partition nhưng vẫn chiếm toàn bộ vùng"
          },
          {
            "key": "B",
            "text": "Bộ nhớ trống bị chia thành nhiều mảnh rời rạc không liền nhau"
          },
          {
            "key": "C",
            "text": "Page table quá lớn làm tốn bộ nhớ quản lý của hệ điều hành"
          },
          {
            "key": "D",
            "text": "Các segment phát triển độc lập làm chồng lấn vùng dữ liệu"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 135,
        "module": "Chuyên đề 6: Quản lý Bộ nhớ, Phân trang & Bộ nhớ ảo (Câu 132–141)",
        "q": "Trong phân vùng động, ngoại phân mảnh xảy ra khi nào?",
        "opts": [
          {
            "key": "A",
            "text": "Một partition cố định còn dư nhưng không chia được cho tiến trình khác"
          },
          {
            "key": "B",
            "text": "Tổng bộ nhớ trống đủ nhưng không có vùng liên tục đủ lớn"
          },
          {
            "key": "C",
            "text": "Bảng trang của tiến trình có quá nhiều mục chưa được sử dụng"
          },
          {
            "key": "D",
            "text": "Offset vượt quá limit của segment nên truy cập bị từ chối"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 136,
        "module": "Chuyên đề 6: Quản lý Bộ nhớ, Phân trang & Bộ nhớ ảo (Câu 132–141)",
        "q": "Compaction trong quản lý bộ nhớ nhằm mục đích gì?",
        "opts": [
          {
            "key": "A",
            "text": "Di chuyển tiến trình để gom các vùng trống thành khối liên tục"
          },
          {
            "key": "B",
            "text": "Chia tiến trình thành các trang có kích thước bằng nhau"
          },
          {
            "key": "C",
            "text": "Tăng số lượng bit offset trong địa chỉ logic của tiến trình"
          },
          {
            "key": "D",
            "text": "Lưu ánh xạ page-frame thường dùng vào bộ nhớ đệm TLB"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 137,
        "module": "Chuyên đề 6: Quản lý Bộ nhớ, Phân trang & Bộ nhớ ảo (Câu 132–141)",
        "q": "Trong phân trang, địa chỉ logic thường được tách thành hai phần nào?",
        "opts": [
          {
            "key": "A",
            "text": "Segment number và segment limit"
          },
          {
            "key": "B",
            "text": "Page number và offset"
          },
          {
            "key": "C",
            "text": "Frame base và dirty bit"
          },
          {
            "key": "D",
            "text": "PID và physical address"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 138,
        "module": "Chuyên đề 6: Quản lý Bộ nhớ, Phân trang & Bộ nhớ ảo (Câu 132–141)",
        "q": "Nếu page size là 4KB thì offset cần bao nhiêu bit?",
        "opts": [
          {
            "key": "A",
            "text": "10 bit"
          },
          {
            "key": "B",
            "text": "11 bit"
          },
          {
            "key": "C",
            "text": "12 bit"
          },
          {
            "key": "D",
            "text": "16 bit"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 139,
        "module": "Chuyên đề 6: Quản lý Bộ nhớ, Phân trang & Bộ nhớ ảo (Câu 132–141)",
        "q": "Swapping trong bộ nhớ ảo liên quan đến thao tác nào?",
        "opts": [
          {
            "key": "A",
            "text": "Chuyển dữ liệu trang giữa RAM và vùng lưu trữ ngoài"
          },
          {
            "key": "B",
            "text": "Chuyển tiến trình từ Ready Queue sang Running Queue"
          },
          {
            "key": "C",
            "text": "Chuyển dữ liệu từ thanh ghi ALU sang thanh ghi PC"
          },
          {
            "key": "D",
            "text": "Chuyển message từ socket TCP sang UDP tự động"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 140,
        "module": "Chuyên đề 6: Quản lý Bộ nhớ, Phân trang & Bộ nhớ ảo (Câu 132–141)",
        "q": "Hiện tượng thrashing xảy ra khi nào?",
        "opts": [
          {
            "key": "A",
            "text": "Hệ thống dành quá nhiều thời gian đổi trang thay vì thực thi chương trình"
          },
          {
            "key": "B",
            "text": "Hệ thống không có bất kỳ page fault nào trong quá trình chạy"
          },
          {
            "key": "C",
            "text": "Tất cả tiến trình đều chỉ truy cập một trang duy nhất trong RAM"
          },
          {
            "key": "D",
            "text": "CPU chỉ chạy tiến trình kernel và không có tiến trình người dùng"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 141,
        "module": "Chuyên đề 6: Quản lý Bộ nhớ, Phân trang & Bộ nhớ ảo (Câu 132–141)",
        "q": "Vì sao Optimal không được triển khai trực tiếp trong hệ điều hành thực?",
        "opts": [
          {
            "key": "A",
            "text": "Vì nó cần biết trước chuỗi truy cập trang trong tương lai"
          },
          {
            "key": "B",
            "text": "Vì nó luôn tạo nhiều page fault hơn FIFO và Clock"
          },
          {
            "key": "C",
            "text": "Vì nó không thể dùng với bảng trang nhiều cấp"
          },
          {
            "key": "D",
            "text": "Vì nó chỉ hoạt động khi không có bộ nhớ ảo"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 142,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Ba phương pháp cấp phát khối chính trong hệ thống tệp là gì?",
        "opts": [
          {
            "key": "A",
            "text": "FIFO, LRU và Clock"
          },
          {
            "key": "B",
            "text": "First-fit, Best-fit và Worst-fit"
          },
          {
            "key": "C",
            "text": "Liên tục, liên kết và chỉ mục"
          },
          {
            "key": "D",
            "text": "Phân trang, phân đoạn và hoán trang"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 143,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Nhược điểm của FAT khi đĩa có dung lượng rất lớn là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Bảng FAT có thể phình to và tốn nhiều RAM khi nạp"
          },
          {
            "key": "B",
            "text": "Không thể lưu được tệp nhỏ hơn một block dữ liệu"
          },
          {
            "key": "C",
            "text": "Bắt buộc phải dùng compaction sau mỗi lần ghi tệp"
          },
          {
            "key": "D",
            "text": "Không hỗ trợ duyệt tuần tự qua các block của tệp"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 144,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Với block 4KB và con tr ỏ 4 byte, một khối chỉ mục chứa tối đa bao nhiêu con trỏ?",
        "opts": [
          {
            "key": "A",
            "text": "512 con trỏ"
          },
          {
            "key": "B",
            "text": "1024 con trỏ"
          },
          {
            "key": "C",
            "text": "2048 con trỏ"
          },
          {
            "key": "D",
            "text": "4096 con trỏ"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 145,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Thư mục được hiểu đúng nhất là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Một tệp đặc biệt chứa danh sách tệp và thư mục con"
          },
          {
            "key": "B",
            "text": "Một vùng RAM riêng dùng để chứa stack của tiến trình"
          },
          {
            "key": "C",
            "text": "Một thuật toán chọn block trống khi ghi dữ liệu mới"
          },
          {
            "key": "D",
            "text": "Một bảng lưu frame vật lý cho từng trang bộ nhớ ảo"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 146,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Trong đường dẫn tương đối, ký hiệu .. thường có ý nghĩa gì?",
        "opts": [
          {
            "key": "A",
            "text": "Thư mục hiện hành"
          },
          {
            "key": "B",
            "text": "Thư mục cha"
          },
          {
            "key": "C",
            "text": "Thư mục gốc"
          },
          {
            "key": "D",
            "text": "Tệp thực thi"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 147,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Quy trình journaling cơ bản thường diễn ra theo thứ tự nào?",
        "opts": [
          {
            "key": "A",
            "text": "Ghi ý định → thực hiện thao tác → đánh dấu hoàn tất"
          },
          {
            "key": "B",
            "text": "Xóa dữ liệu → kiểm tra quyền → tạo thư mục mới"
          },
          {
            "key": "C",
            "text": "Đọc toàn đĩa → chống phân mảnh → ghi backup"
          },
          {
            "key": "D",
            "text": "Tạo snapshot → xóa journal → cấp phát lại inode"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 148,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Assembly được hiểu đúng nhất là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Ngôn ngữ cấp thấp gần với lệnh máy nhưng dễ đọc hơn mã nhị phân"
          },
          {
            "key": "B",
            "text": "Ngôn ngữ cấp cao dùng để mô tả giao diện đồ họa người dùng"
          },
          {
            "key": "C",
            "text": "Công cụ quản lý tệp và thư mục trong hệ điều hành hiện đại"
          },
          {
            "key": "D",
            "text": "Thuật toán lập lịch CPU dùng để chọn tiến trình tiếp theo"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 149,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Assembly khác mã máy ở điểm nào?",
        "opts": [
          {
            "key": "A",
            "text": "Assembly dùng ký hiệu gợi nhớ, mã máy dùng chuỗi bit"
          },
          {
            "key": "B",
            "text": "Assembly chỉ chạy trong RAM, mã máy chỉ nằm trên đĩa"
          },
          {
            "key": "C",
            "text": "Assembly là phần cứng, mã máy là phần mềm ứng dụng"
          },
          {
            "key": "D",
            "text": "Assembly dùng cho file ảnh, mã máy dùng cho file âm thanh"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 150,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Ba thành phần phần cứng chính của hệ thống I/O là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Thiết bị, controller và bus"
          },
          {
            "key": "B",
            "text": "CPU, ALU và thanh ghi"
          },
          {
            "key": "C",
            "text": "Page, frame và TLB"
          },
          {
            "key": "D",
            "text": "File, inode và bitmap"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 151,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Controller trong hệ thống I/O có vai trò nào?",
        "opts": [
          {
            "key": "A",
            "text": "Là mạch trung gian nhận lệnh, báo trạng thái và đệm dữ liệu"
          },
          {
            "key": "B",
            "text": "Là thuật toán lập lịch quyết định tiến trình nào được chạy tiếp"
          },
          {
            "key": "C",
            "text": "Là vùng nhớ dùng để lưu các trang ảo chưa có trong RAM"
          },
          {
            "key": "D",
            "text": "Là bảng quản lý tên tệp, quyền truy cập và metadata"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 152,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Vì sao CPU thường làm việc với controller thay vì thiết bị thô?",
        "opts": [
          {
            "key": "A",
            "text": "Vì controller chuẩn hóa giao tiếp và che bớt chi tiết thiết bị"
          },
          {
            "key": "B",
            "text": "Vì thiết bị thô luôn dùng cùng tập lệnh với CPU chính"
          },
          {
            "key": "C",
            "text": "Vì controller thay thế hoàn toàn bus trong mọi hệ thống"
          },
          {
            "key": "D",
            "text": "Vì CPU chỉ có thể truy cập dữ liệu đã nằm trong ổ đĩa"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 153,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Port trong I/O được hiểu đúng nhất là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Địa chỉ dùng để CPU truy cập các thanh ghi I/O của controller"
          },
          {
            "key": "B",
            "text": "Vùng nhớ chứa toàn bộ dữ liệu của tiến trình trong user mode"
          },
          {
            "key": "C",
            "text": "Khung trang vật lý được cấp phát khi xảy ra page fault hợp lệ"
          },
          {
            "key": "D",
            "text": "Tên thư mục dùng để định danh file trong cấu trúc cây thư mục"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 154,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Buffering được hiểu đúng nhất là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Dùng vùng nhớ trung gian để giữ tạm dữ liệu trong quá trình truyền"
          },
          {
            "key": "B",
            "text": "Lưu bản sao dữ liệu thường dùng để truy cập lại nhanh hơn"
          },
          {
            "key": "C",
            "text": "Xếp hàng các công việc I/O cho thiết bị chỉ phục vụ tuần tự"
          },
          {
            "key": "D",
            "text": "Tạo bản sao đầy đủ của dữ liệu nhằm phục hồi sau sự cố"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 155,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Công thức tổng quát của access time trên HDD là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Access time = waiting time + response time + turnaround time"
          },
          {
            "key": "B",
            "text": "Access time = page fault time + swap time + cache hit time"
          },
          {
            "key": "C",
            "text": "Access time = seek time + rotational latency + transfer time"
          },
          {
            "key": "D",
            "text": "Access time = burst time + quantum time + context switch time"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 156,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Vì sao định thời đĩa đặc biệt quan trọng với HDD?",
        "opts": [
          {
            "key": "A",
            "text": "Vì HDD có head cơ học, thứ tự request ảnh hưởng đến head movement"
          },
          {
            "key": "B",
            "text": "Vì HDD không thể lưu dữ liệu nếu request không được sắp xếp lại"
          },
          {
            "key": "C",
            "text": "Vì HDD luôn xử lý mọi request nhanh như nhau ở mọi cylinder"
          },
          {
            "key": "D",
            "text": "Vì HDD không có controller nên hệ điều hành phải thay thế phần cứng"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 157,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Với head ban đ ầu ở 50, hướng tăng dần, request 82, 170, 43, 140, 24, 16, 190, thứ tự C-SCAN đúng là gì?",
        "opts": [
          {
            "key": "A",
            "text": "50 → 43 → 24 → 16 → 82 → 140 → 170 → 190"
          },
          {
            "key": "B",
            "text": "50 → 82 → 140 → 170 → 190 → 43 → 24 → 16"
          },
          {
            "key": "C",
            "text": "50 → 82 → 140 → 170 → 190 → 199 → 0 → 16 → 24 → 43"
          },
          {
            "key": "D",
            "text": "50 → 82 → 140 → 170 → 190 → 16 → 24 → 43"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 158,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Với ví dụ head ở 50 và hướng tăng dần, LOOK sẽ đổi chiều tại đâu?",
        "opts": [
          {
            "key": "A",
            "text": "Cylinder 0"
          },
          {
            "key": "B",
            "text": "Cylinder 190"
          },
          {
            "key": "C",
            "text": "Cylinder 199"
          },
          {
            "key": "D",
            "text": "Cylinder 43"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 159,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Với cùng ví dụ, thứ tự phục vụ của LOOK là gì?",
        "opts": [
          {
            "key": "A",
            "text": "50 → 82 → 140 → 170 → 190 → 43 → 24 → 16"
          },
          {
            "key": "B",
            "text": "50 → 82 → 140 → 170 → 190 → 199 → 0 → 16"
          },
          {
            "key": "C",
            "text": "50 → 43 → 24 → 16 → 82 → 140 → 170 → 190"
          },
          {
            "key": "D",
            "text": "50 → 82 → 140 → 170 → 190 → 16 → 24 → 43"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 160,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Với head ban đầu ở 50, hướng tăng dần, request 82, 170, 43, 140, 24, 16, 190, vì sao LOOK không cộng đoạn 190 → 199?",
        "opts": [
          {
            "key": "A",
            "text": "Vì cylinder 199 luôn bị hệ điều hành bỏ qua khi định thời"
          },
          {
            "key": "B",
            "text": "Vì LOOK không đi đến biên nếu không có request ở đó"
          },
          {
            "key": "C",
            "text": "Vì 199 là cylinder logic, không phải cylinder vật lý của HDD"
          },
          {
            "key": "D",
            "text": "Vì đoạn từ 190 đến 199 thuộc về rotational latency"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 161,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Với ví dụ head ở 50, hướng tăng dần, thứ tự C-LOOK đúng là gì?",
        "opts": [
          {
            "key": "A",
            "text": "50 → 82 → 140 → 170 → 190 → 199 → 0 → 16 → 24 → 43"
          },
          {
            "key": "B",
            "text": "50 → 43 → 24 → 16 → 82 → 140 → 170 → 190"
          },
          {
            "key": "C",
            "text": "50 → 82 → 140 → 170 → 190 → 16 → 24 → 43"
          },
          {
            "key": "D",
            "text": "50 → 82 → 140 → 170 → 190 → 43 → 24 → 16"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 162,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Với head ban đ ầu ở 50, hướng tăng dần, request 82, 170, 43, 140, 24, 16, 190 , tổng head movement của C-LOOK là bao nhiêu nếu tính cả đoạn quay vòng 190 → 16?",
        "opts": [
          {
            "key": "A",
            "text": "314 cylinder"
          },
          {
            "key": "B",
            "text": "341 cylinder"
          },
          {
            "key": "C",
            "text": "391 cylinder"
          },
          {
            "key": "D",
            "text": "332 cylinder"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 163,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "RAID được hiểu đúng nhất là gì?",
        "opts": [
          {
            "key": "A",
            "text": "Thuật toán chọn request gần nhất để giảm seek time"
          },
          {
            "key": "B",
            "text": "Cơ chế cache dữ liệu file trong RAM để giảm đọc đĩa"
          },
          {
            "key": "C",
            "text": "Kỹ thuật tổ chức nhiều ổ đĩa thành hệ thống lưu trữ logic"
          },
          {
            "key": "D",
            "text": "Công cụ sao lưu định kỳ để phục hồi dữ liệu đã xóa nhầm"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 164,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "RAID 0 có đặc điểm nào?",
        "opts": [
          {
            "key": "A",
            "text": "Dùng mirroring để sao chép dữ liệu giống nhau trên nhiều ổ"
          },
          {
            "key": "B",
            "text": "Dùng striping để chia dữ liệu nhưng không có dự phòng"
          },
          {
            "key": "C",
            "text": "Dùng parity phân tán để chịu lỗi khi một ổ bị hỏng"
          },
          {
            "key": "D",
            "text": "Dùng bản backup ngoài hệ thống để phục hồi dữ liệu"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 165,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "RAID 1 phù hợp nhất với nhu cầu nào?",
        "opts": [
          {
            "key": "A",
            "text": "Tăng dung lượng hữu dụng tối đa và chấp nhận mất dự phòng"
          },
          {
            "key": "B",
            "text": "Cân bằng dung lượng với chịu lỗi bằng parity phân tán"
          },
          {
            "key": "C",
            "text": "Tối ưu head movement trong các thuật toán định thời đĩa"
          },
          {
            "key": "D",
            "text": "Tăng an toàn dữ liệu bằng cách nhân bản trên nhiều ổ"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 166,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Phát biểu nào phân biệt đúng RAID 0, RAID 1 và RAID 5?",
        "opts": [
          {
            "key": "A",
            "text": "RAID 0 dùng striping, RAID 1 dùng mirroring, RAID 5 dùng parity phân tán"
          },
          {
            "key": "B",
            "text": "RAID 0 dùng parity, RAID 1 dùng striping, RAID 5 không có dự phòng"
          },
          {
            "key": "C",
            "text": "RAID 0 chịu lỗi tốt nhất, RAID 1 không dự phòng, RAID 5 chỉ tăng tốc"
          },
          {
            "key": "D",
            "text": "RAID 0 dùng backup, RAID 1 dùng journaling, RAID 5 dùng disk scheduling"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 167,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Loại ROM nào có thể lập trình được và có thể xóa bằng tia UV?",
        "opts": [
          {
            "key": "A",
            "text": "PROM"
          },
          {
            "key": "B",
            "text": "EPROM"
          },
          {
            "key": "C",
            "text": "EEPROM"
          },
          {
            "key": "D",
            "text": "FLASH"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 168,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Đáp án nào dưới đây không phải là một loại tổ chức Cache?",
        "opts": [
          {
            "key": "A",
            "text": "Direct Mapped (ánh xạ trực tiếp)"
          },
          {
            "key": "B",
            "text": "Set-Associative (liên kết theo tập hợp)"
          },
          {
            "key": "C",
            "text": "Fully Associative (liên kết đầy đủ)"
          },
          {
            "key": "D",
            "text": "Block-Associative (liên kết theo khối)"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 169,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Loại nào sau đây không phải là chính sách thay thế Cache?",
        "opts": [
          {
            "key": "A",
            "text": "FIFO (First In First Out)"
          },
          {
            "key": "B",
            "text": "LIFO (Last In First Out)"
          },
          {
            "key": "C",
            "text": "LRU (Least Recently Used)"
          },
          {
            "key": "D",
            "text": "LFU (Least Frequently Used)"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 170,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Mô hình Pipeline 10 tầng, để thực hiện 1000 lệnh cần bao nhiêu chu kỳ?",
        "opts": [
          {
            "key": "A",
            "text": "1009"
          },
          {
            "key": "B",
            "text": "1010"
          },
          {
            "key": "C",
            "text": "1011"
          },
          {
            "key": "D",
            "text": "10000"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 171,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Nhân hệ điều hành có nhiệm vụ chính nào?",
        "opts": [
          {
            "key": "A",
            "text": "Quản lý tài nguyên và điều phối các tiến trình"
          },
          {
            "key": "B",
            "text": "Xử lý giao diện và các thao tác đồ họa"
          },
          {
            "key": "C",
            "text": "Điều khiển kết nối và truyền dữ liệu mạng"
          },
          {
            "key": "D",
            "text": "Lưu trữ dữ liệu và theo dõi thiết bị ngoại vi"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 172,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Điều gì xảy ra khi chương trình thực hiện lời gọi hệ thống?",
        "opts": [
          {
            "key": "A",
            "text": "CPU tăng tốc độ xung nhịp để hoàn tất thao tác"
          },
          {
            "key": "B",
            "text": "CPU chuyển sang chế độ nhân để xử lý yêu cầu"
          },
          {
            "key": "C",
            "text": "Nhân hệ điều hành tắt tạm thời bộ lập lịch tiến trình"
          },
          {
            "key": "D",
            "text": "Bộ nhớ giải phóng toàn bộ dữ liệu không cần thiết"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 173,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Một tiến trình chạy trên hệ thống 32-bit. Hãy cho biết giá trị MAX trong không gian địa chỉ logic của tiến trình là bao nhiêu?",
        "opts": [
          {
            "key": "A",
            "text": "232"
          },
          {
            "key": "B",
            "text": "232 + 1"
          },
          {
            "key": "C",
            "text": "232 - 1"
          },
          {
            "key": "D",
            "text": "32 x 210"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 174,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Một hệ thống có không gian địa chỉ logic là 16-bit, kích thước trang là 4KB. Bảng trang của tiến trình như sau: PTE[0] → Frame 5, PTE[1] → Frame 9, PTE[2] → Frame 2, PTE[3] → Frame 7. Địa chỉ vật lý của địa chỉ logic 0x3A70 là bao nhiêu?",
        "opts": [
          {
            "key": "A",
            "text": "0x97A7"
          },
          {
            "key": "B",
            "text": "0x37A7"
          },
          {
            "key": "C",
            "text": "0x7A70"
          },
          {
            "key": "D",
            "text": "0x737A"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 175,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Giả sử bạn mở file report.docx để chỉnh sửa nội dung sau đó tắt đi. Hệ thống tập tin sẽ KHÔNG cập nhật metadata nào của file?",
        "opts": [
          {
            "key": "A",
            "text": "File Type"
          },
          {
            "key": "B",
            "text": "File Size"
          },
          {
            "key": "C",
            "text": "Accessed Time"
          },
          {
            "key": "D",
            "text": "Modified Time"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 176,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Thuật toán nào sau đây KHÔNG ph ải là thuật toán cấp phát của kỹ thuật phân vùng tĩnh?",
        "opts": [
          {
            "key": "A",
            "text": "First Fit"
          },
          {
            "key": "B",
            "text": "Best Fit"
          },
          {
            "key": "C",
            "text": "Worst Fit"
          },
          {
            "key": "D",
            "text": "Next Fit"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 178,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Mức RAID nào kết hợp cả nhân đôi dữ liệu và trải đều dữ liệu để vừa đảm bảo hiệu năng vừa có khả năng chịu lỗi cao?",
        "opts": [
          {
            "key": "A",
            "text": "RAID 0"
          },
          {
            "key": "B",
            "text": "RAID 1"
          },
          {
            "key": "C",
            "text": "RAID 5"
          },
          {
            "key": "D",
            "text": "RAID 10"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 179,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Vị trí của toán hạng trong lệnh KHÔNG thể nằm ở đâu?",
        "opts": [
          {
            "key": "A",
            "text": "Thanh ghi"
          },
          {
            "key": "B",
            "text": "Bộ nhớ"
          },
          {
            "key": "C",
            "text": "Cache"
          },
          {
            "key": "D",
            "text": "Trực tiếp trong lệnh"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 180,
        "module": "Chuyên đề 7: Hệ thống Tệp, Assembly, I/O, Định thời đĩa & RAID (Câu 142–180)",
        "q": "Transfer time trong đĩa HDD phụ thuộc trực tiếp vào yếu tố nào?",
        "opts": [
          {
            "key": "A",
            "text": "Kích thước dữ liệu và tốc độ truyền của thiết bị"
          },
          {
            "key": "B",
            "text": "Số lượng process đang nằm trong Ready Queue"
          },
          {
            "key": "C",
            "text": "Số lượng file đang mở bởi tiến trình người dùng"
          },
          {
            "key": "D",
            "text": "Vị trí hiện tại của con trỏ đọc trong ring buffer"
          }
        ],
        "ans": [
          "A"
        ]
      }
    ],
    "short": [
      {
        "id": 1,
        "q": "Bạn hãy cho biết các giai đoạn của chu kỳ Bus?",
        "ans": "\n- Bus Request\n- Bus Grant\n- Address Transfer\n- Data Transfer\n- Bus Release"
      },
      {
        "id": 2,
        "q": "Theo vai trò, bus được chia thành những loại nào?",
        "ans": "\n- Bus địa chỉ (address Bus)\n- Bus dữ liệu (Data Bus)\n- Bus điều khiển (Control Bus)"
      },
      {
        "id": 3,
        "q": "Theo vị trí và phạm vi hoạt động, bus được chia thành những loại nào?",
        "ans": "\n- Bus nội bộ (Internal Bus)\n- Bus hệ thống (System Bus)\n- Bus mở rộng (Expansion Bus)"
      },
      {
        "id": 4,
        "q": "Bạn hãy cho biết công thức tính thời gian truy cập bộ nhớ trung bình (AMAT)?",
        "ans": "\nAMAT  = Hit time + Miss Rate x Miss Penalty"
      },
      {
        "id": 5,
        "q": "Bạn hãy liệt kê ba thành phần chính của CPU?",
        "ans": "\n- CU\n- ALU\n- Register"
      },
      {
        "id": 6,
        "q": "Bạn hãy cho biết hai thành phần cơ bản của một lệnh máy?",
        "ans": "\n- Opcode (Mã lệnh)\n- Operand (Toán hạng"
      },
      {
        "id": 7,
        "q": "Bạn hãy vẻ sơ đồ ba bước cơ bản của chu kỳ lệnh?",
        "ans": ""
      },
      {
        "id": 8,
        "q": "Bạn hãy cho biết mô hình Pipeline 5 tầng cơ bản gồm những tầng nào?",
        "ans": "\n- IF\n- ID\n- EX\n- MEM\n- WR"
      },
      {
        "id": 9,
        "q": "Một máy tính chạy 300 lệnh với pipeline 5 tầng, bạn hãy tính độ tăng tốc (Speedup) của pipeline?",
        "ans": "\n𝑆𝑝𝑒𝑒𝑑𝑢𝑝 =\n𝑛 𝑥 5\n5+(𝑛−1)  =\n300 𝑥 5\n5+(300−1) = 4.93"
      },
      {
        "id": 10,
        "q": "Bạn hãy liệt kê các loại xung đột trong Pipeline?",
        "ans": "\n- Xung đột dữ liệu (Data Hazard)\n- Xung đột cấu trúc (Structure Hazard)\n- Xung đột điều khiển (Control Hazard)"
      },
      {
        "id": 11,
        "q": "Bạn hãy cho biết Shell có những loại chính nào?",
        "ans": "\n- Command Line Interface (CLI)\n- Graphical User Interface (GUI)"
      },
      {
        "id": 12,
        "q": "Bạn hãy cho biết 4 vai trò chính của hệ điều hành là gì?",
        "ans": "\n- Quản lý tài nguyên\n- Cung cấp máy tính ảo\n- Điều phối\n- Bảo vệ hệ thống"
      },
      {
        "id": 13,
        "q": "Bạn hãy cho biết 5 bước trong quy trình xử lý ngắt?",
        "ans": "\n- Nhận yêu cầu ngắt\n- Lưu ngữ cảnh\n- Tra bảng vector ngắt tìm trình phục vụ ngắt\n- Thực thi trình phục vụ ngắt\n- Khôi phục ngữ cảnh"
      },
      {
        "id": 14,
        "q": "Dựa vào nguồn ngắt, bạn hãy cho biết ngắt được chia thành hai loại nào?",
        "ans": "\n- Ngắt cứng\n- Ngắt mềm"
      },
      {
        "id": 15,
        "q": "B ạn hãy cho bi ết đi ểm khác nhau l ớn nh ất gi ữa Maskable Interrupt và Non - Maskable Interrupt?",
        "ans": "\n- Maskable Interrupt có thể tạm thời vô hiệu hóa bởi CPU bằng lệnh CLI\n- Non-Maskable Interrupt không thể vô hiệu hóa bởi CPU"
      },
      {
        "id": 16,
        "q": "Bạn hãy phân biệt giữa chương trình và tiến trình?",
        "ans": "\n- Chương trình là m ột tập hợp lệnh được lưu tr ữ trên bộ nhớ, trạng thái tĩnh, chưa\nchạy.\n- Tiến trình là m ột chương trình đang đư ợc thực thi b ởi hệ điều hành, ở trạng thái\nđộng, có tài nguyên riêng."
      },
      {
        "id": 17,
        "q": "Trong Unix/Linux, khi g ọi lời gọi hệ thống fork(), tiến trình cha nh ận giá trị trả về là gì?",
        "ans": "PID của tiến trình con"
      },
      {
        "id": 18,
        "q": "Trong Unix/Linux, khi g ọi lời gọi hệ thống fork(), tiến trình con nhận giá trị trả về là gì?",
        "ans": "0"
      },
      {
        "id": 19,
        "q": "Trong Unix/Linux, khi g ọi lời gọi hệ thống fork(), nếu tạo tiến trình thất bại thì giá trị trả về là gì?",
        "ans": "-1"
      },
      {
        "id": 20,
        "q": "Bạn hãy cho biết lời gọi hệ thống dùng để tạo tiến trình mới trong Window là gì?",
        "ans": "CreateProcess()"
      },
      {
        "id": 22,
        "q": "Trong m ột Process đa lu ồng, bạn hãy cho bi ết các Thread chia s ẻ những thành phần nào với nhau?",
        "ans": "\n- Code (Text)\n- Data\n- Heap"
      },
      {
        "id": 23,
        "q": "Bạn hãy liệt kê 5 trạng thái của tiến trình?",
        "ans": "\n- New\n- Ready\n- Running\n- Waiting\n- Terminated"
      },
      {
        "id": 24,
        "q": "Khi điều phối CPU, nếu Time Quantum của thuật toán Round Robin quá l ớn thì điều gì sẽ xảy ra?",
        "ans": "Thuật toán Round Robin sẽ trở thành thuật toán FCFS"
      },
      {
        "id": 25,
        "q": "Bạn hãy liệt kê 4 điều kiện để xảy ra bế tắc (Deadlock)?",
        "ans": "\n- Loại trừ tương hỗ (Mutual Exclusion)\n- Giữ và chờ (Hold and Wait)\n- Không chiếm đoạt (No Preemption)\n- Chờ đợi vòng tròn (Circular Wait)"
      },
      {
        "id": 26,
        "q": "Bạn hãy cho biết 4 chiến lược xử lý bế tắc (Deadlock)?",
        "ans": "\n- Ngăn chặn bế tắc (Prevention)\n- Tránh bế tắc (Avoidance)\n- Phát hiện và xử lý (Detection & Recovery)\n- Phớt lờ (Ignore)"
      },
      {
        "id": 27,
        "q": "Bạn hãy liệt kê các thuật toán cấp phát thường dùng trong kỹ thuật phân vùng bộ nhớ?",
        "ans": "\n- First Fit\n- Best Fit\n- Worst Fit\n- Next Fit"
      },
      {
        "id": 28,
        "q": "Vì sao trong kỹ thuật phân trang, kích thước trang thường là lũy thừa của 2?",
        "ans": "Vì đ ịa chỉ bộ nhớ được biểu diễn ở dạng nhị phân, kích thư ớc trang là lũy th ừa\ncủa 2 giúp tách s ố hiệu trang và đ ộ dời trong trang b ằng các bit m ột cách đơn gi ản và\nnhanh chóng."
      },
      {
        "id": 29,
        "q": "Vì sao khi cài hệ điều hành 32 bit, kích thước bộ nhớ tối đa nhận được chỉ khoảng 4GB dù RAM thực tế có thể lớn hơn nhiều?",
        "ans": "Vì hệ điều hành 32 bit chỉ có thể đánh địa chỉ tối đa 2³² byte, tương đương khoảng\n4 GB."
      },
      {
        "id": 30,
        "q": "Bạn hãy cho bi ết công thức tính thời gian truy c ập bộ nhớ hiệu dụng khi có l ỗi trang?",
        "ans": "\nEAT = (1 - p) × MA + p × pF\nTrong đó:\n- p: tỷ lệ lỗi trang\n- MA: thời gian truy cập bộ nhớ bình thường\n- pF: thời gian xử lý lỗi trang"
      },
      {
        "id": 31,
        "q": "Bạn hãy liệt kê các loại lỗi trang (Page Fault)?",
        "ans": "\n- Lỗi nhẹ (Minor fault)\n- Lỗi nặng (Major fault)\n- Lỗi không hợp lệ (Invalid fault)"
      },
      {
        "id": 32,
        "q": "Bạn hãy cho biết Thrashing là gì trong quản lý bộ nhớ?",
        "ans": "Thrashing là hiện tượng hệ thống dành quá nhiều thời gian để hoán đổi trang giữa\nRAM và bộ nhớ phụ, khiến thời gian xử lý thực tế bị giảm mạnh."
      },
      {
        "id": 33,
        "q": "Bạn hãy liệt kê 4 kiểu cấu trúc thư mục cơ bản?",
        "ans": "\n- Đơn cấp (Single-level)\n- Hai cấp (Two-level)\n- Dạng cây (Tree-structured)\n- Dạng đồ thị không chu trình (Acyclic graph)"
      },
      {
        "id": 34,
        "q": "Bạn hãy cho biết hệ điều hành có những kiểu quản lý không gian trống nào?",
        "ans": "\n- Bản đồ bit (Bit map)\n- Danh sách liên kết (Linked List)"
      },
      {
        "id": 35,
        "q": "Một hệ thống tệp sử dụng phương pháp cấp phát chỉ mục (index), biết mỗi block có kích thước là 4KB và kích thư ớc con trỏ là 4Byte. Hãy cho bi ết kích thước tối đa của một tệp trong hệ thống này là bao nhiêu?",
        "ans": "4MB"
      },
      {
        "id": 36,
        "q": "Bạn hãy liệt kê 3 phương pháp truyền dữ liệu I/O cơ bản?",
        "ans": "\n- PIO\n- Interrupt-driven I/O\n- DMA"
      },
      {
        "id": 36,
        "q": "Hãy liệt kê các thành phần chính của Hệ điều hành?",
        "ans": "\n- Kernel\n- Shell\n- Các lớp quản lý: quản lý tiến trình, bộ nhớ, tập tin, thiết bị I/O\n- Giao diện người dùng"
      },
      {
        "id": 37,
        "q": "Hệ thống có không gian đ ịa chỉ logic 16-bit, kích thước trang 4KB. Bảng trang: PTE[0] -> f = 3, PTE[1] -> f = 5, PTE[2] -> f = 1, PTE[3] -> f = 4. Hãy tìm địa chỉ vật lý của địa chỉ logic 0x0A53?",
        "ans": "\n- Địa chỉ logic: 0x0A53. Page size 4KB -> d 12 bit.\n- Page number = 0x00\n- Offset = 0x0A53\n- PTE[0] → frame = 3\n- Địa chỉ vật lý = 0x03 + 0x0A53 = 0x3A53"
      },
      {
        "id": 38,
        "q": "Hệ thống sử dụng phân đo ạn. Một tiến trình có đ ịa chỉ logic 16-bit là 0x1500. Bảng đoạn được cho như bên dưới. Biết Offset (d) là 12 bit. Hãy kiểm tra tính hợp lệ của địa chỉ logic trên. nếu hợp lệ, hãy tính địa chỉ vật lý. Segment # Base Limit 0 0x1000 0x0800 1 0x2000 0x0600 2 0x3000 0x1000 3 0x4000 0x0A00",
        "ans": "\n- Địa chỉ logic: 0x1500\n- Offset 12 bit ⇒ Segment = 0x01, Offset = 0x500\n- Segment 1: Base = 0x2000, Limit = 0x0600\n- 0x500 < 0x600 ⇒ hợp lệ\n- Địa chỉ vật lý = 0x2000 + 0x500 = 0x2500"
      },
      {
        "id": 39,
        "q": "Bạn hãy liệt kê các tiêu chí để đánh giá thuật toán lập lịch CPU?",
        "ans": "\n- Theo hướng người dùng: thời gian đáp ứng, thời gian chờ, thời gian lưu lại hệ thống\n- Theo hướng hệ thống: mức sử dụng CPU, thông lượng, công bằng, tránh starvation"
      },
      {
        "id": 40,
        "q": "Hãy phân biệt Hard Link và Symbolic Link (Soft Link)?",
        "ans": "\n- Hard Link: cùng inode với file gốc, xóa file gốc vẫn dùng được, không liên kết qua\nphân vùng.\n- Symbolic Link: tr ỏ đến đường dẫn, inode khác, xóa file g ốc thì link h ỏng, có th ể\nliên kết qua phân vùng."
      },
      {
        "id": 41,
        "q": "Một hệ thống có hittime là 1ns, Hit Ratio là 95%, Miss Penalty là 60ns. B ạn hãy tính thời gian truy cập bộ nhớ trung bình (AMAT)?",
        "ans": "\nAMAT = Hit Time + Miss Rate x Miss Penalty\n= 1 + (1 – 95%) x 60 = 4ns"
      }
    ],
    "essay": [
      {
        "id": 1,
        "title": "Bài 1",
        "body": "Cho 05 tiến trình như bảng dưới đây:\nTiến\ntrình\nArrival Time\n(AT)\nBurst Time\n(BT)\nP1 0 8\nP2 2 5\nP3 4 3\nP4 8 1\nP5 13 4\nLập lịch theo thuật toán Shortest Remaining Time First (SRTF). Hãy tính:\n- Xác định lịch trình chạy của các tiến trình\n- Vẽ biểu đồ Gantt\n- Xác định thời điểm kết thúc, TAT, WT của từng tiến trình\n- Tính:\no AVG WT\no AVG TAT\n- Nhận xét ưu nhược điểm của thuật toán SRTF\nGiải:\n- Lịch trình:\nThời điểm Tiến trình chạy Tiến trình trong hàng đợi\n0 P1 Rỗng\n2 P2 P1(6)\n4 P2 P1(6), P3(3)\n7 P3 P1(6)\n8 P4 P1(6), P3(2)\n9 P3 P1(6)\n11 P1 Rỗng\n13 P1 P5(4)\n17 P5 Rỗng\n21 Kết thúc Rỗng\n- Biểu đồ Gantt:\n0     2     7     8     9   11    17    21\n| P1 | P2 | P3 | P4 | P3 | P1 | P5 |\n-  Bảng kết quả:\nTiến trình AT BT CT TAT WT\nP1 0 8 17 17 9\nP2 2 5 7 5 0\nP3 4 3 11 7 4\nP4 8 1 9 1 0\nP5 13 4 21 8 4\n- Tính:\nAvg TAT = (17 + 5 + 7 + 1 + 8) / 5 = 7.6\nAvg WT = (9 + 0 + 4 + 0 + 4) /5 = 3.4\n- Nhận xét ưu nhược điểm của SRTF:\no Ưu điểm:\nTối ưu hóa Avg TAT và Avg WT\nThích hợp cho các hệ thống xử lý theo lô (batch system).\no Nhược điểm:\nDễ gây Starvation (chờ vô hạn).\nPhức tạp. Khó ước lượng Remain Time"
      },
      {
        "id": 2,
        "title": "Bài 2",
        "body": "Cho 4 tiến trình\nTiến trình AT BT Priority\nP1 0 8 2\nP2 1 4 1\nP3 2 9 3\nP4 3 5 2\nLập lịch theo thuật toán Priority Preemptive với Priority nhỏ hơn được ưu tiên hơn. Priority\nbằng nhau ưu tiên tiến trình đến trước. Hãy:\n- Xác định lịch trình chạy của các tiến trình\n- Vẻ biểu đồ Gantt\n- Xác định thời điểm kết thúc, TAT, WT của từng tiến trình\n- Tính:\no AVG WT\no AVG TAT\n- Nhận xét ưu nhược điểm của thuật toán Priority Preemptive\nGiải:\n- Lịch trình:\nThời điểm Tiến trình chạy Tiến trình trong hàng đợi\n0 P1 Rỗng\n1 P2 P1(7)\n2 P2 P1(7), P3(9)\n3 P2 P1(7), P4(5), P3(9)\n5 P1 P4(5), P3(9)\n12 P4 P3(9)\nThời điểm Tiến trình chạy Tiến trình trong hàng đợi\n17 P3 Rỗng\n26 Kết thúc Rỗng\n- Biểu đồ GANTT:\n0    1     5    12   17    26\n| P1 | P2 | P1 | P4 | P3 |\n- Bảng kết quả:\nTiến trình AT BT CT TAT WT\nP1 0 8 12 12 4\nP2 1 4 5 4 0\nP3 2 9 26 24 15\nP4 3 5 17 14 9\n- Tính Avg TAT và Avg WT:\no Avg TAT = (12 + 4 + 24 + 14) / 4 = 13.5\no Avg WT = (4 + 0 + 15 + 9) / 4 = 7\n- Nhận xét:\nƯu điểm:\no Giảm thời gian chờ cho tiến trình có mức ưu tiên cao.\no Phù hợp với hệ thống cần xử lý nhanh các tác vụ quan trọng.\nNhược điểm:\no Tiến trình ưu tiên thấp có thể chờ lâu.\no Dễ gây starvation.\no Tốn chi phí chuyển ngữ cảnh."
      },
      {
        "id": 3,
        "title": "Bài 3",
        "body": "Cho 4 tiến trình:\nTiến trình Arrival Time (AT) Burst Time (BT)\nP1 0 8\nP2 4 5\nP3 8 6\nP4 10 3\n- Lập lịch theo thuật toán Round Robin với time quantum là 4. Hãy:\n- Xác định lịch trình chạy của các tiến trình\n- Vẻ biểu đồ Gantt\n- Xác định thời điểm kết thúc, TAT, WT của từng tiến trình\n- Tính:\no AVG WT\no AVG TAT\n- Nhận xét ưu nhược điểm của thuật toán Round Robin.\nChú ý: Sự kiện bên trong (Ngắt) được ưu tiên hơn sự kiện bên ngoài (Đến)\nGiải:\n- Lịch trình:\nThời điểm Tiến trình chạy Tiến trình trong hàng đợi\n0 P1 Rỗng\n4 P1 P2(5)\n8 P2 P3(6)\n10 P2 P3(6), P4(3)\n12 P3 P4(3), P2(1)\n16 P4 P2(1), P3(2)\n19 P2 P3(2)\n20 P3 Rỗng\n22 Kết thúc Rỗng\n- Biểu đồ GANTT:\n0     8     12    16    19    20    22\n| P1  | P2  | P3  | P4  | P2  | P3  |\n- Bảng kết quả:\nTiến trình AT BT CT TAT WT\nP1 0 8 8 8 0\nP2 4 5 20 16 11\nP3 8 6 22 14 8\nP4 10 3 19 9 6\n-  Tính Avg TAT và Avg WT:\no AVG TAT = (8 + 16 + 14 + 9) / 4 = 47 / 4 = 11.75\no AVG WT = (0 + 11 + 8 + 6) / 4 = 25 / 4 = 6.25\n- Nhận xét:\no Ưu điểm:\nCông bằng, đơn giản, dễ cài đặt. Phù hợp với hệ thống đa nhiệm, chia sẻ thời gian.\no Nhược điểm:\nHiệu suất phụ thuộc vào time quantum. Không t ối ưu Avg TAT và Avg WT. Có\nthể tốn chi phí chuyển ngữ cảnh."
      },
      {
        "id": 4,
        "title": "Bài 4",
        "body": "Tại thời điểm xem xét, h ệ điều hành có 5 process và 3 loại tài nguyên  R1, R2, R3  như\nbảng dưới đây:\nProcess\nMAX Allocation Available\nR1 R2 R3 R1 R2 R3 R1 R2 R3\nP0 5 3 4 2 1 1 3 2 1\nP1 5 3 2 2 1 1\nP2 6 4 4 3 1 2\nP3 7 5 5 3 2 2\nP4 8 4 5 2 1 2\nAvailable ban đầu: Available = (3, 2, 1)\nYêu cầu:\na. Tính ma trận Need.\nb. Kiểm tra hệ thống có an toàn không bằng giải thuật Banker.\nc. Tìm chuỗi an toàn.\nd. Nếu P2 yêu cầu thêm tài nguyên (1, 0, 1), yêu cầu này có được đáp ứng ngay không?\nGiải:\na. Tính ma trận Need\nMa trận Need[i] = Max[i] – Allocation[i]\nProcess\nNeed\nR1 R2 R3\nP0 3 2 3\nP1 3 2 1\nP2 3 3 2\nP3 4 3 3\nP4 6 3 3\nb. Kiểm tra hệ thống an toàn\nLượt 1\nBước 1:\nWork = Available = (3, 2, 1)\nBước 2: Kiểm tra Need[i] <= Work\nNeed[0] = (3, 2, 3) > Work = (3, 2, 1): không chạy\nNeed[1] = (3, 2, 1) <= Work = (3, 2, 1): OK\nBước 3:\nWork = Work + Allocation[1]\n= (3, 2, 1) + (2, 1, 1)\n= (5, 3, 2)\nBước 4:\nFinish[1] = true\nTiến trình chạy được: P1\nLượt 2\nBước 2: Kiểm tra Need[i] <= Work\nWork = (5, 3, 2)\nNeed[0] = (3, 2, 3) > Work = (5, 3, 2): không chạy\nNeed[2] = (3, 3, 2) <= Work = (5, 3, 2): OK\nBước 3:\nWork = Work + Allocation[2]\n= (5, 3, 2) + (3, 1, 2)\n= (8, 4, 4)\nBước 4:\nFinish[2] = true\nTiến trình chạy được: P2\nLượt 3\nBước 2: Kiểm tra Need[i] <= Work\nWork = (8, 4, 4)\nNeed[0] = (3, 2, 3) <= Work = (8, 4, 4): OK\nBước 3:\nWork = Work + Allocation[0]\n= (8, 4, 4) + (2, 1, 1)\n= (10, 5, 5)\nBước 4:\nFinish[0] = true\nTiến trình chạy được: P0\nLượt 4\nBước 2: Kiểm tra Need[i] <= Work\nWork = (10, 5, 5)\nNeed[3] = (4, 3, 3) <= Work = (10, 5, 5): OK\nBước 3:\nWork = Work + Allocation[3]\n= (10, 5, 5) + (3, 2, 2)\n= (13, 7, 7)\nBước 4:\nFinish[3] = true\nTiến trình chạy được: P3\nLượt 5\nBước 2: Kiểm tra Need[i] <= Work\nWork = (13, 7, 7)\nNeed[4] = (6, 3, 3) <= Work = (13, 7, 7): OK\nBước 3:\nWork = Work + Allocation[4]\n= (13, 7, 7) + (2, 1, 2)\n= (15, 8, 9)\nBước 4:\nFinish[4] = true\nTiến trình chạy được: P4\nKết luận câu b\nSau 5 lượt, ta có:\nFinish[0] = true\nFinish[1] = true\nFinish[2] = true\nFinish[3] = true\nFinish[4] = true\nVậy hệ thống ở trạng thái an toàn.\nc. Chuỗi an toàn\nChuỗi an toàn tìm được là:\n<P1, P2, P0, P3, P4>\nd. Nếu P2 yêu cầu thêm tài nguyên (1, 0, 1)\nRequest của P2:\nRequest[2] = (1, 0, 1)\nNeed hiện tại của P2:\nNeed[2] = (3, 3, 2)\nAvailable hiện tại:\nAvailable = (3, 2, 1)\nBước 1: Kiểm tra Request[2] <= Need[2]\nRequest[2] = (1, 0, 1)\nNeed[2]    = (3, 3, 2)\nVì:\n(1, 0, 1) <= (3, 3, 2)\nnên yêu cầu không vượt quá nhu cầu còn lại của P2.\nĐiều kiện 1 thỏa mãn.\nBước 2: Kiểm tra Request[2] <= Available\nRequest[2] = (1, 0, 1)\nAvailable  = (3, 2, 1)\nVì:\n(1, 0, 1) <= (3, 2, 1)\nnên hệ thống đủ tài nguyên hiện có để tạm cấp phát.\nĐiều kiện 2 thỏa mãn.\nBước 3: Tạm cấp phát cho P2\nAvailable mới:\nAvailable = Available - Request[2]\n= (3, 2, 1) - (1, 0, 1)\n= (2, 2, 0)\nAllocation mới của P2:\nAllocation[2] = Allocation[2] + Request[2]\n= (3, 1, 2) + (1, 0, 1)\n= (4, 1, 3)\nNeed mới của P2:\nNeed[2] = Need[2] - Request[2]\n= (3, 3, 2) - (1, 0, 1)\n= (2, 3, 1)\nKiểm tra an toàn sau khi tạm cấp phát\nBan đầu:\nWork = Available = (2, 2, 0)\nLượt 1\nBước 2: Kiểm tra Need[i] <= Work\nNeed[0] = (3, 2, 3) > Work = (2, 2, 0): không chạy\nNeed[1] = (3, 2, 1) > Work = (2, 2, 0): không chạy\nNeed[2] = (2, 3, 1) > Work = (2, 2, 0): không chạy\nNeed[3] = (4, 3, 3) > Work = (2, 2, 0): không chạy\nNeed[4] = (6, 3, 3) > Work = (2, 2, 0): không chạy\nKhông có tiến trình nào có thể chạy được.\nVì không tìm đư ợc tiến trình nào th ỏa mãn Need[i] <= Work, h ệ thống rơi vào tr ạng\nthái không an toàn.\nKết luận:\nYêu cầu của P2 là Request[2] = (1, 0, 1)  mặc dù thỏa mãn Request[2] <= Need[2] và\nRequest[2] <= Available nhưng sau khi tạm cấp phát, hệ thống không còn an toàn. Vì vậy,\nyêu cầu của P2 không được đáp ứng ngay"
      },
      {
        "id": 5,
        "title": "Bài 5",
        "body": "Cho thuật toán thay thế trang FIFO. Tại thời điểm t0, hệ thống có 3 khung trang trống F0,\nF1, F2.\nDãy tham chiếu trang là:\n6, 2, 3, 1, 2, 4, 2, 5, 3, 2, 5, 1, 2, 3, 4\nYêu cầu:\n- Dùng thuật toán FIFO để mô phỏng quá trình quản lý khung trang.\n- Vẽ bảng trạng thái khung F0, F1, F2 theo thời gian.\n- Đánh dấu các lần page fault và page hit.\n- Tính tổng số page fault, page hit, hit ratio và page fault rate.\nGiải:\nDãy tham chiếu 6 2 3 1 2 4 2 5 3 2 5 1 2 3 4\nF0 6 6 6 1 1 1 1 5 5 5 5 5 2 2 2\nF1 x 2 2 2 2 4 4 4 3 3 3 3 3 3 4\nF2 x x 3 3 3 3 2 2 2 2 2 1 1 1 1\nTrang bị thay thế    6  2 3 1 4   2 5  3\nLỗi trang * * * *  * * * *   * *  *\nHit     H     H H   H\nKết quả:\n- Page Hit: 4\n- Page Fault: 11\n- Hit ratio: 4 / 15 = 26.67%\n- Page Fault rate: 11 / 15 = 73.33%"
      },
      {
        "id": 6,
        "title": "Bài 6",
        "body": "Cho thuật toán thay thế trang LRU, tại thời điểm t0, hệ thống có 3 khung trang tr ống F0,\nF1, F2.\nDãy tham chiếu trang là:\n6, 2, 3, 1, 2, 4, 2, 5, 3, 2, 5, 1, 2, 3, 4\nYêu cầu:\n- Dùng thuật toán LRU để mô phỏng quá trình quản lý khung trang.\n- Vẽ bảng trạng thái khung F0, F1, F2 theo thời gian.\n- Đánh dấu các lần page fault và page hit.\n- Tính tổng số page fault, page hit, hit ratio và page fault rate.\nGiải:\nDãy tham chiếu 6 2 3 1 2 4 2 5 3 2 5 1 2 3 4\nF0 6 6 6 1 1 1 1 5 5 5 5 5 5 3 3\nF1 x 2 2 2 2 2 2 2 2 2 2 2 2 2 2\nF2 x x 3 3 3 4 4 4 3 3 3 1 1 1 4\nTrang bị thay thế    6  3  1 4   3  5 1\nLỗi trang * * * *  *  * *   *  * *\nHit     H  H   H H  H\nKết quả\n- Page Hit: 5\n- Page Fault: 10\n- Hit ratio: 5 / 15 = 33.33%\n- Page Fault rate: 10 / 15 = 66.67%"
      },
      {
        "id": 7,
        "title": "Bài 7",
        "body": "Cho thuật toán thay th ế trang OPT, tại thời điểm t0, hệ thống có 3 khung trang tr ống F0,\nF1, F2.\nDãy tham chiếu trang là:\n6, 2, 3, 1, 2, 4, 2, 5, 3, 2, 5, 1, 2, 3, 4\nYêu cầu:\n- Dùng thuật toán OPT để mô phỏng quá trình quản lý khung trang.\n- Vẽ bảng trạng thái khung F0, F1, F2 theo thời gian.\n- Đánh dấu các lần page fault và page hit.\n- Tính tổng số page fault, page hit, hit ratio và page fault rate.\nGiải:\nDãy trang 6 2 3 1 2 4 2 5 3 2 5 1 2 3 4\nF0 6 6 6 1 1 4 4 5 5 5 5 1 1 1 4\nF1 x 2 2 2 2 2 2 2 2 2 2 2 2 2 2\nF2 x x 3 3 3 3 3 3 3 3 3 3 3 3 3\nTrang bị thay thế    6  1  4    5   1\nLỗi trang * * * *  *  *    *   *\nHit     H  H  H H H  H H\nKết quả\n- Page Hit: 7\n- Page Fault: 8\n- Hit ratio: 7 / 15 = 46.67%\n- Page Fault rate: 8 / 15 = 53.33%"
      },
      {
        "id": 8,
        "title": "Bài 8",
        "body": "Liên quan đến cấp phát bộ nhớ liên tục, sinh viên hãy trả lời các câu hỏi sau:\na. Trình bày nguyên lý hoạt động của thuật toán First-fit và Best-fit.\nb. Áp dụng hai thuật toán First-fit và Best-fit để cấp phát bộ nhớ cho các tiến trình sau. Các\nphân mảnh bộ nhớ trống theo thứ tự:\n390KB, 180KB, 610KB, 680KB, 650KB\nCác tiến trình yêu cầu cấp phát theo thứ tự:\nP1 = 210KB\nP2 = 490KB\nP3 = 430KB\nP4 = 470KB\nP5 = 140KB\nP6 = 230KB\nc. So sánh kết quả của First-fit và Best-fit về:\n- Số lượng tiến trình được cấp phát\n- Tiến trình nào không được cấp phát\n- Khả năng gây ra phân mảnh ngoài\nGiải:\na. Nguyên lý hoạt động\nFirst-fit\nThuật toán First-fit duyệt các vùng nhớ trống từ đầu danh sách. Gặp vùng nhớ đầu tiên đủ\nlớn cho tiến trình thì cấp phát ngay.\nBest-fit\nThuật toán Best-fit tìm toàn bộ danh sách vùng nhớ trống, chọn vùng nhớ nhỏ nhất nhưng\nvẫn đủ chứa tiến trình.\nb. Cấp phát theo First-fit\nBộ nhớ trống ban đầu:\nVùng nhớ B1 B2 B3 B4 B5\nKích thước 390KB 180KB 610KB 680KB 650KB\nBảng cấp phát First-fit\nTiến trình Kích thước Vùng được cấp phát Phần còn dư\nP1 210KB B1 = 390KB 180KB\nP2 490KB B3 = 610KB 120KB\nP3 430KB B4 = 680KB 250KB\nP4 470KB B5 = 650KB 180KB\nP5 140KB Phần dư B1 = 180KB 40KB\nP6 230KB Phần dư B4 = 250KB 20KB\nTrạng thái bộ nhớ còn trống sau First-fit\n40KB, 180KB, 120KB, 20KB, 180KB\nKết quả First-fit\nTiến trình Kết quả\nP1 Được cấp phát\nP2 Được cấp phát\nP3 Được cấp phát\nP4 Được cấp phát\nP5 Được cấp phát\nP6 Được cấp phát\nSố tiến trình được cấp phát: 6/6\nc. Cấp phát theo Best-fit\nBộ nhớ trống ban đầu:\nVùng nhớ B1 B2 B3 B4 B5\nKích thước 390KB 180KB 610KB 680KB 650KB\nBảng cấp phát Best-fit\nTiến trình Kích thước Vùng được cấp phát Phần còn dư\nP1 210KB B1 = 390KB 180KB\nP2 490KB B3 = 610KB 120KB\nP3 430KB B5 = 650KB 220KB\nP4 470KB B4 = 680KB 210KB\nP5 140KB Phần dư B1 = 180KB 40KB\nP6 230KB Không cấp phát được —\nTrạng thái bộ nhớ còn trống sau Best-fit\n40KB, 180KB, 120KB, 210KB, 220KB\nTổng bộ nhớ trống còn lại là:\n40 + 180 + 120 + 210 + 220 = 770KB\nNhưng tiến trình P6 = 230KB không đư ợc cấp phát vì không có vùng nh ớ liên tục nào đủ\n230KB.\nKết quả Best-fit\nTiến trình Kết quả\nP1 Được cấp phát\nP2 Được cấp phát\nP3 Được cấp phát\nP4 Được cấp phát\nP5 Được cấp phát\nP6 Không được cấp phát\nSố tiến trình được cấp phát: 5/6\nd. So sánh First-fit và Best-fit\nTiêu chí First-fit Best-fit\nSố tiến trình được cấp phát 6/6 5/6\nTiến trình không được cấp phát Không có P6\nTổng bộ nhớ trống còn lại 540KB 770KB\nVùng trống lớn nhất còn lại 180KB 220KB\nCó phân mảnh ngoài rõ ràng không?\nCó, nhưng không làm\ntiến trình bị từ chối\nCó, làm P6 không cấp phát\nđược\nNhận xét\nTrong bài này, First-fit tốt hơn Best-fit vì cấp phát được toàn bộ 6 tiến trình."
      },
      {
        "id": 9,
        "title": "Bài 9",
        "body": "Một hệ thống sử dụng cơ chế phân trang. Địa chỉ logic dài 16 bit. Kích thước mỗi trang là\n4KB. Bảng trang của một tiến trình như sau:\nPage Frame\n0x0 0x5\n0x1 0x2\n0x2 0x8\n0x3 0x1\nHãy tìm địa chỉ vật lý của địa chỉ logic 0x28F0.\nGiải:\nBước 1: Xác định số bit offset\n4KB = 4096 byte = 212 byte\n Offset = 12 bit\nĐịa chỉ logic dài 16 bit nên:\nPage number = 16 - 12 = 4 bit\nBước 2: Tách địa chỉ logic\nĐịa chỉ logic: 0x28F0\nVì page number 4 bit và offset 12 bit. Địa chỉ logic 0x28F0 được tách thành:\n- Page number = 0x2\n- Offset = 0x8F0\nBước 3: Tra bảng trang\nPage 0x2 → Frame 0x8\nBước 4: Tính địa chỉ vật lý\nĐịa chỉ vật lý được tạo bằng cách ghép Frame với Offset:\nFrame = 0x8\nOffset = 0x8F0\nĐịa chỉ vật lý = 0x88F0\nKết quả\nĐịa chỉ logic 0x28F0 → Địa chỉ vật lý 0x88F0"
      },
      {
        "id": 10,
        "title": "Bài 10",
        "body": "Một hệ thống sử dụng cơ chế phân đoạn. Địa chỉ logic dài 16 bit. Trong đó offset chi ếm\n12 bit thấp. Bảng đoạn của một tiến trình như sau:\nSegment Base Limit\n0x0 0x1000 0x0800\n0x1 0x3000 0x0500\n0x2 0x5000 0x0B00\n0x3 0x7000 0x0300\nHãy tìm địa chỉ vật lý của địa chỉ logic: 0x2A40\nGiải:\nBước 1: Tách địa chỉ logic\nĐịa chỉ logic:\n0x2A40\nVì Offset chiếm 12 bit thấp, ta có:\n- Segment = 0x2\n- Offset  = 0xA40\nBước 2: Tra bảng phân đoạn\nVới:\nSegment = 0x2\nTra bảng:\nBase  = 0x5000\nLimit = 0x0B00\nBước 3: Kiểm tra offset có hợp lệ không\nĐiều kiện hợp lệ:\nOffset < Limit\nThay số:\n0xA40 < 0x0B00\nĐiều kiện đúng, nên địa chỉ logic hợp lệ.\nBước 4: Tính địa chỉ vật lý\nCông thức:\nĐịa chỉ vật lý = Base + Offset\nThay số:\nĐịa chỉ vật lý = 0x5000 + 0xA40\n= 0x5A40\nKết quả\nĐịa chỉ logic 0x2A40 → Địa chỉ vật lý 0x5A40"
      },
      {
        "id": 11,
        "title": "Bài 11",
        "body": "Hệ thống dùng địa chỉ logic 16 bit, kích thư ớc trang 2 KiB. Các khung tr ống theo thứ tự\ncấp phát là 1, 3, 6, 9, 12, 15, 18, 22, 26. Ba tiến trình lần lượt yêu cầu bộ nhớ gồm P1 (5.100\nbyte), P2 (7.200 byte) và P3 (4.900 byte). Mỗi tiến trình chỉ được cấp phát khi có đủ khung.\na. Nêu nguyên lý phân trang và vai trò của bảng trang.\nb. Tính số trang mỗi tiến trình cần và lập bảng trang cho các tiến trình được cấp phát.\nc. Đổi địa chỉ logic 0x115A của P1 và 0x0A34 của P2 sang địa chỉ vật lý.\nd. Tính tổng phân mảnh nội và bộ nhớ còn trống. So sánh với cấp phát liên tục.\nGiải:\na. Bộ nhớ logic được chia thành các trang, b ộ nhớ vật lý được chia thành các khung cùng\nkích thước. Bảng trang ánh xạ số trang sang số khung. Khi dịch địa chỉ, độ lệch trong trang\ngiữ nguyên.\nb. Chia dung lượng yêu cầu cho 2.048 byte rồi làm tròn lên. Đánh số trang từ 0.\n- Số trang dùng cho P1 = 5100 / 2048 = 2.49 -> 3 trang\n- Số trang dùng cho P2 = 7200 / 2048 = 3.52 -> 4 trang\n- Số trang dùng cho P3 = 4900 / 2048 = 2.39 -> 3 trang\nBảng cấp phát:\nTiến trình Page Frame\nP1\n0 1\n1 3\n2 6\nP2\n0 9\n1 12\n2 15\n3 18\nP3 Cấp phát thất bại vì còn 2 khung\nc. Kích thước trang S = 2 KiB = 2048 = 0x800 byte.\n— P1: Địa chỉ logic 0x115A = 4442\n+ Tìm p: p = 4442 div 2048 = 2\n+ Tìm d: d = 4442 mod 2048 = 346\n+ Tra bảng trang P1: page 2 → frame 6 => f = 6.\n+ Tính địa chỉ vật lý = f x S + d = 6 x 2048 + 346 = 12634 = 0x315A\n— P2: Địa chỉ logic 0x0A34 = 2612\n+ Tìm p: p = 2612 div 2048 = 1\n+ Tìm d: d = 2612 mod 2048 = 564\n+ Tra bảng trang P1: page 1 → frame 12 => f = 12.\n+ Tính địa chỉ vật lý = f x S + d = 12 x 2048 + 564 = 25140 = 0x6234 d. Phân mảnh trong\nlà (6.144 - 5.100) + (8.192 - 7.200) =  2.036 byte. Hai khung 22 và 26 còn trống, tổng cộng\n4.096 byte. Phân trang loại bỏ phân mảnh ngoài vì các khung cấp cho một tiến trình có thể\nnằm rời nhau. Phần dư trong trang cuối vẫn gây phân mảnh trong."
      }
    ]
  },
  "cs376": {
    "mcqs": [
      {
        "id": 1,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "The three concepts that form what is often referred to as the CIA triad are ________. These three concepts embody the fundamental security objectives for both data and for information and computing services.",
        "opts": [
          {
            "key": "A",
            "text": "confidentiality, integrity and availability"
          },
          {
            "key": "B",
            "text": "communication, integrity and authentication"
          },
          {
            "key": "C",
            "text": "confidentiality, integrity, access control"
          },
          {
            "key": "D",
            "text": "communication, information and authenticity"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 2,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "A loss of ________ is the unauthorized disclosure of information.",
        "opts": [
          {
            "key": "A",
            "text": "authenticity"
          },
          {
            "key": "B",
            "text": "confidentiality"
          },
          {
            "key": "C",
            "text": "reliability"
          },
          {
            "key": "D",
            "text": "integrity"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 3,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "________ is the protection of transmitted data from passive attacks.",
        "opts": [
          {
            "key": "A",
            "text": "Access control"
          },
          {
            "key": "B",
            "text": "Data control"
          },
          {
            "key": "C",
            "text": "Nonrepudiation"
          },
          {
            "key": "D",
            "text": "Confidentiality"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 4,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "The protection of the information that might be derived from the observation of traffic flows is ________.",
        "opts": [
          {
            "key": "A",
            "text": "connectionless confidentiality"
          },
          {
            "key": "B",
            "text": "connection confidentiality"
          },
          {
            "key": "C",
            "text": "traffic-flow confidentiality"
          },
          {
            "key": "D",
            "text": "selective-field confidentiality"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 5,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "Verifying that users are who they say they are and that each input arriving at the system came from a trusted source is ________.",
        "opts": [
          {
            "key": "A",
            "text": "authenticity"
          },
          {
            "key": "B",
            "text": "credibility"
          },
          {
            "key": "C",
            "text": "accountability"
          },
          {
            "key": "D",
            "text": "integrity"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 6,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "A(n) ________ service is one that protects a system to ensure its availability and addresses the security concerns raised by denial-of-service attacks.",
        "opts": [
          {
            "key": "A",
            "text": "replay"
          },
          {
            "key": "B",
            "text": "availability"
          },
          {
            "key": "C",
            "text": "masquerade"
          },
          {
            "key": "D",
            "text": "integrity"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 7,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "A(n) ________ is a potential for violation of security, which exists when there is a circumstance, capability, action, or event that could breach security and cause harm.",
        "opts": [
          {
            "key": "A",
            "text": "threat"
          },
          {
            "key": "B",
            "text": "attack"
          },
          {
            "key": "C",
            "text": "risk"
          },
          {
            "key": "D",
            "text": "attack vector"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 8,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "A ________ is any action that compromises the security of information owned by an organization.",
        "opts": [
          {
            "key": "A",
            "text": "security attack"
          },
          {
            "key": "B",
            "text": "security service"
          },
          {
            "key": "C",
            "text": "security alert"
          },
          {
            "key": "D",
            "text": "security mechanism"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 9,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "________ threats exploit service flaws in computers to inhibit use by legitimate users.",
        "opts": [
          {
            "key": "A",
            "text": "Information access"
          },
          {
            "key": "B",
            "text": "Reliability"
          },
          {
            "key": "C",
            "text": "Passive"
          },
          {
            "key": "D",
            "text": "Service"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 10,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "A ________ takes place when one entity pretends to be a different entity.",
        "opts": [
          {
            "key": "A",
            "text": "replay"
          },
          {
            "key": "B",
            "text": "masquerade"
          },
          {
            "key": "C",
            "text": "service denial"
          },
          {
            "key": "D",
            "text": "passive attack"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 11,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "The readable message or data that is fed into the algorithm as input is the ________.",
        "opts": [
          {
            "key": "A",
            "text": "ciphertext"
          },
          {
            "key": "B",
            "text": "exchange"
          },
          {
            "key": "C",
            "text": "plaintext"
          },
          {
            "key": "D",
            "text": "encryption"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 12,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "An original intelligible message fed into the algorithm as input is known as ________ while the coded message produced as output is called the ________.",
        "opts": [
          {
            "key": "A",
            "text": "decryption, encryption"
          },
          {
            "key": "B",
            "text": "plaintext, ciphertext"
          },
          {
            "key": "C",
            "text": "deciphering, enciphering"
          },
          {
            "key": "D",
            "text": "cipher, plaintext"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 13,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "Restoring the plaintext from the ciphertext is ________.",
        "opts": [
          {
            "key": "A",
            "text": "deciphering"
          },
          {
            "key": "B",
            "text": "transposition"
          },
          {
            "key": "C",
            "text": "steganography"
          },
          {
            "key": "D",
            "text": "encryption"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 14,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "The ________ takes the ciphertext and the secret key and produces the original plaintext. It is essentially the encryption algorithm run in reverse.",
        "opts": [
          {
            "key": "A",
            "text": "Voronoi algorithm"
          },
          {
            "key": "B",
            "text": "decryption algorithm"
          },
          {
            "key": "C",
            "text": "cryptanalysis"
          },
          {
            "key": "D",
            "text": "diagram algorithm"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 15,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "The plaintext is recovered from the ciphertext using the paired key and a ________.",
        "opts": [
          {
            "key": "A",
            "text": "digital signature"
          },
          {
            "key": "B",
            "text": "recovery encryption"
          },
          {
            "key": "C",
            "text": "decryption algorithm"
          },
          {
            "key": "D",
            "text": "encryption algorithm"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 16,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "If both sender and receiver use the same key, the system is referred to as:",
        "opts": [
          {
            "key": "A",
            "text": "public-key encryption"
          },
          {
            "key": "B",
            "text": "two-key"
          },
          {
            "key": "C",
            "text": "asymmetric"
          },
          {
            "key": "D",
            "text": "conventional encryption"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 17,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "The key used in symmetric encryption is referred to as a ________ key.",
        "opts": [
          {
            "key": "A",
            "text": "public"
          },
          {
            "key": "B",
            "text": "secret"
          },
          {
            "key": "C",
            "text": "private"
          },
          {
            "key": "D",
            "text": "decryption"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 18,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "________ techniques map plaintext elements (characters, bits) into ciphertext elements.",
        "opts": [
          {
            "key": "A",
            "text": "Transposition"
          },
          {
            "key": "B",
            "text": "Substitution"
          },
          {
            "key": "C",
            "text": "Traditional"
          },
          {
            "key": "D",
            "text": "Symmetric"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 19,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "________ is when each plaintext element or group of elements is uniquely replaced by a corresponding ciphertext element or group of elements.",
        "opts": [
          {
            "key": "A",
            "text": "Substitution"
          },
          {
            "key": "B",
            "text": "Diffusion"
          },
          {
            "key": "C",
            "text": "Streaming"
          },
          {
            "key": "D",
            "text": "Permutation"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 20,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "A technique referred to as a ________ is a mapping achieved by performing some sort of permutation on the plaintext letters.",
        "opts": [
          {
            "key": "A",
            "text": "transposition cipher"
          },
          {
            "key": "B",
            "text": "polyalphabetic cipher"
          },
          {
            "key": "C",
            "text": "Caesar cipher"
          },
          {
            "key": "D",
            "text": "monoalphabetic cipher"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 21,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "A sequence of plaintext elements is replaced by a ________ of that sequence which means that no elements are added, deleted or replaced in the sequence, but rather the order in which the elements appear in the sequence is changed.",
        "opts": [
          {
            "key": "A",
            "text": "permutation"
          },
          {
            "key": "B",
            "text": "diffusion"
          },
          {
            "key": "C",
            "text": "stream"
          },
          {
            "key": "D",
            "text": "substitution"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 22,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "A way to improve on the simple monoalphabetic technique is to use different monoalphabetic substitutions as one proceeds through the plaintext message. The general name for this approach is ________.",
        "opts": [
          {
            "key": "A",
            "text": "rail fence cipher"
          },
          {
            "key": "B",
            "text": "cryptanalysis"
          },
          {
            "key": "C",
            "text": "polyalphabetic substitution cipher"
          },
          {
            "key": "D",
            "text": "polyanalysis cipher"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 23,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "________ refer to common two-letter combinations in the English language.",
        "opts": [
          {
            "key": "A",
            "text": "Streaming"
          },
          {
            "key": "B",
            "text": "Transposition"
          },
          {
            "key": "C",
            "text": "Diagrams"
          },
          {
            "key": "D",
            "text": "Polyalphabetic cipher"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 24,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "The methods of ________ conceal the existence of the message in a graphic image.",
        "opts": [
          {
            "key": "A",
            "text": "steganography"
          },
          {
            "key": "B",
            "text": "decryptology"
          },
          {
            "key": "C",
            "text": "cryptology"
          },
          {
            "key": "D",
            "text": "cryptograph"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 25,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "Techniques used for deciphering a message without any knowledge of the enciphering details is ________.",
        "opts": [
          {
            "key": "A",
            "text": "blind deciphering"
          },
          {
            "key": "B",
            "text": "steganography"
          },
          {
            "key": "C",
            "text": "cryptanalysis"
          },
          {
            "key": "D",
            "text": "transposition"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 26,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "________ attacks exploit the characteristics of the algorithm to attempt to deduce a specific plaintext or to deduce the key being used.",
        "opts": [
          {
            "key": "A",
            "text": "Brute-force"
          },
          {
            "key": "B",
            "text": "Cryptanalytic"
          },
          {
            "key": "C",
            "text": "Block cipher"
          },
          {
            "key": "D",
            "text": "Transposition"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 27,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "A ________ attack involves trying every possible key until an intelligible translation of the ciphertext is obtained.",
        "opts": [
          {
            "key": "A",
            "text": "brute-force"
          },
          {
            "key": "B",
            "text": "Caesar attack"
          },
          {
            "key": "C",
            "text": "ciphertext only"
          },
          {
            "key": "D",
            "text": "chosen plaintext"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 28,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "The ________ attack is the easiest to defend against because the opponent has the least amount of information to work with.",
        "opts": [
          {
            "key": "A",
            "text": "ciphertext-only"
          },
          {
            "key": "B",
            "text": "chosen ciphertext"
          },
          {
            "key": "C",
            "text": "known plaintext"
          },
          {
            "key": "D",
            "text": "chosen plaintext"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 29,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "________ depend on the running time of the decryption algorithm.",
        "opts": [
          {
            "key": "A",
            "text": "Mathematical attacks"
          },
          {
            "key": "B",
            "text": "Timing attacks"
          },
          {
            "key": "C",
            "text": "Chosen ciphertext attacks"
          },
          {
            "key": "D",
            "text": "Brute-force attacks"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 30,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "Key sizes of ________ or less are now considered to be inadequate.",
        "opts": [
          {
            "key": "A",
            "text": "128 bits"
          },
          {
            "key": "B",
            "text": "32 bits"
          },
          {
            "key": "C",
            "text": "16 bits"
          },
          {
            "key": "D",
            "text": "64 bits"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 31,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "A ________ cipher is one in which a block of plaintext is treated as a whole and used to produce a ciphertext block of equal length.",
        "opts": [
          {
            "key": "A",
            "text": "bit"
          },
          {
            "key": "B",
            "text": "product"
          },
          {
            "key": "C",
            "text": "stream"
          },
          {
            "key": "D",
            "text": "block"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 32,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "A ________ cipher is one that encrypts a digital data stream one bit or one byte at a time.",
        "opts": [
          {
            "key": "A",
            "text": "product"
          },
          {
            "key": "B",
            "text": "block"
          },
          {
            "key": "C",
            "text": "key"
          },
          {
            "key": "D",
            "text": "stream"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 33,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "The vast majority of network-based symmetric cryptographic applications make use of ________ ciphers.",
        "opts": [
          {
            "key": "A",
            "text": "linear"
          },
          {
            "key": "B",
            "text": "block"
          },
          {
            "key": "C",
            "text": "permutation"
          },
          {
            "key": "D",
            "text": "stream"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 34,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "Allowing for the maximum number of possible encryption mappings from the plaintext block is referred to by Feistel as the ________.",
        "opts": [
          {
            "key": "A",
            "text": "ideal substitution cipher"
          },
          {
            "key": "B",
            "text": "round function"
          },
          {
            "key": "C",
            "text": "ideal block cipher"
          },
          {
            "key": "D",
            "text": "diffusion cipher"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 35,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "Feistel proposed that we can approximate the ideal block cipher by utilizing the concept of a ________ cipher, which is the execution of two or more simple ciphers in sequence in such a way that the final result or product is cryptographically stronger than any of the component ciphers.",
        "opts": [
          {
            "key": "A",
            "text": "linear"
          },
          {
            "key": "B",
            "text": "permutation"
          },
          {
            "key": "C",
            "text": "differential"
          },
          {
            "key": "D",
            "text": "product"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 36,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "DES exhibits the classic ________ block cipher structure, which consists of a number of identical rounds of processing.",
        "opts": [
          {
            "key": "A",
            "text": "Feistel"
          },
          {
            "key": "B",
            "text": "SAC"
          },
          {
            "key": "C",
            "text": "Shannon"
          },
          {
            "key": "D",
            "text": "Rendell"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 37,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "The function F provides the element of ________ in a Feistel cipher.",
        "opts": [
          {
            "key": "A",
            "text": "clarification"
          },
          {
            "key": "B",
            "text": "alignment"
          },
          {
            "key": "C",
            "text": "confusion"
          },
          {
            "key": "D",
            "text": "stability"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 38,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "The greater the number of rounds, the ________ it is to perform cryptanalysis.",
        "opts": [
          {
            "key": "A",
            "text": "easier"
          },
          {
            "key": "B",
            "text": "less difficult"
          },
          {
            "key": "C",
            "text": "equally difficult"
          },
          {
            "key": "D",
            "text": "harder"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 39,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "One of the most intense areas of research in the field of symmetric block ciphers is ________ design.",
        "opts": [
          {
            "key": "A",
            "text": "S-box"
          },
          {
            "key": "B",
            "text": "F-box"
          },
          {
            "key": "C",
            "text": "E-box"
          },
          {
            "key": "D",
            "text": "D-box"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 40,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "The criteria used in the design of the ________ focused on the design of the S-boxes and on the P function that takes the output of the S-boxes.",
        "opts": [
          {
            "key": "A",
            "text": "Avalanche Attack"
          },
          {
            "key": "B",
            "text": "Data Encryption Standard"
          },
          {
            "key": "C",
            "text": "Product Cipher"
          },
          {
            "key": "D",
            "text": "Substitution Key"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 41,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "The Nyberg approach that is more or less a manual approach with only simple mathematics to support it is ________.",
        "opts": [
          {
            "key": "A",
            "text": "human-made"
          },
          {
            "key": "B",
            "text": "random"
          },
          {
            "key": "C",
            "text": "math-made"
          },
          {
            "key": "D",
            "text": "random with testing"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 42,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "Mister and Adams proposed that all linear combinations of S-box columns should be ________ which are a special class of Boolean functions that are highly nonlinear according to certain mathematical criteria.",
        "opts": [
          {
            "key": "A",
            "text": "horizontal functions"
          },
          {
            "key": "B",
            "text": "angular functions"
          },
          {
            "key": "C",
            "text": "bent functions"
          },
          {
            "key": "D",
            "text": "vertical functions"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 43,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "We define the ________ of an algorithm to be f(n) if, for all n and all inputs of length n the execution of the algorithm takes at most f(n) steps. This is a common measure of the efficiency of an algorithm.",
        "opts": [
          {
            "key": "A",
            "text": "time complexity"
          },
          {
            "key": "B",
            "text": "one-way function"
          },
          {
            "key": "C",
            "text": "timing attack"
          },
          {
            "key": "D",
            "text": "OAEP"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 44,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "Public-key encryption is also known as ________.",
        "opts": [
          {
            "key": "A",
            "text": "digital-key encryption"
          },
          {
            "key": "B",
            "text": "asymmetric encryption"
          },
          {
            "key": "C",
            "text": "one-way time exchange encryption"
          },
          {
            "key": "D",
            "text": "optimal-key encryption"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 45,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "Asymmetric encryption is also known as ________.",
        "opts": [
          {
            "key": "A",
            "text": "public-key encryption"
          },
          {
            "key": "B",
            "text": "private-key encryption"
          },
          {
            "key": "C",
            "text": "optimal encryption"
          },
          {
            "key": "D",
            "text": "digital-key encryption"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 46,
        "module": "Phần I: Mật mã học cổ điển, đối xứng & bất đối xứng (Câu 1–46)",
        "q": "A ________ is a cryptographic algorithm that uses two related keys, a public key, and a private key. The two keys have the property that deriving the private key from the public key is computationally infeasible.",
        "opts": [
          {
            "key": "A",
            "text": "Private Key (Symmetric) Cryptographic Algorithm"
          },
          {
            "key": "B",
            "text": "Key Exchange Cryptographic Algorithm"
          },
          {
            "key": "C",
            "text": "Public Key (Asymmetric) Cryptographic Algorithm"
          },
          {
            "key": "D",
            "text": "RSA Digital Cryptographic Algorithm"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 47,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "________ are two related keys, a public key and a private key that are used to perform complementary operations, such as encryption and decryption or signature generation and signature verification.",
        "opts": [
          {
            "key": "A",
            "text": "Asymmetric keys"
          },
          {
            "key": "B",
            "text": "Key exchanges"
          },
          {
            "key": "C",
            "text": "Symmetric keys"
          },
          {
            "key": "D",
            "text": "Cipher keys"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 48,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "A public-key encryption scheme has ________ ingredients.",
        "opts": [
          {
            "key": "A",
            "text": "six"
          },
          {
            "key": "B",
            "text": "four"
          },
          {
            "key": "C",
            "text": "eight"
          },
          {
            "key": "D",
            "text": "two"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 49,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "Public-key algorithms are based on ________.",
        "opts": [
          {
            "key": "A",
            "text": "permutation"
          },
          {
            "key": "B",
            "text": "mathematical functions"
          },
          {
            "key": "C",
            "text": "substitution"
          },
          {
            "key": "D",
            "text": "symmetry"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 50,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "Asymmetric encryption can be used for ________.",
        "opts": [
          {
            "key": "A",
            "text": "both confidentiality and authentication"
          },
          {
            "key": "B",
            "text": "neither confidentiality nor authentication"
          },
          {
            "key": "C",
            "text": "confidentiality"
          },
          {
            "key": "D",
            "text": "authentication"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 51,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "The most widely used public-key cryptosystem is ________.",
        "opts": [
          {
            "key": "A",
            "text": "optimal asymmetric encryption"
          },
          {
            "key": "B",
            "text": "asymmetric encryption"
          },
          {
            "key": "C",
            "text": "RSA"
          },
          {
            "key": "D",
            "text": "DES"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 52,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "Two issues to consider with the computation required to use RSA are encryption/decryption and ________.",
        "opts": [
          {
            "key": "A",
            "text": "time complexity"
          },
          {
            "key": "B",
            "text": "trap-door one-way functions"
          },
          {
            "key": "C",
            "text": "key generation"
          },
          {
            "key": "D",
            "text": "asymmetric encryption padding"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 53,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "Data appended to, or a cryptographic transformation of, a data unit that allows a recipient of the data unit to prove the source and integrity of the data unit and protect against forgery is a(n) ________.",
        "opts": [
          {
            "key": "A",
            "text": "security audit trail"
          },
          {
            "key": "B",
            "text": "digital signature"
          },
          {
            "key": "C",
            "text": "encipherment"
          },
          {
            "key": "D",
            "text": "authentication exchange"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 54,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "The ________ indicates that the subscriber identified in the certificate has sole control and access to the private key.",
        "opts": [
          {
            "key": "A",
            "text": "OAEP"
          },
          {
            "key": "B",
            "text": "Public Key Certificate"
          },
          {
            "key": "C",
            "text": "Digital Signature"
          },
          {
            "key": "D",
            "text": "PKI"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 55,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "Which IPsec security protocol should be used when confidentiality is required?",
        "opts": [
          {
            "key": "A",
            "text": "MD5"
          },
          {
            "key": "B",
            "text": "PSK"
          },
          {
            "key": "C",
            "text": "AH"
          },
          {
            "key": "D",
            "text": "ESP"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 56,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "________ consists of an encapsulating header and trailer used to provide encryption or combined encryption/authentication. The current specification is RFC 4303.",
        "opts": [
          {
            "key": "A",
            "text": "SPI"
          },
          {
            "key": "B",
            "text": "ESP"
          },
          {
            "key": "C",
            "text": "ISA"
          },
          {
            "key": "D",
            "text": "IPsec"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 57,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "Which technology is a primary method that IPsec uses to implement data integrity?",
        "opts": [
          {
            "key": "A",
            "text": "MD5"
          },
          {
            "key": "B",
            "text": "AES"
          },
          {
            "key": "C",
            "text": "RSA"
          },
          {
            "key": "D",
            "text": "DH"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 58,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "Which component of VPN technology ensures that data is unaltered between the sender and recipient?",
        "opts": [
          {
            "key": "A",
            "text": "encryption"
          },
          {
            "key": "B",
            "text": "authentication"
          },
          {
            "key": "C",
            "text": "key exchange"
          },
          {
            "key": "D",
            "text": "data integrity"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 59,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "Authentication applied to the entire original IP packet is ________.",
        "opts": [
          {
            "key": "A",
            "text": "security mode"
          },
          {
            "key": "B",
            "text": "cipher mode"
          },
          {
            "key": "C",
            "text": "tunnel mode"
          },
          {
            "key": "D",
            "text": "transport mode"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 60,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "Authentication applied to all of the packet except for the IP header is ________.",
        "opts": [
          {
            "key": "A",
            "text": "tunnel mode"
          },
          {
            "key": "B",
            "text": "transport mode"
          },
          {
            "key": "C",
            "text": "association mode"
          },
          {
            "key": "D",
            "text": "security mode"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 61,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "What are the source and destination addresses used for an encrypted IPsec packet?",
        "opts": [
          {
            "key": "A",
            "text": "Original sender and receiver IP addresses"
          },
          {
            "key": "B",
            "text": "Original sender's and outbound VPN gateway's addresses"
          },
          {
            "key": "C",
            "text": "Sending and receiving VPN gateways"
          },
          {
            "key": "D",
            "text": "Sending VPN gateway and original destination address in the packet"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 62,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "The ________ payload allows peers to identify packet flows for processing by IPsec services.",
        "opts": [
          {
            "key": "A",
            "text": "Configuration"
          },
          {
            "key": "B",
            "text": "Vendor ID"
          },
          {
            "key": "C",
            "text": "Traffic Selector"
          },
          {
            "key": "D",
            "text": "Extensible Authentication Protocol"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 63,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "What method is used to allow two VPN peers to establish shared secret keys and to establish those keys over an untrusted network?",
        "opts": [
          {
            "key": "A",
            "text": "AES"
          },
          {
            "key": "B",
            "text": "SHA"
          },
          {
            "key": "C",
            "text": "RSA"
          },
          {
            "key": "D",
            "text": "DH"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 64,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "Which phase is used for private management traffic between the two VPN peers?",
        "opts": [
          {
            "key": "A",
            "text": "IPsec"
          },
          {
            "key": "B",
            "text": "IKE Phase 1"
          },
          {
            "key": "C",
            "text": "IKE Phase 2"
          },
          {
            "key": "D",
            "text": "IKE Phase 3"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 65,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "Which of the following are negotiated during IKE Phase 1? (Đề gốc Cisco chọn cả 4 ý; nếu hệ thống chỉ cho chọn 1 ô thì ưu tiên D)",
        "opts": [
          {
            "key": "A",
            "text": "Hashing"
          },
          {
            "key": "B",
            "text": "DH group"
          },
          {
            "key": "C",
            "text": "Encryption"
          },
          {
            "key": "D",
            "text": "Authentication method"
          },
          {
            "key": "B",
            "text": "DH group"
          },
          {
            "key": "C",
            "text": "Encryption"
          },
          {
            "key": "D",
            "text": "Authentication method"
          }
        ],
        "ans": [
          "A",
          "B",
          "C",
          "D"
        ]
      },
      {
        "id": 66,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "What are the two main methods for authenticating a peer as the last step of IKE Phase 1? (Choose all that apply.)",
        "opts": [
          {
            "key": "A",
            "text": "RSA signatures, using digital certificates to exchange public keys"
          },
          {
            "key": "B",
            "text": "PSK (pre-shared key)"
          },
          {
            "key": "C",
            "text": "DH Group 2"
          },
          {
            "key": "D",
            "text": "TCP three-way handshake"
          }
        ],
        "ans": [
          "A",
          "B"
        ]
      },
      {
        "id": 67,
        "module": "Phần II: RSA, Chữ ký số & Bảo mật IPsec / VPN (Câu 47–70)",
        "q": "What are three reasons that an organization with multiple branch offices and roaming users might implement a Cisco VPN solution instead of point-to-point WAN links? (Choose three.)",
        "opts": [
          {
            "key": "A",
            "text": "reduced cost"
          },
          {
            "key": "B",
            "text": "better throughput"
          },
          {
            "key": "C",
            "text": "broadband incompatibility"
          },
          {
            "key": "D",
            "text": "increased security"
          },
          {
            "key": "E",
            "text": "scalability"
          },
          {
            "key": "F",
            "text": "reduced latency 68 – 98)"
          }
        ],
        "ans": [
          "A",
          "D",
          "E",
          "F"
        ]
      },
      {
        "id": 68,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "Which identification number is valid for an extended ACL?",
        "opts": [
          {
            "key": "A",
            "text": "1"
          },
          {
            "key": "B",
            "text": "64"
          },
          {
            "key": "C",
            "text": "99"
          },
          {
            "key": "D",
            "text": "100"
          },
          {
            "key": "E",
            "text": "299"
          },
          {
            "key": "F",
            "text": "1099"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 69,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "On which options are standard access lists based?",
        "opts": [
          {
            "key": "A",
            "text": "destination address and wildcard mask"
          },
          {
            "key": "B",
            "text": "destination address and subnet mask"
          },
          {
            "key": "C",
            "text": "source address and subnet mask"
          },
          {
            "key": "D",
            "text": "source address and wildcard mask"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 70,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "What three pieces of information can be used in an extended access list to filter traffic? (Choose three.)",
        "opts": [
          {
            "key": "A",
            "text": "protocol"
          },
          {
            "key": "B",
            "text": "VLAN number"
          },
          {
            "key": "C",
            "text": "TCP or UDP port numbers"
          },
          {
            "key": "D",
            "text": "source switch port number"
          },
          {
            "key": "E",
            "text": "source IP address and destination IP address"
          },
          {
            "key": "F",
            "text": "source MAC address and destination MAC address"
          }
        ],
        "ans": [
          "A",
          "C",
          "E"
        ]
      },
      {
        "id": 71,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "Which statement about named ACLs (Access Control Lists) is true?",
        "opts": [
          {
            "key": "A",
            "text": "They support standard and extended ACLs."
          },
          {
            "key": "B",
            "text": "They are used to filter usernames and passwords for Telnet and SSH."
          },
          {
            "key": "C",
            "text": "They are used to filter Layer 7 traffic."
          },
          {
            "key": "D",
            "text": "They support standard ACLs only."
          },
          {
            "key": "E",
            "text": "They are used to rate limit traffic destined to targeted networks."
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 72,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "Which keywords can be substituted for access list wildcards while configuring access lists? (Choose two.)",
        "opts": [
          {
            "key": "A",
            "text": "all"
          },
          {
            "key": "B",
            "text": "any"
          },
          {
            "key": "C",
            "text": "host"
          },
          {
            "key": "D",
            "text": "range"
          },
          {
            "key": "E",
            "text": "subnet"
          }
        ],
        "ans": [
          "B",
          "C"
        ]
      },
      {
        "id": 73,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "The company internetwork is subnetted using 29 bits. Which wildcard mask should be used to configure an extended access list to permit or deny access to an entire subnetwork?",
        "opts": [
          {
            "key": "A",
            "text": "255.255.255.224"
          },
          {
            "key": "B",
            "text": "255.255.255.248"
          },
          {
            "key": "C",
            "text": "0.0.0.224"
          },
          {
            "key": "D",
            "text": "0.0.0.8"
          },
          {
            "key": "E",
            "text": "0.0.0.7"
          },
          {
            "key": "F",
            "text": "0.0.0.3"
          }
        ],
        "ans": [
          "E"
        ]
      },
      {
        "id": 74,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "A network administrator is configuring ACLs on a Cisco router, to allow traffic from hosts on networks 192.168.146.0, 192.168.147.0, 192.168.148.0, and 192.168.149.0 only. Which two ACL statements, when combined, are the best for accomplishing this task? (Choose two.)",
        "opts": [
          {
            "key": "A",
            "text": "access-list 10 permit ip 192.168.146.0 0.0.1.255"
          },
          {
            "key": "B",
            "text": "access-list 10 permit ip 192.168.147.0 0.0.255.255"
          },
          {
            "key": "C",
            "text": "access-list 10 permit ip 192.168.148.0 0.0.1.255"
          },
          {
            "key": "D",
            "text": "access-list 10 permit ip 192.168.149.0 0.0.255.255"
          },
          {
            "key": "E",
            "text": "access-list 10 permit ip 192.168.146.0 0.0.0.255"
          },
          {
            "key": "F",
            "text": "access-list 10 permit ip 192.168.146.0 255.255.255.0"
          }
        ],
        "ans": [
          "A",
          "C"
        ]
      },
      {
        "id": 75,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "When are packets processed by an inbound access list?",
        "opts": [
          {
            "key": "A",
            "text": "before they are routed to an outbound interface"
          },
          {
            "key": "B",
            "text": "after they are routed to an outbound interface"
          },
          {
            "key": "C",
            "text": "before and after they are routed to an outbound interface"
          },
          {
            "key": "D",
            "text": "after they are routed to an outbound interface but before being placed in the outbound queue"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 76,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "When you are troubleshooting an ACL issue on a router, which command can help you to verify which interfaces are affected by the ACL?",
        "opts": [
          {
            "key": "A",
            "text": "show ip access-lists"
          },
          {
            "key": "B",
            "text": "show access-lists"
          },
          {
            "key": "C",
            "text": "show interface"
          },
          {
            "key": "D",
            "text": "show ip interface"
          },
          {
            "key": "E",
            "text": "list ip interface"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 77,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "R1# show access-lists Extended IP access list 175 10 deny tcp any any time-range nonworkhours (active) 20 permit tcp any any time-range nonworkhours (inactive). Refer to the exhibit. While you troubleshoot a connectivity issue to a PC behind R1, you enter the show access-lists command to generate this output. Which reason for the problem is most likely true?",
        "opts": [
          {
            "key": "A",
            "text": "The permit all ACL entry on R1 is inactive."
          },
          {
            "key": "B",
            "text": "The ACL of R1 is misconfigured."
          },
          {
            "key": "C",
            "text": "A deny all ACL entry is currently active on R1."
          },
          {
            "key": "D",
            "text": "An implicit deny is causing R1 to block network traffic."
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 78,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "How does using the service password-encryption command on a router provide additional security?",
        "opts": [
          {
            "key": "A",
            "text": "by encrypting all passwords passing through the router"
          },
          {
            "key": "B",
            "text": "by encrypting passwords in the plain text configuration file"
          },
          {
            "key": "C",
            "text": "by requiring entry of encrypted passwords for access to the device"
          },
          {
            "key": "D",
            "text": "by configuring an MD5 encrypted key to be used by routing protocols to validate routing exchanges"
          },
          {
            "key": "E",
            "text": "by automatically suggesting encrypted passwords for use in configuring the router"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 79,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "Which protocol should be used to establish a secure terminal connection to a remote network device?",
        "opts": [
          {
            "key": "A",
            "text": "ARP"
          },
          {
            "key": "B",
            "text": "SSH"
          },
          {
            "key": "C",
            "text": "Telnet"
          },
          {
            "key": "D",
            "text": "WEP"
          },
          {
            "key": "E",
            "text": "SNMPv1"
          },
          {
            "key": "F",
            "text": "SNMPv2"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 80,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "Which command is necessary to permit SSH or Telnet access to a Cisco switch that is otherwise configured for these vty line protocols?",
        "opts": [
          {
            "key": "A",
            "text": "transport output all"
          },
          {
            "key": "B",
            "text": "transport preferred all"
          },
          {
            "key": "C",
            "text": "transport type all"
          },
          {
            "key": "D",
            "text": "transport input all"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 81,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "Which command can you enter in a network switch configuration so that learned mac addresses are saved in configuration as they connect?",
        "opts": [
          {
            "key": "A",
            "text": "Switch(confg-if)#Switch port-security"
          },
          {
            "key": "B",
            "text": "Switch(confg-if)#Switch port-security Mac-address sticky"
          },
          {
            "key": "C",
            "text": "Switch(confg-if)#Switch port-security maximum 10"
          },
          {
            "key": "D",
            "text": "Switch(confg-if)#Switch mode access"
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 82,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "Select the action that results from executing these commands: Switch(config-if)# switchport port- security / Switch(config-if)# switchport port-security mac-address sticky",
        "opts": [
          {
            "key": "A",
            "text": "A dynamically learned MAC address is saved in the startup-configuration file."
          },
          {
            "key": "B",
            "text": "A dynamically learned MAC address is saved in the running-configuration file."
          },
          {
            "key": "C",
            "text": "A dynamically learned MAC address is saved in the VLAN database."
          },
          {
            "key": "D",
            "text": "Statically configured MAC addresses are saved in the startup-configuration file if frames from that address are received."
          },
          {
            "key": "E",
            "text": "Statically configured MAC addresses are saved in the running-configuration file if frames from that address are received."
          }
        ],
        "ans": [
          "B"
        ]
      },
      {
        "id": 83,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "A network administrator needs to configure port security on a switch. Which two statements are true? (Choose two.)",
        "opts": [
          {
            "key": "A",
            "text": "The network administrator can apply port security to dynamic access ports."
          },
          {
            "key": "B",
            "text": "The network administrator can apply port security to EtherChannels."
          },
          {
            "key": "C",
            "text": "When dynamic MAC address learning is enabled on an interface, the switch can learn new addresses, up to the maximum defined."
          },
          {
            "key": "D",
            "text": "The sticky learning feature allows the addition of dynamically learned addresses to the running configuration."
          },
          {
            "key": "E",
            "text": "The network administrator can configure static secure or sticky secure MAC addresses in the voice VLAN."
          }
        ],
        "ans": [
          "C",
          "D"
        ]
      },
      {
        "id": 84,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "What Cisco Catalyst switch feature can be used to define ports as trusted for DHCP server connections?",
        "opts": [
          {
            "key": "A",
            "text": "DHCP snooping"
          },
          {
            "key": "B",
            "text": "port security"
          },
          {
            "key": "C",
            "text": "802.1x"
          },
          {
            "key": "D",
            "text": "private VLANS"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 85,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "Which feature can validate address requests and filter out invalid messages?",
        "opts": [
          {
            "key": "A",
            "text": "IP Source Guard"
          },
          {
            "key": "B",
            "text": "port security"
          },
          {
            "key": "C",
            "text": "DHCP snooping"
          },
          {
            "key": "D",
            "text": "dynamic ARP inspection"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 86,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "Where does a switch maintain DHCP snooping information?",
        "opts": [
          {
            "key": "A",
            "text": "in the MAC address table"
          },
          {
            "key": "B",
            "text": "in the CAM table"
          },
          {
            "key": "C",
            "text": "in the DHCP binding database"
          },
          {
            "key": "D",
            "text": "in the VLAN database"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 87,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "Which feature can you use to monitor traffic on a switch by replicating it to another port or ports on the same switch?",
        "opts": [
          {
            "key": "A",
            "text": "copy run start"
          },
          {
            "key": "B",
            "text": "traceroute"
          },
          {
            "key": "C",
            "text": "the ICMP Echo IP SLA"
          },
          {
            "key": "D",
            "text": "SPAN"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 88,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "What are three valid reasons to assign ports to VLANs on a switch? (Choose three.)",
        "opts": [
          {
            "key": "A",
            "text": "to make VTP easier to implement"
          },
          {
            "key": "B",
            "text": "to isolate broadcast traffic"
          },
          {
            "key": "C",
            "text": "to increase the size of the collision domain"
          },
          {
            "key": "D",
            "text": "to allow more devices to connect to the network"
          },
          {
            "key": "E",
            "text": "to logically group hosts according to function"
          },
          {
            "key": "F",
            "text": "to increase network security"
          }
        ],
        "ans": [
          "B",
          "E",
          "F"
        ]
      },
      {
        "id": 89,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "What features can protect the data plane? (Choose three.)",
        "opts": [
          {
            "key": "A",
            "text": "policing"
          },
          {
            "key": "B",
            "text": "ACLs"
          },
          {
            "key": "C",
            "text": "IPS"
          },
          {
            "key": "D",
            "text": "antispoofing"
          },
          {
            "key": "E",
            "text": "QoS"
          },
          {
            "key": "F",
            "text": "DHCP-snooping"
          }
        ],
        "ans": [
          "B",
          "D",
          "F"
        ]
      },
      {
        "id": 90,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "Which IEEE mechanism is responsible for the authentication of devices when they attempt to connect to a local network?",
        "opts": [
          {
            "key": "A",
            "text": "802.1x"
          },
          {
            "key": "B",
            "text": "802.11"
          },
          {
            "key": "C",
            "text": "802.2x"
          },
          {
            "key": "D",
            "text": "802.3x"
          }
        ],
        "ans": [
          "A"
        ]
      },
      {
        "id": 91,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "While undergoing a security audit, a network administrator is told to set up the WLANs with at least 128-bit encryption but also keeping the 802.11n speeds. What WLAN configuration would meet the requirements?",
        "opts": [
          {
            "key": "A",
            "text": "Static WEP"
          },
          {
            "key": "B",
            "text": "WPA-TKIP"
          },
          {
            "key": "C",
            "text": "WPA2-AES"
          },
          {
            "key": "D",
            "text": "CKIP"
          }
        ],
        "ans": [
          "C"
        ]
      },
      {
        "id": 92,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "A customer has completed the installation of an 802.11ac greenfield deployment at their corporate headquarters. They would like to leverage 802.11ac enhanced speeds on the trusted employee WLAN. In order to configure the employee WLAN, what Layer 2 security policies are valid? (Đề gốc Cisco chọn WPA2- AES và OPEN)",
        "opts": [
          {
            "key": "A",
            "text": "WPA2 (TKIP)"
          },
          {
            "key": "B",
            "text": "WPA(AES)"
          },
          {
            "key": "C",
            "text": "OPEN"
          },
          {
            "key": "D",
            "text": "WEP"
          }
        ],
        "ans": [
          "B",
          "C"
        ]
      },
      {
        "id": 93,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "A customer has asked for its wireless equipment to be managed as securely as possible. Which three management protocols will provide encrypted access to the equipment? (Choose three.)",
        "opts": [
          {
            "key": "A",
            "text": "Secure Shell"
          },
          {
            "key": "B",
            "text": "HTTPS"
          },
          {
            "key": "C",
            "text": "SNMPv3"
          },
          {
            "key": "D",
            "text": "Telnet"
          },
          {
            "key": "E",
            "text": "SNMPv2c"
          },
          {
            "key": "F",
            "text": "HTTP"
          }
        ],
        "ans": [
          "A",
          "B",
          "C"
        ]
      },
      {
        "id": 94,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "An engineer would like to setup secure authentication for a wireless network that will utilize single sign-on. Which two authentication methods can be used to accomplish this? (Choose two.)",
        "opts": [
          {
            "key": "A",
            "text": "LDAP"
          },
          {
            "key": "B",
            "text": "RADIUS"
          },
          {
            "key": "C",
            "text": "Local authentication"
          },
          {
            "key": "D",
            "text": "WEP"
          },
          {
            "key": "E",
            "text": "PSK"
          }
        ],
        "ans": [
          "A",
          "B"
        ]
      },
      {
        "id": 95,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "An engineer wants to set up guest wireless that requires users to log in via a splash page prior to accessing the network. Which authentication method should be configured?",
        "opts": [
          {
            "key": "A",
            "text": "LDAP"
          },
          {
            "key": "B",
            "text": "RADIUS"
          },
          {
            "key": "C",
            "text": "local authentication"
          },
          {
            "key": "D",
            "text": "WebAuth"
          },
          {
            "key": "E",
            "text": "PSK"
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 96,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "Which two security appliances will you use in a network? (Choose two.)",
        "opts": [
          {
            "key": "A",
            "text": "ATM"
          },
          {
            "key": "B",
            "text": "IDS"
          },
          {
            "key": "C",
            "text": "IOS"
          },
          {
            "key": "D",
            "text": "IOX"
          },
          {
            "key": "E",
            "text": "IPS"
          },
          {
            "key": "F",
            "text": "SDM"
          }
        ],
        "ans": [
          "B",
          "E"
        ]
      },
      {
        "id": 97,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "Which of the following statements is true of all firewalls? (Select the best answer.)",
        "opts": [
          {
            "key": "A",
            "text": "They maintain a state table."
          },
          {
            "key": "B",
            "text": "They hide the source of network connections."
          },
          {
            "key": "C",
            "text": "They operate at Layer 7 of the OSI model."
          },
          {
            "key": "D",
            "text": "They are multihomed devices."
          }
        ],
        "ans": [
          "D"
        ]
      },
      {
        "id": 98,
        "module": "Phần III: Quản trị An ninh mạng Cisco (ACL, Switch, Wireless, Firewall) (Câu 68–98)",
        "q": "Which of the following statements is true regarding a stateless packet-filtering firewall? (Select the best answer.)",
        "opts": [
          {
            "key": "A",
            "text": "It can operate at Layer 4 of the OSI model."
          },
          {
            "key": "B",
            "text": "It is more secure than a stateful packet-filtering firewall."
          },
          {
            "key": "C",
            "text": "It tracks packets as a part of a stream."
          },
          {
            "key": "D",
            "text": "It is not susceptible to IP spoofing attacks."
          }
        ],
        "ans": [
          "A"
        ]
      }
    ],
    "short": [
      {
        "id": 1,
        "q": "What is ciphertext?",
        "ans": "Ciphertext is the scrambled, unreadable output produced after applying an encryption algorithm and a key to plaintext."
      },
      {
        "id": 2,
        "q": "What is the purpose of a wildcard mask in an ACL?",
        "ans": "A wildcard mask tells the router which bits of an IPv4 address to check (0 = match exact bit) and which bits to ignore (1 = ignore bit) when filtering packets."
      },
      {
        "id": 3,
        "q": "What wildcard mask would match the subnet range 172.30.16.0 to 172.30.31.255?",
        "ans": "0.0.15.255 (16 contiguous /24 blocks: 31 − 16 = 15 in the third octet)."
      },
      {
        "id": 4,
        "q": "What is plaintext?",
        "ans": "Plaintext is the original, readable message or unencrypted data fed into an encryption algorithm as input."
      },
      {
        "id": 5,
        "q": "What does “public key” mean in asymmetric cryptography?",
        "ans": "The public key is the openly shared key in an asymmetric key pair used by anyone to encrypt messages for the key owner or to verify the owner's digital signatures."
      },
      {
        "id": 6,
        "q": "Name one symmetric encryption algorithm.",
        "ans": "AES (Advanced Encryption Standard) — (other valid examples: DES, 3DES, RC4) ."
      },
      {
        "id": 7,
        "q": "Which type of cryptography uses the same key for encryption and decryption?",
        "ans": "Symmetric cryptography (also known as private-key or conventional cryptography)."
      },
      {
        "id": 8,
        "q": "Name one asymmetric encryption algorithm.",
        "ans": "RSA — (other valid examples: ECC, Diffie-Hellman, ElGamal) ."
      },
      {
        "id": 9,
        "q": "What is a hash function?",
        "ans": "A cryptographic hash function is a one-way mathematical algorithm that maps an arbitrary-length input message into a fixed-length output string (hash value or message digest) used to verify data integrity."
      },
      {
        "id": 10,
        "q": "Write the wildcard mask for a /24 network.",
        "ans": "0.0.0.255"
      },
      {
        "id": 11,
        "q": "What is the main purpose of cryptography?",
        "ans": "The main purpose of cryptography is to secure information and communications by ensuring confidentiality, integrity, authentication, and non-repudiation against unauthorized parties."
      },
      {
        "id": 12,
        "q": "In a wildcard mask, what does the bit “0” mean?",
        "ans": "A binary bit 0 means the corresponding bit in the IP address must match (must be checked)."
      },
      {
        "id": 13,
        "q": "An attacker captures an encrypted message but cannot decrypt it because they do not have the key. Which cryptographic property is being upheld?",
        "ans": "Confidentiality ."
      },
      {
        "id": 14,
        "q": "What does “private key” mean in asymmetric cryptography?",
        "ans": "The private key is the secret key kept exclusively by its owner, used to decrypt messages encrypted with the corresponding public key or to generate digital signatures."
      },
      {
        "id": 15,
        "q": "What is a “Brute-force attack”?",
        "ans": "A brute-force attack is an exhaustive key-search attack in which the attacker systematically tries every possible key until an intelligible plaintext translation is found."
      },
      {
        "id": 16,
        "q": "What keyword can replace the wildcard mask 0.0.0.0 in ACLs?",
        "ans": "host (placed before the specific IP address, e.g., host 192.168.1.10 )."
      },
      {
        "id": 17,
        "q": "A database stores user passwords by hashing them. An attacker steals the hash values. Why can’t the attacker easily recover the original passwords?",
        "ans": "Because cryptographic hash functions possess pre-image resistance (one-way property) , making it computationally infeasible to reverse a hash output back into its original input."
      },
      {
        "id": 18,
        "q": "Which protocol is commonly used for secure key exchange?",
        "ans": "Diffie-Hellman (DH) key exchange protocol (or IKE in IPsec)."
      },
      {
        "id": 19,
        "q": "We have the following hash string: 4c99fa5ad51c114e27677072e219727c . Can you identify the hashing algorithm used here?",
        "ans": "MD5 (The string contains 32 hexadecimal characters = 128 bits, which is the fixed output length of MD5)."
      },
      {
        "id": 20,
        "q": "Scenario: A user receives a software update file digitally signed by the vendor. Question: What does the digital signature guarantee?",
        "ans": "It guarantees Authenticity (the update genuinely came from the trusted vendor), Integrity (the file was not altered or tampered with in transit), and Non-repudiation (the vendor cannot deny signing the file)."
      }
    ],
    "essay": [
      {
        "id": 1,
        "title": "Essay Question 1 (RSA Public-Key Encryption):",
        "body": "a) Describe the overall idea of public-key encryption; in particular, explain the use of a private and public\nkey. Which problems must be infeasible to ensure the security of public-key encryption?\nb) Describe the algorithm for generating a public and private key for RSA encryption.\nc) Describe the RSA algorithm for encryption and decryption.\nd) Using the RSA algorithm, encrypt the plaintext M = 14, then decrypt this ciphertext with p = 3 and q =\n17.\na) Overall Idea of Public-Key Encryption & Security Basis:\nConcept: Public-key (asymmetric) encryption uses two mathematically related keys instead of a single\nshared secret key: a Public Key (PU) distributed openly to everyone and a Private Key (PR) kept strictly\nsecret by the owner.\nKey Usage: For confidentiality , the sender encrypts the message using the receiver's public key , and\nonly the receiver can decrypt it using their matching private key . For authentication/digital signatures , the\nsender signs with their private key , and anyone can verify with the sender's public key .\nInfeasible Problems Required for Security: (1) It must be computationally infeasible to derive the\nprivate key d solely from knowledge of the public key ( e, n ) and the algorithm; (2) For RSA specifically, it\nmust be computationally infeasible to factor a very large composite modulus n = p × q into its prime\nfactors p and q .\nb) RSA Key Generation Algorithm:\nStep 1: Select two distinct large prime numbers, p and q ( p ≠ q ).\nStep 2: Compute the modulus n = p × q .\nStep 3: Compute Euler's totient function: ϕ(n) = (p − 1)(q − 1) .\nStep 4: Choose a public exponent e such that 1 < e < ϕ(n) and gcd(e, ϕ(n)) = 1 (coprime to ϕ(n) ).\nStep 5: Compute the private exponent d as the modular multiplicative inverse of e modulo ϕ(n) : d × e ≡ 1\n(mod ϕ(n)) .\nOutput: Public Key PU = {e, n} ; Private Key PR = {d, n} .\nc) RSA Encryption & Decryption Algorithms:\nEncryption: Given plaintext block M < n and receiver's Public Key {e, n} , compute ciphertext: C = Me\nmod n .\nDecryption: Given ciphertext C and receiver's Private Key {d, n} , recover plaintext: M = Cd mod n .\nd) Step-by-Step Calculation (M = 14, p = 3, q = 17):\n1. Key Generation:\nn = 3 × 17 = 51\nϕ(n) = (3 − 1)(17 − 1) = 2 × 16 = 32\nChoose e such that 1 < e < 32 and gcd(e, 32) = 1 . Let e = 3 (since gcd(3, 32) = 1 ).\nFind d such that 3 × d ≡ 1 (mod 32) : since 3 × 11 = 33 = 32 × 1 + 1, we get d = 11 .\n→ Public Key: PU = {3, 51} | Private Key: PR = {11, 51} .\n2. Encryption (M = 14):\nC = 143 mod 51\n142 = 196 ≡ 43 (mod 51) (since 196 = 51 × 3 + 43)\n143 = 43 × 14 = 602 ≡ 41 (mod 51) (since 602 = 51 × 11 + 41)\n→ Ciphertext C = 41 .\n3. Decryption (C = 41):\nM = 4111 mod 51 (note that 41 ≡ −10 (mod 51) )\n412 ≡ (−10)2 = 100 ≡ 49 ≡ −2 (mod 51)\n414 ≡ (−2)2 = 4 (mod 51)\n418 ≡ 42 = 16 (mod 51)\n4111 = 418 × 412 × 411 ≡ 16 × (−2) × (−10) = 320 (mod 51)\nSince 320 = 51 × 6 + 14, we obtain M = 14 (matches original plaintext)."
      },
      {
        "id": 2,
        "title": "Essay Question 2 (Playfair Cipher):",
        "body": "a) Describe the overall idea of the Playfair algorithm.\nb) With secret key: DUYTAN, encrypt the plaintext “DUYTANUNIVERSITY” using the Playfair cipher.\na) Overall Idea of the Playfair Algorithm:\nThe Playfair cipher is a multi-letter (digram) substitution cipher that encrypts pairs of letters instead of single\nletters, making frequency analysis much harder than monoalphabetic ciphers. It constructs a 5 × 5 key\nmatrix by filling in the unique letters of a secret keyword first (combining I and J into one cell), followed by\nthe remaining letters of the alphabet in order. The plaintext is split into pairs (inserting a filler letter such as X\nbetween identical adjacent letters in the same pair or at the end if the length is odd). Each pair is encrypted\nusing three rules: (1) Same row: replace each letter with the one immediately to its right (wrapping around);\n(2) Same column: replace each letter with the one immediately below (wrapping around); (3) Rectangle\n(different row and column): replace each letter with the one in the same row at the column of the other letter.\nb) Encryption of “DUYTANUNIVERSITY” with Key = “DUYTAN”:\nStep 1 – Build the 5 × 5 Matrix (Key: D, U, Y, T, A, N — no duplicates; I/J merged):\nRow / Col Col 0 Col 1 Col 2 Col 3 Col 4\nRow 0 D U Y T A\nRow 1 N B C E F\nRow 2 G H I / J K L\nRow 3 M O P Q R\nRow 4 S V W X Z\nStep 2 – Split Plaintext into Digrams:\nDUYTANUNIVERSITY (16 letters, no duplicate letters within any pair) → DU | YT | AN | UN | IV | ER | SI |\nTY .\nStep 3 – Encrypt Each Pair:\n• DU : D(0,0), U(0,1) → Same Row 0 → Shift right → UY\n• YT : Y(0,2), T(0,3) → Same Row 0 → Shift right → TA\n• AN : A(0,4), N(1,0) → Rectangle → A(0,4)→D(0,0), N(1,0)→F(1,4) → DF\n• UN : U(0,1), N(1,0) → Rectangle → U(0,1)→D(0,0), N(1,0)→B(1,1) → DB\n• IV : I(2,2), V(4,1) → Rectangle → I(2,2)→H(2,1), V(4,1)→W(4,2) → HW\n• ER : E(1,3), R(3,4) → Rectangle → E(1,3)→F(1,4), R(3,4)→Q(3,3) → FQ\n• SI : S(4,0), I(2,2) → Rectangle → S(4,0)→W(4,2), I(2,2)→G(2,0) → WG\n• TY : T(0,3), Y(0,2) → Same Row 0 → Shift right → AT\nFinal Ciphertext: UYTADFDBHWFQWGAT"
      },
      {
        "id": 3,
        "title": "Essay Question 3 (Caesar Cipher):",
        "body": "a) Describe the overall idea of the Caesar Cipher algorithm.\nb) Use the Caesar Cipher to encrypt the message “DUYTANUNIVERSITY” with shift key k = 7.\na) Overall Idea of the Caesar Cipher Algorithm:\nThe Caesar cipher is the simplest monoalphabetic substitution cipher. Each letter in the English alphabet is\nmapped to a numerical value from 0 to 25 (A = 0, B = 1, …, Z = 25). To encrypt a message, each plaintext\nletter p is shifted forward by a fixed number of positions k (where 1 ≤ k ≤ 25 ), wrapping around from Z back to\nA using modulo 26 arithmetic: C = E(k, p) = (p + k) mod 26 . Decryption shifts each ciphertext letter backward\nby k : p = D(k, C) = (C − k) mod 26 .\nb) Encryption of “DUYTANUNIVERSITY” with Key k = 7:\nPlaintext (p) D U Y T A N U N I V E R S I T Y\nNumeric (p) 3 20 24 19 0 13 20 13 8 21 4 17 18 8 19 24\np + 7 10 27 31 26 7 20 27 20 15 28 11 24 25 15 26 31\n(p + 7) mod 26 10 1 5 0 7 20 1 20 15 2 11 24 25 15 0 5\nCiphertext (C) K B F A H U B U P C L Y Z P A F\nFinal Ciphertext: KBFAHUBUPCLYZPAF"
      },
      {
        "id": 4,
        "title": "Essay Question 4 (Model of Cryptographic System):",
        "body": "A cryptographic system is defined as a five-tuple (P, C, K, E, D). Clearly explain the meaning and role of\neach component in this five-tuple and draw the Model of a Cryptographic System.\n1. Meaning and Role of the Five-Tuple (P, C, K, E, D):\nP (Plaintext Space): The finite set of all possible original, intelligible messages or data units that can be\nfed into the encryption system as input.\nC (Ciphertext Space): The finite set of all possible scrambled, unreadable output messages produced\nafter applying the encryption transformation.\nK (Key Space): The finite set of all possible secret parameters (keys) available to control the encryption\nand decryption transformations.\nE (Encryption Algorithm Family): A set of encryption functions E : P → C indexed by key k ∈ K . For a\nk\ngiven key k , E transforms plaintext x ∈ P into ciphertext y = E (x) ∈ C .\nk k\nD (Decryption Algorithm Family): A set of decryption functions D : C → P indexed by key k' ∈ K . It\nk'\nreverses the encryption process to recover the original plaintext: D (E (x)) = x (where k' = k in symmetric\nk' k\nsystems, and k' ≠ k in asymmetric systems).\n2. Conventional (Symmetric) Cryptographic System Model:\nKey Source (K)\nGenerates secret key k\n↙ (Key k ) Secure Channel (Key k ) ↘\n──[ Insecure Channel ]── ▶\nSender Encryption Algorithm Decryption Algorithm Recipient\n→ Ciphertext C →\nPlaintext P C = E k (P) P = D k (C) Plaintext P\n(Opponent / Cryptanalyst)"
      }
    ]
  }
};

const ROADMAP_DATA = [
  {
    "date": "Chủ Nhật, 13/12/2026",
    "phase": "Giai đoạn 1: Khởi động & Nắm khung 2 môn Tiếng Anh",
    "focus": "DTE CS 231 + CMU-CS 376",
    "sessions": [
      {
        "id": "d13-s",
        "time": "08:30 – 11:00",
        "subject": "DTE CS 231",
        "title": "Học từ vựng + Module 1 & 2 (CMCN 1–4, Digitalization vs Intelligence, ML/DL)",
        "targetTab": "cs231",
        "targetFilter": "Module 1"
      },
      {
        "id": "d13-c",
        "time": "14:00 – 16:30",
        "subject": "CMU-CS 376",
        "title": "Phần I Mật mã học (Câu 1–46): CIA Triad, Substitution/Transposition, DES/Feistel",
        "targetTab": "cs376",
        "targetFilter": "Phần I"
      },
      {
        "id": "d13-t",
        "time": "20:30 – 22:30",
        "subject": "POS 351 + Từ vựng",
        "title": "Duy trì 1 đề POS 351 (web riêng) + Lật Flashcard 40 thuật ngữ tiếng Anh DTE CS 231",
        "targetTab": "vocab",
        "targetFilter": "DTE CS 231"
      }
    ]
  },
  {
    "date": "Thứ Hai, 14/12/2026",
    "phase": "Giai đoạn 1: Khởi động & Nắm khung 2 môn Tiếng Anh",
    "focus": "DTE CS 231 + CR 250",
    "sessions": [
      {
        "id": "d14-s",
        "time": "08:30 – 11:00",
        "subject": "DTE CS 231",
        "title": "Module 3 Orange3 Widgets + Part II Dr. Man (ASEAN+3, DEFA, RCEP, Digital Divide)",
        "targetTab": "cs231",
        "targetFilter": "Module 3"
      },
      {
        "id": "d14-c",
        "time": "14:00 – 16:30",
        "subject": "CR 250",
        "title": "Chuyên đề 1 & 2 (Câu 1–40): Von Neumann/Harvard, Bus, RAM/ROM/Cache, HDD/SSD",
        "targetTab": "cr250",
        "targetFilter": "Chuyên đề 1"
      },
      {
        "id": "d14-t",
        "time": "21:15 – 22:45",
        "subject": "DTE CS 231",
        "title": "Thành thạo công thức Confusion Matrix (Precision, Recall, Accuracy, F1) & 5 bài tính toán",
        "targetTab": "cs231",
        "targetFilter": "comp"
      }
    ]
  },
  {
    "date": "Thứ Ba, 15/12/2026",
    "phase": "Giai đoạn 1: Quét lý thuyết & Dạng bài cốt lõi",
    "focus": "CR 250 + CMU-CS 376",
    "sessions": [
      {
        "id": "d15-s",
        "time": "08:30 – 11:00",
        "subject": "CR 250",
        "title": "Chuyên đề 3 & 4 (Câu 41–101): CPU, ALU/CU, ISA, CISC/RISC, Pipeline 5 tầng, Ngắt & System Call",
        "targetTab": "cr250",
        "targetFilter": "Chuyên đề 3"
      },
      {
        "id": "d15-c",
        "time": "14:00 – 16:30",
        "subject": "CMU-CS 376",
        "title": "Phần II RSA, Chữ ký số & IPsec/VPN (Câu 47–70): AH vs ESP, Tunnel vs Transport, IKE Phase 1/2",
        "targetTab": "cs376",
        "targetFilter": "Phần II"
      },
      {
        "id": "d15-t",
        "time": "20:30 – 22:30",
        "subject": "POS 351 + Từ vựng",
        "title": "Ôn POS 351 (web riêng) + Lật Flashcard 40 thuật ngữ Mật mã & Cisco CMU-CS 376",
        "targetTab": "vocab",
        "targetFilter": "CMU-CS 376"
      }
    ]
  },
  {
    "date": "Thứ Tư, 16/12/2026",
    "phase": "Giai đoạn 2: Chạy nước rút POS 351 & Giữ nhịp 3 môn sau",
    "focus": "Ưu tiên POS 351 (thi 18/12) + Nhắc nhớ DTE CS 231",
    "sessions": [
      {
        "id": "d16-s",
        "time": "08:30 – 11:00",
        "subject": "POS 351 (AI)",
        "title": "Tổng ôn chuyên sâu POS 351 trên web riêng (giảm tải 3 môn sau để dồn lực thi 18/12)",
        "targetTab": "roadmap",
        "targetFilter": "ALL"
      },
      {
        "id": "d16-c",
        "time": "14:00 – 16:30",
        "subject": "POS 351 (AI)",
        "title": "Thi thử & rà soát các câu hay sai của POS 351 trên web riêng",
        "targetTab": "roadmap",
        "targetFilter": "ALL"
      },
      {
        "id": "d16-t",
        "time": "21:15 – 22:30",
        "subject": "DTE CS 231",
        "title": "Làm nhanh 1 lượt 50 câu DTE CS 231 để không quên kiến thức",
        "targetTab": "cs231",
        "targetFilter": "ALL"
      }
    ]
  },
  {
    "date": "Thứ Năm, 17/12/2026",
    "phase": "Giai đoạn 2: Chạy nước rút POS 351",
    "focus": "100% tập trung POS 351",
    "sessions": [
      {
        "id": "d17-s",
        "time": "08:30 – 11:30",
        "subject": "POS 351 (AI)",
        "title": "Rà toàn bộ ngân hàng câu hỏi POS 351 trên web riêng",
        "targetTab": "roadmap",
        "targetFilter": "ALL"
      },
      {
        "id": "d17-c",
        "time": "14:00 – 16:30",
        "subject": "POS 351 (AI)",
        "title": "Luyện đề tốc độ POS 351 & chuẩn bị giấy tờ/dụng cụ thi",
        "targetTab": "roadmap",
        "targetFilter": "ALL"
      },
      {
        "id": "d17-t",
        "time": "20:30 – 22:00",
        "subject": "Nghỉ ngơi & Nhắc từ khóa",
        "title": "Xem nhẹ bảng thuật ngữ DTE CS 231 trước khi ngủ (ngủ trước 23:00)",
        "targetTab": "vocab",
        "targetFilter": "DTE CS 231"
      }
    ]
  },
  {
    "date": "Thứ Sáu, 18/12/2026",
    "phase": "NGÀY THI 1: POS 351 AI (18:00 — Tòa E HK)",
    "focus": "Thi POS 351 lúc 18:00",
    "sessions": [
      {
        "id": "d18-s",
        "time": "09:00 – 11:00",
        "subject": "POS 351 (AI)",
        "title": "Ôn nhẹ công thức/câu dễ nhầm POS 351, giữ đầu óc tỉnh táo",
        "targetTab": "roadmap",
        "targetFilter": "ALL"
      },
      {
        "id": "d18-c",
        "time": "14:00 – 16:30",
        "subject": "Nghỉ ngơi & Di chuyển",
        "title": "Nghỉ trưa, ăn nhẹ, có mặt tại Tòa E - HK trước 17:30",
        "targetTab": "roadmap",
        "targetFilter": "ALL"
      },
      {
        "id": "d18-t",
        "time": "18:00 – 19:30",
        "subject": "THI POS 351 AI",
        "title": "🎯 CHÍNH THỨC THI POS 351 AI tại Tòa E - HK!",
        "targetTab": "roadmap",
        "targetFilter": "ALL"
      }
    ]
  },
  {
    "date": "Thứ Bảy, 19/12/2026",
    "phase": "Giai đoạn 3: Dồn lực DTE CS 231 (Thi 22/12) + Cày thuật toán CR 250",
    "focus": "DTE CS 231 (60%) + CR 250 (40%)",
    "sessions": [
      {
        "id": "d19-s",
        "time": "08:30 – 11:30",
        "subject": "DTE CS 231",
        "title": "Tổng ôn kỹ Part I (Prof. Hong Q1–40) + đọc kỹ giải thích tiếng Việt từng câu",
        "targetTab": "cs231",
        "targetFilter": "Module 1"
      },
      {
        "id": "d19-c",
        "time": "14:00 – 17:00",
        "subject": "CR 250",
        "title": "Chuyên đề 5 (Câu 102–131) + Tự luận Lập lịch CPU (SRTF, Priority Preemptive, Round Robin) & Banker",
        "targetTab": "cr250",
        "targetFilter": "essay"
      },
      {
        "id": "d19-t",
        "time": "20:30 – 22:30",
        "subject": "DTE CS 231",
        "title": "Tổng ôn Part II (Dr. Man Q41–50) + Luyện bộ sinh đề Confusion Matrix",
        "targetTab": "cs231",
        "targetFilter": "Part II"
      }
    ]
  },
  {
    "date": "Chủ Nhật, 20/12/2026",
    "phase": "Giai đoạn 3: Chốt hạ DTE CS 231 + Giải bài tập CR 250",
    "focus": "DTE CS 231 (60%) + CR 250 (40%)",
    "sessions": [
      {
        "id": "d20-s",
        "time": "08:30 – 11:30",
        "subject": "DTE CS 231",
        "title": "Thi thử 40 câu ngẫu nhiên DTE CS 231 (Closed-book simulation) + 5 câu tính toán",
        "targetTab": "cs231",
        "targetFilter": "quiz"
      },
      {
        "id": "d20-c",
        "time": "14:00 – 17:00",
        "subject": "CR 250",
        "title": "Chuyên đề 6 & 7 (Câu 132–180) + Tự luận Thay thế trang (FIFO, LRU, OPT) & Cấp phát bộ nhớ",
        "targetTab": "cr250",
        "targetFilter": "essay"
      },
      {
        "id": "d20-t",
        "time": "20:00 – 22:30",
        "subject": "DTE CS 231",
        "title": "Ôn lại toàn bộ câu làm sai & thuộc lòng 4 công thức Confusion Matrix + lý do chọn Recall/Precision",
        "targetTab": "cs231",
        "targetFilter": "comp"
      }
    ]
  },
  {
    "date": "Thứ Hai, 21/12/2026",
    "phase": "Giai đoạn 3: Tổng duyệt cuối cùng DTE CS 231",
    "focus": "90% DTE CS 231 + 10% CMU-CS 376",
    "sessions": [
      {
        "id": "d21-s",
        "time": "08:30 – 11:30",
        "subject": "DTE CS 231",
        "title": "Rà lại 100% 50 câu MCQ + 5 câu tính toán (đảm bảo đạt >95% độ chính xác)",
        "targetTab": "cs231",
        "targetFilter": "ALL"
      },
      {
        "id": "d21-c",
        "time": "14:00 – 16:30",
        "subject": "DTE CS 231",
        "title": "Lật nhanh bảng từ vựng tiếng Anh DTE CS 231 + luyện giải thích ngắn gọn bằng tiếng Anh",
        "targetTab": "vocab",
        "targetFilter": "DTE CS 231"
      },
      {
        "id": "d21-t",
        "time": "21:15 – 22:30",
        "subject": "CMU-CS 376",
        "title": "Làm thử 1 bài tự luận Caesar + Playfair key DUYTAN để giữ cảm giác",
        "targetTab": "cs376",
        "targetFilter": "essay"
      }
    ]
  },
  {
    "date": "Thứ Ba, 22/12/2026",
    "phase": "NGÀY THI 2: DTE CS 231 (18:00 — 254 NVL)",
    "focus": "Thi DTE CS 231 lúc 18:00 + Chuyển trục sang CR 250",
    "sessions": [
      {
        "id": "d22-s",
        "time": "08:30 – 11:00",
        "subject": "DTE CS 231",
        "title": "Đọc lại 5 câu Confusion Matrix (nhớ kỹ bảng TP=30, FP=10, TN=20, FN=40) + các câu bẫy",
        "targetTab": "cs231",
        "targetFilter": "comp"
      },
      {
        "id": "d22-c",
        "time": "14:00 – 16:30",
        "subject": "Nghỉ ngơi & Di chuyển",
        "title": "Nghỉ ngơi, chuẩn bị máy tính bỏ túi (nếu được phép) & có mặt tại 254 NVL trước 17:30",
        "targetTab": "roadmap",
        "targetFilter": "ALL"
      },
      {
        "id": "d22-t",
        "time": "18:00 – 19:30",
        "subject": "THI DTE CS 231",
        "title": "🎯 CHÍNH THỨC THI DTE CS 231 tại 254 NVL! (Tối về nghỉ sớm)",
        "targetTab": "roadmap",
        "targetFilter": "ALL"
      }
    ]
  },
  {
    "date": "Thứ Tư, 23/12/2026",
    "phase": "Giai đoạn 4: Tổng lực 100% CR 250 (Thi 15:30 ngày 24/12)",
    "focus": "100% CR 250 (179 MCQ + 41 Câu ngắn + 11 Tự luận)",
    "sessions": [
      {
        "id": "d23-s",
        "time": "08:00 – 11:30",
        "subject": "CR 250",
        "title": "Quét tốc độ cao 179 câu Trắc nghiệm CR 250 (chia 2 lượt: Câu 1–90 và Câu 91–180)",
        "targetTab": "cr250",
        "targetFilter": "quiz"
      },
      {
        "id": "d23-c",
        "time": "13:30 – 17:00",
        "subject": "CR 250",
        "title": "Lật Flashcard 41 Câu hỏi ngắn + Công thức AMAT, EAT, Speedup Pipeline, Dịch địa chỉ Hex",
        "targetTab": "cr250",
        "targetFilter": "short"
      },
      {
        "id": "d23-t",
        "time": "21:15 – 23:15",
        "subject": "CR 250",
        "title": "Viết tay giải lại 11 bài Tự luận CR 250 (Gantt chart SRTF/Priority/RR, Banker, FIFO/LRU/OPT, First/Best-fit)",
        "targetTab": "cr250",
        "targetFilter": "essay"
      }
    ]
  },
  {
    "date": "Thứ Năm, 24/12/2026",
    "phase": "NGÀY THI 3: CR 250 (15:30 — 254 NVL) + Chuyển sang CMU-CS 376",
    "focus": "Thi CR 250 lúc 15:30 — Tối khởi động CMU-CS 376",
    "sessions": [
      {
        "id": "d24-s",
        "time": "08:30 – 11:30",
        "subject": "CR 250",
        "title": "Tổng rà câu sai CR 250 + xem lại công thức tính địa chỉ Paging/Segmentation & C-SCAN/LOOK/C-LOOK",
        "targetTab": "cr250",
        "targetFilter": "ALL"
      },
      {
        "id": "d24-c",
        "time": "15:30 – 17:00",
        "subject": "THI CR 250",
        "title": "🎯 CHÍNH THỨC THI CR 250 tại 254 NVL!",
        "targetTab": "roadmap",
        "targetFilter": "ALL"
      },
      {
        "id": "d24-t",
        "time": "20:00 – 22:30",
        "subject": "CMU-CS 376",
        "title": "Khởi động tổng lực CMU-CS 376: Làm 46 câu Phần I (Mật mã cổ điển, đối xứng & bất đối xứng)",
        "targetTab": "cs376",
        "targetFilter": "Phần I"
      }
    ]
  },
  {
    "date": "Thứ Sáu, 25/12/2026",
    "phase": "Giai đoạn 5: Dồn toàn lực CMU-CS 376 (98 MCQ + 20 Short + 4 Essay)",
    "focus": "100% CMU-CS 376",
    "sessions": [
      {
        "id": "d25-s",
        "time": "08:30 – 11:30",
        "subject": "CMU-CS 376",
        "title": "Phần II (Câu 47–70: RSA, Digital Signature, IPsec AH/ESP, IKE) + Phần III (Câu 68–98: Cisco ACL, Port-Security, DHCP Snooping, WLAN)",
        "targetTab": "cs376",
        "targetFilter": "Phần III"
      },
      {
        "id": "d25-c",
        "time": "14:00 – 17:00",
        "subject": "CMU-CS 376",
        "title": "Học thuộc 20 Câu trả lời ngắn (Short Answers) bằng tiếng Anh + Bảng từ vựng Mật mã & Cisco",
        "targetTab": "cs376",
        "targetFilter": "short"
      },
      {
        "id": "d25-t",
        "time": "21:15 – 23:00",
        "subject": "CMU-CS 376",
        "title": "Luyện viết trọn vẹn 4 bài Tự luận (Essay 1 RSA p=3, q=17, M=14; Essay 2 Playfair; Essay 3 Caesar; Essay 4 5-tuple)",
        "targetTab": "cs376",
        "targetFilter": "essay"
      }
    ]
  },
  {
    "date": "Thứ Bảy, 26/12/2026",
    "phase": "Giai đoạn 5: Tổng duyệt cuối cùng trước giờ G (Thi sáng sớm 07:30 27/12)",
    "focus": "100% CMU-CS 376 — Ngủ sớm trước 22:30",
    "sessions": [
      {
        "id": "d26-s",
        "time": "08:30 – 11:30",
        "subject": "CMU-CS 376",
        "title": "Thi thử toàn bộ 98 câu MCQ CMU-CS 376 (chú ý các câu Choose two / Choose three)",
        "targetTab": "cs376",
        "targetFilter": "quiz"
      },
      {
        "id": "d26-c",
        "time": "14:00 – 17:00",
        "subject": "CMU-CS 376",
        "title": "Viết lại không nhìn tài liệu 4 bài Essay + 20 câu Short Answers + tính Wildcard Mask (/29 -> 0.0.0.7, /24 -> 0.0.0.255)",
        "targetTab": "cs376",
        "targetFilter": "essay"
      },
      {
        "id": "d26-t",
        "time": "19:30 – 21:30",
        "subject": "CMU-CS 376",
        "title": "Rà lại câu sai lần cuối, đặt 2 báo thức cho ca thi sáng 07:30 và đi ngủ sớm!",
        "targetTab": "cs376",
        "targetFilter": "ALL"
      }
    ]
  },
  {
    "date": "Chủ Nhật, 27/12/2026",
    "phase": "NGÀY THI 4 (CA CUỐI): CMU-CS 376 (07:30 — Tòa E HK)",
    "focus": "Hoàn thành kỳ thi HK1!",
    "sessions": [
      {
        "id": "d27-s",
        "time": "06:15 – 07:00",
        "subject": "Chuẩn bị & Di chuyển",
        "title": "Ăn sáng đầy đủ, có mặt tại Tòa E - HK trước 07:10",
        "targetTab": "roadmap",
        "targetFilter": "ALL"
      },
      {
        "id": "d27-c",
        "time": "07:30 – 09:00",
        "subject": "THI CMU-CS 376",
        "title": "🏆 CHÍNH THỨC THI CMU-CS 376 tại Tòa E - HK — VỀ ĐÍCH HK1!",
        "targetTab": "roadmap",
        "targetFilter": "ALL"
      }
    ]
  }
];

const VOCAB_DATA = [
  {
    "subject": "DTE CS 231",
    "group": "Industrial Revolutions & AI Era",
    "term": "Industrial Revolution (1st–4th)",
    "meaning": "Cách mạng công nghiệp lần 1–4",
    "clue": "1st: Steam (hơi nước); 2nd: Electricity (điện); 3rd: Computer/Internet (knowledge work); 4th: AI & Smart Systems (decision & action)."
  },
  {
    "subject": "DTE CS 231",
    "group": "Industrial Revolutions & AI Era",
    "term": "Physical Work vs. Knowledge Work",
    "meaning": "Lao động chân tay vs. Lao động tri thức",
    "clue": "CMCN 1 & 2 thay đổi physical work; CMCN 3 & 4 biến đổi knowledge work."
  },
  {
    "subject": "DTE CS 231",
    "group": "Industrial Revolutions & AI Era",
    "term": "Digitalization vs. Intelligence",
    "meaning": "Số hóa vs. Trí tuệ nhân tạo tự chủ",
    "clue": "Digitalization hỗ trợ con người ra quyết định; Intelligence (AI Agent) tự ra quyết định & thực thi hành động."
  },
  {
    "subject": "DTE CS 231",
    "group": "Industrial Revolutions & AI Era",
    "term": "Platform Business Model",
    "meaning": "Mô hình kinh doanh nền tảng",
    "clue": "Connect producers and consumers (kết nối người cung cấp & người tiêu dùng, không trực tiếp sản xuất)."
  },
  {
    "subject": "DTE CS 231",
    "group": "Industrial Revolutions & AI Era",
    "term": "AI Agent Business Model",
    "meaning": "Mô hình kinh doanh tác nhân AI",
    "clue": "Performing tasks end-to-end (tự động thực hiện trọn gói tác vụ thay người dùng, tiến hóa từ Traditional → Platform → AI Agent)."
  },
  {
    "subject": "DTE CS 231",
    "group": "Industrial Revolutions & AI Era",
    "term": "Knowledge Creation",
    "meaning": "Sáng tạo tri thức mới",
    "clue": "Đỉnh cao của tháp tri thức: phát triển ý tưởng/phác đồ mới chưa từng có (developing a new treatment idea)."
  },
  {
    "subject": "DTE CS 231",
    "group": "Industrial Revolutions & AI Era",
    "term": "Critical Thinking",
    "meaning": "Tư duy phản biện",
    "clue": "Kiểm chứng, đối chiếu và đánh giá độ chính xác của câu trả lời do AI tạo ra thay vì tin mù quáng."
  },
  {
    "subject": "DTE CS 231",
    "group": "Machine Learning & Deep Learning",
    "term": "Traditional Programming",
    "meaning": "Lập trình truyền thống",
    "clue": "Con người viết sẵn tập luật (rules/if-else) để máy chạy; ngược với ML là máy học từ training data."
  },
  {
    "subject": "DTE CS 231",
    "group": "Machine Learning & Deep Learning",
    "term": "Supervised Learning",
    "meaning": "Học có giám sát",
    "clue": "Training data có sẵn nhãn đáp án đúng (labeled data / correct answers)."
  },
  {
    "subject": "DTE CS 231",
    "group": "Machine Learning & Deep Learning",
    "term": "Unsupervised Learning",
    "meaning": "Học không giám sát",
    "clue": "Dữ liệu không nhãn (unlabeled), AI tự tìm nhóm tương đồng (clustering customer groups)."
  },
  {
    "subject": "DTE CS 231",
    "group": "Machine Learning & Deep Learning",
    "term": "Reinforcement Learning",
    "meaning": "Học tăng cường",
    "clue": "Học qua thử-sai và điểm thưởng/phạt (rewards and experience)."
  },
  {
    "subject": "DTE CS 231",
    "group": "Machine Learning & Deep Learning",
    "term": "Deep Learning",
    "meaning": "Học sâu",
    "clue": "Tự động trích xuất đặc trưng (automatically finds useful features) qua mạng nơ-ron nhiều lớp."
  },
  {
    "subject": "DTE CS 231",
    "group": "Machine Learning & Deep Learning",
    "term": "Overfitting",
    "meaning": "Quá khớp (học vẹt)",
    "clue": "Accuracy rất cao trên tập train (99%) nhưng tụt mạnh trên dữ liệu mới/test (60%)."
  },
  {
    "subject": "DTE CS 231",
    "group": "Machine Learning & Deep Learning",
    "term": "Classification vs. Regression",
    "meaning": "Phân loại vs. Hồi quy",
    "clue": "Classification dự đoán nhãn rời rạc (phá sản Yes/No); Regression dự đoán giá trị số liên tục."
  },
  {
    "subject": "DTE CS 231",
    "group": "Orange3 & Evaluation Metrics",
    "term": "Feature Statistics",
    "meaning": "Widget thống kê đặc trưng (Orange3)",
    "clue": "Xem mean, median, standard deviation, min, max và missing values."
  },
  {
    "subject": "DTE CS 231",
    "group": "Orange3 & Evaluation Metrics",
    "term": "Select Columns",
    "meaning": "Widget chọn cột biến (Orange3)",
    "clue": "Phân chia cột nào là Features (đầu vào), Target (mục tiêu), hoặc Ignored."
  },
  {
    "subject": "DTE CS 231",
    "group": "Orange3 & Evaluation Metrics",
    "term": "Predictions / Confusion Matrix",
    "meaning": "Widget dự đoán / Ma trận nhầm lẫn",
    "clue": "Predictions áp mô hình lên dữ liệu mới; Confusion Matrix đối chiếu Actual vs. Predicted."
  },
  {
    "subject": "DTE CS 231",
    "group": "Orange3 & Evaluation Metrics",
    "term": "Box Plot & Outliers",
    "meaning": "Biểu đồ hộp & Điểm ngoại lai",
    "clue": "Box Plot dùng tứ phân vị (IQR) để phát hiện outliers hiệu quả nhất."
  },
  {
    "subject": "DTE CS 231",
    "group": "Orange3 & Evaluation Metrics",
    "term": "False Negative (FN) & Recall",
    "meaning": "Âm tính giả (bỏ sót) & Độ nhạy",
    "clue": "Bệnh nhân CÓ bệnh (Actual +) nhưng đoán KHÔNG (Predicted -) = FN. Y tế ưu tiên Recall = TP/(TP+FN) để giảm FN."
  },
  {
    "subject": "DTE CS 231",
    "group": "Orange3 & Evaluation Metrics",
    "term": "False Positive (FP) & Precision",
    "meaning": "Dương tính giả (báo nhầm) & Độ chính xác dương",
    "clue": "Người khỏe mạnh (Actual -) nhưng đoán CÓ bệnh (Predicted +) = FP. Precision = TP/(TP+FP)."
  },
  {
    "subject": "DTE CS 231",
    "group": "Asian Community (Dr. Man)",
    "term": "Transnational / Transethnic Community",
    "meaning": "Cộng đồng xuyên quốc gia / xuyên sắc tộc",
    "clue": "Mục tiêu của Eurasia Foundation: tạo cách sống và hợp tác chung vượt qua biên giới quốc gia."
  },
  {
    "subject": "DTE CS 231",
    "group": "Asian Community (Dr. Man)",
    "term": "ASEAN Plus Three (APT)",
    "meaning": "Cơ chế hợp tác ASEAN+3",
    "clue": "10 nước ASEAN + Trung Quốc, Nhật Bản, Hàn Quốc (thúc đẩy Cộng đồng Đông Á)."
  },
  {
    "subject": "DTE CS 231",
    "group": "Asian Community (Dr. Man)",
    "term": "Digital Divide",
    "meaning": "Khoảng cách số",
    "clue": "Sự chênh lệch về hạ tầng internet tốc độ cao và kỹ năng số/AI giữa các nước phát triển và đang phát triển."
  },
  {
    "subject": "DTE CS 231",
    "group": "Asian Community (Dr. Man)",
    "term": "DEFA & RCEP",
    "meaning": "Hiệp định Kinh tế số ASEAN & Hiệp định RCEP",
    "clue": "DEFA: luân chuyển dữ liệu & kinh tế số ASEAN; RCEP: FTA lớn nhất thế giới (ASEAN + 5 đối tác)."
  },
  {
    "subject": "DTE CS 231",
    "group": "Asian Community (Dr. Man)",
    "term": "Unity in Diversity",
    "meaning": "Thống nhất trong đa dạng",
    "clue": "Hợp tác hướng tới thịnh vượng chung nhưng vẫn tôn trọng bản sắc văn hóa, tôn giáo, lịch sử riêng."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Security Fundamentals & Attacks",
    "term": "CIA Triad",
    "meaning": "Bộ ba bảo mật: Bí mật – Toàn vẹn – Sẵn sàng",
    "clue": "Confidentiality (chống tiết lộ trái phép), Integrity (chống sửa đổi), Availability (chống DoS)."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Security Fundamentals & Attacks",
    "term": "Authenticity & Nonrepudiation",
    "meaning": "Tính xác thực & Tính chống chối bỏ",
    "clue": "Authenticity: xác minh danh tính/nguồn gốc; Nonrepudiation: người gửi không thể chối bỏ đã ký/gửi."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Security Fundamentals & Attacks",
    "term": "Masquerade & Replay Attack",
    "meaning": "Tấn công giả mạo & Tấn công phát lại",
    "clue": "Masquerade: một thực thể giả danh thực thể khác (pretends to be a different entity)."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Security Fundamentals & Attacks",
    "term": "Traffic-flow Confidentiality",
    "meaning": "Bảo mật luồng lưu lượng",
    "clue": "Bảo vệ thông tin có thể suy ra từ việc quan sát luồng gói tin (observation of traffic flows)."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Classical & Symmetric Ciphers",
    "term": "Plaintext vs. Ciphertext",
    "meaning": "Bản rõ vs. Bản mã",
    "clue": "Plaintext: dữ liệu gốc đọc được; Ciphertext: dữ liệu đã mã hóa không đọc được."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Classical & Symmetric Ciphers",
    "term": "Substitution vs. Transposition (Permutation)",
    "meaning": "Mã thay thế vs. Mã hoán vị",
    "clue": "Substitution: thay ký tự này bằng ký tự khác; Transposition/Permutation: giữ nguyên ký tự, chỉ đảo vị trí."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Classical & Symmetric Ciphers",
    "term": "Polyalphabetic Cipher & Digrams",
    "meaning": "Mã thay thế đa bảng & Cặp 2 chữ cái",
    "clue": "Polyalphabetic: dùng nhiều bảng thay thế khác nhau dọc bản rõ; Digrams: cặp 2 chữ cái liền nhau (Playfair)."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Classical & Symmetric Ciphers",
    "term": "Steganography vs. Cryptanalysis",
    "meaning": "Kỹ thuật giấu tin vs. Thám mã",
    "clue": "Steganography: giấu sự tồn tại của thông điệp (trong ảnh); Cryptanalysis: phá mã không biết khóa."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Classical & Symmetric Ciphers",
    "term": "Brute-force vs. Ciphertext-only Attack",
    "meaning": "Tấn công vét cạn vs. Chỉ biết bản mã",
    "clue": "Brute-force: thử mọi khóa có thể; Ciphertext-only: dễ phòng thủ nhất vì kẻ tấn công có ít thông tin nhất."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Classical & Symmetric Ciphers",
    "term": "Timing Attack",
    "meaning": "Tấn công định thời",
    "clue": "Phụ thuộc vào thời gian chạy của thuật toán giải mã (running time of decryption algorithm)."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Classical & Symmetric Ciphers",
    "term": "Block Cipher vs. Stream Cipher",
    "meaning": "Mã khối vs. Mã dòng",
    "clue": "Block: mã hóa cả khối cố định (dùng nhiều trên mạng); Stream: mã hóa từng bit hoặc từng byte."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Classical & Symmetric Ciphers",
    "term": "Feistel Structure, Confusion & S-box",
    "meaning": "Cấu trúc Feistel, Tính xáo trộn & Hộp thế S-box",
    "clue": "DES dùng Feistel; hàm F tạo Confusion; nhiều vòng (rounds) càng khó thám mã; cột S-box dùng bent functions."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Asymmetric Cryptography, RSA & PKI",
    "term": "Asymmetric / Public-Key Encryption",
    "meaning": "Mã hóa bất đối xứng / Khóa công khai",
    "clue": "Dùng 2 khóa liên quan toán học (Public Key & Private Key); dùng cho cả Confidentiality và Authentication."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Asymmetric Cryptography, RSA & PKI",
    "term": "Trap-door One-way Function & Pre-image Resistance",
    "meaning": "Hàm một chiều cửa sập & Tính kháng tiền ảnh",
    "clue": "Hash không thể dịch ngược mật khẩu nhờ pre-image resistance; RSA dựa trên bài toán phân tích thừa số n = p*q."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Asymmetric Cryptography, RSA & PKI",
    "term": "Digital Signature & Public Key Certificate",
    "meaning": "Chữ ký số & Chứng chỉ khóa công khai",
    "clue": "Digital Signature đảm bảo Authenticity, Integrity, Non-repudiation; Certificate xác nhận chủ thể giữ Private Key."
  },
  {
    "subject": "CMU-CS 376",
    "group": "IPsec & VPN",
    "term": "ESP vs. AH (IPsec)",
    "meaning": "Giao thức ESP vs. AH",
    "clue": "ESP (RFC 4303) hỗ trợ cả Confidentiality (mã hóa) & Integrity; AH chỉ xác thực toàn vẹn, KHÔNG mã hóa."
  },
  {
    "subject": "CMU-CS 376",
    "group": "IPsec & VPN",
    "term": "Tunnel Mode vs. Transport Mode",
    "meaning": "Chế độ đường hầm vs. Chế độ vận chuyển",
    "clue": "Tunnel mode: bảo vệ toàn bộ gói IP gốc (gắn header mới với IP của 2 VPN gateway); Transport: chừa IP header gốc."
  },
  {
    "subject": "CMU-CS 376",
    "group": "IPsec & VPN",
    "term": "Diffie-Hellman (DH) & IKE Phase 1/2",
    "meaning": "Trao đổi khóa DH & Giai đoạn IKE",
    "clue": "DH thiết lập khóa bí mật chung qua mạng không tin cậy; IKE Phase 1 đàm phán HAGLE (Hashing, Auth, Group, Lifetime, Encryption)."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Cisco Network Security (ACL, Switch, WLAN)",
    "term": "Wildcard Mask (0 = match, 1 = ignore)",
    "meaning": "Mặt nạ đại diện trong ACL",
    "clue": "Bit 0: khớp chính xác; Bit 1: bỏ qua. Từ khóa 'host' = 0.0.0.0; 'any' = 255.255.255.255. /29 → 0.0.0.7; /24 → 0.0.0.255."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Cisco Network Security (ACL, Switch, WLAN)",
    "term": "Standard ACL vs. Extended ACL",
    "meaning": "ACL chuẩn (1–99) vs. ACL mở rộng (100–199)",
    "clue": "Standard chỉ lọc theo Source IP; Extended lọc theo Protocol, Source/Dest IP và TCP/UDP Port."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Cisco Network Security (ACL, Switch, WLAN)",
    "term": "Port Security & Sticky MAC",
    "meaning": "Bảo mật cổng Switch & Học MAC tĩnh động",
    "clue": "switchport port-security mac-address sticky lưu MAC học được vào running-config."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Cisco Network Security (ACL, Switch, WLAN)",
    "term": "DHCP Snooping & SPAN",
    "meaning": "Chống giả mạo DHCP & Giám sát lưu lượng cổng",
    "clue": "DHCP Snooping phân cổng trusted/untrusted và lưu vào DHCP binding database; SPAN nhân bản traffic sang cổng giám sát."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Cisco Network Security (ACL, Switch, WLAN)",
    "term": "802.1X, WPA2-AES, WebAuth & SNMPv3",
    "meaning": "Xác thực cổng, Bảo mật Wi-Fi & Quản trị mã hóa",
    "clue": "802.1X xác thực thiết bị vào LAN; 802.11n/ac bắt buộc WPA2-AES (hoặc OPEN); Guest dùng WebAuth; quản trị mã hóa dùng SSH, HTTPS, SNMPv3."
  },
  {
    "subject": "CMU-CS 376",
    "group": "Cisco Network Security (ACL, Switch, WLAN)",
    "term": "Stateless vs. Stateful Firewall & IDS/IPS",
    "meaning": "Tường lửa phi trạng thái/có trạng thái & Hệ thống phát hiện/ngăn chặn xâm nhập",
    "clue": "Stateless lọc gói độc lập (Layer 3/4), dễ bị IP spoofing; Stateful theo dõi bảng trạng thái kết nối; IDS/IPS là thiết bị bảo mật mạng."
  }
];
