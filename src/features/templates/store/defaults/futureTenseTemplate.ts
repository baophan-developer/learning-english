import type { Template } from "../../types";
import { makeTenseQuestions, type TenseQuestionSpec } from "./presentTenseQuestion";

const futureSimpleQuestions: TenseQuestionSpec[] = [
    {
        prompt: "The phone is ringing. I ___ it.",
        options: ["answer", "will answer", "am answering", "answered"],
        correct: 1,
        explanation: "Quyết định tức thời dùng will + động từ nguyên mẫu.",
    },
    {
        prompt: "I think our team ___ the championship.",
        options: ["wins", "will win", "is winning", "won"],
        correct: 1,
        explanation: "Dự đoán chủ quan với I think dùng will.",
    },
    {
        prompt: "Don't worry, I ___ that heavy bag for you.",
        options: ["carry", "will carry", "am carrying", "carried"],
        correct: 1,
        explanation: "Lời đề nghị giúp đỡ dùng will.",
    },
    {
        prompt: "If it rains tomorrow, we ___ the picnic.",
        options: ["cancel", "will cancel", "cancelled", "are canceling"],
        correct: 1,
        explanation: "Mệnh đề chính điều kiện loại 1 dùng will.",
    },
    {
        prompt: "Look at those black clouds! It ___.",
        options: ["will rain", "is going to rain", "rains", "rained"],
        correct: 1,
        explanation: "Dự đoán có dấu hiệu rõ ràng dùng be going to.",
    },
    {
        prompt: "We ___ Hoi An next month; the hotel is already booked.",
        options: ["will visit", "are going to visit", "visited", "visit"],
        correct: 1,
        explanation: "Kế hoạch có từ trước dùng be going to.",
    },
    {
        prompt: "___ we go out for dinner tonight?",
        options: ["Will", "Shall", "Do", "Are"],
        correct: 1,
        explanation: "Shall we + V dùng để rủ rê/gợi ý lịch sự.",
    },
    {
        prompt: "They ___ attend the meeting next week.",
        options: ["won't", "don't", "aren't", "didn't"],
        correct: 0,
        explanation: "Phủ định tương lai đơn dùng won't + V.",
    },
    {
        prompt: "When ___ they arrive?",
        options: ["do", "are", "will", "did"],
        correct: 2,
        explanation: "Câu hỏi tương lai đơn dùng Wh-word + will + S + V.",
    },
    {
        prompt: "I forgot my umbrella. — Wait, I ___ you mine.",
        options: ["lend", "will lend", "am lending", "lent"],
        correct: 1,
        explanation: "Quyết định được đưa ra ngay khi nói dùng will.",
    },
];

const futureContinuousQuestions: TenseQuestionSpec[] = [
    {
        prompt: "At 9 AM tomorrow, I ___ in an English class.",
        options: ["sit", "will be sitting", "will have sat", "am sitting"],
        correct: 1,
        explanation:
            "Hành động đang diễn ra tại thời điểm tương lai dùng will be + V-ing.",
    },
    {
        prompt: "When you arrive tomorrow, I ___ for you.",
        options: ["will wait", "will be waiting", "waited", "am waited"],
        correct: 1,
        explanation:
            "Mệnh đề when dùng hiện tại đơn; mệnh đề chính dùng tương lai tiếp diễn.",
    },
    {
        prompt: "Will you ___ your laptop this evening?",
        options: ["use", "be using", "have used", "used"],
        correct: 1,
        explanation: "Will you be using...? là cách hỏi lịch sự về kế hoạch/lịch trình.",
    },
    {
        prompt: "Tomorrow afternoon, while I ___, my colleague will prepare the slides.",
        options: ["work", "am working", "will be working", "worked"],
        correct: 1,
        explanation:
            "Mệnh đề while chỉ thời gian dùng hiện tại tiếp diễn trong ngữ cảnh tương lai.",
    },
    {
        prompt: "I ___ when you get home tonight.",
        options: ["will be sleeping", "will sleep", "am slept", "slept"],
        correct: 0,
        explanation: "Hành động đang diễn ra tại thời điểm bạn về dùng will be sleeping.",
    },
    {
        prompt: "At this time next week, they ___ to Da Nang.",
        options: ["travel", "will be traveling", "traveled", "have traveled"],
        correct: 1,
        explanation: "At this time next week là dấu hiệu tương lai tiếp diễn.",
    },
    {
        prompt: "Which sentence is correct?",
        options: [
            "I will be knowing the answer.",
            "I will know the answer.",
            "I will knowing the answer.",
            "I be knowing the answer.",
        ],
        correct: 1,
        explanation: "Know là stative verb, không dùng ở tương lai tiếp diễn.",
    },
    {
        prompt: "At 8 PM tonight, I ___ for my exam.",
        options: ["will be studying", "will study", "study", "studied"],
        correct: 0,
        explanation:
            "Một hành động đang xảy ra tại giờ cụ thể tương lai dùng will be studying.",
    },
    {
        prompt: "She ___ tomorrow afternoon.",
        options: [
            "won't be working",
            "won't working",
            "isn't be working",
            "doesn't working",
        ],
        correct: 0,
        explanation: "Phủ định dùng won't be + V-ing.",
    },
    {
        prompt: "I will be sleeping when you ___.",
        options: ["will get", "get", "got", "are got"],
        correct: 1,
        explanation: "Không dùng tương lai trong mệnh đề thời gian bắt đầu bằng when.",
    },
];

const futurePerfectQuestions: TenseQuestionSpec[] = [
    {
        prompt: "By 8 PM tonight, I ___ my homework.",
        options: ["finish", "will have finished", "will be finishing", "finished"],
        correct: 1,
        explanation: "By + mốc tương lai và hành động hoàn tất dùng will have + V3.",
    },
    {
        prompt: "By the time you arrive, the train ___.",
        options: ["will leave", "will have left", "leaves", "is leaving"],
        correct: 1,
        explanation: "Hành động hoàn tất trước mốc arrive dùng future perfect.",
    },
    {
        prompt: "By next December, they ___ here for ten years.",
        options: ["live", "will have lived", "will be living", "lived"],
        correct: 1,
        explanation:
            "Khoảng thời gian kéo dài tính đến mốc tương lai dùng will have lived.",
    },
    {
        prompt: "She ___ by 6 o'clock.",
        options: [
            "won't have arrived",
            "won't arrive",
            "isn't arriving",
            "didn't arrive",
        ],
        correct: 0,
        explanation: "Phủ định future perfect dùng won't have + V3.",
    },
    {
        prompt: "___ you ___ by next summer?",
        options: [
            "Will / have graduated",
            "Have / graduated",
            "Will / graduating",
            "Do / graduate",
        ],
        correct: 0,
        explanation: "Câu hỏi dùng Will + S + have + V3.",
    },
    {
        prompt: "Before she arrives, we ___ the room.",
        options: ["will have cleaned", "will clean", "cleaned", "are cleaning"],
        correct: 0,
        explanation: "Before + mệnh đề hiện tại đơn; mệnh đề chính dùng future perfect.",
    },
    {
        prompt: "At 8 PM, I ___ dinner (finished) rather than ___ dinner (in progress).",
        options: [
            "will have finished / will be having",
            "will be finishing / will have had",
            "finish / have",
            "finished / had",
        ],
        correct: 0,
        explanation:
            "Future perfect nhấn mạnh đã xong; future continuous nhấn mạnh đang diễn ra.",
    },
    {
        prompt: "In two weeks' time, she ___ the course.",
        options: ["will have completed", "completes", "completed", "will be completing"],
        correct: 0,
        explanation:
            "In + khoảng thời gian có nghĩa sẽ hoàn tất trong vòng thời gian đó.",
    },
    {
        prompt: "How many chapters ___ she ___ by tomorrow?",
        options: ["will / have read", "does / read", "is / reading", "has / read"],
        correct: 0,
        explanation: "How many hỏi kết quả tính đến mốc tương lai.",
    },
    {
        prompt: "The action ___ before a future point is completed.",
        options: ["will have finished", "will be finishing", "will finish", "finishes"],
        correct: 0,
        explanation: "Future perfect diễn tả hành động hoàn tất trước mốc tương lai.",
    },
];

const futurePerfectContinuousQuestions: TenseQuestionSpec[] = [
    {
        prompt: "By midnight, we ___ for twelve hours.",
        options: [
            "will travel",
            "will have been traveling",
            "will have traveled",
            "are traveling",
        ],
        correct: 1,
        explanation: "By + mốc và for + khoảng thời gian nhấn mạnh quá trình liên tục.",
    },
    {
        prompt: "By next year, she ___ at this company for five years.",
        options: ["will have been working", "will work", "will have worked", "works"],
        correct: 0,
        explanation:
            "Khoảng thời gian kéo dài đến mốc tương lai dùng future perfect continuous.",
    },
    {
        prompt: "When you see her, she will be exhausted because she ___.",
        options: ["will have been working", "will work", "has worked", "worked"],
        correct: 0,
        explanation: "Hành động là nguyên nhân dẫn đến tình trạng trong tương lai.",
    },
    {
        prompt: "How long ___ you ___ by the time she gets here?",
        options: [
            "will / have been waiting",
            "do / wait",
            "are / waiting",
            "have / waited",
        ],
        correct: 0,
        explanation: "How long hỏi quá trình liên tục trước một mốc tương lai.",
    },
    {
        prompt: "By 5 PM tomorrow, he ___ for two hours.",
        options: ["will have been driving", "will drive", "will have driven", "drives"],
        correct: 0,
        explanation: "By + mốc và for + thời lượng dùng will have been V-ing.",
    },
    {
        prompt: "Which form emphasizes a completed result?",
        options: [
            "will have been writing",
            "will have written",
            "will be writing",
            "will write",
        ],
        correct: 1,
        explanation: "Will have written nhấn mạnh kết quả đã hoàn tất/số lượng.",
    },
    {
        prompt: "Which verb is normally not used in future perfect continuous?",
        options: ["work", "write", "know", "travel"],
        correct: 2,
        explanation: "Know là stative verb; dùng future perfect đơn: will have known.",
    },
    {
        prompt: "They ___ all morning by lunchtime.",
        options: [
            "will have been practicing",
            "will practice",
            "will have practiced",
            "practice",
        ],
        correct: 0,
        explanation: "All morning nhấn mạnh thời lượng liên tục đến mốc tương lai.",
    },
    {
        prompt: "By 9 PM, I ___ twenty emails (result).",
        options: [
            "will have been writing",
            "will have written",
            "will be writing",
            "write",
        ],
        correct: 1,
        explanation: "Twenty emails là số lượng kết quả, dùng future perfect.",
    },
    {
        prompt: "Future perfect continuous is mainly used to emphasize ___.",
        options: [
            "a completed result",
            "a continuous process",
            "a past habit",
            "a present fact",
        ],
        correct: 1,
        explanation: "Thì này nhấn mạnh quá trình kéo dài đến một mốc tương lai.",
    },
];

export const futureSimpleTemplate: Template = {
    id: "default-future-simple",
    title: "Thì tương lai đơn (Future Simple)",
    description:
        "Will, be going to, quyết định tức thời, dự đoán, lời hứa và điều kiện loại 1.",
    level: "basic",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Thì tương lai đơn (Future Simple Tense)</h1>
<h2>1. Công thức</h2><ul><li><strong>Khẳng định:</strong> <code>S + will + V nguyên mẫu + O</code>. Trong văn phong trang trọng/cổ điển, I và we đôi khi dùng <em>shall</em>, nhưng tiếng Anh hiện đại dùng <em>will</em> cho mọi ngôi. Dạng viết tắt: <em>I'll, we'll, you'll, they'll, he'll, she'll, it'll</em>. Ví dụ: <em>I will call you tomorrow morning. She will help us with the project.</em></li><li><strong>Phủ định:</strong> <code>S + will not + V nguyên mẫu + O</code>; <em>will not = won't</em>. Ví dụ: <em>They won't attend the meeting next week. I won't forget your kindness.</em></li><li><strong>Nghi vấn Yes/No:</strong> <code>Will + S + V nguyên mẫu + O?</code> → <em>Yes, S will.</em> / <em>No, S won't.</em></li><li><strong>Nghi vấn Wh-:</strong> <code>Wh-word + will + S + V nguyên mẫu (+ O)?</code>. Ví dụ: <em>Will you be at home tonight? — Yes, I will. When will they arrive?</em></li></ul>
<h2>2. Cách dùng chính</h2><ol><li><strong>Quyết định tức thời</strong> tại thời điểm nói, không có kế hoạch trước: <em>Oh, the phone is ringing! I will answer it. It's cold in here. I will close the window.</em></li><li><strong>Dự đoán chủ quan</strong> dựa trên suy nghĩ/cảm nhận, không có căn cứ rõ ràng; thường đi với <em>I think, I believe, I suppose, probably, perhaps</em>: <em>I think our team will win. She probably won't come today.</em></li><li><strong>Lời hứa, đề nghị giúp đỡ, đe dọa hoặc từ chối:</strong> lời hứa <em>I will study harder.</em>; đề nghị <em>Don't worry, I will carry that bag for you.</em>; đe dọa <em>If you don't stop, I will tell the teacher.</em>.</li><li><strong>Mệnh đề chính của điều kiện loại 1</strong>, diễn tả sự việc có thể xảy ra ở hiện tại/tương lai: <em>If it rains tomorrow, we will cancel the picnic.</em>. Mệnh đề If dùng hiện tại đơn, không dùng will.</li><li><strong>Đề nghị/rủ rê lịch sự</strong> với <code>Shall I/Shall we + V nguyên mẫu?</code>: <em>Shall we go out for dinner? Shall I open the door for you?</em></li></ol>
<h2>3. Phân biệt Will và Be going to</h2><table><thead><tr><th>Tiêu chí</th><th><code>Will + V-inf</code></th><th><code>am/is/are going to + V-inf</code></th></tr></thead><tbody><tr><td>Dự định/kế hoạch</td><td>Quyết định tức thời ngay lúc nói.</td><td>Dự định/kế hoạch đã có từ trước khi nói.</td></tr><tr><td>Dự đoán</td><td>Dự đoán chủ quan dựa vào suy nghĩ/cảm nhận: <em>I think, perhaps</em>.</td><td>Dự đoán có căn cứ hoặc dấu hiệu rõ ràng ở hiện tại: <em>Look at those black clouds! It is going to rain.</em></td></tr><tr><td>Ví dụ</td><td><em>I forgot my umbrella. Wait, I will lend you mine.</em></td><td><em>We are going to visit Hoi An next month; we already booked the hotel.</em></td></tr></tbody></table>
<h2>4. Dấu hiệu nhận biết</h2><ul><li><em>tomorrow, tomorrow morning/afternoon/evening</em>.</li><li><code>next + thời gian</code>: <em>next week, next month, next year, next Monday</em>.</li><li><code>in + khoảng thời gian</code>: <em>in two days, in five years, in the future</em>.</li><li><em>soon, tonight, one day, someday</em>.</li><li>Các từ/cụm từ dự đoán: <em>I think, I believe, I suppose, I hope, I'm sure, probably, perhaps, maybe</em>.</li></ul>`,
    questions: makeTenseQuestions("future-simple", futureSimpleQuestions),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
export const futureContinuousTemplate: Template = {
    id: "default-future-continuous",
    title: "Thì tương lai tiếp diễn (Future Continuous)",
    description:
        "Hành động đang diễn ra tại mốc tương lai, when/while và kế hoạch lịch sự.",
    level: "intermediate",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Thì tương lai tiếp diễn (Future Continuous Tense)</h1>
<h2>1. Công thức</h2><ul><li><strong>Khẳng định:</strong> <code>S + will + be + V-ing + O</code>, dùng chung cho mọi ngôi. Dạng viết tắt: <em>I'll be, we'll be, you'll be, they'll be, he'll be, she'll be, it'll be</em>. Ví dụ: <em>At 8 PM tonight, I will be studying for my final exam. They will be traveling to Da Nang at this time next week.</em></li><li><strong>Phủ định:</strong> <code>S + will + not + be + V-ing + O</code>; <em>will not = won't</em> → <code>S + won't + be + V-ing + O</code>. Ví dụ: <em>She won't be working tomorrow afternoon. We won't be using the meeting room at 2 PM.</em></li><li><strong>Nghi vấn Yes/No:</strong> <code>Will + S + be + V-ing + O?</code> → <em>Yes, S will.</em> / <em>No, S won't.</em></li><li><strong>Nghi vấn Wh-:</strong> <code>Wh-word + will + S + be + V-ing (+ O)?</code>. Ví dụ: <em>Will you be waiting for me at the station? — Yes, I will. What will he be doing at 10 o'clock tomorrow morning?</em></li></ul>
<h2>2. Cách dùng chính</h2><ol><li><strong>Hành động đang xảy ra tại một thời điểm xác định trong tương lai:</strong> <em>At 9 AM tomorrow, I will be sitting in an English class.</em></li><li><strong>Hành động đang diễn ra bị hành động khác xen vào:</strong> hành động kéo dài dùng <code>will be + V-ing</code>, hành động xen vào dùng hiện tại đơn. Ví dụ: <em>When you arrive tomorrow, I will be waiting for you at the gate.</em></li><li><strong>Lịch trình/kế hoạch thông thường hoặc sự việc tự nhiên trong tương lai</strong>, mang sắc thái nhẹ nhàng, lịch sự, không ép buộc: <em>Don't worry about picking me up; I will be taking the bus home as usual.</em> Hỏi lịch sự: <em>Will you be using your laptop this evening?</em></li><li><strong>Hai hành động song song trong tương lai</strong>, thường nối bằng <em>while</em>: <em>Tomorrow afternoon, while I am working on the report, my colleague will be preparing the slides.</em></li></ol>
<h2>3. Quy tắc quan trọng và lưu ý</h2><p><strong>Không chia tương lai trong mệnh đề thời gian.</strong> Với <em>when, while, before, after, as soon as, until</em>, mệnh đề thời gian dùng hiện tại đơn hoặc hiện tại tiếp diễn; mệnh đề chính mới dùng tương lai tiếp diễn. Ví dụ đúng: <em>I will be sleeping when you get home tonight.</em>; không dùng <em>when you will get home</em>.</p><p><strong>Không dùng với stative verbs.</strong> Các động từ <em>know, understand, believe, want, like, love, hate, own, belong, seem</em> không chia ở tương lai tiếp diễn. Ví dụ đúng: <em>Tomorrow, I will know the exam results</em>; không dùng <em>I will be knowing</em>.</p>
<h2>4. Dấu hiệu nhận biết</h2><ul><li><strong>Giờ cụ thể + trạng từ tương lai:</strong> <em>at 8 AM tomorrow, at 7 PM tonight, at midnight next Saturday</em>.</li><li><strong>Thời điểm tương lai:</strong> <em>at this time tomorrow, at this time next week/month/year, at that time tomorrow</em>.</li><li><strong>Khoảng thời gian kéo dài:</strong> <em>all morning tomorrow, all day tomorrow, all afternoon next Sunday, from 2 PM to 4 PM tomorrow</em>.</li><li><strong>Câu hỏi lịch sự về kế hoạch/lịch trình:</strong> <em>Will you be using your laptop tonight? Will you be traveling this weekend?</em></li></ul>`,
    questions: makeTenseQuestions("future-continuous", futureContinuousQuestions),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
export const futurePerfectTemplate: Template = {
    id: "default-future-perfect",
    title: "Thì tương lai hoàn thành (Future Perfect)",
    description:
        "Hành động hoàn tất trước mốc tương lai và phân biệt với tương lai tiếp diễn.",
    level: "intermediate",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Thì tương lai hoàn thành (Future Perfect Tense)</h1>
<h2>1. Công thức</h2><ul><li><strong>Khẳng định:</strong> <code>S + will + have + V3/ed + O</code>, dùng chung cho mọi ngôi. Dạng viết tắt: <em>I'll have, we'll have, you'll have, they'll have, he'll have, she'll have, it'll have</em>. Ví dụ: <em>By 8 PM tonight, I will have finished my homework. They will have built the new bridge by next year.</em></li><li><strong>Phủ định:</strong> <code>S + will not + have + V3/ed + O</code>; <em>will not = won't</em>. Ví dụ: <em>She won't have arrived by 6 o'clock. We won't have completed the project before Friday.</em></li><li><strong>Nghi vấn Yes/No:</strong> <code>Will + S + have + V3/ed + O?</code> → <em>Yes, S will.</em> / <em>No, S won't.</em></li><li><strong>Nghi vấn Wh-:</strong> <code>Wh-word + will + S + have + V3/ed (+ O)?</code>. Ví dụ: <em>Will you have graduated by next summer? — Yes, I will. How many chapters will she have read by tomorrow?</em></li></ul>
<h2>2. Cách dùng chính</h2><ol><li><strong>Hoàn tất trước một thời điểm xác định trong tương lai:</strong> <em>By 10 PM tonight, my parents will have gone to bed.</em> và <em>By the end of this month, I will have saved enough money for a new laptop.</em></li><li><strong>Hoàn tất trước một hành động khác trong tương lai:</strong> hành động hoàn tất dùng <code>will have + V3/ed</code>; hành động làm mốc dùng hiện tại đơn. Ví dụ: <em>By the time you arrive at the station, the train will have left.</em></li><li><strong>Kéo dài tính đến một thời điểm tương lai:</strong> thường kết hợp <em>by</em> với mốc và <em>for</em> với khoảng thời gian. Ví dụ: <em>By next December, they will have lived in this city for ten years.</em></li></ol>
<h2>3. Dấu hiệu nhận biết</h2><ul><li><code>by + mốc thời gian tương lai</code>: <em>by 5 PM tomorrow, by next Monday, by 2030, by the end of this year, by the end of next month</em>.</li><li><code>by the time + mệnh đề hiện tại đơn</code>: <em>by the time you get home, by the time he retires</em>.</li><li><code>before + mốc thời gian/mệnh đề hiện tại đơn</code>: <em>before tomorrow morning, before she arrives</em>.</li><li><code>in + khoảng thời gian</code> với nghĩa “trong vòng... nữa thì sẽ hoàn tất”: <em>in two weeks' time, in five years</em>.</li><li><em>For + khoảng thời gian</em> để chỉ độ dài tính đến mốc tương lai.</li></ul>
<h2>4. Phân biệt Future Perfect và Future Continuous</h2><table><thead><tr><th>Tiêu chí</th><th>Future Perfect<br/><code>will have + V3/ed</code></th><th>Future Continuous<br/><code>will be + V-ing</code></th></tr></thead><tbody><tr><td>Trạng thái hành động</td><td>Hành động đã hoàn tất/kết thúc trước mốc tương lai.</td><td>Hành động đang diễn ra ngay tại mốc tương lai.</td></tr><tr><td>Ví dụ</td><td><em>At 8 PM tonight, I will have finished dinner.</em><br/>8 giờ thì tôi đã ăn xong.</td><td><em>At 8 PM tonight, I will be having dinner.</em><br/>8 giờ thì tôi đang ăn tối.</td></tr></tbody></table>`,
    questions: makeTenseQuestions("future-perfect", futurePerfectQuestions),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
export const futurePerfectContinuousTemplate: Template = {
    id: "default-future-perfect-continuous",
    title: "Thì tương lai hoàn thành tiếp diễn (Future Perfect Continuous)",
    description:
        "Quá trình kéo dài đến mốc tương lai và phân biệt với tương lai hoàn thành.",
    level: "advanced",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Thì tương lai hoàn thành tiếp diễn (Future Perfect Continuous)</h1>
<h2>1. Công thức</h2><ul><li><strong>Khẳng định:</strong> <code>S + will + have + been + V-ing + O</code>, dùng chung cho mọi ngôi. Dạng viết tắt: <em>I'll have been, we'll have been, you'll have been, they'll have been, he'll have been, she'll have been, it'll have been</em>. Ví dụ: <em>By 10 PM tonight, I will have been studying for three hours. By next month, she will have been working at this company for five years.</em></li><li><strong>Phủ định:</strong> <code>S + will + not + have + been + V-ing + O</code>; <em>will not = won't</em>. Ví dụ: <em>By next Friday, they won't have been living here for a full year yet.</em></li><li><strong>Nghi vấn Yes/No:</strong> <code>Will + S + have + been + V-ing + O?</code> → <em>Yes, S will.</em> / <em>No, S won't.</em></li><li><strong>Nghi vấn Wh-:</strong> <code>Wh-word + will + S + have + been + V-ing (+ O)?</code>. Ví dụ: <em>Will you have been waiting long by the time the train arrives? — Yes, I will. How long will he have been driving by 6 PM?</em></li></ul>
<h2>2. Cách dùng chính</h2><ol><li><strong>Hành động bắt đầu ở hiện tại hoặc trước một mốc tương lai và kéo dài liên tục đến một thời điểm/hành động khác trong tương lai</strong>, nhấn mạnh quá trình: <em>By midnight tonight, we will have been traveling for twelve hours.</em> và <em>By the time my father retires next year, he will have been teaching for thirty years.</em></li><li><strong>Nguyên nhân giải thích cho tình trạng/kết quả trong tương lai:</strong> <em>When you see her tomorrow evening, she will be exhausted because she will have been working on the project all day.</em></li></ol>
<h2>3. Dấu hiệu nhận biết</h2><ul><li><code>by + mốc tương lai + for + khoảng thời gian</code>: <em>by 5 PM tomorrow for two hours, by next year for ten years</em>.</li><li><code>by the time + mệnh đề hiện tại đơn + for + khoảng thời gian</code>: <em>by the time you arrive for an hour</em>.</li><li><em>How long will you have been waiting by the time she gets here?</em></li><li>Các cụm chỉ sự kéo dài liên tục trong bối cảnh tương lai: <em>for hours, for days, for months, for years, all day, all morning</em>.</li></ul>
<h2>4. Phân biệt Future Perfect Continuous và Future Perfect</h2><table><thead><tr><th>Tiêu chí</th><th>Future Perfect Continuous<br/><code>will have been + V-ing</code></th><th>Future Perfect<br/><code>will have + V3/ed</code></th></tr></thead><tbody><tr><td>Trọng tâm</td><td>Quá trình/sự kéo dài liên tục tính đến mốc tương lai.</td><td>Sự hoàn tất, kết quả hoặc số lượng tính đến mốc tương lai.</td></tr><tr><td>Loại động từ</td><td>Không dùng với stative verbs như <em>know, want, like, own, believe, understand</em>.</td><td>Dùng được với mọi loại động từ.</td></tr><tr><td>Ví dụ</td><td><em>By 9 PM, I will have been writing emails for two hours.</em><br/>Nhấn mạnh quá trình viết liên tục hai giờ.</td><td><em>By 9 PM, I will have written twenty emails.</em><br/>Nhấn mạnh kết quả đã viết xong 20 email.</td></tr></tbody></table><p><strong>Lưu ý:</strong> Nếu câu chỉ có <em>by + mốc tương lai</em> mà không nhấn mạnh khoảng thời gian kéo dài với <em>for...</em>, hoặc động từ là stative verb như <em>know, be, own, live</em> trong nghĩa trạng thái, thường ưu tiên dùng Future Perfect.</p>`,
    questions: makeTenseQuestions(
        "future-perfect-continuous",
        futurePerfectContinuousQuestions,
    ),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
