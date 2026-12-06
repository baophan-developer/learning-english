import type { Template } from "../../types";
import { makeTenseQuestions, type TenseQuestionSpec } from "./presentTenseQuestion";

const questionSpecs: TenseQuestionSpec[] = [
    { prompt: "I ___ my homework.", options: ["finish", "finished", "have finished", "am finishing"], correct: 2, explanation: "Hành động đã hoàn thành, không nêu thời điểm cụ thể dùng have + V3." },
    { prompt: "She ___ here for five years.", options: ["lives", "has lived", "lived", "is living"], correct: 1, explanation: "For five years kéo dài đến hiện tại; she dùng has lived." },
    { prompt: "Someone ___ my bicycle!", options: ["steals", "stole", "has stolen", "is stealing"], correct: 2, explanation: "Nhấn mạnh kết quả hiện tại (không còn xe) dùng hiện tại hoàn thành." },
    { prompt: "___ you ever ___ to Japan?", options: ["Did / go", "Have / been", "Are / going", "Do / go"], correct: 1, explanation: "Ever hỏi trải nghiệm; dùng Have you ever been...?" },
    { prompt: "The train has ___ left the station.", options: ["yet", "ever", "just", "since"], correct: 2, explanation: "Just diễn tả hành động vừa mới xảy ra." },
    { prompt: "Sarah isn't here. She has ___ to the supermarket.", options: ["been", "gone", "been in", "went"], correct: 1, explanation: "Has gone to nghĩa là đã đi và vẫn chưa quay về." },
    { prompt: "I ___ my key yesterday.", options: ["have lost", "lose", "lost", "am losing"], correct: 2, explanation: "Yesterday là thời điểm quá khứ xác định nên dùng quá khứ đơn." },
    { prompt: "This is the first time I ___ durian.", options: ["eat", "ate", "have eaten", "am eating"], correct: 2, explanation: "This is the first time + hiện tại hoàn thành." },
    { prompt: "I ___ him for two months.", options: ["haven't met", "didn't meet", "don't meet", "am not meeting"], correct: 0, explanation: "Khoảng thời gian kéo dài đến hiện tại dùng haven't met." },
    { prompt: "She started learning English five years ago. = She ___ English for five years.", options: ["learns", "has learned", "learned", "is learning"], correct: 1, explanation: "Started...ago chuyển thành have/has + V3 + for." },
];

export const presentPerfectTemplate: Template = {
    id: "default-present-perfect",
    title: "Thì hiện tại hoàn thành (Present Perfect)",
    description: "Công thức, cách dùng, dấu hiệu, phân biệt gone/been, quá khứ đơn và cấu trúc viết lại câu.",
    level: "intermediate",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Thì hiện tại hoàn thành (Present Perfect Tense)</h1>
<h2>1. Công thức</h2><ul><li><strong>Khẳng định:</strong> <code>S + have/has + V3/ed + O</code>. I/we/you/they và danh từ số nhiều dùng <em>have</em>; he/she/it, danh từ số ít và không đếm được dùng <em>has</em>. Có thể viết tắt <em>I've, we've, you've, they've, he's, she's, it's</em>.</li><li><strong>Phủ định:</strong> <code>S + have/has + not + V3/ed + O</code>; <em>haven't = have not</em>, <em>hasn't = has not</em>.</li><li><strong>Nghi vấn:</strong> Yes/No <code>Have/Has + S + V3/ed?</code>; Wh- <code>Wh-word + have/has + S + V3/ed?</code>. Ví dụ: <em>Have you ever been to Japan? How long has she worked here?</em></li></ul>
<h3>V3/ed (past participle)</h3><p>Động từ có quy tắc thêm <code>-ed</code> và áp dụng quy tắc chính tả như <em>work → worked, study → studied, stop → stopped</em>. Động từ bất quy tắc dùng cột 3: <em>go → gone, see → seen, write → written, buy → bought</em>.</p>
<h2>2. Cách dùng chính</h2><ol><li>Hành động bắt đầu quá khứ, kéo dài đến hiện tại và có thể tiếp tục, thường với <em>for/since</em>: <em>They have been married for 10 years.</em></li><li>Hành động quá khứ không rõ thời gian, nhấn mạnh kết quả hiện tại: <em>Someone has stolen my bicycle!</em></li><li>Kinh nghiệm đến hiện tại với <em>ever, never, before</em>: <em>This is the best movie I have ever watched.</em></li><li>Hành động vừa mới xảy ra với <em>just, recently, lately</em>: <em>The train has just left.</em></li><li>Hành động lặp lại nhiều lần với <em>several times, many times, twice</em>: <em>I have read this novel three times.</em></li></ol>
<h2>3. Dấu hiệu nhận biết</h2><ul><li><em>just</em> thường đứng giữa have/has và V3; <em>already</em> đứng giữa have/has và V3 hoặc cuối câu; <em>yet</em> đứng cuối câu phủ định/nghi vấn.</li><li><em>ever</em> dùng trong câu hỏi hoặc so sánh nhất; <em>never</em> mang nghĩa phủ định; <em>recently, lately, before</em> chỉ thời gian gần đây/trước đây.</li><li><code>since + mốc</code> như <em>since 2015, since Monday, since I was a child</em>; <code>for + khoảng</code> như <em>for two hours, for ages</em>.</li><li><em>so far, until now, up to now, up to the present</em> và <em>in/over/during the past/last + thời gian</em>.</li></ul>
<h2>4. Phân biệt quan trọng</h2><h3>Have gone to, have been to, have been in</h3><ul><li><code>have/has gone to</code>: đã đi và vẫn đang ở đó: <em>She has gone to the supermarket.</em></li><li><code>have/has been to</code>: đã từng đi và đã quay về: <em>I have been to Paris twice.</em></li><li><code>have/has been in</code>: đã ở một nơi trong khoảng thời gian và vẫn ở đó: <em>He has been in London for six months.</em></li></ul><h3>Hiện tại hoàn thành và quá khứ đơn</h3><table><thead><tr><th></th><th>Hiện tại hoàn thành</th><th>Quá khứ đơn</th></tr></thead><tbody><tr><td>Thời gian</td><td>Không xác định hoặc kéo dài đến hiện tại: since, for, yet, recently</td><td>Xác định và đã kết thúc: yesterday, last week, in 2020, ago</td></tr><tr><td>Trọng tâm</td><td>Kết quả hiện tại hoặc trải nghiệm</td><td>Hành động và thời điểm quá khứ</td></tr><tr><td>Ví dụ</td><td><em>I have lost my key</em> (vẫn chưa tìm thấy)</td><td><em>I lost my key yesterday</em></td></tr></tbody></table>
<h2>5. Cấu trúc viết lại câu</h2><ol><li><code>S + started/began + V-ing/to-V + thời gian ago/in mốc</code> tương đương <code>S + have/has + V3 + for/since</code>.</li><li><code>S + haven't/hasn't + V3 + for/since</code> tương đương <code>The last time + S + V2 was...</code> và <code>It's + thời gian + since + S last + V2</code>.</li><li><code>This is the first time + S + have/has + ever + V3</code> tương đương <code>S + have/has + never + V3 + before</code>.</li></ol>`,
    questions: makeTenseQuestions("present-perfect", questionSpecs),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
