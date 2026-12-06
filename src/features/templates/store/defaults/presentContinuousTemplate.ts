import type { Template } from "../../types";
import { makeTenseQuestions, type TenseQuestionSpec } from "./presentTenseQuestion";

const questionSpecs: TenseQuestionSpec[] = [
    { prompt: "Look! The bus ___.", options: ["comes", "is coming", "come", "came"], correct: 1, explanation: "Look! báo hiệu hành động đang xảy ra ngay lúc nói." },
    { prompt: "I ___ a novel these days.", options: ["read", "am reading", "reads", "have read"], correct: 1, explanation: "These days diễn tả hành động đang diễn ra xung quanh hiện tại." },
    { prompt: "We ___ to Da Nang tomorrow morning.", options: ["fly", "are flying", "flew", "have flown"], correct: 1, explanation: "Kế hoạch tương lai gần đã sắp xếp dùng hiện tại tiếp diễn." },
    { prompt: "He ___ always ___ his keys!", options: ["is / losing", "does / lose", "is / lose", "does / losing"], correct: 0, explanation: "Always trong hiện tại tiếp diễn diễn tả lời phàn nàn: is always losing." },
    { prompt: "Your English ___ better and better.", options: ["gets", "is getting", "get", "got"], correct: 1, explanation: "Sự thay đổi dần dần dùng hiện tại tiếp diễn." },
    { prompt: "I usually drive, but this week I ___ the bus.", options: ["take", "am taking", "takes", "took"], correct: 1, explanation: "This week và tính tạm thời đối lập với usually dùng hiện tại tiếp diễn." },
    { prompt: "Which spelling is correct?", options: ["writeing", "writting", "writing", "writeing"], correct: 2, explanation: "Động từ tận cùng bằng e câm bỏ e trước khi thêm -ing: write → writing." },
    { prompt: "She ___ to me right now.", options: ["is listening", "listens", "listen", "has listened"], correct: 0, explanation: "Right now là dấu hiệu hiện tại tiếp diễn." },
    { prompt: "I ___ a cup of water now.", options: ["am wanting", "want", "wants", "wanted"], correct: 1, explanation: "Want là stative verb, không dùng ở hiện tại tiếp diễn." },
    { prompt: "Why ___ you ___ at me?", options: ["do / stare", "are / staring", "is / staring", "have / stared"], correct: 1, explanation: "Hành động đang diễn ra dùng Are you staring...?" },
];

export const presentContinuousTemplate: Template = {
    id: "default-present-continuous",
    title: "Thì hiện tại tiếp diễn (Present Continuous)",
    description: "Công thức, cách dùng, quy tắc thêm -ing và stative verbs của thì hiện tại tiếp diễn.",
    level: "basic",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Thì hiện tại tiếp diễn (Present Continuous Tense)</h1>
<h2>1. Công thức</h2><ul><li><strong>Khẳng định:</strong> <code>S + am/is/are + V-ing + O</code>. I dùng <em>am</em>; he/she/it, danh từ số ít và không đếm được dùng <em>is</em>; we/you/they và danh từ số nhiều dùng <em>are</em>. Ví dụ: <em>She is reading. They are playing.</em></li><li><strong>Phủ định:</strong> <code>S + am/is/are + not + V-ing + O</code>; <em>isn't/aren't</em>, không viết tắt <em>am not</em>.</li><li><strong>Nghi vấn:</strong> Yes/No <code>Am/Is/Are + S + V-ing?</code>; Wh- <code>Wh-word + am/is/are + S + V-ing?</code>. Ví dụ: <em>Are you listening? What is she doing?</em></li></ul>
<h2>2. Cách dùng chính</h2><ol><li>Hành động đang xảy ra ngay lúc nói: <em>Look! The bus is coming.</em></li><li>Hành động diễn ra xung quanh hiện tại, không nhất thiết đúng lúc nói: <em>I am reading a novel these days.</em></li><li>Kế hoạch chắc chắn trong tương lai gần đã sắp xếp: <em>We are flying to Da Nang tomorrow.</em></li><li>Phàn nàn về thói quen xấu lặp lại với <em>always, constantly, continually</em>: <em>He is always losing his keys!</em></li><li>Sự thay đổi/phát triển dần dần với <em>get, become, change, grow, increase, improve</em>: <em>The climate is changing.</em></li><li>Hành động tạm thời, đối lập với thói quen lâu dài của hiện tại đơn: <em>I usually drive, but this week I am taking the bus.</em></li></ol>
<h2>3. Quy tắc thêm -ing</h2><ol><li>Thông thường thêm trực tiếp <code>-ing</code>: <em>go → going, read → reading</em>.</li><li>Tận cùng bằng e câm: bỏ e rồi thêm <code>-ing</code>: <em>write → writing, make → making</em>. Tận cùng bằng <code>-ee</code> giữ nguyên: <em>see → seeing, agree → agreeing</em>.</li><li>Tận cùng bằng <code>-ie</code>: đổi thành <code>-y</code> rồi thêm <code>-ing</code>: <em>lie → lying, die → dying, tie → tying</em>.</li><li>Quy tắc 1-1-1: động từ một âm tiết tận cùng một nguyên âm + một phụ âm (trừ h,w,x,y) gấp đôi phụ âm: <em>run → running, sit → sitting, swim → swimming</em>. Động từ hai âm tiết cũng gấp đôi nếu trọng âm ở âm tiết hai: <em>begin → beginning, prefer → preferring</em>; không gấp đôi nếu trọng âm ở âm tiết một: <em>open → opening</em>.</li></ol>
<h2>4. Dấu hiệu nhận biết</h2><p><em>now, right now, at the moment, at present, currently, for the time being</em>; các cụm <em>today, this week, this month, this year, these days</em>; và các câu gây chú ý như <em>Look!, Listen!, Be quiet!, Keep silent!, Watch out!, Hurry up!</em>.</p>
<h2>5. Lưu ý: Stative verbs</h2><p>Các động từ chỉ nhận thức/suy nghĩ (<em>know, understand, believe, remember, forget, recognize, realize, suppose</em>), cảm xúc/mong muốn (<em>like, love, hate, prefer, want, need, wish, care</em>), sở hữu (<em>have</em> với nghĩa có, <em>own, belong, possess, contain, consist</em>) và giác quan/trạng thái (<em>see, hear, smell, taste, feel, seem, appear, look</em> với nghĩa trông có vẻ) không dùng ở hiện tại tiếp diễn. Ví dụ: <em>I want a cup of water now</em>, không dùng <em>I am wanting</em>.</p>`,
    questions: makeTenseQuestions("present-continuous", questionSpecs),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
