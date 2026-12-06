import type { Template } from "../../types";
import { makeTenseQuestions, type TenseQuestionSpec } from "./presentTenseQuestion";

const questionSpecs: TenseQuestionSpec[] = [
    { prompt: "She ___ to school by bus every day.", options: ["go", "goes", "is going", "went"], correct: 1, explanation: "Every day diễn tả thói quen; chủ ngữ she dùng goes." },
    { prompt: "They ___ very friendly.", options: ["is", "am", "are", "be"], correct: 2, explanation: "They đi với động từ to be are." },
    { prompt: "He ___ coffee.", options: ["don't like", "doesn't likes", "doesn't like", "not like"], correct: 2, explanation: "Phủ định hiện tại đơn dùng does not + động từ nguyên mẫu." },
    { prompt: "___ you ready for the test?", options: ["Do", "Does", "Are", "Is"], correct: 2, explanation: "Câu hỏi với tính từ ready dùng Are + you." },
    { prompt: "Water ___ at 100°C.", options: ["boil", "boils", "is boiling", "boiled"], correct: 1, explanation: "Chân lý hiển nhiên dùng hiện tại đơn; water là số ít nên dùng boils." },
    { prompt: "The train ___ at 7:30 tomorrow morning.", options: ["leave", "is leaving", "leaves", "left"], correct: 2, explanation: "Lịch trình cố định dùng hiện tại đơn: leaves." },
    { prompt: "If it ___, we will stay at home.", options: ["will rain", "rains", "is raining", "rained"], correct: 1, explanation: "Mệnh đề If loại 1 dùng hiện tại đơn, không dùng will." },
    { prompt: "My brother often ___ football after school.", options: ["play", "plays", "is playing", "played"], correct: 1, explanation: "Often là dấu hiệu tần suất; my brother là ngôi thứ ba số ít." },
    { prompt: "Which word has the /ɪz/ ending in the third-person form?", options: ["plays", "runs", "watches", "reads"], correct: 2, explanation: "Watches kết thúc bằng âm gió /tʃ/ nên đuôi -es phát âm /ɪz/." },
    { prompt: "Where ___ your school?", options: ["do", "does", "is", "are"], correct: 2, explanation: "School là danh từ số ít và câu dùng to be: Where is your school?" },
];

export const presentSimpleTemplate: Template = {
    id: "default-present-simple",
    title: "Thì hiện tại đơn (Present Simple)",
    description: "Công thức, cách dùng, quy tắc thêm và phát âm -s/-es của thì hiện tại đơn.",
    level: "basic",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Thì hiện tại đơn (Present Simple Tense)</h1>
<h2>1. Công thức</h2><h3>a. Với động từ to be</h3><ul><li><strong>Khẳng định:</strong> <code>S + am/is/are + N/Adj</code>. I dùng <em>am</em>; he/she/it, danh từ số ít và không đếm được dùng <em>is</em>; we/you/they và danh từ số nhiều dùng <em>are</em>. Ví dụ: <em>She is a teacher. They are friendly.</em></li><li><strong>Phủ định:</strong> <code>S + am/is/are + not + N/Adj</code>. <em>is not = isn't</em>, <em>are not = aren't</em>; không viết tắt <em>am not</em>.</li><li><strong>Nghi vấn:</strong> Yes/No <code>Am/Is/Are + S + N/Adj?</code>; Wh- <code>Wh-word + am/is/are + S?</code>. Ví dụ: <em>Are you ready? Where is your school?</em></li></ul>
<h3>b. Với động từ thường</h3><ul><li><strong>Khẳng định:</strong> <code>S + V(s/es) + O</code>. I/we/you/they và danh từ số nhiều dùng nguyên mẫu; he/she/it, danh từ số ít và không đếm được thêm <code>-s/-es</code>.</li><li><strong>Phủ định:</strong> <code>S + do/does + not + V nguyên mẫu + O</code>; <em>do not = don't</em>, <em>does not = doesn't</em>.</li><li><strong>Nghi vấn:</strong> Yes/No <code>Do/Does + S + V nguyên mẫu?</code>; Wh- <code>Wh-word + do/does + S + V nguyên mẫu?</code>. Sau do/does luôn dùng động từ nguyên mẫu.</li></ul>
<h2>2. Cách dùng chính</h2><ol><li>Thói quen hoặc hành động lặp lại: <em>I brush my teeth twice a day.</em></li><li>Chân lý/sự thật hiển nhiên: <em>The Earth revolves around the Sun. Water boils at 100°C.</em></li><li>Lịch trình, thời gian biểu cố định: <em>The train leaves at 7:30 tomorrow.</em></li><li>Suy nghĩ, cảm xúc, trạng thái với stative verbs: <em>She knows the answer. This cake tastes delicious.</em></li><li>Mệnh đề If loại 1 và mệnh đề thời gian với <em>when, as soon as, until, before, after</em>: <em>If it rains, we will stay home. I will call when he arrives.</em></li></ol>
<h2>3. Quy tắc thêm -s/-es và phát âm</h2><ol><li>Thêm <code>-es</code> sau động từ tận cùng <code>-o, -s, -ss, -sh, -ch, -x, -z</code>: <em>goes, washes, watches, fixes</em>.</li><li>Phụ âm + <code>y</code>: đổi <code>y</code> thành <code>i</code> rồi thêm <code>-es</code>: <em>studies, flies, cries</em>. Nguyên âm + <code>y</code> chỉ thêm <code>-s</code>: <em>plays, buys</em>.</li><li><em>Have</em> là bất quy tắc, đổi thành <em>has</em>; các động từ còn lại thêm <code>-s</code>: <em>works, reads</em>.</li><li>Đuôi <code>-s/-es</code> phát âm <strong>/s/</strong> sau âm vô thanh /p,t,k,f,θ/; <strong>/ɪz/</strong> sau /s,z,ʃ,tʃ,dʒ,ʒ/; và <strong>/z/</strong> sau các âm hữu thanh còn lại.</li></ol>
<h2>4. Dấu hiệu nhận biết</h2><p>Trạng từ tần suất gồm <em>always, usually, often/frequently, sometimes/occasionally, seldom/rarely/hardly, never</em>. Chúng đứng trước động từ thường, nhưng đứng sau to be/trợ động từ: <em>She is always on time. He often plays football.</em> Cụm tần suất thường ở đầu/cuối câu: <em>every day/week/month/year, once/twice/three times a day</em>.</p>`,
    questions: makeTenseQuestions("present-simple", questionSpecs),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
