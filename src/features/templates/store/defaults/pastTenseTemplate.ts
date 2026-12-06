import type { Template } from "../../types";
import { makeTenseQuestions, type TenseQuestionSpec } from "./presentTenseQuestion";

const pastSimpleQuestions: TenseQuestionSpec[] = [
    {
        prompt: "I ___ my old friend yesterday.",
        options: ["meet", "met", "have met", "was meeting"],
        correct: 1,
        explanation: "Yesterday là mốc quá khứ xác định, dùng quá khứ đơn.",
    },
    {
        prompt: "They ___ very happy last night.",
        options: ["was", "were", "are", "have been"],
        correct: 1,
        explanation: "They dùng were trong quá khứ của to be.",
    },
    {
        prompt: "She ___ the movie last night.",
        options: ["didn't watch", "didn't watched", "not watched", "wasn't watch"],
        correct: 0,
        explanation: "Phủ định dùng did not + động từ nguyên mẫu.",
    },
    {
        prompt: "___ you tired after the trip?",
        options: ["Did", "Was", "Were", "Have"],
        correct: 2,
        explanation: "You đi với were trong câu hỏi to be.",
    },
    {
        prompt: "Yesterday, he ___ up, ___ breakfast, and ___ to work.",
        options: [
            "woke / had / went",
            "waked / has / goed",
            "wakes / had / goes",
            "was waking / having / going",
        ],
        correct: 0,
        explanation:
            "Chuỗi hành động liên tiếp trong quá khứ dùng các dạng V2 bất quy tắc.",
    },
    {
        prompt: "When I was cooking, the phone ___.",
        options: ["rings", "was ringing", "rang", "has rung"],
        correct: 2,
        explanation: "Hành động xen vào ngắn dùng quá khứ đơn rang.",
    },
    {
        prompt: "If I ___ a million dollars, I would travel.",
        options: ["have", "had", "will have", "am having"],
        correct: 1,
        explanation: "Câu điều kiện loại 2 dùng quá khứ đơn trong mệnh đề If.",
    },
    {
        prompt: "Which spelling is correct?",
        options: ["studyed", "studied", "studyied", "studid"],
        correct: 1,
        explanation: "Phụ âm + y đổi y thành i rồi thêm -ed: study → studied.",
    },
    {
        prompt: "Which word has -ed pronounced /ɪd/?",
        options: ["played", "looked", "wanted", "cleaned"],
        correct: 2,
        explanation: "Wanted có âm cuối của động từ gốc là /t/, nên -ed đọc /ɪd/.",
    },
    {
        prompt: "We ___ Da Lat last summer.",
        options: ["visit", "visited", "have visited", "were visiting"],
        correct: 1,
        explanation: "Last summer là dấu hiệu quá khứ đơn.",
    },
];

const pastPerfectQuestions: TenseQuestionSpec[] = [
    {
        prompt: "When I arrived, the train ___.",
        options: ["left", "has left", "had left", "was leaving"],
        correct: 2,
        explanation: "Tàu rời đi trước khi tôi đến nên dùng quá khứ hoàn thành.",
    },
    {
        prompt: "By 2020, he ___ three novels.",
        options: ["writes", "had written", "has written", "was writing"],
        correct: 1,
        explanation: "By + mốc quá khứ dùng had + V3.",
    },
    {
        prompt: "If I ___ harder, I would have passed.",
        options: ["studied", "had studied", "have studied", "was studying"],
        correct: 1,
        explanation: "Điều kiện loại 3 dùng had + V3.",
    },
    {
        prompt: "She said that she ___ a car.",
        options: ["bought", "has bought", "had bought", "was buying"],
        correct: 2,
        explanation: "Reported speech lùi quá khứ đơn thành quá khứ hoàn thành.",
    },
    {
        prompt: "___ she ___ before you got there?",
        options: ["Had / left", "Did / left", "Has / left", "Was / leaving"],
        correct: 0,
        explanation: "Câu hỏi quá khứ hoàn thành dùng Had + S + V3.",
    },
    {
        prompt: "After they ___ dinner, they went for a walk.",
        options: ["ate", "had eaten", "have eaten", "were eating"],
        correct: 1,
        explanation: "Hành động xảy ra trước after dùng had eaten.",
    },
    {
        prompt: "By the time the police arrived, the thief ___.",
        options: ["escaped", "had escaped", "has escaped", "was escaping"],
        correct: 1,
        explanation: "By the time kết hợp had + V3 cho hành động xảy ra trước.",
    },
    {
        prompt: "No sooner ___ I closed my eyes than the phone rang.",
        options: ["did", "had", "have", "was"],
        correct: 1,
        explanation: "Đảo ngữ No sooner + had + S + V3 + than.",
    },
    {
        prompt: "He didn't go home until he ___ his work.",
        options: ["finished", "had finished", "has finished", "was finishing"],
        correct: 1,
        explanation: "Until nhấn mạnh việc hoàn tất trước thời điểm quá khứ khác.",
    },
    {
        prompt: "I wish I ___ those words yesterday.",
        options: ["didn't say", "hadn't said", "haven't said", "wasn't saying"],
        correct: 1,
        explanation: "Wish trái với quá khứ dùng had + not + V3.",
    },
];

const pastContinuousQuestions: TenseQuestionSpec[] = [
    {
        prompt: "At 8 PM yesterday, I ___ a book.",
        options: ["read", "was reading", "have read", "am reading"],
        correct: 1,
        explanation: "Một thời điểm xác định trong quá khứ dùng was/were + V-ing.",
    },
    {
        prompt: "She ___ when I called her.",
        options: ["wasn't sleeping", "didn't sleeping", "wasn't sleep", "hasn't slept"],
        correct: 0,
        explanation: "Phủ định quá khứ tiếp diễn dùng was not + V-ing.",
    },
    {
        prompt: "I ___ home when it started to rain.",
        options: ["walked", "was walking", "have walked", "am walking"],
        correct: 1,
        explanation: "Hành động đang diễn ra bị xen vào dùng quá khứ tiếp diễn.",
    },
    {
        prompt: "While my mother ___, my father was reading.",
        options: ["cooked", "was cooking", "has cooked", "cooks"],
        correct: 1,
        explanation: "Sau while thường là hành động kéo dài dùng quá khứ tiếp diễn.",
    },
    {
        prompt: "He ___ always ___ to meetings late.",
        options: ["was / coming", "did / come", "was / come", "did / coming"],
        correct: 0,
        explanation: "Always + quá khứ tiếp diễn diễn tả thói quen gây khó chịu.",
    },
    {
        prompt: "The sun ___ and the birds were singing when we set off.",
        options: ["shone", "was shining", "has shone", "shines"],
        correct: 1,
        explanation: "Quá khứ tiếp diễn dùng để mô tả bối cảnh câu chuyện.",
    },
    {
        prompt: "While I was studying, my brother ___.",
        options: ["played", "was playing", "has played", "plays"],
        correct: 1,
        explanation: "Hai hành động song song đều dùng quá khứ tiếp diễn.",
    },
    {
        prompt: "What ___ he ___ when you arrived?",
        options: ["did / do", "was / doing", "has / done", "is / doing"],
        correct: 1,
        explanation: "Câu hỏi về hành động đang diễn ra dùng was he doing.",
    },
    {
        prompt: "Which spelling is correct?",
        options: ["lieing", "lying", "liing", "lieing"],
        correct: 1,
        explanation: "Động từ tận cùng -ie đổi thành -y trước khi thêm -ing.",
    },
    {
        prompt: "Stative verbs such as know and want ___.",
        options: [
            "are normally used in past continuous",
            "are not normally used in past continuous",
            "always take did",
            "only take were",
        ],
        correct: 1,
        explanation: "Stative verbs thường không chia ở thì tiếp diễn.",
    },
];

const pastPerfectContinuousQuestions: TenseQuestionSpec[] = [
    {
        prompt: "We ___ for four hours before we stopped.",
        options: ["drove", "had been driving", "were driving", "have driven"],
        correct: 1,
        explanation: "Hành động kéo dài trước một mốc quá khứ dùng had been + V-ing.",
    },
    {
        prompt: "Her eyes were red because she ___.",
        options: ["had been crying", "was cried", "has cried", "cried"],
        correct: 0,
        explanation: "Hành động liên tục là nguyên nhân để lại dấu hiệu trong quá khứ.",
    },
    {
        prompt: "He said that he ___ for an hour.",
        options: ["has been waiting", "had been waiting", "was waiting", "waited"],
        correct: 1,
        explanation:
            "Reported speech lùi hiện tại hoàn thành tiếp diễn thành had been waiting.",
    },
    {
        prompt: "How long ___ she ___ in Paris before she moved?",
        options: ["had / been living", "was / living", "has / lived", "did / live"],
        correct: 0,
        explanation: "How long hỏi quá trình liên tục trước một sự kiện quá khứ.",
    },
    {
        prompt: "The ground was wet because it ___.",
        options: ["had been raining", "was rained", "has rained", "rains"],
        correct: 0,
        explanation: "All night và kết quả mặt đất ướt cho thấy quá trình trước đó.",
    },
    {
        prompt: "Which form emphasizes a completed result before a past point?",
        options: ["had been writing", "had written", "was writing", "wrote"],
        correct: 1,
        explanation: "Had written nhấn mạnh kết quả/số lượng đã hoàn tất.",
    },
    {
        prompt: "When I arrived, it ___ for two hours.",
        options: ["was raining", "had been raining", "rained", "has been raining"],
        correct: 1,
        explanation: "For two hours trước lúc tôi đến nhấn mạnh quá trình kéo dài.",
    },
    {
        prompt: "They ___ there long when the company closed down.",
        options: [
            "hadn't been working",
            "weren't worked",
            "didn't work",
            "haven't worked",
        ],
        correct: 0,
        explanation: "Phủ định quá khứ hoàn thành tiếp diễn dùng hadn't been + V-ing.",
    },
    {
        prompt: "Which verb is not normally used in past perfect continuous?",
        options: ["write", "drive", "know", "work"],
        correct: 2,
        explanation: "Know là stative verb, dùng quá khứ hoàn thành đơn: had known.",
    },
    {
        prompt: "They were exhausted because they ___ all day.",
        options: ["had been working", "were worked", "have worked", "work"],
        correct: 0,
        explanation: "All day và dấu hiệu mệt trong quá khứ dùng had been working.",
    },
];

const pastSimpleKnowledge = `<h1>Chuyên đề ngữ pháp: Thì quá khứ đơn (Past Simple Tense)</h1>
<h2>1. Công thức</h2>
<h3>a. Với động từ to be (was/were)</h3><ul><li><strong>Khẳng định:</strong> <code>S + was/were + N/Adj</code>. I/he/she/it, danh từ số ít và không đếm được dùng <em>was</em>; we/you/they và danh từ số nhiều dùng <em>were</em>. Ví dụ: <em>I was at home yesterday. They were very happy last night.</em></li><li><strong>Phủ định:</strong> <code>S + was/were + not + N/Adj</code>; <em>was not = wasn't</em>, <em>were not = weren't</em>. Ví dụ: <em>She wasn't at school yesterday morning.</em></li><li><strong>Nghi vấn Yes/No:</strong> <code>Was/Were + S + N/Adj?</code> → <em>Yes, S + was/were.</em> hoặc <em>No, S + wasn't/weren't.</em></li><li><strong>Nghi vấn Wh-:</strong> <code>Wh-word + was/were + S (+ ...)?</code>. Ví dụ: <em>Were you tired after the trip? — Yes, I was. Where were you last weekend?</em></li></ul>
<h3>b. Với động từ thường</h3><ul><li><strong>Khẳng định:</strong> <code>S + V2/ed + O</code>, áp dụng cho tất cả các ngôi. Ví dụ: <em>We visited Da Lat last summer. He bought a new car two days ago.</em></li><li><strong>Phủ định:</strong> <code>S + did not + V nguyên mẫu + O</code>; <em>did not = didn't</em>. Sau <em>did/didn't</em> không dùng V2/ed. Ví dụ: <em>I didn't watch the movie last night.</em></li><li><strong>Nghi vấn Yes/No:</strong> <code>Did + S + V nguyên mẫu + O?</code> → <em>Yes, S did.</em> hoặc <em>No, S didn't.</em></li><li><strong>Nghi vấn Wh-:</strong> <code>Wh-word + did + S + V nguyên mẫu (+ O)?</code>. Ví dụ: <em>Did she call you yesterday? — No, she didn't. What did you do last night?</em></li></ul>
<h2>2. Cách dùng chính</h2><ol><li>Hành động đã xảy ra và chấm dứt hoàn toàn tại thời điểm xác định: <em>I met my old friend yesterday.</em></li><li>Chuỗi hành động xảy ra liên tiếp để kể chuyện: <em>Yesterday, he woke up, brushed his teeth, had breakfast, and went to work.</em></li><li>Thói quen/trạng thái trong quá khứ nhưng nay không còn, thường với <em>used to</em>: <em>When I was a child, I played football every afternoon.</em></li><li>Hành động ngắn xen vào một hành động đang diễn ra, kết hợp quá khứ tiếp diễn: <em>When I was cooking dinner, the phone rang.</em></li><li>Mệnh đề If loại 2 và câu ước hiện tại: <em>If I had a million dollars, I would travel around the world. I wish I were taller.</em></li></ol>
<h2>3. Quy tắc thêm -ed và cách phát âm</h2>
<h3>a. Động từ có quy tắc</h3><ol><li>Quy tắc chung: thêm <code>-ed</code>: <em>work → worked, play → played</em>.</li><li>Tận cùng bằng <code>-e</code>: chỉ thêm <code>-d</code>: <em>live → lived, love → loved, agree → agreed</em>.</li><li>Phụ âm + <code>y</code>: đổi <code>y</code> thành <code>i</code> rồi thêm <code>-ed</code>: <em>study → studied, try → tried</em>. Nếu trước y là nguyên âm thì giữ y: <em>stay → stayed</em>.</li><li>Quy tắc 1-1-1: động từ một âm tiết tận cùng một nguyên âm + một phụ âm (trừ h,w,x,y) gấp đôi phụ âm rồi thêm <code>-ed</code>: <em>stop → stopped, plan → planned</em>. Động từ hai âm tiết có trọng âm ở âm tiết hai cũng gấp đôi: <em>prefer → preferred, admit → admitted</em>.</li></ol>
<h3>b. Phát âm đuôi -ed</h3><ul><li><strong>/ɪd/:</strong> âm cuối của động từ gốc là /t/ hoặc /d/ — mẹo nhớ “Tiền Đô/Tình Đầu”. Ví dụ: <em>wanted, needed, decided, started</em>.</li><li><strong>/t/:</strong> âm cuối là âm vô thanh /k,s,ʃ,tʃ,p,f/ — mẹo nhớ “Khi Sang Sông Phải Chờ Thu Phí”. Ví dụ: <em>looked, missed, washed, watched, stopped, laughed</em>.</li><li><strong>/d/:</strong> các âm hữu thanh còn lại. Ví dụ: <em>played, lived, opened, called, cleaned</em>.</li></ul>
<h3>c. Một số động từ bất quy tắc thường gặp</h3><table><thead><tr><th>V1</th><th>V2</th><th>Nghĩa</th><th>V1</th><th>V2</th><th>Nghĩa</th></tr></thead><tbody><tr><td>be</td><td>was/were</td><td>thì, là, ở</td><td>go</td><td>went</td><td>đi</td></tr><tr><td>begin</td><td>began</td><td>bắt đầu</td><td>have</td><td>had</td><td>có</td></tr><tr><td>break</td><td>broke</td><td>làm vỡ</td><td>know</td><td>knew</td><td>biết</td></tr><tr><td>bring</td><td>brought</td><td>mang đến</td><td>leave</td><td>left</td><td>rời đi</td></tr><tr><td>buy</td><td>bought</td><td>mua</td><td>make</td><td>made</td><td>làm/chế tạo</td></tr><tr><td>come</td><td>came</td><td>đến</td><td>meet</td><td>met</td><td>gặp gỡ</td></tr><tr><td>do</td><td>did</td><td>làm</td><td>see</td><td>saw</td><td>nhìn thấy</td></tr><tr><td>drink</td><td>drank</td><td>uống</td><td>speak</td><td>spoke</td><td>nói</td></tr><tr><td>eat</td><td>ate</td><td>ăn</td><td>take</td><td>took</td><td>lấy/mang</td></tr><tr><td>find</td><td>found</td><td>tìm thấy</td><td>write</td><td>wrote</td><td>viết</td></tr></tbody></table>
<h2>4. Dấu hiệu nhận biết</h2><ul><li><em>yesterday, yesterday morning/afternoon/evening</em>.</li><li><code>last + thời gian</code>: <em>last night, last week, last month, last year, last summer</em>.</li><li><code>khoảng thời gian + ago</code>: <em>two days ago, five years ago, a few minutes ago</em>.</li><li><code>in + năm/mốc quá khứ</code>: <em>in 1995, in 2020, in the 19th century</em>.</li><li><code>when + mệnh đề quá khứ</code>: <em>when I was a child, when she was young</em>; cùng với <em>the day before yesterday, in the past</em>.</li></ul>`;

const pastPerfectKnowledge = `<h1>Chuyên đề ngữ pháp: Thì quá khứ hoàn thành (Past Perfect Tense)</h1>
<h2>1. Công thức</h2><ul><li><strong>Khẳng định:</strong> <code>S + had + V3/ed + O</code>; dùng <em>had</em> cho mọi ngôi, có thể viết tắt <em>I'd, we'd, you'd, they'd, he'd, she'd, it'd</em>.</li><li><strong>Phủ định:</strong> <code>S + had not + V3/ed + O</code>; <em>hadn't</em>.</li><li><strong>Nghi vấn:</strong> <code>Had + S + V3/ed?</code> hoặc <code>Wh-word + had + S + V3/ed?</code>.</li></ul>
<h2>2. Cách dùng</h2><ol><li>Hành động hoàn tất trước hành động khác trong quá khứ: hành động trước dùng <code>had + V3</code>, hành động sau dùng quá khứ đơn.</li><li>Hành động hoàn tất trước một thời điểm quá khứ: <em>By 2020, he had written three novels.</em></li><li>Điều kiện loại 3 và wish/if only quá khứ: <em>If I had studied harder... I wish I hadn't said that.</em></li><li>Câu tường thuật khi lùi quá khứ đơn/hiện tại hoàn thành: <em>She said she had bought a car.</em></li></ol>
<h2>3. Liên từ và đảo ngữ</h2><table><thead><tr><th>Cấu trúc</th><th>Công thức</th><th>Ví dụ</th></tr></thead><tbody><tr><td>Before</td><td>Before + S + V2, S + had + V3</td><td>Before she went to bed, she had locked the doors.</td></tr><tr><td>After</td><td>After + S + had + V3, S + V2</td><td>After they had eaten, they went out.</td></tr><tr><td>By the time</td><td>By the time + S + V2, S + had + V3</td><td>The thief had escaped when police arrived.</td></tr><tr><td>When</td><td>When + S + V2, S + had already + V3</td><td>The movie had started when we got there.</td></tr><tr><td>Until</td><td>S + didn't + V until S + had + V3</td><td>He didn't go until he had finished.</td></tr><tr><td>No sooner</td><td>No sooner + had + S + V3 + than + S + V2</td><td>No sooner had I closed my eyes than it rang.</td></tr><tr><td>Hardly/Scarcely</td><td>Hardly + had + S + V3 + when + S + V2</td><td>Hardly had she arrived when it rained.</td></tr></tbody></table>
<h2>4. Dấu hiệu nhận biết</h2><p><em>before, after, when, as soon as, by the time, by + mốc quá khứ, until/till, already, just, never, ever, no sooner...than, hardly/scarcely/barely...when</em>.</p>`;

const pastContinuousKnowledge = `<h1>Chuyên đề ngữ pháp: Thì quá khứ tiếp diễn (Past Continuous Tense)</h1>
<h2>1. Công thức</h2><ul><li><strong>Khẳng định:</strong> <code>S + was/were + V-ing + O</code>. I/he/she/it, danh từ số ít và không đếm được dùng <em>was + V-ing</em>; we/you/they và danh từ số nhiều dùng <em>were + V-ing</em>. Ví dụ: <em>I was reading a book at 8 PM yesterday. They were playing football at that time.</em></li><li><strong>Phủ định:</strong> <code>S + was/were + not + V-ing + O</code>; <em>was not = wasn't</em>, <em>were not = weren't</em>. Ví dụ: <em>She wasn't sleeping when I called her. We weren't watching TV at 9 o'clock last night.</em></li><li><strong>Nghi vấn Yes/No:</strong> <code>Was/Were + S + V-ing + O?</code> → <em>Yes, S was/were.</em> / <em>No, S wasn't/weren't.</em></li><li><strong>Nghi vấn Wh-:</strong> <code>Wh-word + was/were + S + V-ing (+ O)?</code>. Ví dụ: <em>Were you studying at 10 PM yesterday? — Yes, I was. What was he doing when you arrived?</em></li></ul>
<h2>2. Cách dùng chính</h2><ol><li><strong>Hành động đang xảy ra tại một thời điểm xác định trong quá khứ:</strong> <em>At 7:30 PM last night, my family was having dinner.</em></li><li><strong>Hành động đang diễn ra thì hành động khác xen vào:</strong> hành động đang diễn ra dùng quá khứ tiếp diễn, hành động xen vào dùng quá khứ đơn. Ví dụ: <em>I was walking home when it started to rain.</em></li><li><strong>Hai hoặc nhiều hành động song song cùng lúc</strong>, thường nối bằng <em>while</em>: <em>Last night, while my mother was cooking, my father was reading the newspaper.</em></li><li><strong>Thói quen lặp lại gây khó chịu</strong> với <em>always, constantly</em>: <em>When he worked here, he was always coming to meetings late!</em></li><li><strong>Miêu tả bối cảnh</strong> trong một câu chuyện quá khứ: <em>The sun was shining brightly, and the birds were singing in the trees when we set off.</em></li></ol>
<h2>3. Cấu trúc với When và While</h2><table><thead><tr><th>Cấu trúc</th><th>Ý nghĩa và cách chia</th><th>Ví dụ</th></tr></thead><tbody><tr><td><code>When + S + V2/ed, S + was/were + V-ing</code><br/>hoặc ngược lại</td><td>Hành động ngắn xen vào hành động đang diễn ra.</td><td><em>When the phone rang, I was taking a shower.</em></td></tr><tr><td><code>While + S + was/were + V-ing, S + V2</code><br/>hoặc ngược lại</td><td>Trong khi hành động kéo dài diễn ra thì hành động khác xảy ra.</td><td><em>While she was crossing the street, she saw an old friend.</em></td></tr><tr><td><code>While + S + was/were + V-ing, S + was/were + V-ing</code></td><td>Hai hành động diễn ra song song cùng lúc.</td><td><em>While I was studying, my brother was playing video games.</em></td></tr></tbody></table><p><strong>Quy tắc vàng:</strong> sau <em>while</em> thường là hành động kéo dài nên ưu tiên quá khứ tiếp diễn. Sau <em>when</em> có thể là quá khứ đơn (hành động ngắn xen vào) hoặc quá khứ tiếp diễn (bối cảnh), tùy ngữ cảnh.</p><p><strong>Stative verbs</strong> như <em>know, want, like, love, understand, believe, own, belong</em> không dùng ở quá khứ tiếp diễn mà dùng quá khứ đơn.</p>
<h2>4. Dấu hiệu nhận biết</h2><ul><li><strong>Giờ cụ thể + trạng từ quá khứ:</strong> <em>at 8 o'clock last night, at 5 PM yesterday, at noon yesterday, at midnight last Sunday</em>.</li><li><strong>Thời điểm quá khứ:</strong> <em>at this time yesterday, at that time, at that moment, in those days</em>.</li><li><strong>Khoảng thời gian kéo dài:</strong> <em>all morning yesterday, all day yesterday, the whole evening last night, from 7 PM to 9 PM yesterday</em>.</li><li><strong>Liên từ nối mệnh đề:</strong> <em>when, while, as</em> (trong khi).</li></ul>`;

const pastPerfectContinuousKnowledge = `<h1>Chuyên đề ngữ pháp: Thì quá khứ hoàn thành tiếp diễn (Past Perfect Continuous)</h1>
<h2>1. Công thức</h2><ul><li><strong>Khẳng định:</strong> <code>S + had + been + V-ing + O</code>, dùng chung <em>had been</em> cho mọi ngôi. Dạng viết tắt: <em>I'd been, we'd been, you'd been, they'd been, he'd been, she'd been, it'd been</em>. Ví dụ: <em>I had been waiting for two hours before the train finally arrived.</em></li><li><strong>Phủ định:</strong> <code>S + had + not + been + V-ing + O</code>; <em>had not = hadn't</em>. Ví dụ: <em>They hadn't been working there long when the company closed down.</em></li><li><strong>Nghi vấn Yes/No:</strong> <code>Had + S + been + V-ing + O?</code> → <em>Yes, S had.</em> / <em>No, S hadn't.</em></li><li><strong>Nghi vấn Wh-:</strong> <code>Wh-word + had + S + been + V-ing (+ O)?</code>. Ví dụ: <em>Had you been studying all night before the exam? — Yes, I had. How long had she been living in Paris before she moved?</em></li></ul>
<h2>2. Cách dùng chính</h2><ol><li><strong>Hành động xảy ra và kéo dài liên tục trước một hành động hoặc thời điểm khác trong quá khứ</strong>, nhấn mạnh quá trình: <em>We had been driving for four hours before we stopped for lunch.</em> Hành động lái xe kéo dài bốn giờ trước khi dừng ăn.</li><li><strong>Nguyên nhân dẫn đến dấu hiệu/kết quả rõ rệt trong quá khứ:</strong> <em>When I saw Sarah yesterday, her eyes were red because she had been crying.</em> và <em>The ground was wet because it had been raining all night.</em></li><li><strong>Câu tường thuật:</strong> dùng khi lùi thì từ hiện tại hoàn thành tiếp diễn hoặc quá khứ tiếp diễn. Ví dụ: <em>He said, “I have been waiting for you for an hour.” → He said that he had been waiting for me for an hour.</em></li></ol>
<h2>3. Dấu hiệu nhận biết</h2><ul><li>Kết hợp mệnh đề thời gian quá khứ: <em>before, after, when, by the time, until</em>.</li><li><code>for + khoảng thời gian</code> trước một mệnh đề quá khứ: <em>for two hours, for three years, for a long time</em>.</li><li><code>since + mốc thời gian</code>: <em>since morning, since 2015</em>.</li><li><em>all day, all morning, all night, for the whole week</em> trong bối cảnh quá khứ.</li><li><em>How long...?</em> để hỏi khoảng thời gian liên tục trước một sự kiện quá khứ.</li><li>Dấu hiệu kết quả ở quá khứ: <em>He was out of breath. Her clothes were dirty. They were exhausted.</em></li></ul>
<h2>4. Phân biệt quan trọng</h2><h3>a. Past Perfect Continuous và Past Perfect</h3><table><thead><tr><th>Tiêu chí</th><th>Past Perfect Continuous<br/><code>had been + V-ing</code></th><th>Past Perfect<br/><code>had + V3/ed</code></th></tr></thead><tbody><tr><td>Trọng tâm</td><td>Quá trình/tính liên tục kéo dài trước mốc quá khứ.</td><td>Sự hoàn tất, kết quả hoặc số lượng trước mốc quá khứ.</td></tr><tr><td>Loại động từ</td><td>Không dùng với stative verbs như <em>know, want, like, own, understand</em>.</td><td>Dùng được với mọi loại động từ.</td></tr><tr><td>Ví dụ</td><td><em>He had been writing the report for three hours before his boss arrived.</em> — nhấn mạnh quá trình.</td><td><em>He had written ten pages of the report before his boss arrived.</em> — nhấn mạnh kết quả.</td></tr></tbody></table>
<h3>b. Past Perfect Continuous và Past Continuous</h3><ul><li><strong>Past Continuous:</strong> <code>was/were + V-ing</code> diễn tả hành động đang xảy ra tại một thời điểm quá khứ, không nói hành động đã kéo dài bao lâu: <em>When I arrived, it was raining.</em></li><li><strong>Past Perfect Continuous:</strong> <code>had been + V-ing</code> nhấn mạnh hành động đã bắt đầu từ trước và kéo dài liên tục đến thời điểm quá khứ: <em>When I arrived, it had been raining for two hours.</em></li></ul>`;

export const pastSimpleTemplate: Template = {
    id: "default-past-simple",
    title: "Thì quá khứ đơn (Past Simple)",
    description: "Công thức, cách dùng, quy tắc -ed, phát âm và động từ bất quy tắc.",
    level: "basic",
    status: "published",
    knowledge: pastSimpleKnowledge,
    questions: makeTenseQuestions("past-simple", pastSimpleQuestions),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
export const pastPerfectTemplate: Template = {
    id: "default-past-perfect",
    title: "Thì quá khứ hoàn thành (Past Perfect)",
    description: "Quá khứ của quá khứ, liên từ, đảo ngữ và câu điều kiện loại 3.",
    level: "intermediate",
    status: "published",
    knowledge: pastPerfectKnowledge,
    questions: makeTenseQuestions("past-perfect", pastPerfectQuestions),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
export const pastContinuousTemplate: Template = {
    id: "default-past-continuous",
    title: "Thì quá khứ tiếp diễn (Past Continuous)",
    description: "Công thức, cách dùng, when/while và stative verbs.",
    level: "intermediate",
    status: "published",
    knowledge: pastContinuousKnowledge,
    questions: makeTenseQuestions("past-continuous", pastContinuousQuestions),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
export const pastPerfectContinuousTemplate: Template = {
    id: "default-past-perfect-continuous",
    title: "Thì quá khứ hoàn thành tiếp diễn (Past Perfect Continuous)",
    description:
        "Công thức, cách dùng và phân biệt với quá khứ hoàn thành/quá khứ tiếp diễn.",
    level: "advanced",
    status: "published",
    knowledge: pastPerfectContinuousKnowledge,
    questions: makeTenseQuestions(
        "past-perfect-continuous",
        pastPerfectContinuousQuestions,
    ),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
